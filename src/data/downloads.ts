// Тестовая сборка 0.18.0-rc.1: файлы — в пре-релизе tridevyatoe-releases. Подключается только к тестовому серверу.
const base = 'https://github.com/BaZzoOZzZa/tridevyatoe-releases/releases/download/v0.18.0-rc.1/';

export const build = {
  version: '0.18.0-rc.1',
  channel: { ru: 'Тестовая сборка', en: 'Test build' },
  releaseUrl: 'https://github.com/BaZzoOZzZa/tridevyatoe-releases/releases/tag/v0.18.0-rc.1',
  files: [
    {
      platform: { ru: 'Android', en: 'Android' },
      name: 'tridevyatoe-0.18.0-rc.1.apk',
      size: '191 МБ',
      sha256: '419ddffbc6fbf8e651f7a11bd490c36b0c17f02daf515b910f35ef5b8286c3bf',
      howto: { ru: 'Установить APK (разрешите установку из файла).', en: 'Install the APK (allow installs from this file).' },
    },
    {
      platform: { ru: 'Windows', en: 'Windows' },
      name: 'tridevyatoe-0.18.0-rc.1-windows-x64.zip',
      size: '276 МБ',
      sha256: '11b6ac72cff1e3509b188d9416a6cd647cb8d8cc45d9de6cae97b1fef540ae0f',
      howto: { ru: 'Распаковать и запустить Tridevyatoe.exe.', en: 'Unzip and run Tridevyatoe.exe.' },
    },
    {
      platform: { ru: 'Linux', en: 'Linux' },
      name: 'tridevyatoe-0.18.0-rc.1-linux-x86_64.tar.gz',
      size: '275 МБ',
      sha256: 'd42171c8f53b8fc75437990ee2a84738c9e63058ce11bcd1ac1b40b259b82e30',
      howto: { ru: 'Распаковать и запустить Linux/Tridevyatoe.x86_64.', en: 'Extract and run Linux/Tridevyatoe.x86_64.' },
    },
  ].map((f) => ({ ...f, url: base + f.name })),
  note: {
    ru: 'На экране входа выберите «Настройки сервера» → «Тестовый», затем войдите.',
    en: 'On the login screen choose "Server settings" → "Test", then log in.',
  },
};

export const sums = 'SHA256SUMS';
