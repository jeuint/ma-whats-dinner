$root = Split-Path $PSScriptRoot -Parent
$files = @("$root\data-seed.js", "$root\recipes-extra.js", "$root\recipes-batch2.js", "$root\rich-dinners.js")
$catalog = @{}

foreach ($f in $files) {
  $text = Get-Content $f -Raw
  [regex]::Matches($text, '"([^"]+)"\s*:\s*\{[^}]*items:\s*\[((?:[^\]]+|\][^}])*)') | ForEach-Object {
    $key = $_.Groups[1].Value.ToLower()
    $itemsBlock = $_.Groups[2].Value
    $names = [regex]::Matches($itemsBlock, 'name:\s*"([^"]+)"') | ForEach-Object { $_.Groups[1].Value.ToLower() }
    if ($names.Count -gt 0) { $catalog[$key] = $names }
  }
}

function Get-PrimaryProtein($items) {
  $ing = ($items -join ' ')
  if ($ing -match 'chicken wing|drumstick|thigh|breast|tender|shredded chicken|cooked chicken') { return 'chicken' }
  if ($ing -match 'duck') { return 'duck' }
  if ($ing -match 'lamb') { return 'lamb' }
  if ($ing -match 'ground beef') { return 'ground beef' }
  if ($ing -match 'skirt|sirloin|ribeye|flank|strip|cube steak|ny strip|steak|tenderloin|beef') { return 'beef' }
  if ($ing -match 'pork chop|pork shoulder|pork tenderloin|pulled pork|carnitas|pork') { return 'pork' }
  if ($ing -match 'italian sausage|sausage') { return 'sausage' }
  if ($ing -match 'hot dog|frank') { return 'hot dog' }
  if ($ing -match 'shrimp|salmon|fish|tilapia|cod') { return 'fish' }
  if ($ing -match 'pepperoni') { return 'pepperoni' }
  return 'unknown'
}

$proteinFile = Get-Content "$root\protein-boosts.js" -Raw
$boostKeys = [regex]::Matches($proteinFile, '"([^"]+)"\s*:\s*\{') | ForEach-Object { $_.Groups[1].Value.ToLower() } | Where-Object { $_ -ne 'badge' }

$issues = @()
foreach ($entry in [regex]::Matches($proteinFile, '"([^"]+)"\s*:\s*\{[^\}]+extras:\s*\[([^\]]*)\]')) {
  $key = $entry.Groups[1].Value.ToLower()
  $extras = $entry.Groups[0].Value
  if (-not $catalog[$key]) { continue }
  $primary = Get-PrimaryProtein $catalog[$key]
  $extraNames = [regex]::Matches($extras, 'name:\s*"([^"]+)"') | ForEach-Object { $_.Groups[1].Value.ToLower() }
  foreach ($en in $extraNames) {
    $bad = $false
    switch ($primary) {
      'chicken' { if ($en -notmatch 'chicken|egg') { $bad = $true } }
      'ground beef' { if ($en -notmatch 'ground beef|beef') { $bad = $true } }
      'beef' { if ($en -notmatch 'beef|steak|sirloin|skirt|ribeye|flank|strip|cube') { $bad = $true } }
      'pork' { if ($en -notmatch 'pork|chop') { $bad = $true } }
      'sausage' { if ($en -notmatch 'sausage') { $bad = $true } }
      'duck' { if ($en -notmatch 'duck') { $bad = $true } }
      'lamb' { if ($en -notmatch 'lamb') { $bad = $true } }
      'fish' { if ($en -notmatch 'fish|shrimp|salmon') { $bad = $true } }
      'hot dog' { if ($en -notmatch 'hot dog|frank|beef') { $bad = $true } }
    }
    if ($en -match 'cottage cheese|yogurt|cheese|pepperoni|eggs' -and $primary -eq 'chicken' -and $en -notmatch 'chicken') { $bad = $true }
    if ($bad) {
      $issues += [pscustomobject]@{ meal = $key; primary = $primary; extra = $en }
    }
  }
}

# Meals without boost use FALLBACK
$noBoost = $catalog.Keys | Where-Object { $boostKeys -notcontains $_ }
Write-Host "Catalog meals:" $catalog.Count
Write-Host "Protein boost entries:" ($boostKeys | Measure-Object).Count
Write-Host "Meals using FALLBACK (no entry):" $noBoost.Count
Write-Host "ISSUES in boosts:"
$issues | Format-Table -AutoSize