# Audit meal catalog vs recipe metadata and URL health
$root = Split-Path $PSScriptRoot -Parent
$files = @(
  "$root\data-seed.js",
  "$root\recipe-details.js",
  "$root\recipes-extra.js",
  "$root\recipes-batch2.js",
  "$root\rich-dinners.js"
)

$meals = @{}

function Parse-CatalogItems($block) {
  $items = [regex]::Matches($block, 'name:\s*"([^"]+)"') | ForEach-Object { $_.Groups[1].Value.ToLower() }
  return $items
}

foreach ($f in $files) {
  $text = Get-Content $f -Raw
  # catalog blocks: "key": { ... items: [ ... ] }
  [regex]::Matches($text, '"([^"]+)"\s*:\s*\{([^}]*items:\s*\[[^\]]*\][^}]*)\}') | ForEach-Object {
    $key = $_.Groups[1].Value.ToLower()
    $body = $_.Groups[2].Value
    if ($body -notmatch 'items:\s*\[') { return }
    $ing = Parse-CatalogItems $body
    if (-not $meals[$key]) { $meals[$key] = @{ key = $key; files = @(); items = @(); source = ''; sourceUrl = ''; pitch = '' } }
    $meals[$key].items = $ing
    $meals[$key].files += (Split-Path $f -Leaf)
  }
}

foreach ($f in $files) {
  $text = Get-Content $f -Raw
  [regex]::Matches($text, '"([^"]+)"\s*:\s*\{[^}]*(?:pitch|sourceUrl|steps)') | ForEach-Object {
    $key = $_.Groups[1].Value.ToLower()
    if (-not $meals[$key]) { $meals[$key] = @{ key = $key; files = @(); items = @(); source = ''; sourceUrl = ''; pitch = '' } }
    $chunk = $text.Substring($_.Index, [Math]::Min(2500, $text.Length - $_.Index))
    if ($chunk -match 'sourceUrl:\s*"([^"]+)"') { $meals[$key].sourceUrl = $Matches[1] }
    if ($chunk -match 'source:\s*"([^"]+)"') { $meals[$key].source = $Matches[1] }
    if ($chunk -match 'pitch:\s*"([^"]+)"') { $meals[$key].pitch = $Matches[1] }
  }
}

$mismatches = @()
$missingUrl = @()
$badUrls = @()

function Get-ProteinHints($name) {
  $n = $name.ToLower()
  $want = @()
  if ($n -match 'wing') { $want += 'chicken wing' }
  if ($n -match 'chicken|parm|piccata|gyro|tetraz|cord bleu|taquito|fajita.*chicken|chicken') { $want += 'chicken' }
  if ($n -match 'beef|steak|sirloin|ribeye|flank|skirt|carne asada|barbacoa|stroganoff|meatball|burger|enchilada skillet|shepherd|kofta|mongolian|rigatoni|ziti|spaghetti meat|chili cheese') { $want += 'beef' }
  if ($n -match 'pork|carnitas|pork chop|tenderloin|pulled pork|sausage') { $want += 'pork' }
  if ($n -match 'hot dog|chili cheese dog') { $want += 'hot dog|beef frank' }
  return $want | Select-Object -Unique
}

foreach ($m in $meals.Values) {
  if ($m.items.Count -eq 0) { continue }
  $hints = Get-ProteinHints $m.key
  $ing = ($m.items -join ' ')
  foreach ($h in $hints) {
    if ($h -eq 'chicken wing') {
      if ($ing -notmatch 'wing|drumette|thigh' -and $ing -match 'ground beef') {
        $mismatches += [pscustomobject]@{ meal = $m.key; issue = 'wings/chicken dish has ground beef'; items = ($m.items -join ', ') }
      }
    }
    elseif ($h -eq 'chicken') {
      if ($ing -notmatch 'chicken' -and $ing -match 'ground beef|steak|pork') {
        $mismatches += [pscustomobject]@{ meal = $m.key; issue = 'chicken dish missing chicken protein'; items = ($m.items -join ', ') }
      }
    }
    elseif ($h -eq 'beef' -and $m.key -notmatch 'salad') {
      if ($ing -notmatch 'beef|steak|sirloin|ribeye|flank|skirt|ground' -and $ing -match '^chicken') {
        $mismatches += [pscustomobject]@{ meal = $m.key; issue = 'beef dish missing beef'; items = ($m.items -join ', ') }
      }
    }
  }
  if ($ing -match 'shrimp|salmon|tilapia|cod|tuna|fish') {
    $mismatches += [pscustomobject]@{ meal = $m.key; issue = 'contains fish/shrimp (house rule)'; items = ($m.items -join ', ') }
  }
  if ($ing -match '\bonion\b' -and $ing -notmatch 'green onion|onion powder') {
    $mismatches += [pscustomobject]@{ meal = $m.key; issue = 'contains onion (house rule)'; items = ($m.items -join ', ') }
  }
  if ($ing -match 'mushroom') {
    $mismatches += [pscustomobject]@{ meal = $m.key; issue = 'contains mushroom (house rule)'; items = ($m.items -join ', ') }
  }
  if (-not $m.sourceUrl) { $missingUrl += $m.key }
}

Write-Host "MEALS:" $meals.Count
Write-Host "MISSING URL:" $missingUrl.Count
$missingUrl | ForEach-Object { Write-Host "  $_" }
Write-Host "MISMATCHES:" $mismatches.Count
$mismatches | Format-Table -AutoSize

# URL HEAD checks (sample first 20 missing only if any)
$toCheck = $meals.Values | Where-Object { $_.sourceUrl } | Select-Object -First 140
$i = 0
foreach ($m in $toCheck) {
  $i++
  try {
    $r = Invoke-WebRequest -Uri $m.sourceUrl -Method Head -MaximumRedirection 5 -TimeoutSec 15 -UseBasicParsing
    if ($r.StatusCode -ge 400) { $badUrls += [pscustomobject]@{ meal = $m.key; code = $r.StatusCode; url = $m.sourceUrl } }
  } catch {
    try {
      $r = Invoke-WebRequest -Uri $m.sourceUrl -Method Get -MaximumRedirection 5 -TimeoutSec 20 -UseBasicParsing
    } catch {
      $badUrls += [pscustomobject]@{ meal = $m.key; code = 'fail'; url = $m.sourceUrl; err = $_.Exception.Message }
    }
  }
  if ($i % 25 -eq 0) { Write-Host "checked $i urls..." }
}
Write-Host "BAD URLS:" $badUrls.Count
$badUrls | Format-Table -AutoSize