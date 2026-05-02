# Cover Letter Generator - PowerShell Build Script
# Right-click and select "Run with PowerShell"

Write-Host "════════════════════════════════════════════════════" -ForegroundColor Cyan
Write-Host "   Cover Letter Generator - Build Script" -ForegroundColor Cyan
Write-Host "════════════════════════════════════════════════════" -ForegroundColor Cyan
Write-Host ""

# Check if Python is installed
Write-Host "[1/4] Checking Python installation..." -ForegroundColor Yellow
python --version 2>$null
if ($LASTEXITCODE -ne 0) {
    Write-Host "ERROR: Python is not installed or not in PATH" -ForegroundColor Red
    Write-Host "Please install Python 3.8+ from https://www.python.org/" -ForegroundColor Red
    Write-Host "Make sure to check 'Add Python to PATH' during installation" -ForegroundColor Red
    Read-Host "Press Enter to exit"
    exit
}

# Install required packages
Write-Host "[2/4] Installing required packages..." -ForegroundColor Yellow
pip install python-docx pyinstaller
if ($LASTEXITCODE -ne 0) {
    Write-Host "ERROR: Failed to install packages" -ForegroundColor Red
    Read-Host "Press Enter to exit"
    exit
}

# Build executable
Write-Host "[3/4] Building executable (this may take 2-5 minutes)..." -ForegroundColor Yellow
pyinstaller --onefile --windowed --name "CoverLetterGenerator" cover_letter_generator.py
if ($LASTEXITCODE -ne 0) {
    Write-Host "ERROR: PyInstaller failed to create executable" -ForegroundColor Red
    Read-Host "Press Enter to exit"
    exit
}

# Verify and complete
Write-Host ""
Write-Host "[4/4] Build completed successfully!" -ForegroundColor Green
Write-Host ""

if (Test-Path "dist\CoverLetterGenerator.exe") {
    Write-Host "✓ Executable location:" -ForegroundColor Green
    Write-Host "  $pwd\dist\CoverLetterGenerator.exe" -ForegroundColor Cyan
    Write-Host ""
    Write-Host "Next steps:" -ForegroundColor Yellow
    Write-Host "1. Find CoverLetterGenerator.exe in the 'dist' folder" -ForegroundColor White
    Write-Host "2. Copy it to Desktop or Documents" -ForegroundColor White
    Write-Host "3. Double-click to run the application" -ForegroundColor White
    Write-Host "4. Make sure template file is in the same folder" -ForegroundColor White
    Write-Host ""
    Write-Host "You can now delete the 'build' folder to save space." -ForegroundColor Yellow
} else {
    Write-Host "ERROR: Executable not found in dist folder" -ForegroundColor Red
}

Read-Host "Press Enter to exit"
