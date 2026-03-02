@echo off
echo ========================================
echo   House Deploy Script
echo   Server: 81.71.65.207
echo   User: lizhenhua
echo   Password: lzh123456
echo ========================================
echo.
echo You need to enter password 2 times.
echo.
pause

echo.
echo [1/3] Packing files locally...
cd /d "%~dp0.."
if exist deploy\house_pkg rd /s /q deploy\house_pkg
mkdir deploy\house_pkg\build 2>nul
mkdir deploy\house_pkg\server\routes 2>nul
mkdir deploy\house_pkg\server\middleware 2>nul
xcopy /s /e /q build deploy\house_pkg\build\
copy server\package.json deploy\house_pkg\server\ >nul
copy server\index.js deploy\house_pkg\server\ >nul
copy server\config.js deploy\house_pkg\server\ >nul
copy server\db.js deploy\house_pkg\server\ >nul
copy server\seed.js deploy\house_pkg\server\ >nul
xcopy /s /e /q server\routes deploy\house_pkg\server\routes\
xcopy /s /e /q server\middleware deploy\house_pkg\server\middleware\
copy deploy\setup.sh deploy\house_pkg\ >nul
cd deploy
powershell -Command "Compress-Archive -Path 'house_pkg\*' -DestinationPath 'house.zip' -Force"
rd /s /q house_pkg
echo Pack done: house.zip
cd /d "%~dp0"

echo.
echo [2/3] Upload to server (enter password)...
scp "%~dp0house.zip" lizhenhua@81.71.65.207:/home/lizhenhua/

echo.
echo [3/3] SSH deploy (enter password)...
ssh lizhenhua@81.71.65.207 "cd /home/lizhenhua && rm -rf house && mkdir house && cd house && unzip -o ../house.zip && rm -f ../house.zip && chmod +x setup.sh && bash setup.sh"

echo.
echo ========================================
echo   Done! Visit: http://81.71.65.207
echo ========================================
pause
