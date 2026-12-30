$root = $PSScriptRoot
$extra = Get-Content (Join-Path $root "recipes-extra.js") -Raw
$seed = Get-Content (Join-Path $root "data-seed.js") -Raw
$rich = Get-Content (Join-Path $root "rich-dinners.js") -Raw
$photos = Get-Content (Join-Path $root "food-photos.js") -Raw

function Get-Images($text) {
  $m = [regex]::Matches($text, '"([^"]+)":\s*\{[^}]*?image:\s*"([^"]+)"')
  $h = @{}
  foreach ($x in $m) { if (-not $h[$x.Groups[1].Value]) { $h[$x.Groups[1].Value] = $x.Groups[2].Value } }
  $h
}

$oldExtra = Get-Images $extra
$oldSeed = Get-Images $seed
$oldRich = Get-Images $rich
$newMap = [regex]::Matches($photos, '"([^"]+)":\s*q\("([^"]+)"\)')
$new = @{}
foreach ($x in $newMap) {
  if ($x.Groups[1].Value -eq "_default") { continue }
  $new[$x.Groups[1].Value] = "https://images.unsplash.com/$($x.Groups[2].Value)?w=600&q=80"
}

$lines = @("# Recipe image audit", "", "Generated $(Get-Date -Format 'yyyy-MM-dd HH:mm').", "", "| Dish | Old photo ID | New photo ID |", "| --- | --- | --- |")
$all = ($oldSeed.Keys + $oldExtra.Keys + $oldRich.Keys + $new.Keys | Sort-Object -Unique)
foreach ($dish in $all) {
  $old = $oldExtra[$dish]; if (-not $old) { $old = $oldSeed[$dish] }; if (-not $old) { $old = $oldRich[$dish] }
  $n = $new[$dish]
  if (-not $n) { continue }
  $oid = if ($old) { ($old -replace '.*photo-','photo-') -replace '\?.*','' } else { "(none)" }
  $nid = ($n -replace '.*photo-','photo-') -replace '\?.*',''
  if ($oid -ne $nid) {
    $lines += "| $dish | $oid | $nid |"
  }
}
$out = Join-Path $root "IMAGE-AUDIT.md"
$lines | Set-Content $out -Encoding utf8
Write-Host "Wrote $($lines.Count - 6) changes to $out"