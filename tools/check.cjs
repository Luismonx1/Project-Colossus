const { spawnSync } = require('node:child_process');
const path = require('node:path');
const root = path.resolve(__dirname, '..');
for (const script of ['audit-project.cjs', 'audit-links.cjs', 'validate-coins.cjs', 'validate-colossi.cjs', 'validate-spoiler-boot.cjs']) {
    const result = spawnSync(process.execPath, [path.join(__dirname, script)], { cwd: root, stdio: 'inherit' });
    if (result.error) console.error(result.error.message);
    if (result.status !== 0) process.exit(result.status || 1);
}
