export type Shot = {
  src: string;
  alt: { ru: string; en: string };
  caption: { ru: string; en: string };
};

export const gallery: Shot[] = [
  {
    src: 'gallery/0.21.0/01-buyan.png',
    alt: { ru: 'Персонаж у колодца в Ивановом селе', en: 'Character by the well in Ivanovo Selo' },
    caption: {
      ru: 'Иваново село на Буяне. Клиент 0.21.0 для Linux, тестовый сервер.',
      en: 'Ivanovo Selo on Buyan. Linux client 0.21.0 on the test server.',
    },
  },
  {
    src: 'gallery/0.21.0/02-hero.png',
    alt: { ru: 'Окно героя Ведуна', en: 'Vedun character window' },
    caption: {
      ru: 'Ведун 1-го уровня с посохом, ячейки снаряжения и характеристики.',
      en: 'Level 1 Vedun with a staff, equipment slots and character stats.',
    },
  },
  {
    src: 'gallery/0.21.0/03-ostrog.png',
    alt: { ru: 'Боец у ворот Долгового острога в Медограде', en: 'Fighter at the prison gates in Medograd' },
    caption: {
      ru: 'За воротами Долгового острога начинается спуск в Янтарную шахту.',
      en: 'Beyond the prison gates, the path descends into the Amber Mine.',
    },
  },
  {
    src: 'gallery/0.21.0/04-guide.png',
    alt: { ru: 'Игровой гайд Бойца', en: 'Fighter game guide' },
    caption: {
      ru: 'Доступные профессии Бойца и кнопки «Показать путь» к наставникам.',
      en: 'The Fighter’s guide shows available professions and routes to mentors.',
    },
  },
  {
    src: 'gallery/0.21.0/05-mine.png',
    alt: { ru: 'Янтарная шахта с сенсорным управлением', en: 'Amber Mine with touch controls' },
    caption: {
      ru: 'Рудокоп Прохор в Янтарной шахте. Сенсорное управление на Linux.',
      en: 'Prokhor the miner in the Amber Mine. Touch controls on Linux.',
    },
  },
  {
    src: 'gallery/0.21.0/06-map.png',
    alt: { ru: 'Карта Медограда и Златогорья', en: 'Map of Medograd and Zlatogorye' },
    caption: {
      ru: 'Медоград и Златогорье. Золотой пунктир показывает путь на карте.',
      en: 'Medograd and Zlatogorye. The dotted gold line marks the route.',
    },
  },
];
