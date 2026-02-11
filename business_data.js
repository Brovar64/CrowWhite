export const BUSINESS_DB = {
    'kiosk': { 
        id: 'kiosk',
        name: 'Ларек с шаурмой', 
        cost: 300, 
        income: 15, 
        risk: 1,
        desc: 'Простой доход. Браткам не очень интересен.'
    },
    'video': { 
        id: 'video',
        name: 'Видеосалон', 
        cost: 800, 
        income: 40, 
        risk: 3,
        desc: 'Фильмы с гнусавым переводом. Привлекает внимание.'
    },
    'exchange': { 
        id: 'exchange',
        name: 'Обменник', 
        cost: 2000, 
        income: 120, 
        risk: 5,
        desc: 'Валютные операции. Очень опасно без крыши.'
    }
};

export const RACKET_EVENTS = {
    'pay': { name: 'Заплатить дань', desc: 'Потерять недельный доход.', costType: 'money' },
    'security': { name: 'Охрана', desc: 'Нанять чоповцев (-50$). Шанс 80%.', cost: 50 },
    'police': { name: 'Милиция', desc: 'Сдать бандитов. Нужны связи (Милиционер).', req: 'police_friend' }, // Placeholder requirement
    'fight': { name: 'Стрелка', desc: 'Попробовать отбиться силой. Нужна "Сила".', req: 'strength' }
};
