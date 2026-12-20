export type Shot = {
  src: string;
  alt: { ru: string; en: string };
  caption: { ru: string; en: string };
};

// Скриншоты — клиент 0.18.0-rc.1 (Android). Тестовые имена и номера размыты.
export const gallery: Shot[] = [
  {
    src: 'gallery/mobile/01-login.png',
    alt: { ru: 'Экран входа', en: 'Login screen' },
    caption: {
      ru: 'Экран входа в клиенте 0.18.0-rc.1: аккаунт, пароль и настройки сервера. В актуальной версии боевой сервер выбирается автоматически.',
      en: 'The login screen in client 0.18.0-rc.1: account, password and server settings. The current version selects the live server automatically.',
    },
  },
  {
    src: 'gallery/mobile/02-hero-select.png',
    alt: { ru: 'Выбор героя', en: 'Hero selection' },
    caption: {
      ru: 'Выбор героя: портрет, класс и уровень персонажа. Кнопки «Войти этим героем», «Новый персонаж» и «Войти в мир».',
      en: 'Hero selection: portrait, class and level. Buttons: enter with this hero, new character, enter the world.',
    },
  },
  {
    src: 'gallery/mobile/03-world.png',
    alt: { ru: 'Мир острова Буян', en: 'World of Buyan island' },
    caption: {
      ru: 'Мир острова Буян: полоса здоровья героя, мини-карта со стрелкой к цели и задание от наставника. Справа внизу — кнопка действия: без выбранной цели она показывает «Следующая цель» или «Собрать», если рядом есть что подобрать.',
      en: 'The world of Buyan island: health bar, minimap with an arrow to the target, a quest from a mentor. Bottom-right is the action button: with no target selected it shows "Next target" or "Gather" when there is something to pick up nearby.',
    },
  },
  {
    src: 'gallery/linux/01-login.png',
    alt: { ru: 'Linux: экран входа', en: 'Linux: login screen' },
    caption: {
      ru: 'Linux-клиент 0.18.0-rc.1: архивный экран входа с настройками сервера. В актуальной версии боевой сервер выбирается автоматически.',
      en: 'Linux client 0.18.0-rc.1: the archived login screen with server settings. The current version selects the live server automatically.',
    },
  },
  {
    src: 'gallery/linux/02-hero-select.png',
    alt: { ru: 'Linux: выбор героя', en: 'Linux: hero selection' },
    caption: {
      ru: 'Linux: выбор героя — портрет и класс персонажа (Боец, 1 уровень). Кнопки «Войти этим героем», «Новый персонаж» и «Войти в мир».',
      en: 'Linux: hero selection — portrait and class (Fighter, level 1). Buttons: enter with this hero, new character, enter the world.',
    },
  },
  {
    src: 'gallery/linux/03-world.png',
    alt: { ru: 'Linux: мир острова Буян', en: 'Linux: world of Buyan island' },
    caption: {
      ru: 'Linux: мир острова Буян — полоса здоровья героя, мини-карта, панель умений и кнопки «Атака» и «Цель». Стартовое обучение открыто в окне «Проводник».',
      en: 'Linux: the world of Buyan island — health bar, minimap, skill bar and the "Attack" and "Target" buttons. The starter guide window is open.',
    },
  },
];
