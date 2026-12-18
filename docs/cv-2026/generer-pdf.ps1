<#
.SYNOPSIS
    Generates CV_Clement_Simao.pdf from cv.html with headless Chrome (A4, one page).

.DESCRIPTION
    Prints docs/cv-2026/cv.html to docs/cv-2026/CV_Clement_Simao.pdf using the Chrome
    (or Edge) "print to PDF" engine. Fonts (Outfit, Ovo) come from Google Fonts, so a
    network connection is needed. A log file is written next to the script.

.PARAMETER Sortie
    Output PDF path. Defaults to CV_Clement_Simao.pdf next to this script.

.EXAMPLE
    pwsh -File docs/cv-2026/generer-pdf.ps1
#>
[CmdletBinding()]
param(
    [string]$Sortie = (Join-Path $PSScriptRoot 'CV_Clement_Simao.pdf')
)

$ErrorActionPreference = 'Stop'
$log = Join-Path $PSScriptRoot 'generer-pdf.log'
function Write-Log([string]$msg) {
    $line = '{0}  {1}' -f (Get-Date -Format 'yyyy-MM-dd HH:mm:ss'), $msg
    Add-Content -Path $log -Value $line
    Write-Host $line
}

$candidats = @(
    'C:\Program Files\Google\Chrome\Application\chrome.exe',
    'C:\Program Files (x86)\Microsoft\Edge\Application\msedge.exe'
)
$navigateur = $candidats | Where-Object { Test-Path $_ } | Select-Object -First 1
if (-not $navigateur) { throw 'Neither Chrome nor Edge found.' }

$source = Join-Path $PSScriptRoot 'cv.html'
$url = ([System.Uri](Resolve-Path $source).Path).AbsoluteUri
$profil = Join-Path ([System.IO.Path]::GetTempPath()) ('cv-pdf-' + [guid]::NewGuid())

Write-Log "Browser : $navigateur"
Write-Log "Source  : $url"
& $navigateur --headless=new --disable-gpu --no-first-run "--user-data-dir=$profil" `
    --no-pdf-header-footer --virtual-time-budget=8000 "--print-to-pdf=$Sortie" $url 2>&1 | Out-Null
Remove-Item -Recurse -Force $profil -ErrorAction SilentlyContinue

if (-not (Test-Path $Sortie)) { throw "PDF not produced: $Sortie" }
$taille = [math]::Round((Get-Item $Sortie).Length / 1KB)
Write-Log "PDF     : $Sortie ($taille KB)"
Write-Log 'Done.'
