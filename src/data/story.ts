import { featureVersion } from './packages.mjs';
import { compatibility, published, serverOnly } from './downloads';

export const story = {
  version: featureVersion,
  date: serverOnly ? '' : published,
  title: { ru: 'По следам Колобка', en: 'On Kolobok’s trail' },
  intro: {
    ru: 'С окошка пропал Колобок, а вместе с ним и полотенце. На площади у колодца остался странный узор в муке. Загляните к Деду Тихону в Ивановом селе на Буяне. Чьей помощи попросите — Марфы или Жучки?',
    en: 'Kolobok has vanished from the windowsill, and the towel is gone too. There’s a curious pattern in the flour by the village well. Visit Grandpa Tikhon in Ivanovo on the island of Buyan. Will you take the scrap of cloth to Marfa or let Zhuchka the dog pick up the scent?',
  },
  text: {
    ru: 'У «Крошек на амбарном замке» новое начало. Выбор улики влияет на развязку. Если вы уже начали поиски во дворе, можно продолжить прежним путём.',
    en: 'The opening of Kolobok’s story has changed. Your choice of clue shapes the ending. If you already started in the yard, you can continue along the original route.',
  },
  changes: serverOnly ? { ru: [compatibility.ru], en: [compatibility.en] } : {
    ru: [
      'Подсказка над жителем покажет, можно ли взять или сдать поручение.',
      'В журнале появилась «Цепочка» с событиями истории. Как и прежде, у закреплённого поручения можно нажать «Путь». Кнопка доступна, когда маршрут готов.',
      'У десяти видов животных Буяна, включая гусей, кошек и рыб, поправили направление движения.',
      'На ПК в настройках игры можно сменить режим экрана и разрешение. На подтверждение есть 15 секунд.',
    ],
    en: [
      'Open the hint above a villager to see whether you can take on a quest or turn one in.',
      'Revisit earlier events in the new story view in your journal. As before, you can get directions from the quest tracker when a route is ready.',
      'Ten kinds of animals on Buyan now face the right way as they move, including geese, cats and fish.',
      'On PC, try a new display mode or resolution in the game settings. You have 15 seconds to confirm the change.',
    ],
  },
};
