// Тестовая сборка 0.18.0-rc.5: файлы — в пре-релизе tridevyatoe-releases. Подключается только к тестовому серверу.
const base = 'https://github.com/BaZzoOZzZa/tridevyatoe-releases/releases/download/v0.18.0-rc.5/';

export const build = {
  version: '0.18.0-rc.5',
  channel: { ru: 'Тестовая сборка', en: 'Test build' },
  releaseUrl: 'https://github.com/BaZzoOZzZa/tridevyatoe-releases/releases/tag/v0.18.0-rc.5',
  files: [
    {
      platform: { ru: 'Android', en: 'Android' },
      name: 'tridevyatoe-0.18.0-rc.5.apk',
      size: '191 МБ',
      sha256: 'c47f7b84c0d993932a36235b01170f5e538ba419e076b6b193fba8afb284ae1b',
      howto: { ru: 'Установить APK (разрешите установку из файла).', en: 'Install the APK (allow installs from this file).' },
    },
    {
      platform: { ru: 'Windows', en: 'Windows' },
      name: 'tridevyatoe-0.18.0-rc.5-windows-x64.zip',
      size: '191 МБ',
      sha256: 'f7e777393a466fc4239cb9753b486af3358293fe5ce6cfb64e4617133ee2c04d',
      howto: { ru: 'Распаковать и запустить Tridevyatoe.exe.', en: 'Unzip and run Tridevyatoe.exe.' },
    },
    {
      platform: { ru: 'Linux', en: 'Linux' },
      name: 'tridevyatoe-0.18.0-rc.5-linux-x86_64.tar.gz',
      size: '189 МБ',
      sha256: 'e986b71301815af8b6ba8262617393502ec93ae7960dee9d08d0e2dfb78edea6',
      howto: { ru: 'Распаковать и запустить Linux/Tridevyatoe.x86_64.', en: 'Extract and run Linux/Tridevyatoe.x86_64.' },
    },
  ].map((f) => ({ ...f, url: base + f.name })),
  note: {
    ru: 'На экране входа выберите «Настройки сервера» → «Тестовый», затем войдите.',
    en: 'On the login screen choose "Server settings" → "Test", then log in.',
  },
};

export const sums = 'SHA256SUMS';
