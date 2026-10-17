# Prepare your computer before the exam

Hi, please use these steps to get your computer ready before the exam. This kit contains only software and computer checks, with no exam questions or answers. HR will send your exam files later. — Jov

1. Install Node.js 24 from https://nodejs.org and a code editor. If Node is already installed, check `node --version` (must start with v24).
2. Right-click the ZIP and extract it. Open the inner Setup_Only folder in the editor. The terminal must be in the folder containing package.json.
3. Run these one at a time:

```sh
npm ci
npm run setup:check
npm run setup:build
npm run setup:web
```

4. Open http://127.0.0.1:5173. It should say “Computer setup is ready”. Send HR screenshots of that page, SETUP CHECK PASSED, and the successful build. Screenshots are a setup receipt, not an exam score.
5. Press Ctrl+C in the terminal to stop the preview. Keep this folder and its node_modules folder. Wait for HR to release the exam files.

Use a Windows, macOS, or Linux computer that supports Node 24 and MongoDB 7.0.24 (AVX required on x64). First setup needs internet and downloads a temporary MongoDB binary. No database account, cloud database, API key, personal password, or production information is needed. Do not put secrets into screenshots. If a step fails, send HR the command and exact error. HR will pass the error to me so we can help. Please let us sort out setup problems before starting your timed exam.

## When HR releases the coding starter

Stop the setup preview. Extract the assigned starter ZIP. Open its inner Set_A_Starter, Set_B_Starter, or Set_C_Starter folder. Copy all files and folders INSIDE it into the prepared Setup_Only folder; replace duplicate files. Do not copy the enclosing starter folder itself. Keep node_modules. The starter uses the same dependencies.

In the prepared folder, run npm run typecheck, npm run build, and npm run preflight. Do not edit the tasks yet. Tell HR when these checks pass. This short handover is outside the 60 coding minutes. If setup still fails, tell HR; do not silently use exam time to fix it.

The exam commands now appear in the starter README. The setup commands are replaced. After submission, remove setup, setup-output, node_modules, and dist from the ZIP you hand in. Retain all exam source, tests, scripts, and package files.
