import current from './release.json';
import { featureVersion, packages, releases } from './packages.mjs';

export const { version, published } = current;
export const preview = import.meta.env.MODE === 'preview-025' && version !== featureVersion;
export const showStory = preview || version === featureVersion;
export const planned = preview ? packages(featureVersion).launchers : [];

const inventory = packages(version);
function verified(file: typeof inventory.clients[number]) {
  const asset = current.files.find(a => a.name === file.name);
  if (!asset || !Number.isSafeInteger(asset.bytes) || asset.bytes <= 0 || !/^[0-9a-f]{64}$/.test(asset.sha256)) {
    throw new Error(`Missing release data for ${file.name}`);
  }
  return { ...file, ...asset };
}

export const clients = inventory.clients.map(verified);
export const launchers = inventory.launchers.map(verified);
export const release = {
  page: `${releases}/tag/v${version}`,
  assets: `${releases}/download/v${version}/`,
};
export const archives = ['0.24.0', '0.21.0'].filter(v => v !== version)
  .map(v => ({ version: v, page: `${releases}/tag/v${v}` }));

export const size = (bytes: number, lang: 'ru' | 'en') =>
  `${(bytes / 1024 ** 2).toLocaleString(lang, { maximumFractionDigits: bytes < 10 * 1024 ** 2 ? 1 : 0 })} ${lang === 'ru' ? 'МиБ' : 'MiB'}`;
