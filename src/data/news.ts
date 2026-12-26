export type Item = { date: string; version: string; title: { ru: string; en: string }; text: { ru: string; en: string } };

export const news: Item[] = [
  {
    date: '2026-12-26',
    version: '0.24.0',
    title: { ru: 'Новые облики Лешего, Тугарина и Джинна', en: 'A new look for Leshy, Tugarin and the Djinn' },
    text: {
      ru: 'У многих обитателей царства новый облик. Леший-хозяин, Тугарин-критик и Джинн теперь и двигаются иначе. На Буяне присмотритесь к берёзам и дозорным башням, а на пристани Медограда — к бочкам и банкам с мёдом. В Лукоморье загляните к рыбаку Ерофею. Теперь он придерживает удочку левой рукой.',
      en: 'Many creatures across the realm have a new look. Leshy the Master, Tugarin the Critic and the Djinn move differently, too. Look for the new birches and watchtowers on Buyan, then spot the barrels and honey jars on the docks in Medograd. In Lukomorye, watch how Erofei steadies his fishing rod with his left hand.',
    },
  },
  {
    date: '2026-12-21',
    version: '0.21.0',
    title: { ru: 'Новые кварталы, девять глав и рейсы к угодьям', en: 'New districts, nine chapters and hunting routes' },
    text: {
      ru: 'В Гвидоновом граде, Медограде, Хрустальном и Стольном градах появились новые улицы и кварталы, а за Мостовыми воротами — рыбацкий посад. Две истории посвящены вестовому ершу, три задания продолжают историю стекловаров. В Медограде, Хрустальном граде и Темноборье добавлены 36 заданий в девяти главах. Отдельное расследование «Зарубка поперёк долга» ведёт от Палаты весов к Янтарной шахте. Выясните, почему рудокопу Прохору записали два рейса под одной зарубкой. В обучении появился шестой урок «Учебный двор Скомороха». Извозчики пяти земель предлагают рейсы к 22 охотничьим угодьям. Змеиные горы стали цепью пиков, а пещера Чёрной гривы — кольцевым маршрутом. Сюжет «Конька-Горбунка» доступен и после превышения рекомендованного уровня, прежние условия сохранены.',
      en: 'New streets and districts have appeared in Gvidonov Grad, Medograd, Khrustalny Grad and Stolny Grad, along with a fishing settlement beyond the Mostovye Gate. Two stories follow the messenger ruffe, while three quests continue the glassmakers\' story. Medograd, Khrustalny Grad and Temnoborye add 36 quests across nine chapters. A separate investigation, “A Mark Against the Debt,” takes you from the weighhouse to the amber mine. Find out why two ore runs were recorded under a single notch for Prokhor the miner. The opening tutorials now include a sixth lesson, “Skomorokh\'s Training Yard.” Drivers across five lands offer routes to 22 hunting grounds. The Zmeinye Mountains form a chain of peaks, and Chernaya Griva cave offers a loop route. The Humpbacked Horse keeps its existing requirements and remains available above the recommended level.',
    },
  },
  {
    date: '2026-12-15',
    version: '0.21.0-rc.1',
    title: { ru: 'Путь в Хрустальный град и Темноборье', en: 'Set sail for Khrustalny Grad and Temnoborye' },
    text: {
      ru: 'С пристани Буяна теперь можно отплыть в Хрустальный град и Темноборье. В первом краю охотятся с 50-го уровня, а в окрестностях Огнеславля и Студенца можно вырасти до 80-го. На Буяне, в Лукоморье и Медограде появилось 96 новых охотничьих угодий.',
      en: 'Ships now sail from Buyan to Khrustalny Grad and Temnoborye. Start hunting in Khrustalny Grad at level 50, then head north to Ogneslavl and Studenets to reach level 80. Buyan, Lukomorye and Medograd have 96 new hunting grounds.',
    },
  },
  {
    date: '2026-12-14',
    version: '0.20.0-rc.2',
    title: { ru: 'Тестовая сборка 0.20.0-rc.2', en: 'Test build 0.20.0-rc.2' },
    text: {
      ru: 'Двенадцать заданий, включая цепочку «Гуси-лебеди», теперь проходят в Лукоморье. На телефоне уведомления больше не закрывают героя, а на карте проще разглядеть цель и расстояние до неё. При первом запуске игра сама выбирает тестовый сервер.',
      en: 'Twelve quests, including the Geese-Swans story, now take place in Lukomorye. On phones, quest updates no longer cover your character, and the map makes it easier to see your destination and how far away it is. The game selects the test server on first launch.',
    },
  },
  {
    date: '2026-12-13',
    version: '0.20.0-rc.1',
    title: { ru: 'Тестовая сборка 0.20.0-rc.1', en: 'Test build 0.20.0-rc.1' },
    text: {
      ru: 'Большое обновление для телефона: исправлены управление, диалоги, клавиатура и переходы между окнами, кнопки общения стали крупнее, пазл и погоня удобнее для пальцев. Сданные поручения больше не теряются после входа. При первом запуске выберите в настройках сервер «Тестовый». Сборки Android, Linux и Windows — одной версии, подробности в заметках к выпуску.',
      en: 'A big update for phones: controls, dialogues, the keyboard and switching between windows are fixed, talk buttons are larger, and the puzzle and chase are easier to play by touch. Turned-in errands are no longer lost after logging in. On first launch, pick the "Test" server in settings. Android, Linux and Windows builds share one version; see the release notes for details.',
    },
  },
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
