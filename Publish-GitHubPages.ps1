$ErrorActionPreference = "Stop"
$root = $PSScriptRoot
$gh = Join-Path $root ".tools\gh\bin\gh.exe"
if (-not (Test-Path $gh)) {
  $gh = (Get-Command gh -ErrorAction SilentlyContinue)?.Source
}
if (-not $gh) { throw "GitHub CLI (gh) not found. Run setup from Cursor or install GitHub.cli." }

& $gh auth status 2>&1 | Out-Null
if ($LASTEXITCODE -ne 0) {
  Write-Host "Log into GitHub first (browser will open):"
  & $gh auth login --hostname github.com --git-protocol https --web --clipboard -s repo -s workflow
}

Set-Location $root
$repoName = "ma-whats-dinner"
$owner = (& $gh api user -q .login).Trim()
Write-Host "GitHub user: $owner"

$remotes = & git remote 2>$null
if ($remotes -notcontains "origin") {
  & $gh repo create $repoName --public --description "Ma What's Dinner — meal planner" --source=. --remote=origin --push
} else {
  & git push -u origin main
}

& $gh api --method PUT "/repos/$owner/$repoName/pages" -f build_type=workflow 2>$null
& $gh workflow run "Deploy GitHub Pages" 2>$null

$pageUrl = "https://$owner.github.io/$repoName/"
Write-Host ""
Write-Host "Site (live in 1–3 minutes after Actions finishes):"
Write-Host $pageUrl
Write-Host "Repo: https://github.com/$owner/$repoName"
Write-Host "Actions: https://github.com/$owner/$repoName/actions"