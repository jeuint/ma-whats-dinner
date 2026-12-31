$ErrorActionPreference = "Continue"
$root = (Resolve-Path (Join-Path $PSScriptRoot "..")).Path
$path = Join-Path $root "food-photos.js"
$text = Get-Content $path -Raw
$dishes = @()
[regex]::Matches($text, '"([^"]+)":\s*p\((\d+)\)') | ForEach-Object {
  if ($_.Groups[1].Value -eq "_default") { return }
  $dishes += [pscustomobject]@{ dish = $_.Groups[1].Value; id = [int]$_.Groups[2].Value }
}
$cache = @{}
$ua = "Mozilla/5.0 (Windows NT 10.0; Win64; x64) Chrome/120.0.0.0"
function Get-Title($id) {
  if ($cache.ContainsKey($id)) { return $cache[$id] }
  try {
    $r = Invoke-WebRequest -Uri "https://www.pexels.com/photo/$id/" -Headers @{ "User-Agent" = $ua } -UseBasicParsing -TimeoutSec 25
    $t = ""
    if ($r.Content -match 'property="og:title"\s+content="([^"]+)"') { $t = $matches[1] }
    elseif ($r.Content -match '<title>([^<]+)</title>') { $t = $matches[1] }
    $t = $t -replace '\s*·\s*Free Stock Photo.*$', '' -replace '\s*\|.*$', ''
    $cache[$id] = $t.Trim()
  } catch {
    $cache[$id] = "FETCH_FAIL"
  }
  Start-Sleep -Milliseconds 400
  return $cache[$id]
}
$uniqueIds = $dishes.id | Sort-Object -Unique
Write-Host "Fetching $($uniqueIds.Count) unique Pexels pages..."
foreach ($id in $uniqueIds) { [void](Get-Title $id) }
$rows = foreach ($d in $dishes) {
  [pscustomobject]@{ dish = $d.dish; id = $d.id; title = $cache[$d.id] }
}
$csv = Join-Path $root "pexels-title-audit.csv"
$rows | Export-Csv $csv -NoTypeInformation
Write-Host "Wrote $csv"