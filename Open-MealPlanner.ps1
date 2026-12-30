$dir = Split-Path -Parent $MyInvocation.MyCommand.Path
$html = Join-Path $dir "index.html"
if (-not (Test-Path $html)) {
  Write-Host "Missing: $html"
  Read-Host "Press Enter"
  exit 1
}

$edgePaths = @(
  "${env:ProgramFiles}\Microsoft\Edge\Application\msedge.exe",
  "${env:ProgramFiles(x86)}\Microsoft\Edge\Application\msedge.exe",
  "${env:ProgramFiles}\Google\Chrome\Application\chrome.exe"
)

$uri = "file:///" + ($html -replace '\\', '/')
foreach ($browser in $edgePaths) {
  if (Test-Path $browser) {
    Start-Process -FilePath $browser -ArgumentList $uri
    exit 0
  }
}

Start-Process $html