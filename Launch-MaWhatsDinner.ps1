$ErrorActionPreference = "SilentlyContinue"
$root = $PSScriptRoot
$port = 8766
$url = "http://127.0.0.1:$port/"

$listening = Get-NetTCPConnection -LocalPort $port -State Listen -ErrorAction SilentlyContinue
if (-not $listening) {
  Start-Process powershell -ArgumentList @(
    "-NoProfile", "-ExecutionPolicy", "Bypass",
    "-File", (Join-Path $root "StaticServer.ps1")
  ) -WindowStyle Minimized
  Start-Sleep -Seconds 2
}

$edgePaths = @(
  "${env:ProgramFiles}\Microsoft\Edge\Application\msedge.exe",
  "${env:ProgramFiles(x86)}\Microsoft\Edge\Application\msedge.exe",
  "${env:ProgramFiles}\Google\Chrome\Application\chrome.exe"
)

foreach ($browser in $edgePaths) {
  if (Test-Path $browser) {
    Start-Process -FilePath $browser -ArgumentList "--app=$url"
    exit 0
  }
}

Start-Process $url