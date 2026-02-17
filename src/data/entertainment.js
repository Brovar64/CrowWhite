export const ENTERTAINMENT = [
  {
    id: 'tv',
    name: 'Смотреть "Поле Чудес"',
    description: 'Якубович крутит барабан, а вы крутитесь по жизни.',
    cost: 0,
    energyCost: 1,
    mood: 8,
    image: '📺'
  },
  {
    id: 'sega',
    name: 'Рубиться в Dendy',
    description: 'Танчики! Оранжевый картридж 9999 in 1.',
    cost: 0,
    energyCost: 1,
    mood: 12,
    req: { computer: true }, // Changed from { item: 'computer' } to match system
    image: '🎮'
  },
  {
    id: 'semki',
    name: 'Щелкать семки',
    description: 'Медитативный процесс. Развивает мелкую моторику и авторитет.',
    cost: 2,
    energyCost: 0,
    mood: 5,
    image: '🌻'
  },
  {
    id: 'beer_podezd',
    name: 'Пивко в падике',
    description: 'Тепло, уютно, на стенах надписи. Романтика.',
    cost: 15,
    energyCost: 1,
    mood: 20,
    image: '🍺'
  },
  {
    id: 'kiosk',
    name: 'Батончик "Сникерс"',
    description: 'Заморский батончик. Вы чувствуете себя человеком.',
    cost: 25,
    energyCost: 0,
    mood: 10,
    energyRestore: 1,
    image: '🍫'
  },
  {
    id: 'kasseta',
    name: 'Перемотать кассету карандашом',
    description: 'Экономит батарейки в плеере. Успокаивает нервы.',
    cost: 0,
    energyCost: 0,
    mood: 3,
    image: '✏️'
  },
  {
    id: 'disco',
    name: 'Дискотека в ДК',
    description: 'Медляк под "Нэнси". Шанс получить по лицу или найти любовь.',
    cost: 50,
    energyCost: 2,
    mood: 45,
    image: '💃'
  },
  {
    id: 'video_salon',
    name: 'Видеосалон',
    description: 'Гнусавый переводчик и Брюс Ли. Эпичность зашкаливает.',
    cost: 30,
    energyCost: 1,
    mood: 30,
    buff: {
        id: 'action_hero',
        duration: 3,
        name: 'Дух боевика',
        desc: 'Макс. Энергия +1',
        effect: 'max_energy',
        value: 1
    },
    image: '📼'
  },
  {
    id: 'gazeta',
    name: 'Читать "Спид-Инфо"',
    description: 'Шокирующие истории про инопланетян и пуган. Познавательно.',
    cost: 5,
    energyCost: 1,
    mood: 15,
    image: '📰'
  },
  {
    id: 'yupi',
    name: 'Запивон "Yupi"',
    description: 'Химия в чистом виде. Бодрит не по-детски!',
    cost: 10,
    energyCost: 0,
    mood: 5,
    buff: {
        id: 'sugar_rush',
        duration: 2,
        name: 'Сахарный шок',
        desc: 'Макс. Энергия +2',
        effect: 'max_energy',
        value: 2
    },
    image: '🥤'
  }
];
