$ProgressPreference = 'SilentlyContinue'
$dir = 'C:\Users\yulma\BlueforgeProjects\블루포지_메인화면'
Set-Location $dir
Invoke-WebRequest -Uri 'https://nodejs.org/dist/v22.14.0/node-v22.14.0-win-x64.zip' -OutFile 'node.zip'
Expand-Archive -Path 'node.zip' -DestinationPath '.' -Force
Remove-Item 'node.zip'
Write-Host 'Done'
