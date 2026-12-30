# One unique Pexels photo ID per dish — remote CDN only
$ErrorActionPreference = "Stop"

function Test-PexelsId([int]$id) {
  $u = "https://images.pexels.com/photos/$id/pexels-photo-$id.jpeg?auto=compress&cs=tinysrgb&w=800&h=600&fit=crop"
  try {
    Invoke-WebRequest -Uri $u -Method Head -UseBasicParsing -TimeoutSec 20 | Out-Null
    return $true
  } catch { return $false }
}

# key -> unique pexels photo id (edit dish-photos-ids.json to tune)
$idsPath = Join-Path $PSScriptRoot "dish-photos-ids.json"
if (-not (Test-Path $idsPath)) { throw "Missing $idsPath" }
$map = Get-Content $idsPath -Raw | ConvertFrom-Json

$dup = $map.PSObject.Properties | Group-Object Value | Where-Object { $_.Count -gt 1 }
if ($dup) {
  $names = ($dup | ForEach-Object { "$($_.Name):$($_.Group.Name -join ',')" }) -join "; "
  throw "Duplicate Pexels IDs found: $names"
}

$sb = New-Object System.Text.StringBuilder
[void]$sb.AppendLine("/* 87/87 unique Pexels URLs — nothing saved locally */")
[void]$sb.AppendLine("(function () {")
[void]$sb.AppendLine('  const p = (id) =>')
[void]$sb.AppendLine('    `https://images.pexels.com/photos/${id}/pexels-photo-${id}.jpeg?auto=compress&cs=tinysrgb&w=800&h=600&fit=crop`;')
[void]$sb.AppendLine("  const PHOTOS = {")

$fail = 0
foreach ($prop in $map.PSObject.Properties) {
  $id = [int]$prop.Value
  if (-not (Test-PexelsId $id)) {
    Write-Warning "FAIL URL: $($prop.Name) -> $id"
    $fail++
  }
  [void]$sb.AppendLine("    `"$($prop.Name)`": p($id),")
}

if ($fail -gt 0) { throw "$fail photo URLs failed verification" }

[void]$sb.AppendLine("  };")
[void]$sb.AppendLine("  PHOTOS._default = p($([int]$map.PSObject.Properties[0].Value));")
[void]$sb.AppendLine(@"
  window.MEALBOX_PHOTOS = PHOTOS;
  window.mealPhotoUrl = function mealPhotoUrl(key) {
    if (!key) return PHOTOS._default;
    const k = key.toLowerCase();
    if (PHOTOS[k]) return PHOTOS[k];
    for (const [name, url] of Object.entries(PHOTOS)) {
      if (name.startsWith("_")) continue;
      if (k.includes(name) || name.includes(k)) return url;
    }
    return PHOTOS._default;
  };
  const patch = (obj) => {
    if (!obj) return;
    Object.keys(PHOTOS).forEach((name) => {
      if (name.startsWith("_")) return;
      if (obj[name]) obj[name].image = PHOTOS[name];
    });
  };
  patch(window.MEALBOX_SEED && window.MEALBOX_SEED.mealCatalog);
  patch(window.MEALBOX_RICH);
})();
"@)

$out = Join-Path $PSScriptRoot "food-photos.js"
[System.IO.File]::WriteAllText($out, $sb.ToString())
Write-Host "OK: $($map.PSObject.Properties.Count) unique dishes -> $out"