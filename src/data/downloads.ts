import current from './release.json';
import { featureVersion, packages, releases } from './packages.mjs';

export const { version, published } = current;
export const serverOnly = version === '0.24.0';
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
