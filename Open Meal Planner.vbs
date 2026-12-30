Set sh = CreateObject("WScript.Shell")
folder = CreateObject("Scripting.FileSystemObject").GetParentFolderName(WScript.ScriptFullName)
html = folder & "\index.html"
sh.Run """" & html & """", 1, False