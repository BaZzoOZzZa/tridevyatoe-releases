// Run separately from the offline Astro build. Only public, stable GitHub assets are eligible.
import { strict as assert } from 'node:assert';
import { execFileSync, spawn } from 'node:child_process';
import { createHash } from 'node:crypto';
import { createReadStream, lstatSync, readdirSync, readFileSync } from 'node:fs';
import { once } from 'node:events';
import { join } from 'node:path';
import { packages, releases, repository } from '../src/data/packages.mjs';

const [version, mode, trustedDir, ...rest] = process.argv.slice(2);
const prepare = mode === '--prepare';
const curl = ['-q', '-fsSL', '--proto', '=https', '--proto-redir', '=https', '--connect-timeout', '15'];
function get(url, ...args) {
  return execFileSync('curl', [...curl, '--max-time', '60', ...args, url], { maxBuffer: 1024 * 1024 });
}

function checkNames(actual, expected) {
  assert.equal(actual.length, expected.length, 'Unexpected number of files');
  assert(expected.every(name => actual.includes(name)), 'Missing or duplicate public file');
}

function readRelease(names) {
  const tag = 'v' + version;
  const url = `https://api.github.com/repos/${repository}/releases/tags/${tag}`;
  const release = JSON.parse(get(url, '-H', 'Cache-Control: no-cache'));
  assert.equal(release.tag_name, tag);
  assert.equal(release.html_url, `${releases}/tag/${tag}`);
  assert.equal(release.draft, false);
  assert.equal(release.prerelease, false);
  assert.match(release.published_at, /^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}Z$/);
  const published = new Date(release.published_at).toISOString().slice(0, 10);
  assert.equal(published, release.published_at.slice(0, 10));

  const legacy = version === '0.24.0';
  checkNames(release.assets.map(a => a.name), legacy ? [...names, 'SHA256SUMS'] : names);
  function asset(name) {
    const file = release.assets.find(a => a.name === name);
    assert.equal(file.state, 'uploaded', name);
    assert.equal(file.browser_download_url, `${releases}/download/${tag}/${name}`, name);
    assert(Number.isSafeInteger(file.size) && file.size > 0, name);
    assert.match(file.digest, /^sha256:[a-f0-9]{64}$/, name);
    return { name, bytes: file.size, sha256: file.digest.slice(7) };
  }

  const files = names.map(asset);
  if (legacy) {
    const sums = asset('SHA256SUMS');
    const body = get(`${releases}/download/${tag}/SHA256SUMS`);
    assert.equal(body.length, sums.bytes);
    assert.equal(createHash('sha256').update(body).digest('hex'), sums.sha256);
    const lines = body.toString('utf8').replace(/\r?\n$/, '').split(/\r?\n/);
    checkNames(lines, files.map(f => `${f.sha256}  ${f.name}`));
  }
  return { version, published, files };
}

async function verifyBytes(stream, file) {
  const hash = createHash('sha256');
  let bytes = 0;
  for await (const chunk of stream) {
    bytes += chunk.length;
    hash.update(chunk);
  }
  assert.equal(bytes, file.bytes, file.name);
  assert.equal(hash.digest('hex'), file.sha256, file.name);
}

async function verifyDownload(file) {
  const url = `${releases}/download/v${version}/${file.name}`;
  if (!prepare && version === '0.24.0') {
    const probe = get(url, '--range', '0-63', '--max-filesize', '64');
    assert.equal(probe.length, 64, file.name);
    console.error('API + SHA256SUMS + Range OK', file.name);
    return;
  }
  const proc = spawn('curl', [...curl, '--max-time', '900', '--max-filesize', String(file.bytes), url],
    { stdio: ['ignore', 'pipe', 'inherit'] });
  const [exit] = await Promise.all([once(proc, 'close'), verifyBytes(proc.stdout, file)]);
  assert.equal(exit[0], 0, file.name);
  console.error('API + GET + SHA-256 OK', file.name);
}

async function main() {
  assert(version && !rest.length && (mode === undefined || (prepare && trustedDir)),
    'node scripts/check-release.mjs VERSION [--prepare APPROVED_PUBLIC_DIRECTORY]');
  const names = packages(version).map(f => f.name);
  const local = JSON.parse(readFileSync(new URL('../src/data/release.json', import.meta.url), 'utf8'));
  if (!prepare) assert.equal(local.version, version, 'The site still targets a different version');

  const verified = readRelease(names);
  if (prepare) {
    // Independent source of sizes and hashes: the publisher's approved three public files.
    assert(lstatSync(trustedDir).isDirectory(), 'Expected a directory without symlinks');
    const entries = readdirSync(trustedDir, { withFileTypes: true });
    checkNames(entries.map(e => e.name), names);
    assert(entries.every(e => e.isFile()), 'Only regular files are allowed');
    for (const file of verified.files) {
      await verifyBytes(createReadStream(join(trustedDir, file.name)), file);
    }
  } else {
    assert.deepEqual(local, verified, 'The site inventory differs from the public release');
  }

  for (const file of verified.files) await verifyDownload(file);
  // Detect changes during the full downloads, ignoring volatile fields such as download_count.
  if (prepare || version !== '0.24.0') assert.deepEqual(readRelease(names), verified, 'Release changed during verification');
  if (prepare) console.log(JSON.stringify(verified, null, 2));
}
main().catch(error => {
  console.error(error.message);
  process.exitCode = 1;
});
