const assert = require('node:assert/strict');
const { spawnSync } = require('node:child_process');
const { mkdtempSync, rmSync } = require('node:fs');
const { tmpdir } = require('node:os');
const path = require('node:path');
const test = require('node:test');

test('Hugo publishes each output path only once', () => {
  const destination = mkdtempSync(path.join(tmpdir(), 'hugo-paths-'));
  try {
    const result = spawnSync('hugo', [
      '--minify', '--noBuildLock', '--printPathWarnings', '--destination', destination
    ], { cwd: path.join(__dirname, '..'), encoding: 'utf8' });
    if (result.error) throw result.error;
    const output = result.stdout + result.stderr;
    assert.equal(result.status, 0, output);
    const conflicts = output.split('\n').filter(line => /duplicate target paths?/i.test(line));
    assert.equal(conflicts.length, 0, conflicts.join('\n'));
  } finally {
    rmSync(destination, { recursive: true, force: true });
  }
});
