import android from './android-preview.json';
import current from './release.json';
import preview from './desktop-preview.json';
import { featureVersion, packages, releases } from './packages.mjs';

export const { version, published } = current;
export const serverOnly = version === '0.24.0';
// The review build is local. Production needs a verified public prerelease.
export const showPreview = preview.published || import.meta.env.MODE === 'desktop-preview';
export const previewPage = `${releases}/tag/${preview.tag}`;
export const previewSums = `${releases}/download/${preview.tag}/SHA256SUMS`;
export const modelsUnavailable = serverOnly && !android.modelsAvailable;
const apk = android.file as { name: string; bytes: number; sha256: string } | null;
if (typeof android.modelsAvailable !== 'boolean' || (apk !== null && (
    !apk || apk.name !== packages(featureVersion).find(f => f.platform === 'Android')?.name ||
    !Number.isSafeInteger(apk.bytes) || apk.bytes <= 0 ||
    typeof apk.sha256 !== 'string' || !/^[a-f0-9]{64}$/.test(apk.sha256)))) {
  throw new Error('Invalid Android preview data');
}
const androidTag = 'v0.25.0-android-preview.1';
export const androidPreview = serverOnly && apk ? {
  ...apk, url: `${releases}/download/${androidTag}/${apk.name}`,
  page: `${releases}/tag/${androidTag}`,
} : null;
const desktop = [
  { platform: 'Windows x64', icon: 'Windows', name: 'tridevyatoe-0.25.0-windows-x64-with-models.zip', run: 'Game/Tridevyatoe.exe' },
  { platform: 'Linux', icon: 'Linux', name: 'tridevyatoe-0.25.0-linux-with-models.tar.gz', run: 'Game/Tridevyatoe.x86_64' },
  { platform: 'macOS', icon: 'macOS', name: 'Tridevyatoe-0.25.0-macOS-universal-experimental.zip', run: 'Tridevyatoe.app' },
] as const;
if (preview.tag !== 'v0.25.0-desktop-preview.1' || preview.files.length !== desktop.length ||
    typeof preview.published !== 'boolean') throw new Error('Invalid desktop preview');
// Stable replaces the Windows and Linux builds, but has no Mac client.
export const previewFiles = desktop.filter(file => serverOnly || file.platform === 'macOS').map(file => {
  const asset = preview.files.find(a => a.name === file.name);
  if (!asset || !Number.isSafeInteger(asset.bytes) || asset.bytes <= 0 || !/^[a-f0-9]{64}$/.test(asset.sha256)) {
    throw new Error(`Invalid preview data for ${file.platform}`);
  }
  const note = file.icon === 'macOS' ? 'mac-note' : file.icon === 'Windows' ? 'preview-note win-note' : 'preview-note';
  return { ...file, note, bytes: asset.bytes, sha256: asset.sha256, url: `${releases}/download/${preview.tag}/${file.name}` };
});
export const showStory = serverOnly || version === featureVersion;
export const compatibility = {
  ru: `Основной сервер ${featureVersion} совместим с клиентом ${version}. Обновлять клиент не нужно.`,
  en: `The main server (${featureVersion}) supports client ${version}. No client update is needed.`,
};

const inventory = packages(version);
if (!Array.isArray(current.files) || current.files.length !== inventory.length ||
    !/^\d{4}-\d{2}-\d{2}$/.test(published) || new Date(published).toISOString().slice(0, 10) !== published) {
  throw new Error('Invalid release inventory');
}

export const files = inventory.map(file => {
  const asset = current.files.find(a => a.name === file.name);
  if (!asset || !Number.isSafeInteger(asset.bytes) || asset.bytes <= 0 ||
      typeof asset.sha256 !== 'string' || !/^[0-9a-f]{64}$/.test(asset.sha256)) {
    throw new Error(`Invalid release data for ${file.name}`);
  }
  return { ...file, bytes: asset.bytes, sha256: asset.sha256 };
});

export const release = {
  page: `${releases}/tag/v${version}`,
  assets: `${releases}/download/v${version}/`,
  hasSums: version === '0.24.0',
};
export const archives = ['0.24.0', '0.21.0'].filter(v => v !== version)
  .map(v => ({ version: v, page: `${releases}/tag/v${v}` }));

export const size = (bytes: number, lang: 'ru' | 'en') =>
  `${(bytes / 1024 ** 2).toLocaleString(lang, { maximumFractionDigits: bytes < 10 * 1024 ** 2 ? 1 : 0 })} ${lang === 'ru' ? 'МиБ' : 'MiB'}`;
