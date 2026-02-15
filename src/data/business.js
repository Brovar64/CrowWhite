export const BUSINESS_DB = {
    'seeds': {
        id: 'seeds',
        name: 'Бабки с семечками',
        cost: 500,
        currency: 'rub',
        income: 50,
        risk: 0,
        desc: 'Нанять бабушек у метро. Стабильно, но мало.',
        req: {}
    },
    'kiosk': { 
        id: 'kiosk',
        name: 'Ларек "24 Часа"', 
        cost: 3000,
        currency: 'rub',
        income: 200,
        risk: 1,
        desc: 'Пиво, воды, сникерсы. Ночью могут разбить стекло.',
        req: {}
    },
    'cassette_stall': {
        id: 'cassette_stall',
        name: 'Лото с кассетами',
        cost: 1500,
        currency: 'rub',
        income: 120,
        risk: 1,
        desc: 'Шансон, Попса, Рок. Перепись с одной кассеты на другую.',
        req: { tech: 1 }
    },
    'shawarma': {
        id: 'shawarma',
        name: 'Шаурма у Ашота',
        cost: 5000,
        currency: 'rub',
        income: 350,
        risk: 2,
        desc: 'Мясо неизвестного происхождения. СЭС иногда наезжает.',
        req: {}
    },
    'vodka_stall': {
        id: 'vodka_stall',
        name: 'Точка с "Роялем"',
        cost: 4000,
        currency: 'rub',
        income: 500,
        risk: 4,
        desc: 'Спирт "Royal" разбавленный. Клиенты буйные.',
        req: { authority: 2 }
    },
    'video': { 
        id: 'video',
        name: 'Видеосалон', 
        cost: 1000,
        currency: 'dollars',
        income: 400,
        risk: 3,
        desc: 'Телевизор, видак и 20 стульев. Брюс Ли кормит семью.',
        req: { tech: 2, video_admin: true }
    },
    'clothing_market': {
        id: 'clothing_market',
        name: 'Палатка с джинсами',
        cost: 1500,
        currency: 'dollars',
        income: 600,
        risk: 2,
        desc: 'Варенки, пирамиды. Примерочная на картонке в мороз.',
        req: { economy: 2 }
    },
    'computer_club': {
        id: 'computer_club',
        name: 'Компьютерный Клуб',
        cost: 3000,
        currency: 'dollars',
        income: 1000,
        risk: 3,
        desc: 'Doom, Heretic, Warcraft. Школьники несут деньги рекой.',
        req: { tech: 3, computer: true }
    },
    'exchange': { 
        id: 'exchange',
        name: 'Обменник Валюты', 
        cost: 5000,
        currency: 'dollars',
        income: 1500,
        risk: 6,
        desc: 'Курс скачет, маржа капает. Опасно без крыши.',
        req: { economy: 3, security: true }
    },
    'pawn_shop': {
        id: 'pawn_shop',
        name: 'Ломбард',
        cost: 6000,
        currency: 'dollars',
        income: 1200,
        risk: 4,
        desc: 'Скупаем краденое, продаем как свое.',
        req: { authority: 3, law: 1 }
    },
    'service_station': {
        id: 'service_station',
        name: 'Автосервис в гаражах',
        cost: 4000,
        currency: 'dollars',
        income: 900,
        risk: 2,
        desc: 'Разборка и ремонт. Запчасти от угнанных авто.',
        req: { tech: 4, garage: true }
    },
    'security_agency': {
        id: 'security_agency',
        name: 'ЧОП "Центуріон"',
        cost: 8000,
        currency: 'dollars',
        income: 2000,
        risk: 7,
        desc: 'Охрана ларьков и разборки по вызову.',
        req: { security_lic: true, authority: 5 }
    },
    'night_club': {
        id: 'night_club',
        name: 'Ночной Клуб "Кислота"',
        cost: 15000,
        currency: 'dollars',
        income: 3500,
        risk: 5,
        desc: 'Техно, рейв, вещества. Золотая молодежь.',
        req: { charisma: 5, management: 2 }
    },
    'casino': {
        id: 'casino',
        name: 'Казино "Удача"',
        cost: 30000,
        currency: 'dollars',
        income: 6000,
        risk: 8,
        desc: 'Рулетка, блэкджек. Здесь проигрывают квартиры.',
        req: { law: 3, authority: 8 }
    },
    'mmm': {
        id: 'mmm',
        name: 'Финансовая Пирамида',
        cost: 10000,
        currency: 'dollars',
        income: 10000, 
        risk: 9,
        desc: 'Куплю жене сапоги! Сегодня платим, завтра исчезаем.',
        req: { charisma: 8, economy: 5, no_conscience: true }
    },
    'bank': {
        id: 'bank',
        name: 'Коммерческий Банк',
        cost: 100000,
        currency: 'dollars',
        income: 15000,
        risk: 3,
        desc: 'Кредиты под 300% годовых. Серьезный бизнес.',
        req: { economy: 10, management: 5, law: 5 }
    },
    'oil_export': {
        id: 'oil_export',
        name: 'Экспорт Нефти',
        cost: 500000,
        currency: 'dollars',
        income: 50000,
        risk: 5,
        desc: 'Труба - это наше все.',
        req: { elite: true, authority: 10 }
    }
};

export const RACKET_EVENTS = {
    'pay': { name: 'Заплатить дань', desc: 'Потерять недельный доход.', costType: 'money' },
    'security': { name: 'Охрана', desc: 'Нанять чоповцев (-500₽). Шанс 80%.', cost: 500 },
    'police': { name: 'Милиция', desc: 'Сдать бандитов. Нужны связи (Милиционер).', req: 'police_friend' }, 
    'fight': { name: 'Стрелка', desc: 'Попробовать отбиться силой. Нужна "Сила".', req: 'strength' }
};
