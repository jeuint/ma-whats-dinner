$ErrorActionPreference = "Stop"
$root = (Resolve-Path (Join-Path $PSScriptRoot "..")).Path
$text = Get-Content (Join-Path $root "food-photos.js") -Raw
$dishes = @()
[regex]::Matches($text, '"([^"]+)":\s*p\((\d+)\)') | ForEach-Object {
  if ($_.Groups[1].Value -eq "_default") { return }
  $dishes += [pscustomobject]@{ dish = $_.Groups[1].Value; id = [int]$_.Groups[2].Value }
}
$ua = "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/121.0.0.0 Safari/537.36"
$cache = @{}
function Get-Meta($id) {
  if ($cache.ContainsKey($id)) { return $cache[$id] }
  $meta = @{ title = ""; desc = ""; fail = $false }
  try {
    $r = Invoke-WebRequest -Uri "https://www.pexels.com/photo/$id/" -Headers @{ "User-Agent" = $ua; "Accept-Language" = "en-US,en;q=0.9" } -UseBasicParsing -TimeoutSec 30
    $html = $r.Content
    if ($html -match 'property="og:title"\s+content="([^"]+)"') { $meta.title = $matches[1] -replace '\s*·\s*Free Stock Photo.*$','' -replace '\s*\|.*$','' }
    if ($html -match 'property="og:description"\s+content="([^"]+)"') { $meta.desc = $matches[1] }
    if (-not $meta.desc -and $html -match '# ([^<]+)</p>') { $meta.desc = $matches[1] }
  } catch { $meta.fail = $true }
  $cache[$id] = $meta
  Start-Sleep -Milliseconds 500
  return $meta
}
$unique = $dishes.id | Sort-Object -Unique
Write-Host "Fetching $($unique.Count) photos..."
$null = $unique | ForEach-Object { Get-Meta $_ }
$out = foreach ($d in $dishes) {
  $m = $cache[$d.id]
  [pscustomobject]@{
    dish = $d.dish
    id = $d.id
    title = $m.title
    description = $m.desc
    fetch_ok = -not $m.fail
  }
}
$csv = Join-Path $root "pexels-verified-meta.csv"
$out | Export-Csv $csv -NoTypeInformation -Encoding utf8
Write-Host "Wrote $csv ($($out.Count) rows)"