$ws = New-Object -ComObject WScript.Shell
$desktop = [Environment]::GetFolderPath('Desktop')
$name = "\u591c\u7a7a\u306e\u4ea4\u901a\u8cbb\u8a08\u7b97.lnk"
$sc = $ws.CreateShortcut($desktop + $name)
$sc.TargetPath = "C:\Users\kurak\Downloads\yozora-fare-checker\start.bat"
$sc.WorkingDirectory = "C:\Users\kurak\Downloads\yozora-fare-checker"
$sc.WindowStyle = 7
$sc.Save()
Write-Output "Shortcut created"
