param(
    [Parameter(Mandatory)][string]$Reference,
    [Parameter(Mandatory)][string]$Candidate,
    [Parameter(Mandatory)][string]$Output
)
$ErrorActionPreference = 'Stop'
Add-Type -AssemblyName System.Drawing
$referenceImage = [System.Drawing.Bitmap]::FromFile((Resolve-Path -LiteralPath $Reference))
$candidateImage = [System.Drawing.Bitmap]::FromFile((Resolve-Path -LiteralPath $Candidate))
$comparisonHeight = 800
$comparisonWidth = [int]($referenceImage.Width * $comparisonHeight / $referenceImage.Height)
$canvas = [System.Drawing.Bitmap]::new($comparisonWidth * 2, $comparisonHeight)
$graphics = [System.Drawing.Graphics]::FromImage($canvas)
$graphics.InterpolationMode = [System.Drawing.Drawing2D.InterpolationMode]::HighQualityBicubic
$graphics.DrawImage($referenceImage, 0, 0, $comparisonWidth, $comparisonHeight)
$graphics.DrawImage($candidateImage, $comparisonWidth, 0, $comparisonWidth, $comparisonHeight)
$resolvedOutput = [System.IO.Path]::GetFullPath($Output)
[System.IO.Directory]::CreateDirectory([System.IO.Path]::GetDirectoryName($resolvedOutput)) | Out-Null
$canvas.Save($resolvedOutput, [System.Drawing.Imaging.ImageFormat]::Jpeg)

function Get-RegionColors([System.Drawing.Bitmap]$Bitmap) {
    $cells = @()
    for ($row = 0; $row -lt 4; $row++) {
        for ($column = 0; $column -lt 4; $column++) {
            $saturation = 0.0; $brightness = 0.0
            for ($sampleY = 0; $sampleY -lt 16; $sampleY++) {
                for ($sampleX = 0; $sampleX -lt 16; $sampleX++) {
                    $pixelX = [int](($column + ($sampleX + 0.5) / 16) * $Bitmap.Width / 4)
                    $pixelY = [int](($row + ($sampleY + 0.5) / 16) * $Bitmap.Height / 4)
                    $pixel = $Bitmap.GetPixel($pixelX, $pixelY)
                    $maximum = [Math]::Max($pixel.R, [Math]::Max($pixel.G, $pixel.B)) / 255.0
                    $minimum = [Math]::Min($pixel.R, [Math]::Min($pixel.G, $pixel.B)) / 255.0
                    if ($maximum -gt 0) { $saturation += ($maximum - $minimum) / $maximum }
                    $brightness += $maximum
                }
            }
            $cells += [pscustomobject]@{row=$row;column=$column;saturation=$saturation/256;brightness=$brightness/256}
        }
    }
    return $cells
}
$referenceColors = Get-RegionColors $referenceImage
$candidateColors = Get-RegionColors $candidateImage
$deltas = for ($index=0; $index -lt 16; $index++) {
    [pscustomobject]@{
        row=$referenceColors[$index].row;column=$referenceColors[$index].column
        saturationDelta=[Math]::Round($candidateColors[$index].saturation-$referenceColors[$index].saturation,4)
        brightnessDelta=[Math]::Round($candidateColors[$index].brightness-$referenceColors[$index].brightness,4)
    }
}
$result = [pscustomobject]@{
    reference=$Reference;candidate=$Candidate;comparison=$Output
    referenceSize="$($referenceImage.Width)x$($referenceImage.Height)"
    candidateSize="$($candidateImage.Width)x$($candidateImage.Height)"
    meanSaturationDelta=[Math]::Round(($deltas | Measure-Object saturationDelta -Average).Average,4)
    meanBrightnessDelta=[Math]::Round(($deltas | Measure-Object brightnessDelta -Average).Average,4)
    cells=$deltas
}
$result | ConvertTo-Json -Depth 4 | Set-Content -LiteralPath ($resolvedOutput + '.json')
$result | Select-Object referenceSize,candidateSize,meanSaturationDelta,meanBrightnessDelta | ConvertTo-Json
$graphics.Dispose(); $canvas.Dispose(); $referenceImage.Dispose(); $candidateImage.Dispose()
