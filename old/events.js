// База данных событий
const EVENTS_DB = [
    // --- ПЛОХИЕ СОБЫТИЯ (BAD) ---
    { 
        id: 'raid_tax', 
        type: 'bad', 
        text: 'Налоговая проверка! Пришлось "решить вопрос".', 
        money: -6000
    },
    { 
        id: 'raid_bandits', 
        type: 'bad', 
        text: 'Братки в малиновых пиджаках требуют долю за крышу.', 
        money: -8000
    },
    { 
        id: 'pc_virus', 
        type: 'bad', 
        text: 'Поймал вирус "Win95.CIH". Система рухнула, работа встала.', 
        money: -2000,
        energy: -1
    },
    { 
        id: 'modem_fail', 
        type: 'bad', 
        text: 'Мама подняла трубку, пока качался файл. Связь оборвалась.', 
        energy: -2 
    },
    { 
        id: 'mouse_ball', 
        type: 'bad', 
        text: 'Кто-то спер шарик из мышки. Невозможно работать.', 
        money: -1000
    },
    { 
        id: 'fido_troll', 
        type: 'bad', 
        text: 'Затроллили в Фидонете. Моральный дух упал.', 
        energy: -1 
    },
    { 
        id: 'gopniks', 
        type: 'bad', 
        text: 'Гопота у ларька отжала мелочь и пейджер.', 
        money: -3000,
        energy: -1
    },

    // --- ХОРОШИЕ СОБЫТИЯ (GOOD) ---
    { 
        id: 'freelance_1c', 
        type: 'good', 
        text: 'Настроил бухгалтеру 1С. Легкие деньги.', 
        money: 8000
    },
    { 
        id: 'doom_win', 
        type: 'good', 
        text: 'Порвал всех в Doom по локалке. Прилив сил!', 
        energy: 2 
    },
    { 
        id: 'install_win', 
        type: 'good', 
        text: 'Переустановил Windows соседу. Оплатили пивом и деньгами.', 
        money: 4000,
        energy: 1
    },
    { 
        id: 'found_stash', 
        type: 'good', 
        text: 'Нашел заначку в старом системном блоке.', 
        money: 10000
    },
    { 
        id: 'sold_floppy', 
        type: 'good', 
        text: 'Успешно продал коробку дискет Verbatim.', 
        money: 5000
    },
    { 
        id: 'sysadmin_beer', 
        type: 'good', 
        text: 'День Сисадмина! Коллеги проставились.', 
        energy: 3 
    },

    // --- НЕЙТРАЛЬНЫЕ/АТМОСФЕРНЫЕ (NEUTRAL) ---
    { 
        id: 'flavor_tv', 
        type: 'neutral', 
        text: 'По телеку идет "Поле Чудес". Якубович крутит барабан.' 
    },
    { 
        id: 'flavor_food', 
        type: 'neutral', 
        text: 'Поел пельменей "Останкинских". Жить можно.' 
    },
    { 
        id: 'flavor_soft', 
        type: 'neutral', 
        text: 'Пытался понять Linux Red Hat. Ничего не понял.' 
    },
    { 
        id: 'flavor_music', 
        type: 'neutral', 
        text: 'Играет кассета "Кар-Мэн". Лондон, гудбай!' 
    },
    { 
        id: 'flavor_tech', 
        type: 'neutral', 
        text: 'Протирал монитор спиртом. Запахло работой.' 
    }
];

export const Events = {
    getRandom: (type) => {
        const pool = EVENTS_DB.filter(e => {
            if (e.type !== type) return false;
            return true;
        });
        if (pool.length === 0) return null;
        return pool[Math.floor(Math.random() * pool.length)];
    }
};
