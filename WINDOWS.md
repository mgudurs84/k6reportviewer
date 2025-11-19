# Windows Setup Guide

This guide explains how to run the k6 Performance Report Viewer on Windows.

## Prerequisites

- Node.js 20.x or higher
- npm (comes with Node.js)

## Cross-Platform Compatibility

The project includes `cross-env` package for cross-platform environment variable support, but **you need to manually update the npm scripts** for Windows compatibility.

### Required Setup for Windows

The `cross-env` package is already installed. You need to update `package.json` scripts:

**Current scripts (won't work on Windows):**
```json
{
  "scripts": {
    "dev": "NODE_ENV=development tsx server/index.ts",
    "start": "NODE_ENV=production node dist/index.js"
  }
}
```

**Updated scripts (cross-platform):**
```json
{
  "scripts": {
    "dev": "cross-env NODE_ENV=development tsx server/index.ts",
    "start": "cross-env NODE_ENV=production node dist/index.js"
  }
}
```

See [SETUP_NOTES.md](./SETUP_NOTES.md) for detailed instructions.

## Installation

1. Clone or download the project:
```cmd
git clone <repository-url>
cd k6-report-viewer
```

2. Install dependencies:
```cmd
npm install
```

## Running the Application

### Development Mode

```cmd
npm run dev
```

The application will start on `http://localhost:5000`

### Production Build

1. Build the application:
```cmd
npm run build
```

2. Start the production server:
```cmd
npm start
```

## Common Windows Issues

### Issue: Environment variables not working

**Solution**: The project already includes `cross-env` to handle environment variables across platforms. If scripts fail, ensure they use `cross-env` prefix.

### Issue: Port 5000 already in use

**Solution**: Change the port in `server/index.ts` or kill the process using port 5000:

```cmd
# Find process using port 5000
netstat -ano | findstr :5000

# Kill process (replace <PID> with actual process ID)
taskkill /PID <PID> /F
```

### Issue: tsx command not found

**Solution**: Install dependencies again:
```cmd
npm install
```

Or run tsx using npx:
```cmd
npx tsx server/index.ts
```

### Issue: Permission errors

**Solution**: Run Command Prompt or PowerShell as Administrator, or change npm's default directory:

```cmd
npm config set prefix "%APPDATA%\npm"
```

## PowerShell Execution Policy

If you get script execution errors in PowerShell, you may need to change the execution policy:

```powershell
Set-ExecutionPolicy -ExecutionPolicy RemoteSigned -Scope CurrentUser
```

## Using Windows Terminal

For a better development experience on Windows, consider using:
- [Windows Terminal](https://aka.ms/terminal) - Modern terminal application
- [Git Bash](https://git-scm.com/downloads) - Unix-like command line on Windows
- [WSL2](https://docs.microsoft.com/en-us/windows/wsl/) - Windows Subsystem for Linux

## Docker Alternative

If you prefer not to install Node.js on Windows, you can use Docker instead. See [DOCKER.md](./DOCKER.md) for instructions.

## Troubleshooting

### Check Node.js version
```cmd
node --version
```

Should output v20.x or higher.

### Check npm version
```cmd
npm --version
```

### Verify cross-env installation
```cmd
npm list cross-env
```

Should show cross-env in the dependency tree.

### Clear npm cache
If you encounter installation issues:
```cmd
npm cache clean --force
npm install
```
