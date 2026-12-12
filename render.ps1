# Renders the images in src/ to PNG in play/, with headless Edge: nothing shows on screen.
# Needs Windows (Edge, and the Bahnschrift font that comes with it).
$ErrorActionPreference = 'Stop'
Add-Type -AssemblyName System.Drawing
$edge = "${env:ProgramFiles(x86)}\Microsoft\Edge\Application\msedge.exe"
$root = $PSScriptRoot
$images = @(
    @{ Source = 'icon.html';   Out = 'developer-icon-512.png';     Width = 512;  Height = 512 },
    @{ Source = 'header.html'; Out = 'header-image-4096x2304.png'; Width = 4096; Height = 2304 }
)
foreach ($image in $images) {
    $source = ([Uri](Join-Path $root "src\$($image.Source)")).AbsoluteUri
    $out = Join-Path $root "play\$($image.Out)"
    $userData = Join-Path ([IO.Path]::GetTempPath()) "damsoft-render-$PID"
    $arguments = @(
        '--headless=new', '--disable-gpu', '--hide-scrollbars', '--force-device-scale-factor=1',
        "--user-data-dir=`"$userData`"", "--window-size=$($image.Width),$($image.Height)", "--screenshot=`"$out`"", $source
    )
    Start-Process -FilePath $edge -ArgumentList $arguments -Wait -WindowStyle Hidden
    Remove-Item -Recurse -Force $userData -ErrorAction SilentlyContinue
    $png = [Drawing.Image]::FromFile($out)
    "{0}: {1}x{2}" -f $image.Out, $png.Width, $png.Height
    $png.Dispose()
}
