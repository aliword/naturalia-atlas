@echo off
cd /d "%~dp0"
node -e "fetch('http://127.0.0.1:5173/',{signal:AbortSignal.timeout(2000)}).then(r=>r.text()).then(s=>process.exit(s.includes('NATURALIA ATLAS')?0:1)).catch(()=>process.exit(1))"
if not errorlevel 1 (
  start "" http://127.0.0.1:5173/
  exit /b
)
if not exist "node_modules\vite\bin\vite.js" (
  call npm ci
  if errorlevel 1 goto failed
)
call npm run dev -- --host 127.0.0.1 --open
if not errorlevel 1 exit /b
:failed
pause
