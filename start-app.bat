@echo off
echo ================================================
echo   MERN Project Submission System - Quick Start
echo ================================================
echo.

echo [1/4] Starting MongoDB...
echo Make sure MongoDB is running on your system!
echo.

timeout /t 3 /nobreak >nul

echo [2/4] Starting Backend Server...
start cmd /k "cd backend && npm start"

timeout /t 5 /nobreak >nul

echo [3/4] Starting Frontend Development Server...
start cmd /k "cd frontend && npm start"

timeout /t 3 /nobreak >nul

echo [4/4] Done!
echo.
echo ================================================
echo   Application is starting...
echo ================================================
echo.
echo Backend: http://localhost:5000
echo Frontend: http://localhost:3000
echo.
echo Press any key to exit this window...
pause >nul
