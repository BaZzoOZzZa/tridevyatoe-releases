// Тестовая сборка 0.21.0-rc.1: файлы — в пре-релизе tridevyatoe-releases. Подключается только к тестовому серверу.
const base = 'https://github.com/BaZzoOZzZa/tridevyatoe-releases/releases/download/v0.21.0-rc.1/';

export const build = {
  version: '0.21.0-rc.1',
  channel: { ru: 'Тестовая сборка', en: 'Test build' },
  releaseUrl: 'https://github.com/BaZzoOZzZa/tridevyatoe-releases/releases/tag/v0.21.0-rc.1',
  files: [
    {
      platform: { ru: 'Android', en: 'Android' },
      name: 'tridevyatoe-0.21.0-rc.1.apk',
      size: '196 МБ',
      sha256: '8757d49384ed500443b0def1b99d4ae6e76fb8211a50bc188ac7e22614f9b15b',
      howto: { ru: 'Установить APK (разрешите установку из файла).', en: 'Install the APK (allow installs from this file).' },
    },
    {
      platform: { ru: 'Windows', en: 'Windows' },
      name: 'tridevyatoe-0.21.0-rc.1-windows-x64.zip',
      size: '277 МБ',
      sha256: '2604e9b2afef9fde2373cc6b50ac88d166482c604b53dcf88d290cbbc8f0045d',
      howto: { ru: 'Распаковать и запустить Tridevyatoe.exe.', en: 'Unzip and run Tridevyatoe.exe.' },
    },
    {
      platform: { ru: 'Linux', en: 'Linux' },
      name: 'tridevyatoe-0.21.0-rc.1-linux-x86_64.tar.gz',
      size: '275 МБ',
      sha256: 'e7dc33cdd912c50a0fea6fafa3aea1da4027276f2d7777e8d3a207cb0558e1d9',
      howto: { ru: 'Распаковать и запустить Linux/Tridevyatoe.x86_64.', en: 'Extract and run Linux/Tridevyatoe.x86_64.' },
    },
  ].map((f) => ({ ...f, url: base + f.name })),
  note: {
    ru: 'Для входа на тестовый сервер обновите игру до 0.21.0-rc.1. Сервер выбирается автоматически.',
    en: 'Update to 0.21.0-rc.1 to join the test server. The game selects it automatically.',
  },
};

export const sums = 'SHA256SUMS';
