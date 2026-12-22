param([string]$Hugo = '.tools/hugo-0.166.0/hugo.exe')
$ErrorActionPreference = 'Stop'
$projectRoot = Split-Path -Parent $PSScriptRoot
$productionOutput = Join-Path $projectRoot '.tools/landing-production'
$previousOutput = $env:HUGO_OUTPUT
Push-Location $projectRoot
try {
    & $Hugo --gc --minify --enableGitInfo --cleanDestinationDir --destination $productionOutput
    if ($LASTEXITCODE -ne 0) { throw 'Hugo production build failed.' }
    $env:HUGO_OUTPUT = $productionOutput
    & node --test tests/landing-page-smoke.mjs
    if ($LASTEXITCODE -ne 0) { throw 'Landing integration checks failed.' }
    & node --test tests/writing-smoke.mjs
    if ($LASTEXITCODE -ne 0) { throw 'Writing integration checks failed.' }
    & "$PSScriptRoot/llm-seo-smoke.ps1"
    & "$PSScriptRoot/support-page-smoke.ps1"
} finally {
    $env:HUGO_OUTPUT = $previousOutput
    Pop-Location
}
