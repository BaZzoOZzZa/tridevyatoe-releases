export const version = '0.24.0';
export const archiveUrl = 'https://github.com/BaZzoOZzZa/tridevyatoe-releases/releases/tag/v0.21.0';

export const release = {
  page: 'https://github.com/BaZzoOZzZa/tridevyatoe-releases/releases/tag/v0.24.0',
  assets: 'https://github.com/BaZzoOZzZa/tridevyatoe-releases/releases/download/v0.24.0/',
};

export const files = [
  {
    platform: 'Android',
    name: 'tridevyatoe-0.24.0.apk',
    bytes: 353160981,
    sha256: 'ca4c24c80792536b7b52efbf4975f8dd84c3fba3400e112ec569ee3046653365',
    howto: { ru: 'Установите APK.', en: 'Install the APK.' },
  },
  {
    platform: 'Linux',
    name: 'tridevyatoe-0.24.0-linux.tar.gz',
    bytes: 348334944,
    sha256: '8a0984a46930ec509700086ef9ee1b006c2c6a09d71373d3e0f64eb1f157008e',
    howto: {
      ru: 'Распакуйте архив и запустите Tridevyatoe.x86_64 из папки tridevyatoe-0.24.0-linux.',
      en: 'Extract the archive and run Tridevyatoe.x86_64 in the tridevyatoe-0.24.0-linux folder.',
    },
  },
  {
    platform: 'Windows x64',
    name: 'tridevyatoe-0.24.0-windows-x64.zip',
    bytes: 350104073,
    sha256: 'ae0aa4745e74deac307e756c794de98425efe29bbd962c6c543599790ec042b1',
    howto: { ru: 'Распакуйте ZIP и запустите Tridevyatoe.exe.', en: 'Unzip the archive and run Tridevyatoe.exe.' },
  },
];
