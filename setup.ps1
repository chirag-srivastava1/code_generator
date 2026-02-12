

Write-Host ""
Write-Host "==========================================" -ForegroundColor Cyan
Write-Host "  ⚡ Ryze AI UI Generator Pro Setup" -ForegroundColor Yellow
Write-Host "   100% FREE with Groq API" -ForegroundColor Green
Write-Host "==========================================" -ForegroundColor Cyan
Write-Host ""

# Check Node.js
Write-Host "Checking Node.js installation..." -ForegroundColor Green
$nodeVersion = node --version 2>$null
if ($LASTEXITCODE -ne 0) {
    Write-Host "❌ Node.js is not installed!" -ForegroundColor Red
    Write-Host ""
    Write-Host "Please install Node.js 18+ from: https://nodejs.org/" -ForegroundColor Yellow
    Write-Host ""
    Read-Host "Press Enter to exit"
    exit 1
}

Write-Host "✅ Node.js version: $nodeVersion" -ForegroundColor Green
Write-Host ""

# Check npm
Write-Host "Checking npm installation..." -ForegroundColor Green
$npmVersion = npm --version 2>$null
if ($LASTEXITCODE -ne 0) {
    Write-Host "❌ npm is not installed!" -ForegroundColor Red
    Write-Host ""
    Read-Host "Press Enter to exit"
    exit 1
}

Write-Host "✅ npm version: $npmVersion" -ForegroundColor Green
Write-Host ""

# Install dependencies
if (Test-Path "node_modules") {
    Write-Host "📦 Dependencies already installed" -ForegroundColor Green
    $reinstall = Read-Host "Reinstall? (y/N)"
    
    if ($reinstall -eq "y" -or $reinstall -eq "Y") {
        Write-Host ""
        Write-Host "Removing old dependencies..." -ForegroundColor Yellow
        Remove-Item -Recurse -Force node_modules
        
        Write-Host "Installing dependencies..." -ForegroundColor Yellow
        npm install
        
        if ($LASTEXITCODE -ne 0) {
            Write-Host ""
            Write-Host "❌ Failed to install dependencies" -ForegroundColor Red
            Read-Host "Press Enter to exit"
            exit 1
        }
    }
} else {
    Write-Host "📦 Installing dependencies..." -ForegroundColor Yellow
    Write-Host "This may take a few minutes..." -ForegroundColor Yellow
    Write-Host ""
    
    npm install
    
    if ($LASTEXITCODE -ne 0) {
        Write-Host ""
        Write-Host "❌ Failed to install dependencies" -ForegroundColor Red
        Read-Host "Press Enter to exit"
        exit 1
    }
}

Write-Host ""
Write-Host "✅ All dependencies installed!" -ForegroundColor Green
Write-Host ""

# Display instructions
Write-Host "==========================================" -ForegroundColor Cyan
Write-Host "  🚀 Starting Development Server" -ForegroundColor Yellow
Write-Host "==========================================" -ForegroundColor Cyan
Write-Host ""
Write-Host "The app will open at: http://localhost:3000" -ForegroundColor Green
Write-Host ""
Write-Host "🔑 Get your FREE Groq API key:" -ForegroundColor Yellow
Write-Host "   1. Visit: https://console.groq.com/keys" -ForegroundColor White
Write-Host "   2. Sign up (FREE, no credit card)" -ForegroundColor White
Write-Host "   3. Create an API key" -ForegroundColor White
Write-Host "   4. Copy and paste in the web interface" -ForegroundColor White
Write-Host ""
Write-Host "💡 Features:" -ForegroundColor Yellow
Write-Host "   • 100% FREE - No payment required" -ForegroundColor Green
Write-Host "   • Lightning fast generation" -ForegroundColor Green
Write-Host "   • 6 quick templates included" -ForegroundColor Green
Write-Host "   • History of your generations" -ForegroundColor Green
Write-Host ""
Write-Host "Press Ctrl+C to stop the server" -ForegroundColor Yellow
Write-Host ""

# Wait a moment
Start-Sleep -Seconds 2

# Start the development server
Write-Host "Starting server..." -ForegroundColor Green
Write-Host ""

npm run dev
