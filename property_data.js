export const PROPERTY_DB = {
    'tracksuit': { 
        name: 'Костюм Abibas', 
        desc: 'Три полоски — залог успеха. Не жмет.', 
        cost: 300, 
        currency: 'rub',
        type: 'wear',
        bonus: { authority: 2 },
        text: 'Пацаны уважают, на районе свой.'
    },
    'leather_jacket': { 
        name: 'Кожанка (б/у)', 
        desc: 'С плеча старшего брата. Немного велика.', 
        cost: 600, 
        currency: 'rub',
        type: 'wear',
        bonus: { authority: 5 },
        text: 'В ней тепло, и нож не сразу пробьет.'
    },
    'pager': { 
        name: 'Пейджер Motorola', 
        desc: 'Ты на связи. Пищит важно.', 
        cost: 1500, 
        currency: 'rub',
        type: 'device',
        bonus: { charisma: 1, info: true },
        text: 'Абонент просил перезвонить.'
    },
    'player_cassette': { 
        name: 'Плеер Walkman', 
        desc: 'Музыка нас связала. Китайская копия.', 
        cost: 400, 
        currency: 'rub',
        type: 'device',
        bonus: { mood: 10 },
        text: 'Батарейки жрет как не в себя.'
    },
    'garage_metal': { 
        name: 'Гараж-ракушка', 
        desc: 'Храм мужика. Хлам и соленья.', 
        cost: 300,
        currency: 'dollars',
        maintenance: 50,
        type: 'place',
        bonus: { mood: 5, storage: true },
        text: 'Здесь пахнет бензином и свободой.'
    },
    'vaz_2106': { 
        name: 'ВАЗ 2106 "Шаха"', 
        desc: 'Ласточка. Иногда заводится.', 
        cost: 600,
        currency: 'dollars',
        maintenance: 200,
        type: 'transport',
        bonus: { move: 1 },
        text: 'Ты теперь автомобилист. Готовь деньги.'
    },
    'gold_chain': { 
        name: 'Цепь "Гимнаст"', 
        desc: 'Золото (позолота). Толщиной с палец.', 
        cost: 2000, 
        currency: 'rub',
        type: 'wear',
        bonus: { authority: 8, charisma: 2 },
        text: 'Блестит на солнце, слепит врагов.'
    },
    'kiosk_burnt': { 
        name: 'Ларек (сгоревший)', 
        desc: 'Требует ремонта. Место хлебное.', 
        cost: 1000,
        currency: 'dollars',
        maintenance: 100,
        type: 'business_spot',
        bonus: { passive_income: 0 },
        text: 'Нужно вложиться, чтобы заработало.'
    },
    'vhs_player': { 
        name: 'Видак Panasonic', 
        desc: 'Смотрим Рэмбо и Эммануэль.', 
        cost: 2500, 
        currency: 'rub',
        type: 'device',
        bonus: { mood: 15, intel: 1 },
        text: 'Весь подъезд ходит к тебе в гости.'
    },
    'jeep_cherokee': { 
        name: 'Jeep Grand Cherokee', 
        desc: 'Широкий. Жрет бензин ведрами.', 
        cost: 15000, 
        currency: 'dollars',
        maintenance: 500,
        type: 'transport',
        bonus: { authority: 20, move: 2 },
        text: 'Дорогу уступают даже трамваи.'
    },
    'crimson_jacket': { 
        name: 'Малиновый Пиджак', 
        desc: 'Вершина стиля. Видно из космоса.', 
        cost: 1000,
        currency: 'dollars',
        type: 'wear',
        bonus: { authority: 50, charisma: 10 },
        text: 'Ты - хозяин жизни.'
    },
    'mobile_brick': { 
        name: 'Мобила "Кирпич"', 
        desc: 'Nokia Mobira. Можно убить, если кинуть.', 
        cost: 5000, 
        currency: 'dollars',
        maintenance: 50,
        type: 'device',
        bonus: { authority: 15, business_speed: 1.2 },
        text: 'Алло, это я!'
    },
    'euro_renov_flat': { 
        name: 'Квартира с евроремонтом', 
        desc: 'Джакузи, арки, ковры.', 
        cost: 40000, 
        currency: 'dollars',
        maintenance: 200,
        type: 'place',
        bonus: { mood: 30, energy_recovery: 1 },
        text: 'Жить красиво не запретишь.'
    },
    'guard_dog': { 
        name: 'Ротвейлер Тайсон', 
        desc: 'Ест больше тебя. Любит детей (на завтрак).', 
        cost: 1000, 
        currency: 'rub',
        maintenance: 100,
        type: 'security',
        bonus: { defense: 10 },
        text: 'Гав-гав. Это значит "не подходи".'
    },
    'sauna_private': { 
        name: 'Своя Сауна', 
        desc: 'Сруб, девочки, веники. Бизнес-встречи.', 
        cost: 20000, 
        currency: 'dollars',
        maintenance: 300,
        type: 'business_spot',
        bonus: { passive_income: 500, mood: 20 },
        text: 'Здесь решаются вопросы.'
    }
};
