// Стабильный выпуск 0.21.0: боевой сервер выбирается автоматически.
const base = 'https://github.com/BaZzoOZzZa/tridevyatoe-releases/releases/download/v0.21.0/';

export type DownloadFile = {
  platform: { ru: string; en: string };
  name: string;
  size: string;
  sha256: string;
  howto: { ru: string; en: string };
  url: string;
};

export const build = {
  version: '0.21.0',
  channel: { ru: 'Стабильный выпуск', en: 'Stable release' },
  releaseUrl: 'https://github.com/BaZzoOZzZa/tridevyatoe-releases/releases/tag/v0.21.0',
  sumsUrl: base + 'SHA256SUMS',
  files: [
    {
      platform: { ru: 'Android', en: 'Android' },
      name: 'tridevyatoe-0.21.0.apk',
      size: '196 МБ',
      sha256: '9d9f1fafcd0cff21b7de16044909f8f8d4e79db722abdb3ec611324b21bcacbc',
      howto: { ru: 'Установить APK (разрешите установку из файла).', en: 'Install the APK (allow installs from this file).' },
    },
    {
      platform: { ru: 'Windows', en: 'Windows' },
      name: 'tridevyatoe-0.21.0-windows-x64.zip',
      size: '195 МБ',
      sha256: '9db2acef3dbde2b8f72171f5cf1f7e62e899d0fe79f92482c0410a3bb0cb1c4e',
      howto: { ru: 'Распаковать и запустить Tridevyatoe.exe.', en: 'Unzip and run Tridevyatoe.exe.' },
    },
    {
      platform: { ru: 'Linux', en: 'Linux' },
      name: 'tridevyatoe-0.21.0-linux.tar.gz',
      size: '193 МБ',
      sha256: 'c42db78ac3c0c2b928e1675539f6f17f04b9c29df20a1a859fe513c1c6a564c1',
      howto: { ru: 'Распаковать и запустить tridevyatoe-0.21.0-linux/Tridevyatoe.x86_64.', en: 'Extract and run tridevyatoe-0.21.0-linux/Tridevyatoe.x86_64.' },
    },
  ].map((f) => ({ ...f, url: base + f.name })),
  note: {
    ru: 'Игра автоматически выбирает боевой сервер.',
    en: 'The game selects the live server automatically.',
  },
};
