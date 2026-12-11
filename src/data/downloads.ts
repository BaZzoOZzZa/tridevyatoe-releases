// Тестовая сборка 0.19.1-rc.1: файлы — в пре-релизе tridevyatoe-releases. Подключается только к тестовому серверу.
const base = 'https://github.com/BaZzoOZzZa/tridevyatoe-releases/releases/download/v0.19.1-rc.1/';

export const build = {
  version: '0.19.1-rc.1',
  channel: { ru: 'Тестовая сборка', en: 'Test build' },
  releaseUrl: 'https://github.com/BaZzoOZzZa/tridevyatoe-releases/releases/tag/v0.19.1-rc.1',
  files: [
    {
      platform: { ru: 'Android', en: 'Android' },
      name: 'tridevyatoe-0.19.1-rc.1.apk',
      size: '192 МБ',
      sha256: 'eb630d4ec7e83cf4bfc702f6a6ddb458adaf83badf95cd42a5c022e561dc784d',
      howto: { ru: 'Установить APK (разрешите установку из файла).', en: 'Install the APK (allow installs from this file).' },
    },
    {
      platform: { ru: 'Windows', en: 'Windows' },
      name: 'tridevyatoe-0.19.1-rc.1-windows-x64.zip',
      size: '273 МБ',
      sha256: '4c320e4341332b2250b40194b78330ae1157fdf62ec283ce8dce0f4102105649',
      howto: { ru: 'Распаковать и запустить Tridevyatoe.exe.', en: 'Unzip and run Tridevyatoe.exe.' },
    },
    {
      platform: { ru: 'Linux', en: 'Linux' },
      name: 'tridevyatoe-0.19.1-rc.1-linux-x86_64.tar.gz',
      size: '272 МБ',
      sha256: 'f202815f92093e705c479ceddc0e4c9760d90cbbd14d2c2f86ec3a7baeea11bf',
      howto: { ru: 'Распаковать и запустить Linux/Tridevyatoe.x86_64.', en: 'Extract and run Linux/Tridevyatoe.x86_64.' },
    },
  ].map((f) => ({ ...f, url: base + f.name })),
  note: {
    ru: 'На экране входа выберите «Настройки сервера» → «Тестовый», затем войдите.',
    en: 'On the login screen choose "Server settings" → "Test", then log in.',
  },
};

export const sums = 'SHA256SUMS';
