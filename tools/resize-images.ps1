# One-time image optimisation for the campus website.
# Shrinks photos wider than 1600px so the site stays light enough
# to run offline in a classroom. Idempotent: re-running skips files
# that are already <= 1600px wide. Requires Windows PowerShell +
# .NET System.Drawing (both preinstalled on Windows).

$ErrorActionPreference = "Stop"
Add-Type -AssemblyName System.Drawing

$maxWidth = 1600
$quality = 80
# Scan the whole directory: a hardcoded list silently skipped campus-hero.jpg
# when it was added, which is how a 2000px image shipped.
$files = Get-ChildItem -Path "images" -Filter *.jpg -File | ForEach-Object { $_.FullName }

$encoder = [System.Drawing.Imaging.ImageCodecInfo]::GetImageEncoders() |
  Where-Object { $_.FormatDescription -eq "JPEG" }
$encoderParams = New-Object System.Drawing.Imaging.EncoderParameters(1)
$encoderParams.Param[0] = New-Object System.Drawing.Imaging.EncoderParameter(
  [System.Drawing.Imaging.Encoder]::Quality, $quality)

foreach ($file in $files) {
  if (-not (Test-Path $file)) { Write-Output "$file : MISSING"; continue }
  $img = [System.Drawing.Image]::FromFile((Resolve-Path $file))
  $width = $img.Width
  if ($width -le $maxWidth) {
    $img.Dispose()
    Write-Output "$file : already ${width}px wide, skipped"
    continue
  }
  try {
    $scale = $maxWidth / $width
    $bmp = New-Object System.Drawing.Bitmap($maxWidth, [int]($img.Height * $scale))
    $g = [System.Drawing.Graphics]::FromImage($bmp)
    $g.InterpolationMode = [System.Drawing.Drawing2D.InterpolationMode]::HighQualityBicubic
    $g.DrawImage($img, 0, 0, $maxWidth, $bmp.Height)
    $tmp = "$file.tmp.jpg"
    $bmp.Save($tmp, $encoder, $encoderParams)
    $g.Dispose(); $bmp.Dispose()
  } finally {
    $img.Dispose()   # release the original before replacing it on Windows
  }
  $before = (Get-Item $file).Length
  Move-Item -Force $tmp $file
  $after = (Get-Item $file).Length
  Write-Output "$file : ${width}px -> $maxWidth px, $([math]::Round($before/1KB))KB -> $([math]::Round($after/1KB))KB"
}