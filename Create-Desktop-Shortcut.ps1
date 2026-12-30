$Wsh = New-Object -ComObject WScript.Shell
$desktop = [Environment]::GetFolderPath("Desktop")
$lnk = Join-Path $desktop "Ma What's Dinner.lnk"
$target = Join-Path $PSScriptRoot "Launch-MaWhatsDinner.ps1"
$shortcut = $Wsh.CreateShortcut($lnk)
$shortcut.TargetPath = "powershell.exe"
$shortcut.Arguments = "-NoProfile -ExecutionPolicy Bypass -WindowStyle Hidden -File `"$target`""
$shortcut.WorkingDirectory = $PSScriptRoot
$shortcut.IconLocation = Join-Path $PSScriptRoot "icons\icon.svg"
$shortcut.Description = "Ma What's Dinner meal planner"
$shortcut.Save()
Write-Host "Desktop shortcut: $lnk"