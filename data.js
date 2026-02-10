export const CARDS_DB = {
    // --- ДВИЖЕНИЕ (Move) ---
    'walk': { name: 'Пешком', desc: 'Прогулка. 1 клетка.', cost: 0, type: 'move', val: 1 },
    'bus': { name: 'Автобус', desc: 'Толкотня. 2 клетки.', cost: 1, type: 'move', val: 2 },
    'taxi': { name: 'Такси', desc: 'С ветерком. 3 клетки.', cost: 1, type: 'move', val: 3 },
    'metro': { name: 'Метро', desc: 'Под землей. 4 клетки.', cost: 2, type: 'move', val: 4 },
    'volga': { name: 'Волга', desc: 'Личный водитель. 5 клеток.', cost: 2, type: 'move', val: 5 },
    'limo': { name: 'Лимузин', desc: 'Понты. 6 клеток.', cost: 3, type: 'move', val: 6 },
    'sprint': { name: 'Рывок', desc: 'Беги, Форест! 3 клетки.', cost: 0, type: 'move', val: 3 },

    // --- ЭНЕРГИЯ (Energy) ---
    'coffee': { name: 'Кофе 3в1', desc: 'Бодрость. +1 Энергия.', cost: 0, type: 'energy', val: 1 },
    'cola': { name: 'Кола', desc: 'Сахар и кофеин. +2 Энергии.', cost: 1, type: 'energy', val: 2 },
    'sauna': { name: 'Баня', desc: 'Полный релакс. +3 Энергии.', cost: 2, type: 'energy', val: 3 },
    'spirit': { name: 'Спирт "Рояль"', desc: 'Жестко, но бодрит. +2 Энергии.', cost: 0, type: 'energy', val: 2 },

    // --- БИРЖА (Market) ---
    'pump_oil': { name: 'Слух: Нефть', desc: 'Нефть растет (x1.5).', cost: 1, type: 'market', target: 'oil', val: 1.5 },
    'pump_gold': { name: 'Слух: Золото', desc: 'Золото растет (x1.5).', cost: 1, type: 'market', target: 'gold', val: 1.5 },
    'pump_mmm': { name: 'Реклама МММ', desc: 'Леня обещает! МММ x2.', cost: 1, type: 'market', target: 'mmm', val: 2.0 },
    'dump_oil': { name: 'Кризис: Нефть', desc: 'Нефть падает (x0.7).', cost: 1, type: 'market', target: 'oil', val: 0.7 },
    'dump_gold': { name: 'Кризис: Золото', desc: 'Золото падает (x0.7).', cost: 1, type: 'market', target: 'gold', val: 0.7 },

    // --- ЗАЩИТА (Buff) ---
    'roof_1': { name: 'Крыша МВД', desc: 'Игнор 1 плохого события.', cost: 1, type: 'buff', effect: 'shield' },
    'roof_2': { name: 'Братки', desc: 'Игнор 1 плохого события.', cost: 2, type: 'buff', effect: 'shield' },
    'lawyer': { name: 'Юрист', desc: 'Законно отбивает проблемы.', cost: 1, type: 'buff', effect: 'shield' },
    'bodyguard': { name: 'Телохранитель', desc: 'Спокойствие. Игнор события.', cost: 2, type: 'buff', effect: 'shield' }
};
