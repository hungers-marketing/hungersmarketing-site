const fs = require('fs');
const path = require('path');
const { spawn } = require('child_process');

// Determine the canonical physical casing of the project directory on disk
const rawCwd = process.cwd();
const canonicalDir = fs.realpathSync.native ? fs.realpathSync.native(rawCwd) : fs.realpathSync(rawCwd);

if (rawCwd !== canonicalDir) {
  console.log(`[build-runner] Normalizing working directory casing:`);
  console.log(`  from: ${rawCwd}`);
  console.log(`  to:   ${canonicalDir}`);
}

// Forward CLI arguments (e.g. --webpack, --turbopack, etc.)
const passedArgs = process.argv.slice(2);
const nextBin = path.join(canonicalDir, 'node_modules', 'next', 'dist', 'bin', 'next');

const child = spawn(process.execPath, [nextBin, 'build', ...passedArgs, canonicalDir], {
  cwd: canonicalDir,
  stdio: 'inherit',
  env: {
    ...process.env,
    PWD: canonicalDir,
    INIT_CWD: canonicalDir,
  },
});

child.on('close', (code, signal) => {
  if (signal) {
    process.kill(process.pid, signal);
  } else {
    process.exit(code || 0);
  }
});
