export type Item = { date: string; version: string; title: { ru: string; en: string }; text: { ru: string; en: string } };

export const news: Item[] = [
  {
    date: '2026-12-03',
    version: '0.18.0-rc.1',
    title: { ru: 'Тестовая сборка 0.18.0-rc.1', en: 'Test build 0.18.0-rc.1' },
    text: {
      ru: 'На телефоне боевая кнопка на месте «Атаки» показывает «Атака», «Собрать» или «Следующая цель» в зависимости от ситуации. Сглаживание и обводка героя стали чище. Сборка для проверки на тестовом сервере.',
      en: 'On phones the combat button in place of "Attack" shows "Attack", "Gather" or "Next target" depending on the situation. Hero outline and anti-aliasing are cleaner. This build is for testing on the test server.',
    },
  },
];
