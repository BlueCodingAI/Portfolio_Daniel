# Rebuilds the downloadable resume from resume.html using Microsoft Edge (or Chrome) in headless mode.
#   assets/resume/Daniel-Johnson-Resume.pdf   the PDF the website offers for download
#   assets/resume/resume-preview.png          the preview image shown on the website
# Run from anywhere:  powershell -ExecutionPolicy Bypass -File scripts\build-resume.ps1

$ErrorActionPreference = 'Stop'
$root = Split-Path -Parent $PSScriptRoot
$browser = @(
  "${env:ProgramFiles(x86)}\Microsoft\Edge\Application\msedge.exe",
  "$env:ProgramFiles\Microsoft\Edge\Application\msedge.exe",
  "$env:ProgramFiles\Google\Chrome\Application\chrome.exe"
) | Where-Object { Test-Path $_ } | Select-Object -First 1
if (-not $browser) { throw 'Microsoft Edge or Google Chrome is required.' }

$src = 'file:///' + ((Join-Path $root 'resume.html') -replace '\\', '/')
$outDir = Join-Path $root 'assets\resume'
New-Item -ItemType Directory -Force $outDir | Out-Null
$pdf = Join-Path $outDir 'Daniel-Johnson-Resume.pdf'
$png = Join-Path $outDir 'resume-preview.png'
$profile = Join-Path $env:TEMP 'dj-resume-build-profile'

$common = @('--headless=new', '--disable-gpu', '--hide-scrollbars', "--user-data-dir=`"$profile`"", '--virtual-time-budget=4000')
Start-Process -FilePath $browser -Wait -WindowStyle Hidden -ArgumentList ($common + @('--no-pdf-header-footer', "--print-to-pdf=`"$pdf`"", "`"$src`""))
Start-Process -FilePath $browser -Wait -WindowStyle Hidden -ArgumentList ($common + @('--window-size=816,1056', '--force-device-scale-factor=1.25', "--screenshot=`"$png`"", "`"$src`?preview`""))

Write-Host "PDF:     $pdf"
Write-Host "Preview: $png"
