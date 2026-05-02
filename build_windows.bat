@echo off
REM Cover Letter Generator - Build Script for Windows
REM This script creates a standalone Windows executable

echo.
echo ============================================
echo Cover Letter Generator - Build Script
echo ============================================
echo.

REM Check if Python is installed
python --version >nul 2>&1
if errorlevel 1 (
    echo Error: Python is not installed or not in PATH
    echo Please install Python 3.8 or higher from https://www.python.org/
    pause
    exit /b 1
)

echo [1/4] Installing required packages...
pip install python-docx pyinstaller

if errorlevel 1 (
    echo Error: Failed to install packages
    pause
    exit /b 1
)

echo [2/4] Building executable...
pyinstaller --onefile ^
    --windowed ^
    --name "CoverLetterGenerator" ^
    --distpath "./dist" ^
    --buildpath "./build" ^
    --specpath "./" ^
    cover_letter_generator.py

if errorlevel 1 (
    echo Error: PyInstaller failed to create executable
    pause
    exit /b 1
)

echo.
echo [3/4] Build completed successfully!
echo.
echo [4/4] Executable location:
echo %cd%\dist\CoverLetterGenerator.exe
echo.

REM Create shortcuts and cleanup
echo Creating shortcuts...
if exist "dist\CoverLetterGenerator.exe" (
    echo Shortcut can be created manually from dist\CoverLetterGenerator.exe
    echo.
    echo Success! The standalone application is ready to use.
) else (
    echo Error: Executable not found in dist folder
    pause
    exit /b 1
)

echo.
echo You can now:
echo 1. Copy dist\CoverLetterGenerator.exe to any location
echo 2. Create a shortcut on your Desktop
echo 3. Share the executable with others
echo.
pause
