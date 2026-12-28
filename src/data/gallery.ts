import type { ImageMetadata } from 'astro';
import road from '../assets/gallery/0.24.0/01-road.png';
import fight from '../assets/gallery/0.24.0/02-fight.png';
import forest from '../assets/gallery/0.24.0/03-forest.png';
import erofey from '../assets/gallery/0.24.0/04-erofey.png';
import pier from '../assets/gallery/0.24.0/05-pier.png';
import rabbit from '../assets/gallery/0.24.0/06-rabbit.png';
import hud from '../assets/gallery/0.24.0/07-hud.png';

export const captureVersion = '0.24.0';

type Shot = {
  src: ImageMetadata;
  alt: { ru: string; en: string };
  caption: { ru: string; en: string };
};

export const hero: Shot = {
  src: fight,
  alt: {
    ru: 'Боец против бородатого Деда-Полевика в короне. Слева подступают полевички.',
    en: 'A fighter faces the bearded, crowned Field Elder as little field spirits close in from the left.',
  },
  caption: { ru: 'Поединок с Дедом-Полевиком на Буяне', en: 'Facing the Field Elder on Buyan' },
};

export const gallery: Shot[] = [
  {
    src: road,
    alt: {
      ru: 'Героиня в белой рубахе встречает Бабку Агафью между деревянными избами',
      en: 'A hero in a white tunic meets Granny Agafya between log cabins',
    },
    caption: { ru: 'Встреча в Ивановом селе', en: 'Meeting Granny Agafya in Ivanovo Selo' },
  },
  {
    src: forest,
    alt: {
      ru: 'Старший волколак в зелёной броне стоит перед двумя ловчими среди берёз',
      en: 'An elder werewolf in green armour stands in front of two hunters among the birches',
    },
    caption: { ru: 'Волколаки Лешачьей дубравы', en: 'Werewolves of the Leshy Grove' },
  },
  {
    src: pier,
    alt: {
      ru: 'Ладья с лебединой головой и полосатым парусом у деревянных мостков',
      en: 'A boat with a swan’s head on the prow and a striped sail beside a wooden pier',
    },
    caption: { ru: 'Ладья Гвидона у пристани Буяна', en: 'Gvidon’s boat at the pier on Buyan' },
  },
  {
    src: erofey,
    alt: {
      ru: 'Рыбак в зелёной шляпе держит удочку у бревенчатой избы',
      en: 'A fisherman in a green hat holds a fishing rod beside a log cabin',
    },
    caption: { ru: 'Ерофей в Тихой Заводи, Лукоморье', en: 'Erofei in Tikhaya Zavod, Lukomorye' },
  },
  {
    src: rabbit,
    alt: {
      ru: 'Длинноухий заяц с золотым колоском в зубах посреди зелёного поля',
      en: 'A long-eared hare holds a golden ear of wheat in its teeth in a green field',
    },
    caption: { ru: 'Завтрак Ушана', en: 'Ushan’s breakfast' },
  },
  {
    src: hud,
    alt: {
      ru: 'Боец и Дед-Полевик на поле. Вверху видны здоровье и мини-карта, внизу — умения.',
      en: 'A fighter battles the Field Elder with health bars and a minimap above and skills below.',
    },
    caption: { ru: 'Бой на меже глазами игрока', en: 'A player’s view of the fight at the field’s edge' },
  },
];
