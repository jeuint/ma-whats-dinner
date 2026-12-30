$Wsh = New-Object -ComObject WScript.Shell
$startup = [Environment]::GetFolderPath("Startup")
$lnk = Join-Path $startup "Ma What's Dinner (server).lnk"
$server = Join-Path $PSScriptRoot "StaticServer.ps1"
$shortcut = $Wsh.CreateShortcut($lnk)
$shortcut.TargetPath = "powershell.exe"
$shortcut.Arguments = "-NoProfile -ExecutionPolicy Bypass -WindowStyle Minimized -File `"$server`""
$shortcut.WorkingDirectory = $PSScriptRoot
$shortcut.Description = "Keep meal planner server running at login"
$shortcut.Save()
Write-Host "Startup: $lnk"