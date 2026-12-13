// Тестовая сборка 0.20.0-rc.2: файлы — в пре-релизе tridevyatoe-releases. Подключается только к тестовому серверу.
const base = 'https://github.com/BaZzoOZzZa/tridevyatoe-releases/releases/download/v0.20.0-rc.2/';

export const build = {
  version: '0.20.0-rc.2',
  channel: { ru: 'Тестовая сборка', en: 'Test build' },
  releaseUrl: 'https://github.com/BaZzoOZzZa/tridevyatoe-releases/releases/tag/v0.20.0-rc.2',
  files: [
    {
      platform: { ru: 'Android', en: 'Android' },
      name: 'tridevyatoe-0.20.0-rc.2.apk',
      size: '192 МБ',
      sha256: 'b2784ab4d79b501c280f13b45bd6f5d2d55f686bfc2a91dbf98590bc67632a23',
      howto: { ru: 'Установить APK (разрешите установку из файла).', en: 'Install the APK (allow installs from this file).' },
    },
    {
      platform: { ru: 'Windows', en: 'Windows' },
      name: 'tridevyatoe-0.20.0-rc.2-windows-x64.zip',
      size: '273 МБ',
      sha256: '6f7bfaf7fb78c937f5007a2eee9c3e957b8ae28d59891f3d1f7943702991def8',
      howto: { ru: 'Распаковать и запустить Tridevyatoe.exe.', en: 'Unzip and run Tridevyatoe.exe.' },
    },
    {
      platform: { ru: 'Linux', en: 'Linux' },
      name: 'tridevyatoe-0.20.0-rc.2-linux-x86_64.tar.gz',
      size: '271 МБ',
      sha256: '8d2965c3d05b7313092e21e6bd45e2d3b28835ce30b4678cf1a4d0a30a0da928',
      howto: { ru: 'Распаковать и запустить Linux/Tridevyatoe.x86_64.', en: 'Extract and run Linux/Tridevyatoe.x86_64.' },
    },
  ].map((f) => ({ ...f, url: base + f.name })),
  note: {
    ru: 'Тестовый сервер выбирается автоматически. Если задание уже начато, откройте журнал и проверьте, где его продолжить.',
    en: 'The test server is selected automatically. For quests already in progress, check your journal for the next location.',
  },
};

export const sums = 'SHA256SUMS';
