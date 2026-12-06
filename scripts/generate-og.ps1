Add-Type -AssemblyName System.Drawing

$root = Split-Path -Parent $PSScriptRoot
$output = Join-Path $root "public\og-image.png"
$portraitPath = Join-Path $root "public\portrait.jpg"

$width = 1200
$height = 630
$bitmap = New-Object System.Drawing.Bitmap($width, $height)
$graphics = [System.Drawing.Graphics]::FromImage($bitmap)
$graphics.SmoothingMode = [System.Drawing.Drawing2D.SmoothingMode]::AntiAlias
$graphics.TextRenderingHint = [System.Drawing.Text.TextRenderingHint]::AntiAliasGridFit
$graphics.InterpolationMode = [System.Drawing.Drawing2D.InterpolationMode]::HighQualityBicubic

function Brush([string]$hex, [int]$alpha = 255) {
  $colour = [System.Drawing.ColorTranslator]::FromHtml($hex)
  return New-Object System.Drawing.SolidBrush([System.Drawing.Color]::FromArgb($alpha, $colour.R, $colour.G, $colour.B))
}

$navy = Brush "#0d2338"
$gold = Brush "#c5a46b"
$goldSoft = Brush "#e3d1ae"
$cream = Brush "#fbf8f1"
$muted = Brush "#9fb0bd"
$goldFaint = Brush "#c5a46b" 26

$graphics.Clear([System.Drawing.ColorTranslator]::FromHtml("#0d2338"))

$pen = New-Object System.Drawing.Pen([System.Drawing.ColorTranslator]::FromHtml("#c5a46b"), 1)
$graphics.DrawEllipse($pen, 760, -190, 560, 560)
$graphics.DrawEllipse($pen, 830, -120, 420, 420)

$dot = [string][char]0x00B7

$eyebrow = New-Object System.Drawing.Font("Segoe UI", 17, [System.Drawing.FontStyle]::Bold, [System.Drawing.GraphicsUnit]::Pixel)
$graphics.DrawString("ACADEMIC PORTFOLIO  $dot  NASARAWA STATE, NIGERIA", $eyebrow, $gold, 80, 66)

$nameFont = New-Object System.Drawing.Font("Georgia", 60, [System.Drawing.FontStyle]::Regular, [System.Drawing.GraphicsUnit]::Pixel)
$nameItalic = New-Object System.Drawing.Font("Georgia", 60, [System.Drawing.FontStyle]::Italic, [System.Drawing.GraphicsUnit]::Pixel)
$graphics.DrawString("Dr. Gabriel Akwashiki", $nameFont, $cream, 78, 148)
$graphics.DrawString("Andzutsi", $nameItalic, $goldSoft, 78, 224)

$graphics.FillRectangle($gold, 80, 330, 74, 3)

$roleFont = New-Object System.Drawing.Font("Segoe UI", 22, [System.Drawing.FontStyle]::Regular, [System.Drawing.GraphicsUnit]::Pixel)
$graphics.DrawString("Economics Educator   $dot   Academic Researcher   $dot   Author", $roleFont, $muted, 80, 362)

$affilFont = New-Object System.Drawing.Font("Segoe UI", 18, [System.Drawing.FontStyle]::Regular, [System.Drawing.GraphicsUnit]::Pixel)
$graphics.DrawString("Department of Economics  $dot  College of Education, Akwanga", $affilFont, $muted, 80, 430)

$linePen = New-Object System.Drawing.Pen([System.Drawing.Color]::FromArgb(46, 197, 164, 107), 1)
$graphics.DrawLine($linePen, 80, 505, 700, 505)

$footerFont = New-Object System.Drawing.Font("Segoe UI", 15, [System.Drawing.FontStyle]::Regular, [System.Drawing.GraphicsUnit]::Pixel)
$graphics.DrawString("Economics education  $dot  Instructional research  $dot  Human capital", $footerFont, $muted, 80, 526)

$frameX = 800
$frameY = 84
$frameW = 320
$frameH = 400

$framePen = New-Object System.Drawing.Pen([System.Drawing.Color]::FromArgb(120, 197, 164, 107), 1)
$graphics.DrawRectangle($framePen, $frameX - 10, $frameY - 10, $frameW + 20, $frameH + 20)

$portrait = [System.Drawing.Image]::FromFile($portraitPath)
$targetAspect = $frameW / $frameH
$cropWidth = [int]($portrait.Height * $targetAspect)
$cropX = [int](($portrait.Width - $cropWidth) / 2)
$srcRect = New-Object System.Drawing.Rectangle($cropX, 0, $cropWidth, $portrait.Height)
$dstRect = New-Object System.Drawing.Rectangle($frameX, $frameY, $frameW, $frameH)
$graphics.DrawImage($portrait, $dstRect, $srcRect, [System.Drawing.GraphicsUnit]::Pixel)
$portrait.Dispose()

$directory = Split-Path -Parent $output
if (-not (Test-Path $directory)) {
  New-Item -ItemType Directory -Path $directory | Out-Null
}

$bitmap.Save($output, [System.Drawing.Imaging.ImageFormat]::Png)
$graphics.Dispose()
$bitmap.Dispose()

Write-Output "Wrote $output"
