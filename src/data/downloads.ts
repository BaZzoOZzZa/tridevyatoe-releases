// Тестовая сборка 0.20.0-rc.1: файлы — в пре-релизе tridevyatoe-releases. Подключается только к тестовому серверу.
const base = 'https://github.com/BaZzoOZzZa/tridevyatoe-releases/releases/download/v0.20.0-rc.1/';

export const build = {
  version: '0.20.0-rc.1',
  channel: { ru: 'Тестовая сборка', en: 'Test build' },
  releaseUrl: 'https://github.com/BaZzoOZzZa/tridevyatoe-releases/releases/tag/v0.20.0-rc.1',
  files: [
    {
      platform: { ru: 'Android', en: 'Android' },
      name: 'tridevyatoe-0.20.0-rc.1.apk',
      size: '192 МБ',
      sha256: '7712c83df52244385feb156bcb3c1fd6bc40c473864972a9a48c82fad162500b',
      howto: { ru: 'Установить APK (разрешите установку из файла).', en: 'Install the APK (allow installs from this file).' },
    },
    {
      platform: { ru: 'Windows', en: 'Windows' },
      name: 'tridevyatoe-0.20.0-rc.1-windows-x64.zip',
      size: '273 МБ',
      sha256: '95ec88bc88b79eac5a60cf75d76f8e50ec392758e9b6347b5605f460bfa22051',
      howto: { ru: 'Распаковать и запустить Tridevyatoe.exe.', en: 'Unzip and run Tridevyatoe.exe.' },
    },
    {
      platform: { ru: 'Linux', en: 'Linux' },
      name: 'tridevyatoe-0.20.0-rc.1-linux-x86_64.tar.gz',
      size: '272 МБ',
      sha256: '6c1bab8d2ba34b26ece6090cb2bf79802922f8674d06944932f257c3cf43d472',
      howto: { ru: 'Распаковать и запустить Linux/Tridevyatoe.x86_64.', en: 'Extract and run Linux/Tridevyatoe.x86_64.' },
    },
  ].map((f) => ({ ...f, url: base + f.name })),
  note: {
    ru: 'На экране входа выберите «Настройки сервера» → «Тестовый», затем войдите.',
    en: 'On the login screen choose "Server settings" → "Test", then log in.',
  },
};

export const sums = 'SHA256SUMS';
