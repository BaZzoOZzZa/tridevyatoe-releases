// Тестовая сборка 0.19.0-rc.1: файлы — в пре-релизе tridevyatoe-releases. Подключается только к тестовому серверу.
const base = 'https://github.com/BaZzoOZzZa/tridevyatoe-releases/releases/download/v0.19.0-rc.1/';

export const build = {
  version: '0.19.0-rc.1',
  channel: { ru: 'Тестовая сборка', en: 'Test build' },
  releaseUrl: 'https://github.com/BaZzoOZzZa/tridevyatoe-releases/releases/tag/v0.19.0-rc.1',
  files: [
    {
      platform: { ru: 'Android', en: 'Android' },
      name: 'tridevyatoe-0.19.0-rc.1.apk',
      size: '192 МБ',
      sha256: '2fcc7d04fa8dce4dc022607620af31a2427442f3dc93e7eb95c6241c76e5152a',
      howto: { ru: 'Установить APK (разрешите установку из файла).', en: 'Install the APK (allow installs from this file).' },
    },
    {
      platform: { ru: 'Windows', en: 'Windows' },
      name: 'tridevyatoe-0.19.0-rc.1-windows-x64.zip',
      size: '273 МБ',
      sha256: '4f9ee3578ca3840de4212086009644149ee7e29b7f951b1ae9394183855f97c9',
      howto: { ru: 'Распаковать и запустить Tridevyatoe.exe.', en: 'Unzip and run Tridevyatoe.exe.' },
    },
    {
      platform: { ru: 'Linux', en: 'Linux' },
      name: 'tridevyatoe-0.19.0-rc.1-linux-x86_64.tar.gz',
      size: '272 МБ',
      sha256: 'ecf4f1f51eae2226ba2f79c93c18fa2da490c268d662d7ff84090fbb80872e77',
      howto: { ru: 'Распаковать и запустить Linux/Tridevyatoe.x86_64.', en: 'Extract and run Linux/Tridevyatoe.x86_64.' },
    },
  ].map((f) => ({ ...f, url: base + f.name })),
  note: {
    ru: 'На экране входа выберите «Настройки сервера» → «Тестовый», затем войдите.',
    en: 'On the login screen choose "Server settings" → "Test", then log in.',
  },
};

export const sums = 'SHA256SUMS';
