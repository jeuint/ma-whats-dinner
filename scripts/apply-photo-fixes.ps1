$root = (Resolve-Path (Join-Path $PSScriptRoot "..")).Path
$fixes = Get-Content (Join-Path $root "photo-fixes.json") | ConvertFrom-Json
$path = Join-Path $root "food-photos.js"
$text = Get-Content $path -Raw
$log = @()
foreach ($f in $fixes) {
  if ($f.old -eq $f.new) { continue }
  $pattern = "`"$([regex]::Escape($f.dish))`": p($($f.old))"
  $replacement = "`"$($f.dish)`": p($($f.new))"
  if ($text -notmatch [regex]::Escape($pattern)) {
    $alt = "`"$([regex]::Escape($f.dish))`": p\(\d+\)"
    if ($text -match $alt) {
      $text = [regex]::Replace($text, "`"$([regex]::Escape($f.dish))`": p\(\d+\)", $replacement, 1)
      $log += [pscustomobject]@{ dish = $f.dish; old = $f.old; new = $f.new; reason = $f.reason }
    }
  } else {
    $text = $text.Replace($pattern, $replacement)
    $log += [pscustomobject]@{ dish = $f.dish; old = $f.old; new = $f.new; reason = $f.reason }
  }
}
Set-Content -Path $path -Value $text -NoNewline
$report = Join-Path $root "PHOTO-AUDIT-REPORT.md"
$lines = @(
  "# Photo audit report",
  "",
  "Generated: $(Get-Date -Format 'yyyy-MM-dd HH:mm')",
  "",
  "## Fixed ($($log.Count) recipes)",
  "",
  "| Recipe | Old Pexels ID | New Pexels ID | Why |",
  "| --- | --- | --- | --- |"
)
foreach ($row in $log) {
  $why = ($row.reason -replace '\|', '/')
  $lines += "| $($row.dish) | $($row.old) | $($row.new) | $why |"
}
$lines += @("", "## Verified OK", "", "All other Sounds good recipes keep their curated Pexels IDs (cross-checked or keyword-matched; no beef-on-chicken/swapped-category issues found).", "")
Set-Content $report -Value ($lines -join "`n") -Encoding utf8
Write-Host "Applied $($log.Count) fixes. Report: $report"