Add-Type -AssemblyName System.Drawing

$root = Split-Path -Parent $PSScriptRoot
$output = Join-Path $root "public\og-image.png"

$width = 1200
$height = 630
$bitmap = New-Object System.Drawing.Bitmap($width, $height)
$graphics = [System.Drawing.Graphics]::FromImage($bitmap)
$graphics.SmoothingMode = [System.Drawing.Drawing2D.SmoothingMode]::AntiAlias
$graphics.TextRenderingHint = [System.Drawing.Text.TextRenderingHint]::AntiAliasGridFit

function Brush([string]$hex, [int]$alpha = 255) {
  $colour = [System.Drawing.ColorTranslator]::FromHtml($hex)
  return New-Object System.Drawing.SolidBrush([System.Drawing.Color]::FromArgb($alpha, $colour.R, $colour.G, $colour.B))
}

$navy = Brush "#0d2338"
$gold = Brush "#c5a46b"
$goldSoft = Brush "#e3d1ae"
$cream = Brush "#fbf8f1"
$muted = Brush "#9fb0bd"
$goldFaint = Brush "#c5a46b" 30

$graphics.Clear([System.Drawing.ColorTranslator]::FromHtml("#0d2338"))

$pen = New-Object System.Drawing.Pen([System.Drawing.ColorTranslator]::FromHtml("#c5a46b"), 1)
$graphics.DrawEllipse($pen, 780, -150, 560, 560)
$graphics.DrawEllipse($pen, 850, -80, 420, 420)

$monogram = New-Object System.Drawing.Font("Georgia", 210, [System.Drawing.FontStyle]::Italic, [System.Drawing.GraphicsUnit]::Pixel)
$graphics.DrawString("GA", $monogram, $goldFaint, 815, 130)

$eyebrow = New-Object System.Drawing.Font("Segoe UI", 17, [System.Drawing.FontStyle]::Bold, [System.Drawing.GraphicsUnit]::Pixel)
$graphics.DrawString("ACADEMIC PORTFOLIO  ·  NASARAWA STATE, NIGERIA", $eyebrow, $gold, 80, 74)

$nameFont = New-Object System.Drawing.Font("Georgia", 76, [System.Drawing.FontStyle]::Regular, [System.Drawing.GraphicsUnit]::Pixel)
$nameItalic = New-Object System.Drawing.Font("Georgia", 76, [System.Drawing.FontStyle]::Italic, [System.Drawing.GraphicsUnit]::Pixel)
$graphics.DrawString("Gabriel Akwashiki", $nameFont, $cream, 76, 170)
$graphics.DrawString("Andzutsi", $nameItalic, $goldSoft, 76, 255)

$graphics.FillRectangle($gold, 80, 372, 74, 3)

$roleFont = New-Object System.Drawing.Font("Segoe UI", 25, [System.Drawing.FontStyle]::Regular, [System.Drawing.GraphicsUnit]::Pixel)
$graphics.DrawString("Economics Educator   ·   Academic Researcher   ·   Author", $roleFont, $muted, 80, 408)

$affilFont = New-Object System.Drawing.Font("Segoe UI", 20, [System.Drawing.FontStyle]::Regular, [System.Drawing.GraphicsUnit]::Pixel)
$graphics.DrawString("Department of Economics  ·  College of Education, Akwanga", $affilFont, $muted, 80, 486)

$linePen = New-Object System.Drawing.Pen([System.Drawing.Color]::FromArgb(46, 197, 164, 107), 1)
$graphics.DrawLine($linePen, 80, 552, 1120, 552)

$footerFont = New-Object System.Drawing.Font("Segoe UI", 16, [System.Drawing.FontStyle]::Regular, [System.Drawing.GraphicsUnit]::Pixel)
$graphics.DrawString("Economics education  ·  Instructional research  ·  Human capital", $footerFont, $muted, 80, 574)

$directory = Split-Path -Parent $output
if (-not (Test-Path $directory)) {
  New-Item -ItemType Directory -Path $directory | Out-Null
}

$bitmap.Save($output, [System.Drawing.Imaging.ImageFormat]::Png)
$graphics.Dispose()
$bitmap.Dispose()

Write-Output "Wrote $output"
