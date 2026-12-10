export type Item = { date: string; version: string; title: { ru: string; en: string }; text: { ru: string; en: string } };

export const news: Item[] = [
  {
    date: '2026-12-10',
    version: '0.19.0-rc.1',
    title: { ru: 'Тестовая сборка 0.19.0-rc.1', en: 'Test build 0.19.0-rc.1' },
    text: {
      ru: 'Все герои перерисованы в стиле жителей Буяна: круглая голова, простое доброе лицо, сочные цвета и узнаваемые метки классов — шишак Богатыря, звёздный колпак Чародея, кувалда Кузнеца. Броня на новых телах пока может сидеть неточно. Сборки Android, Linux и Windows — одной версии, подробности в заметках к выпуску.',
      en: 'All heroes are redrawn in the style of Buyan townsfolk: round heads, simple friendly faces, juicy colours and clear class marks — the Bogatyr helmet, the Charodey starry hat, the Smith hammer. Armour may not fit the new bodies perfectly yet. Android, Linux and Windows builds share one version; see the release notes for details.',
    },
  },
];
