import { exec } from 'child_process';
import fs from 'fs';
exec('npm run lint', (error, stdout, stderr) => {
  fs.writeFileSync('full_lint_log.txt', stdout + '\n' + stderr);
});
