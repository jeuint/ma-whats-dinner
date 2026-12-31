$root = (Resolve-Path (Join-Path $PSScriptRoot "..")).Path
$fixes = Get-Content (Join-Path $root "photo-fixes-v2.json") | ConvertFrom-Json
$extra = @()
if (Test-Path (Join-Path $root "photo-fixes-v2-extra.json")) {
  $extra = Get-Content (Join-Path $root "photo-fixes-v2-extra.json") | ConvertFrom-Json
}
$all = @($fixes) + @($extra)
$path = Join-Path $root "food-photos.js"
$text = Get-Content $path -Raw
$log = @()
foreach ($f in $all) {
  if ($f.old -eq $f.new) { continue }
  $replacement = "`"$($f.dish)`": p($($f.new))"
  $needle = "`"$($f.dish)`": p("
  $idx = $text.IndexOf($needle)
  if ($idx -lt 0) {
    Write-Warning "No key for dish: $($f.dish)"
    continue
  }
  $end = $text.IndexOf(")", $idx + $needle.Length)
  if ($end -lt 0) { continue }
  $text = $text.Substring(0, $idx) + $replacement + $text.Substring($end + 1)
  $log += $f
}
Set-Content -Path $path -Value $text -NoNewline
Write-Host "Applied $($log.Count) photo updates to food-photos.js"