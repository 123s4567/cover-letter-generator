@echo off
REM Cover Letter Generator - Build Script (NO EXTERNAL DEPENDENCIES)
REM Uses only Python built-in libraries
REM Simply runs the Python script with PyInstaller

echo.
echo ============================================
echo Cover Letter Generator - Build Script
echo (Standalone - No pip Installation!)
echo ============================================
echo.

REM Check if Python is installed
python --version >nul 2>&1
if errorlevel 1 (
    echo ERROR: Python is not installed or not in PATH
    echo.
    echo Solution: Check that Python is installed and in your PATH
    echo.
    pause
    exit /b 1
)

echo [OK] Python is installed
python --version
echo.

REM Check if PyInstaller is available
echo [1/2] Checking for PyInstaller...
python -c "import PyInstaller" >nul 2>&1
if errorlevel 1 (
    echo [!] PyInstaller not found
    echo [*] Installing PyInstaller locally...
    python -m pip install --user PyInstaller
    if errorlevel 1 (
        echo ERROR: Failed to install PyInstaller
        pause
        exit /b 1
    )
)

echo [OK] PyInstaller is available
echo.

REM Build the executable
echo [2/2] Building standalone executable...
echo (This may take 2-3 minutes)
echo.

python -m PyInstaller --onefile ^
    --windowed ^
    --name "CoverLetterGenerator" ^
    --distpath "./dist" ^
    --buildpath "./build" ^
    --specpath "./" ^
    cover_letter_generator_standalone.py

if errorlevel 1 (
    echo.
    echo ERROR: Build failed
    echo.
    pause
    exit /b 1
)

echo.
echo [SUCCESS] Build completed!
echo.

REM Check if executable was created
if exist "dist\CoverLetterGenerator.exe" (
    echo ============================================
    echo Executable Location:
    echo %cd%\dist\CoverLetterGenerator.exe
    echo ============================================
    echo.
    echo NEXT STEPS:
    echo.
    echo 1. Find the "dist" folder
    echo 2. Copy CoverLetterGenerator.exe to Desktop or Documents
    echo 3. Double-click CoverLetterGenerator.exe to run
    echo 4. Select the template file when prompted
    echo 5. Generate your cover letters!
    echo.
    echo OPTIONAL CLEANUP:
    echo You can delete the "build" folder to save space
    echo.
) else (
    echo ERROR: Executable not found in dist folder
    echo Something went wrong during the build
    echo.
)

pause
