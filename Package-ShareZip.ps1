$ErrorActionPreference = "Stop"
$root = $PSScriptRoot
$desktop = [Environment]::GetFolderPath("Desktop")
$zipPath = Join-Path $desktop "Ma-Whats-Dinner-share.zip"
$staging = Join-Path $env:TEMP "Ma-Whats-Dinner-share"

if (Test-Path $staging) { Remove-Item $staging -Recurse -Force }
New-Item -ItemType Directory -Path $staging | Out-Null

$include = @(
  "index.html", "styles.css", "app.js", "data-seed.js", "recipe-details.js", "recipes-extra.js", "rich-dinners.js", "food-photos.js", "protein-boosts.js",
  "sw.js", "manifest.webmanifest", "README.md", "SEND-TO-A-FRIEND.txt",
  "START MEAL PLANNER.bat", "Start-MealPlanner.bat", "StaticServer.ps1",
  "Open Meal Planner.vbs", "Open-MealPlanner.ps1", "icons"
)

foreach ($name in $include) {
  $src = Join-Path $root $name
  if (Test-Path $src) {
    Copy-Item -Path $src -Destination (Join-Path $staging $name) -Recurse -Force
  }
}

if (Test-Path $zipPath) { Remove-Item $zipPath -Force }
Compress-Archive -Path (Join-Path $staging "*") -DestinationPath $zipPath -CompressionLevel Optimal
Remove-Item $staging -Recurse -Force

Write-Host "Created: $zipPath"
Write-Host "Also read: $root\SEND-TO-A-FRIEND.txt"