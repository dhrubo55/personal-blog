param([Parameter(Mandatory)][string]$Hugo, [int]$Port = 1318)
$ErrorActionPreference = 'Stop'
$projectRoot = Split-Path -Parent (Split-Path -Parent $PSScriptRoot)
$state = Join-Path $projectRoot '.tools/combined-preview'
$manifest = Join-Path $state 'server.json'
New-Item -ItemType Directory -Force -Path $state | Out-Null
$url = "http://127.0.0.1:$Port/"
$previous = if (Test-Path -LiteralPath $manifest) { Get-Content -LiteralPath $manifest -Raw | ConvertFrom-Json } else { $null }
$running = if ($previous) { Get-Process -Id $previous.ProcessId -ErrorAction SilentlyContinue } else { $null }
if (!$running -or $running.ProcessName -ne 'hugo' -or $running.StartTime.ToUniversalTime().Ticks -ne ([datetime]$previous.StartTime).ToUniversalTime().Ticks) {
    $probe = [System.Net.Sockets.TcpListener]::new([System.Net.IPAddress]::Loopback, $Port)
    try { $probe.Start() } finally { $probe.Stop() }
    $arguments = @('server', '--source', ('"' + $projectRoot + '"'), '--bind', '127.0.0.1', '--baseURL', $url, '--port', $Port, '--cacheDir', ('"' + (Join-Path $state 'cache') + '"'), '--renderToMemory', '--noBuildLock', '--disableFastRender', '--noHTTPCache')
    $running = Start-Process -FilePath $Hugo -ArgumentList $arguments -WorkingDirectory $projectRoot -WindowStyle Hidden -PassThru -RedirectStandardOutput (Join-Path $state 'stdout.log') -RedirectStandardError (Join-Path $state 'stderr.log')
    [pscustomobject]@{ ProcessId = $running.Id; StartTime = $running.StartTime.ToUniversalTime().ToString('o'); Port = $Port; Url = $url } | ConvertTo-Json | Set-Content -LiteralPath $manifest
}
for ($attempt = 0; $attempt -lt 20; $attempt++) {
    if (!(Get-Process -Id $running.Id -ErrorAction SilentlyContinue)) { throw (Get-Content -LiteralPath (Join-Path $state 'stderr.log') -Raw) }
    try {
        $response = Invoke-WebRequest -Uri $url -NoProxy -UseBasicParsing -TimeoutSec 2
        if ($response.StatusCode -eq 200 -and $response.Content -match 'combined-landing') {
            Write-Output "Combined landing page ready: $url, PID $($running.Id)"
            exit 0
        }
    } catch { Start-Sleep -Milliseconds 400 }
}
throw "Combined preview did not become ready. Check $state"
