export type Item = { date: string; version: string; title: { ru: string; en: string }; text: { ru: string; en: string } };

export const news: Item[] = [
  {
    date: '2026-12-07',
    version: '0.18.0-rc.5',
    title: { ru: 'Тестовая сборка 0.18.0-rc.5', en: 'Test build 0.18.0-rc.5' },
    text: {
      ru: 'Новое: на телефоне умение можно назначить на кнопку «Атака» (настройки → «Кнопка «Атака»»). Сборки для Android, Linux и Windows из одной версии. Что изменилось — в заметках к релизу.',
      en: 'New: on phones a skill can be assigned to the "Attack" button (Settings → "Attack button"). Android, Linux and Windows builds are from the same version. See the release notes for changes.',
    },
  },
];
