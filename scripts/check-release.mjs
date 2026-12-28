// Run separately from the offline Astro build. Only public, stable GitHub assets are eligible.
import { strict as assert } from 'node:assert';
import { execFileSync, spawn } from 'node:child_process';
import { createHash } from 'node:crypto';
import { readFileSync } from 'node:fs';
import { once } from 'node:events';
import { packages, releases, repository } from '../src/data/packages.mjs';

const [version, mode, trustedSums, ...rest] = process.argv.slice(2);
const prepare = mode === '--prepare';
const curl = ['-q', '-fsSL', '--proto', '=https', '--proto-redir', '=https', '--connect-timeout', '15'];
function get(url, ...args) {
  return execFileSync('curl', [...curl, '--max-time', '60', ...args, url], { maxBuffer: 1024 * 1024 });
}
function verifySum(text, name, hash) {
  const lines = text.split(/\r?\n/).filter(line => line.slice(66) === name);
  assert.equal(lines.length, 1, `Missing or duplicate entry in SHA256SUMS for ${name}`);
  assert.equal(lines[0].slice(0, 66), hash + '  ', `Wrong SHA256SUMS for ${name}`);
}
async function verifyDownload(url, size, digest) {
  const proc = spawn('curl', [...curl, '--max-time', '900', '--max-filesize', String(size), url],
    { stdio: ['ignore', 'pipe', 'inherit'] });
  const result = once(proc, 'close');
  const hash = createHash('sha256');
  let bytes = 0;
  for await (const chunk of proc.stdout) {
    bytes += chunk.length;
    hash.update(chunk);
  }
  assert.equal((await result)[0], 0, url);
  assert.equal(bytes, size, url);
  assert.equal(hash.digest('hex'), digest, url);
}
async function main() {
  assert(/^\d+\.\d+\.\d+$/.test(version) && !rest.length && (!mode || (prepare && trustedSums)),
    'node scripts/check-release.mjs VERSION [--prepare TRUSTED_SHA256SUMS]');
  const trusted = prepare && readFileSync(trustedSums, 'utf8');
  const local = JSON.parse(readFileSync(new URL('../src/data/release.json', import.meta.url), 'utf8'));
  if (!prepare) assert.equal(local.version, version, 'The site still targets a different version');

  const latest = JSON.parse(get(`https://api.github.com/repos/${repository}/releases/latest`));
  assert.equal(latest.tag_name, 'v' + version);
  assert.equal(latest.html_url, `${releases}/tag/v${version}`);
  assert.equal(latest.draft, false);
  assert.equal(latest.prerelease, false);

  function asset(name) {
    const matches = latest.assets.filter(a => a.name === name);
    assert.equal(matches.length, 1, name);
    const [file] = matches;
    assert.equal(file.state, 'uploaded', name);
    assert.equal(file.browser_download_url, `${releases}/download/v${version}/${name}`);
    assert(Number.isSafeInteger(file.size) && file.size > 0, name);
    assert.match(file.digest, /^sha256:[a-f0-9]{64}$/, name);
    return file;
  }

  const sums = asset('SHA256SUMS');
  const body = get(sums.browser_download_url);
  assert.equal(body.length, sums.size);
  assert.equal('sha256:' + createHash('sha256').update(body).digest('hex'), sums.digest);
  const { clients, launchers } = packages(version);
  const files = [];
  for (const { name } of [...clients, ...launchers]) {
    const file = asset(name);
    const sha256 = file.digest.slice(7);
    verifySum(body.toString('utf8'), name, sha256);
    if (prepare) {
      verifySum(trusted, name, sha256);
      await verifyDownload(file.browser_download_url, file.size, sha256);
    } else {
      const probe = get(file.browser_download_url, '--range', '0-63', '--max-filesize', '64');
      assert.equal(probe.length, 64, name);
    }
    files.push({ name, bytes: file.size, sha256 });
    console.error(`${prepare ? 'GET + SHA-256' : 'API + SHA256SUMS + Range'} OK ${name}`);
  }
  const verified = { version, published: latest.published_at.slice(0, 10), files };
  if (prepare) console.log(JSON.stringify(verified, null, 2));
  else assert.deepEqual(local, verified);
}
main().catch(error => {
  console.error(error.message);
  process.exitCode = 1;
});
