# Setup Notes

## ⚠️ Windows Users: Manual Update Required

The `cross-env` package is already installed in this project, but **you must manually update the npm scripts** in `package.json` for Windows compatibility.

Without this update, running `npm run dev` or `npm start` will fail on Windows Command Prompt or PowerShell.

### Update Required

Open `package.json` and update the scripts section:

**Current:**
```json
"scripts": {
  "dev": "NODE_ENV=development tsx server/index.ts",
  "start": "NODE_ENV=production node dist/index.js"
}
```

**Update to:**
```json
"scripts": {
  "dev": "cross-env NODE_ENV=development tsx server/index.ts",
  "start": "cross-env NODE_ENV=production node dist/index.js"
}
```

This ensures the scripts work on:
- ✅ Windows (Command Prompt, PowerShell)
- ✅ macOS
- ✅ Linux

### Why This Update Is Needed

On Windows, the syntax `NODE_ENV=development` doesn't work in Command Prompt or PowerShell. The `cross-env` package provides a cross-platform way to set environment variables.

### Alternative for Windows Users

If you don't want to modify package.json, you can set environment variables manually on Windows:

**Command Prompt:**
```cmd
set NODE_ENV=development
npm run dev
```

**PowerShell:**
```powershell
$env:NODE_ENV="development"
npm run dev
```

But using `cross-env` is the recommended approach for cross-platform compatibility.
