# Renders the images in src/ to play/, itch/ and web/, with headless Edge: nothing shows on screen.
# Needs Windows (Edge, and the Bahnschrift font that comes with it).
# The header is a photo-like picture, so it is saved as JPEG at quality 98: as PNG it is over Play Console's 2 MB
# limit, and lower qualities show blocks in its dark parts.
$ErrorActionPreference = 'Stop'
Add-Type -AssemblyName System.Drawing
$edge = "${env:ProgramFiles(x86)}\Microsoft\Edge\Application\msedge.exe"
$root = $PSScriptRoot
$images = @(
    @{ Source = 'icon.html';   Out = 'play\developer-icon-512.png';     Width = 512;  Height = 512 },
    @{ Source = 'header.html'; Out = 'play\header-image-4096x2304.jpg'; Width = 4096; Height = 2304 },
    @{ Source = 'itch-background.html'; Out = 'itch\background.jpg'; Width = 2048; Height = 1152 },
    @{ Source = 'itch-banner.html';     Out = 'itch\banner.png';     Width = 960;  Height = 200 },
    @{ Source = 'web-logo.html';        Out = 'web\loading-logo.png'; Width = 560;  Height = 200 }
)
$jpeg = [Drawing.Imaging.ImageCodecInfo]::GetImageEncoders() | Where-Object { $_.MimeType -eq 'image/jpeg' }
$quality = New-Object Drawing.Imaging.EncoderParameters 1
$quality.Param[0] = New-Object Drawing.Imaging.EncoderParameter ([Drawing.Imaging.Encoder]::Quality), 98L
foreach ($image in $images) {
    $source = ([Uri](Join-Path $root "src\$($image.Source)")).AbsoluteUri
    $out = Join-Path $root $image.Out
    $userData = Join-Path ([IO.Path]::GetTempPath()) "damsoft-render-$PID"
    # Edge only writes PNG screenshots: a JPEG is converted from a PNG next to the Edge profile
    $shot = if ($out.EndsWith('.jpg')) { "$userData.png" } else { $out }
    $arguments = @(
        '--headless=new', '--disable-gpu', '--hide-scrollbars', '--force-device-scale-factor=1',
        '--default-background-color=00000000',  # for the images that are transparent
        "--user-data-dir=`"$userData`"", "--window-size=$($image.Width),$($image.Height)", "--screenshot=`"$shot`"", $source
    )
    Start-Process -FilePath $edge -ArgumentList $arguments -Wait -WindowStyle Hidden
    if ($userData -like '*damsoft-render-*') { Remove-Item -Recurse -Force $userData -ErrorAction SilentlyContinue }
    $png = [Drawing.Image]::FromFile($shot)
    if ($shot -ne $out) { $png.Save($out, $jpeg, $quality) }
    "{0}: {1}x{2}, {3:N0} KB" -f $image.Out, $png.Width, $png.Height, ((Get-Item $out).Length / 1KB)
    $png.Dispose()
    if ($shot -ne $out -and $shot -like '*damsoft-render-*.png') { Remove-Item -Force $shot }
    if ((Get-Item $out).Length -gt 2MB) { throw "$($image.Out) is over Play Console's 2 MB limit" }
}
