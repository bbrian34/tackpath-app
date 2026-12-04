const test = require('node:test');
const assert = require('node:assert');
const fs = require('fs');
const path = require('path');
const { execSync } = require('child_process');

// What GitHub Pages publishes on tackpath.com, worked out the way Jekyll does it: every tracked file except
// names starting with ".", "_" or "#" (and node_modules), minus the `exclude` list in _config.yml.
// These checks stop internal notes, Claude's instructions and skills, scripts, SQL and keys from ever being
// published by accident. The repository itself is public on GitHub, so the secret check covers every file.
const ROOT = path.join(__dirname, '..');
const tracked = execSync('git ls-files', { cwd: ROOT, encoding: 'utf8' }).trim().split('\n');
const excludes = fs.readFileSync(path.join(ROOT, '_config.yml'), 'utf8').split('\n')
  .filter((l) => /^\s+- /.test(l)).map((l) => l.replace(/^\s+- /, '').replace(/\s+#.*$/, '').trim());
const hidden = (f) => f.split('/').some((p) => /^[._#]/.test(p)) || /(^|\/)node_modules\//.test(f);
const excluded = (f) => excludes.some((e) => f === e || f.startsWith(e.replace(/\/$/, '') + '/'));
const published = tracked.filter((f) => !hidden(f) && !excluded(f));

test('internal notes, instructions and code folders are never published', () => {
  for (const p of ['CLAUDE.md', 'README.md', 'REPAIR-STATUS.md', 'supabase', 'docs', 'knowledge', 'operations', 'backup', 'tests', 'tools']) {
    assert.ok(excluded(p) || hidden(p), `${p} must be in _config.yml exclude`);
  }
  const leaks = published.filter((f) => /^(supabase|docs|knowledge|operations|backup|tests|tools)\//.test(f) || /(^|\/)CLAUDE\.md$/.test(f));
  assert.deepStrictEqual(leaks, []);
});

test('only site files are published: no notes, SQL, scripts or config', () => {
  const allowed = /\.(html|js|css|json|png|jpe?g|webp|gif|svg|ico|mp4|webm|woff2?|ttf|txt|wasm|data|gz)$|(^|\/)(CNAME|LICENSE|[\w-]+-LICENSE)$/i;
  assert.deepStrictEqual(published.filter((f) => !allowed.test(f)), [], 'add the file to _config.yml exclude, or allow its type here on purpose');
  assert.deepStrictEqual(published.filter((f) => /\.(md|markdown|sql|sh|py|mjs|cjs|ts|ya?ml|env|pem|key|csv)$/i.test(f)), []);
});

test('no file in the repository holds a secret key', () => {
  const secret = /sk-ant-[A-Za-z0-9_-]{20,}|sb_secret_[A-Za-z0-9_-]{10,}|-----BEGIN [A-Z ]*PRIVATE KEY|ghp_[A-Za-z0-9]{30,}|github_pat_[A-Za-z0-9_]{30,}|AKIA[0-9A-Z]{16}|sk_live_[0-9A-Za-z]{20,}|rk_live_[0-9A-Za-z]{20,}|whsec_[A-Za-z0-9]{20,}|xox[abp]-[A-Za-z0-9-]{10,}|eyJhbGciOi[A-Za-z0-9_-]+\.eyJ[A-Za-z0-9_-]*c2VydmljZV9yb2xl/;
  const found = [];
  for (const f of tracked) {
    if (/(^|\/)node_modules\//.test(f) || /\.(png|jpe?g|webp|gif|ico|mp4|webm|woff2?|ttf|wasm|data|gz|apk|pdf)$/i.test(f)) continue;
    let s; try { s = fs.readFileSync(path.join(ROOT, f), 'utf8'); } catch { continue; }
    const m = s.match(secret); if (m) found.push(`${f}: ${m[0].slice(0, 12)}...`);
  }
  assert.deepStrictEqual(found, [], 'never commit secrets: this repository is public');
});

test('the test itself catches a leak (a published notes file and a key)', () => {
  assert.ok(!excluded('notes.md') && !hidden('notes.md'), 'a new top-level .md file would be published');
  assert.ok(hidden('.claude/skills/ship-it/SKILL.md'), 'dot folders are never published');
  assert.match('key sk-ant-' + 'a'.repeat(30), /sk-ant-[A-Za-z0-9_-]{20,}/);
});
