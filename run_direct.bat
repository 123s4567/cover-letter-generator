@echo off
REM Cover Letter Generator - Direct Run Script
REM No compilation needed! Runs Python script directly

echo.
echo ==========================================
echo Cover Letter Generator - Direct Run
echo ==========================================
echo.
echo Starting application...
echo.

REM Run the standalone Python script directly
python cover_letter_generator_standalone.py

if errorlevel 1 (
    echo.
    echo ERROR: Failed to run the application
    echo.
    echo Make sure you have:
    echo 1. Python installed and in PATH
    echo 2. cover_letter_generator_standalone.py in the same folder
    echo.
    pause
    exit /b 1
)
