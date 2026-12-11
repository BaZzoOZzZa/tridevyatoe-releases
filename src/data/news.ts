export type Item = { date: string; version: string; title: { ru: string; en: string }; text: { ru: string; en: string } };

export const news: Item[] = [
  {
    date: '2026-12-11',
    version: '0.19.1-rc.1',
    title: { ru: 'Тестовая сборка 0.19.1-rc.1', en: 'Test build 0.19.1-rc.1' },
    text: {
      ru: 'У героев теперь ровный тон лица и рук, без полосы тени по лицу. Умения всех классов выровнены по уровням: у каждой линии к 80-му примерно одинаковое число умений, без долгих перерывов; старые умения сняты с полным возвратом очков. Исправлены тёмные фигурки на Android. Сборки Android, Linux и Windows — одной версии, подробности в заметках к выпуску.',
      en: 'Heroes now have an even skin tone on face and hands, without a shadow band across the face. Skills of all classes are rebalanced by level: every line gets about the same number of skills by level 80, without long gaps; retired skills are removed with a full skill-point refund. Dark figures on Android are fixed. Android, Linux and Windows builds share one version; see the release notes.',
    },
  },
];
