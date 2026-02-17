export const EVENTS_DB = [
    // ==========================================
    // --- ПЛОХИЕ СОБЫТИЯ (BAD / INTERACTIVE) ---
    // ==========================================

    // 1. Встреча с гопниками
    {
        id: 'meet_gopniks',
        type: 'bad',
        rarity: 2,
        choices: [
            {
                id: 'pay',
                textKey: 'events.meet_gopniks.pay',
                changes: { money: -100, mood: -10 },
                effect: (s) => {
                    const lost = 100;
                    s.money -= lost;
                    s.addLog(`Отстегнул пацанам ${lost}₽ за проезд по району.`);
                    s.mood -= 10;
                    return { moneyChange: -lost, moodChange: -10 };
                }
            },
            {
                id: 'fight',
                textKey: 'events.meet_gopniks.fight',
                req: (s) => s.stats.strength >= 3,
                reqStats: { strength: 3 },
                changes: { mood: 10, strength_exp: 15 },
                effect: (s) => {
                    s.mood += 10;
                    s.addStatExp('strength', 15);
                    s.addLog('Раздал стилягу по лицу. Район теперь твой респектует.');
                    return { moodChange: 10 };
                }
            },
            {
                id: 'talk',
                textKey: 'events.meet_gopniks.talk',
                req: (s) => s.stats.charisma >= 3,
                reqStats: { charisma: 3 },
                changes: { charisma_exp: 10 },
                effect: (s) => {
                    s.addStatExp('charisma', 10);
                    s.addLog('Залил им про “своих с рынка”. Разошлись как старые кореша.');
                    return {};
                }
            },
            {
                id: 'jacket',
                textKey: 'events.meet_gopniks.jacket',
                req: (s) => s.inventory.jacket,
                reqStats: { jacket: true },
                changes: { dollars: 10 },
                effect: (s) => {
                    s.addStatExp('dollars', 10);
                    s.addLog('Малиновый пиджак произвёл впечатление. Пацаны скинулись на уважение.');
                    return { dollarChange: 10 };
                }
            },
            {
                id: 'run',
                textKey: 'events.meet_gopniks.run',
                changes: { energy: -2, mood: -5 },
                effect: (s) => {
                    s.energy -= 2;
                    s.mood -= 5;
                    s.addLog('Дал деру так, что “Адидас” подплавился об асфальт.');
                    return { energyChange: -2, moodChange: -5 };
                }
            }
        ]
    }, //done


    // 2. Сломанный компьютер
    {
        id: 'pc_break',
        type: 'bad',
        rarity: 2,
        req: (s) => s.inventory.computer,
        choices: [
            {
                id: 'kick',
                textKey: 'events.pc.kick',
                changes: { chance: '30% repair / 70% break' },
                effect: (s) => {
                    if (Math.random() > 0.7) {
                        s.addLog('Пнул системник, и он заработал! Чудо.');
                        return {};
                    } else {
                        s.pcBuild.hdd = null;
                        s.addLog('Добил... Жесткий диск посыпался.');
                        return {};
                    }
                }
            },
            {
                id: 'repair',
                textKey: 'events.pc.repair',
                req: (s) => s.stats.tech >= 3,
                reqStats: { tech: 3 },
                changes: { tech_exp: 15 },
                effect: (s) => {
                    s.addStatExp('tech', 15);
                    s.addLog('Перепаял конденсаторы. Работает как часы.');
                    return {};
                }
            },
            {
                id: 'master',
                textKey: 'events.pc.master',
                req: (s) => s.money >= 200,
                changes: { money: -200 },
                effect: (s) => {
                    s.money -= 200;
                    s.addLog('Мастер все починил, но содрал три шкуры.');
                    return { moneyChange: -200 };
                }
            }
        ]
    },

    // 3. Болезнь (Bad Sick)
    {
        id: 'bad_sick',
        type: 'bad',
        rarity: 2,
        choices: [
            {
                id: 'ignore',
                textKey: 'events.sick.ignore',
                changes: { energy: -3, mood: -5 },
                effect: (s) => {
                    s.energy -= 3;
                    s.mood -= 5;
                    s.addLog('Перенес на ногах. Тяжко.');
                    return { energyChange: -3, moodChange: -5 };
                }
            },
            {
                id: 'meds',
                textKey: 'events.sick.meds',
                req: (s) => s.money >= 100,
                reqStats: { money: 100 },
                changes: { money: -100 },
                effect: (s) => {
                    s.money -= 100;
                    s.addLog('Купил аспирин и лимоны. Полегчало.');
                    return { moneyChange: -100 };
                }
            },
            {
                id: 'mom',
                textKey: 'events.sick.mom',
                req: (s) => s.mood > 50,
                reqStats: { mood: 50 },
                changes: { mood: 5 },
                effect: (s) => {
                    s.addLog('Мама приехала, напоила бульоном. Здоров!');
                    s.mood += 5;
                    return { moodChange: 5 };
                }
            }
        ]
    },

    // 4. Рэкет (Bad Racket)
    {
        id: 'bad_racket_visit',
        type: 'bad',
        rarity: 3,
        req: (s) => s.businesses.length > 0,
        choices: [
            {
                id: 'pay',
                textKey: 'events.racket.pay',
                req: (s) => s.dollars >= 50,
                reqStats: { dollars: 50 },
                changes: { dollars: -50 },
                effect: (s) => {
                    s.dollars -= 50;
                    s.addLog('Заплатил дань. Бизнес пока цел.');
                    return { dollarChange: -50 };
                }
            },
            {
                id: 'fight',
                textKey: 'events.racket.fight',
                req: (s) => s.stats.strength >= 5 || s.inventory.gun,
                reqStats: { strength: 5 },
                changes: { authority_exp: 20 },
                effect: (s) => {
                    s.addLog('Дал отпор браткам! Больше не сунутся.');
                    s.addStatExp('authority', 20);
                    return {};
                }
            },
            {
                id: 'police',
                textKey: 'events.racket.police',
                req: (s) => s.stats.authority >= 4,
                reqStats: { authority: 4 },
                changes: {},
                effect: (s) => {
                    s.addLog('Позвонил знакомому майору. Братки исчезли.');
                    return {};
                }
            }
        ]
    },

    // 5. Увольнение (Bad Fired)
    {
        id: 'bad_fired',
        type: 'bad',
        rarity: 3,
        req: (s) => !!s.job,
        choices: [
            {
                id: 'leave',
                textKey: 'events.fired.leave',
                changes: { mood: -20 },
                effect: (s) => {
                    s.job = null;
                    s.mood -= 20;
                    s.addLog('Забрал трудовую и ушел в запой.');
                    return { moodChange: -20 };
                }
            },
            {
                id: 'beg',
                textKey: 'events.fired.beg',
                req: (s) => s.stats.charisma >= 4,
                reqStats: { charisma: 4 },
                changes: { desc: 'Keep Job' },
                effect: (s) => {
                    s.addLog('Уговорил начальника дать второй шанс!');
                    return {};
                }
            }
        ]
    },

    // 6. Милицейская проверка (Police Check)
    {
        id: 'bad_police_check',
        type: 'bad',
        text: "events.bad_police_check.text",
        rarity: 2,
        choices: [
            {
                id: 'bribe',
                textKey: 'events.bad_police_check.bribe',
                req: (s) => s.money >= 50,
                changes: { money: -50, economy_exp: +5 },
                effect: (s) => {
                    s.money -= 50;
                    s.economy_exp += 5;
                    s.addLog('Дал на лапу сержанту.');
                    return { moneyChange: -50 };
                }
            },
            {
                id: 'id',
                textKey: 'events.bad_police_check.id',
                req: (s) => s.stats.charisma >= 2,
                reqStats: { charisma: 2 },
                changes: {},
                effect: (s) => {
                    s.addLog('Показал паспорт и уверенно ответил.');
                    return {};
                }
            },
            {
                id: 'jacket',
                textKey: 'events.bad_police_check.jacket',
                req: (s) => s.inventory.jacket,
                changes: { authority_exp: 5 },
                effect: (s) => {
                    s.addLog('Малиновый пиджак сработал! Отдали честь.');
                    s.addStatExp('authority', 5);
                    return {};
                }
            }
        ]
    },

    // 7. Поломка машины (Car Break)
    {
        id: 'bad_car_break',
        type: 'bad',
        rarity: 2,
        req: (s) => s.inventory.car,
        choices: [
            {
                id: 'service',
                textKey: 'events.car.service',
                req: (s) => s.money >= 500,
                changes: { money: -500 },
                effect: (s) => {
                    s.money -= 500;
                    s.addLog('В автосервисе все починили.');
                    return { moneyChange: -500 };
                }
            },
            {
                id: 'self',
                textKey: 'events.car.self',
                req: (s) => s.stats.tech >= 2,
                reqStats: { tech: 2 },
                changes: { energy: -2, tech_exp: 10 },
                effect: (s) => {
                    s.energy -= 2;
                    s.addLog('Весь день пролежал под машиной, но починил!');
                    s.addStatExp('tech', 10);
                    return { energyChange: -2 };
                }
            }
        ]
    },

    // ==========================================
    // --- ХОРОШИЕ СОБЫТИЯ (GOOD / INTERACTIVE) ---
    // ==========================================

    // 8. Предложение бизнеса (Biz Offer)
    {
        id: 'biz_offer',
        type: 'good',
        rarity: 3,
        choices: [
            {
                id: 'ignore',
                textKey: 'events.biz.ignore',
                changes: {},
                effect: (s) => {
                    s.addLog('Проигнорировал мутную схему.');
                    return {};
                }
            },
            {
                id: 'invest_risky',
                textKey: 'events.biz.invest',
                req: (s) => s.money >= 500,
                reqStats: { money: 500 },
                changes: { money: -500, chance: '50% +1500' },
                effect: (s) => {
                    s.money -= 500;
                    if (Math.random() > 0.5) {
                        const profit = 1500;
                        s.money += profit;
                        s.addLog(`Риск оправдался! Прибыль ${profit}₽`);
                        return { moneyChange: profit - 500 };
                    } else {
                        s.addLog('Прогорел... Деньги пропали.');
                        s.mood -= 10;
                        return { moneyChange: -500, moodChange: -10 };
                    }
                }
            },
            {
                id: 'analyze',
                textKey: 'events.biz.analyze',
                req: (s) => s.stats.economy >= 4,
                reqStats: { economy: 4 },
                changes: { money: 200, economy_exp: 15 },
                effect: (s) => {
                    s.money += 200;
                    s.addStatExp('economy', 15);
                    s.addLog('Нашел ошибку в расчетах и заработал на консультации.');
                    return { moneyChange: 200 };
                }
            }
        ]
    },

    // 9. Лотерея (Lottery)
    {
        id: 'good_lottery',
        type: 'good',
        rarity: 4,
        choices: [
            {
                id: 'take',
                textKey: 'events.lottery.take',
                changes: { money: 1000, mood: 10 },
                effect: (s) => {
                    const win = 1000;
                    s.money += win;
                    s.mood += 10;
                    s.addLog(`Ура! Выигрыш ${win}₽!`);
                    return { moneyChange: win, moodChange: 10 };
                }
            },
            {
                id: 'reinvest',
                textKey: 'events.lottery.reinvest',
                req: (s) => s.stats.economy >= 2,
                changes: { money: 1000, economy_exp: 10 },
                effect: (s) => {
                    const win = 1000;
                    // Buy stocks equivalent (simplified logic)
                    s.money += win;
                    s.addLog('Вложил выигрыш в дело (деньги на счету).');
                    s.addStatExp('economy', 10);
                    return { moneyChange: win };
                }
            }
        ]
    },

    // 10. Нашел доллары (Found USD)
    {
        id: 'good_found_usd',
        type: 'good',
        rarity: 3,
        choices: [
            {
                id: 'keep',
                textKey: 'events.found_usd.keep',
                changes: { dollars: 10 },
                effect: (s) => {
                    s.dollars += 10;
                    s.addLog('Положил 10$ в заначку.');
                    return { dollarChange: 10 };
                }
            },
            {
                id: 'exchange',
                textKey: 'events.found_usd.exchange',
                changes: { money: 'Rubles' },
                effect: (s) => {
                    const rub = 10 * s.exchangeRate;
                    s.money += rub;
                    s.addLog(`Обменял на ${rub}₽. Гуляем!`);
                    return { moneyChange: rub };
                }
            }
        ]
    },

    // 11. Друг возвращает долг (Friend Debt)
    {
        id: 'good_friend_debt',
        type: 'good',
        rarity: 2,
        choices: [
            {
                id: 'take',
                textKey: 'events.friend.take',
                changes: { money: 200 },
                effect: (s) => {
                    s.money += 200;
                    s.addLog('Забрал свои 200₽.');
                    return { moneyChange: 200 };
                }
            },
            {
                id: 'drink',
                textKey: 'events.friend.drink',
                changes: { mood: 15, energy: -1 },
                effect: (s) => {
                    s.mood += 15;
                    s.energy -= 1;
                    s.addLog('Пропили долг вместе. Отличный вечер!');
                    return { moodChange: 15, energyChange: -1 };
                }
            }
        ]
    },

    // 12. Халтура для хакера (Hack Job)
    {
        id: 'good_hack_job',
        type: 'good',
        rarity: 3,
        req: (s) => s.inventory.computer,
        choices: [
            {
                id: 'refuse',
                textKey: 'events.hack.refuse',
                changes: {},
                effect: (s) => {
                    s.addLog('Решил не рисковать с законом.');
                    return {};
                }
            },
            {
                id: 'do',
                textKey: 'events.hack.do',
                req: (s) => s.stats.tech >= 3,
                reqStats: { tech: 3 },
                changes: { dollars: 20, intel_exp: 10 },
                effect: (s) => {
                    s.dollars += 20;
                    s.addStatExp('intel', 10);
                    s.addLog('Взломал базу конкурентов. Получил 20$.');
                    return { dollarChange: 20 };
                }
            }
        ]
    },

    // 13. Свидание (Date)
    {
        id: 'good_date',
        type: 'good',
        rarity: 2,
        choices: [
            {
                id: 'cafe',
                textKey: 'events.date.cafe',
                req: (s) => s.money >= 100,
                changes: { money: -100, mood: 20, charisma_exp: 5 },
                effect: (s) => {
                    s.money -= 100;
                    s.mood += 20;
                    s.addStatExp('charisma', 5);
                    s.addLog('Сводил девушку в кафе-мороженое.');
                    return { moneyChange: -100, moodChange: 20 };
                }
            },
            {
                id: 'park',
                textKey: 'events.date.park',
                changes: { mood: 10, charisma_exp: 2 },
                effect: (s) => {
                    s.mood += 10;
                    s.addStatExp('charisma', 2);
                    s.addLog('Погуляли по парку. Бюджетно, но романтично.');
                    return { moodChange: 10 };
                }
            }
        ]
    },

    // ==========================================
    // --- ПАССИВНЫЕ СОБЫТИЯ (LEGACY / ATMOSPHERE) ---
    // ==========================================
    // Оставлены без choices для фоновой атмосферы, но движок их обработает

    // Bad Passive
    { id: 'bad_inflation_jump', type: 'bad', rarity: 2, costRub: 200 },
    { id: 'bad_vodka_poison', type: 'bad', rarity: 2, energy: -2, mood: -10 },
    { id: 'bad_jacket_dirty', type: 'bad', rarity: 1, req: (s) => s.inventory.jacket, mood: -5 },
    { id: 'bad_tax_raid', type: 'bad', rarity: 3, costRub: 1000 },
    { id: 'bad_shoes_leak', type: 'bad', rarity: 1, costRub: 30, mood: -5 },
    { id: 'bad_queue_fight', type: 'bad', rarity: 1, energy: -1, mood: -5 },
    { id: 'bad_power_out', type: 'bad', rarity: 2, energy: -1 },
    { id: 'bad_pocket_thief', type: 'bad', rarity: 2, costRub: 100 },
    { id: 'bad_default', type: 'bad', rarity: 5, effect: (s) => { s.money = Math.floor(s.money / 10); } },

    // Good Passive
    { id: 'good_salary_bonus', type: 'good', rarity: 2, req: (s) => !!s.job, costRub: -100 },
    { id: 'good_mom_soup', type: 'good', rarity: 1, energy: 2, mood: 10 },
    { id: 'good_weather', type: 'good', rarity: 1, mood: 5 },
    { id: 'good_find_watch', type: 'good', rarity: 2, costRub: -150 },
    { id: 'good_party', type: 'good', rarity: 2, mood: 20 },
    { id: 'good_sell_trash', type: 'good', rarity: 1, costRub: -50 },

    // Neutral Passive (Atmosphere)
    { id: 'neu_rain', type: 'neutral', rarity: 1 },
    { id: 'neu_cat', type: 'neutral', rarity: 1, mood: 2 },
    { id: 'neu_market_noise', type: 'neutral', rarity: 1 },
    { id: 'neu_news_pol', type: 'neutral', rarity: 1 },
    { id: 'neu_music_stall', type: 'neutral', rarity: 1, mood: 1 },
    { id: 'neu_dog_bark', type: 'neutral', rarity: 1 },
    { id: 'neu_pigeon', type: 'neutral', rarity: 1 },
    { id: 'neu_graffiti', type: 'neutral', rarity: 1 },
    { id: 'neu_lenin_statue', type: 'neutral', rarity: 1 },
    { id: 'neu_kvas', type: 'neutral', rarity: 1, energy: 1 }
];

export const Events = {
    getRandom: (type, state) => {
        const pool = EVENTS_DB.filter(e => {
            if (e.type !== type) return false;
            if (e.req && !e.req(state)) return false;
            return true;
        });

        if (pool.length === 0) return null;

        // Weighted random
        let weightedPool = [];
        pool.forEach(e => {
            let weight = 100;
            if (e.rarity === 2) weight = 50;
            if (e.rarity === 3) weight = 25;
            if (e.rarity === 4) weight = 10;
            if (e.rarity === 5) weight = 2;
            for(let i=0; i<weight; i++) weightedPool.push(e);
        });

        const evt = weightedPool[Math.floor(Math.random() * weightedPool.length)];

        // If event has choices, return it directly for UI handling
        if (evt.choices) {
            return {
                ...evt,
                isInteractive: true,
                textKey: `events.${evt.id}.text`
            };
        }

        // If passive, process immediately
        return processPassiveEvent(evt, state);
    }
};

function processPassiveEvent(evt, state) {
    let result = {
        id: evt.id,
        textKey: `events.${evt.id}`,
        type: evt.type,
        rarity: evt.rarity,
        isInteractive: false
    };

    if (evt.money) state.money += evt.money;

    if (evt.costRub) {
        let val = evt.costRub;
        state.money -= val;
        result.moneyChange = -val;
    }

    if (evt.costDollar) {
        state.dollars -= evt.costDollar;
        result.dollarChange = -evt.costDollar;
    }

    if (evt.energy) {
        state.energy += evt.energy;
        if (state.energy > state.maxEnergy) state.energy = state.maxEnergy;
        if (state.energy < 0) state.energy = 0;
        result.energyChange = evt.energy;
    }

    if (evt.mood) {
        state.mood += evt.mood;
        if (state.mood > 100) state.mood = 100;
        if (state.mood < 0) state.mood = 0;
        result.moodChange = evt.mood;
    }

    if (evt.effect) {
        evt.effect(state);
    }

    return result;
}