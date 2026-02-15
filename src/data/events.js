// База данных событий с учетом редкости, условий и локализации
const EVENTS_DB = [
    // --- ПЛОХИЕ (BAD) 35+ ---
    { id: 'bad_gopnik_meet', type: 'bad', rarity: 1, costRub: 50, energy: -1 },
    { id: 'bad_inflation_jump', type: 'bad', rarity: 2, costRub: 200 },
    { id: 'bad_pyramid_crash', type: 'bad', rarity: 3, req: (s) => s.stocks.find(x=>x.id==='mmm').owned > 0, effect: (s) => { s.stocks.find(x=>x.id==='mmm').price = 0; } },
    { id: 'bad_fired', type: 'bad', rarity: 3, req: (s) => !!s.job, effect: (s) => { s.job = null; s.addLog('Вас уволили!'); } },
    { id: 'bad_sick', type: 'bad', rarity: 2, energy: -3, costRub: 100 },
    { id: 'bad_vodka_poison', type: 'bad', rarity: 2, energy: -2, mood: -10 },
    { id: 'bad_racket_visit', type: 'bad', rarity: 3, req: (s) => s.businesses.length > 0, costDollar: 100 },
    { id: 'bad_car_break', type: 'bad', rarity: 2, req: (s) => s.inventory['car'], costRub: 500 },
    { id: 'bad_jacket_dirty', type: 'bad', rarity: 1, req: (s) => s.inventory['jacket'], mood: -5 },
    { id: 'bad_disk_fail', type: 'bad', rarity: 2, req: (s) => s.inventory['computer'], effect: (s) => { s.pcBuild.hdd = null; } },
    { id: 'bad_modem_burn', type: 'bad', rarity: 3, req: (s) => s.inventory['computer'], effect: (s) => { s.pcBuild.modem = null; } },
    { id: 'bad_tax_raid', type: 'bad', rarity: 3, costRub: 1000 },
    { id: 'bad_wife_nag', type: 'bad', rarity: 1, mood: -10 },
    { id: 'bad_shoes_leak', type: 'bad', rarity: 1, costRub: 30, mood: -5 },
    { id: 'bad_queue_fight', type: 'bad', rarity: 1, energy: -1, mood: -5 },
    { id: 'bad_power_out', type: 'bad', rarity: 2, energy: -1 },
    { id: 'bad_cold_water', type: 'bad', rarity: 1, mood: -5 },
    { id: 'bad_elevator_stuck', type: 'bad', rarity: 1, energy: -1 },
    { id: 'bad_neighbor_drill', type: 'bad', rarity: 1, energy: -1, mood: -5 },
    { id: 'bad_kiosk_poison', type: 'bad', rarity: 1, energy: -2 },
    { id: 'bad_currency_scam', type: 'bad', rarity: 2, costDollar: 50 },
    { id: 'bad_pocket_thief', type: 'bad', rarity: 2, costRub: 100 },
    { id: 'bad_police_check', type: 'bad', rarity: 2, costRub: 50 },
    { id: 'bad_bandit_debt', type: 'bad', rarity: 4, req: (s) => s.debt > 0, mood: -20 },
    { id: 'bad_default', type: 'bad', rarity: 5, effect: (s) => { s.money = Math.floor(s.money / 10); } },
    { id: 'bad_tv_break', type: 'bad', rarity: 2, mood: -10 },
    { id: 'bad_garage_robbed', type: 'bad', rarity: 3, req: (s) => s.inventory['garage'], costRub: 500 },
    { id: 'bad_sauna_burn', type: 'bad', rarity: 4, req: (s) => s.property['sauna_private'], effect: (s) => { delete s.property['sauna_private']; } },
    { id: 'bad_dog_bite', type: 'bad', rarity: 1, energy: -1 },
    { id: 'bad_lost_keys', type: 'bad', rarity: 1, energy: -1 },
    { id: 'bad_late_work', type: 'bad', rarity: 1, req: (s) => !!s.job, costRub: 20 },
    { id: 'bad_cassette_chew', type: 'bad', rarity: 1, mood: -5 },
    { id: 'bad_jeep_crash', type: 'bad', rarity: 4, req: (s) => s.property['jeep_cherokee'], costDollar: 500 },
    { id: 'bad_casino_loss', type: 'bad', rarity: 3, costDollar: 100 },
    { id: 'bad_brother_call', type: 'bad', rarity: 2, costRub: 200 },

    // --- ХОРОШИЕ (GOOD) 35+ ---
    { id: 'good_salary_bonus', type: 'good', rarity: 2, req: (s) => !!s.job, costRub: -100 }, // Negative cost = gain
    { id: 'good_found_usd', type: 'good', rarity: 3, costDollar: -10 },
    { id: 'good_lottery', type: 'good', rarity: 4, costRub: -1000 },
    { id: 'good_friend_debt', type: 'good', rarity: 2, costRub: -200 },
    { id: 'good_sell_trash', type: 'good', rarity: 1, costRub: -50 },
    { id: 'good_mom_soup', type: 'good', rarity: 1, energy: 2, mood: 10 },
    { id: 'good_gym_progress', type: 'good', rarity: 2, req: (s) => s.stats.strength > 0, energy: 1, effect: (s) => s.addStatExp('strength', 50) },
    { id: 'good_taxi_client', type: 'good', rarity: 2, req: (s) => s.job && s.job.id === 'driver', costRub: -300 },
    { id: 'good_biz_boom', type: 'good', rarity: 3, req: (s) => s.businesses.length > 0, costRub: -1000 },
    { id: 'good_stock_pump', type: 'good', rarity: 3, effect: (s) => { s.stocks.forEach(st => st.price = Math.floor(st.price * 1.5)); } },
    { id: 'good_party', type: 'good', rarity: 2, mood: 20 },
    { id: 'good_date', type: 'good', rarity: 2, mood: 15, energy: 1, effect: (s) => s.addStatExp('charisma', 30) },
    { id: 'good_videocassette', type: 'good', rarity: 1, mood: 5 },
    { id: 'good_cheap_food', type: 'good', rarity: 1, costRub: -20 },
    { id: 'good_repair_success', type: 'good', rarity: 2, req: (s) => s.inventory['computer'], costRub: -100, effect: (s) => s.addStatExp('tech', 20) },
    { id: 'good_hack_job', type: 'good', rarity: 3, req: (s) => s.inventory['computer'], costDollar: -20, effect: (s) => s.addStatExp('intel', 40) },
    { id: 'good_guest_gift', type: 'good', rarity: 2, costDollar: -5 },
    { id: 'good_find_watch', type: 'good', rarity: 2, costRub: -150 },
    { id: 'good_police_help', type: 'good', rarity: 3, req: (s) => s.inventory.jacket && s.inventory.car, mood: 10, effect: (s) => s.addStatExp('authority', 50) },
    { id: 'good_new_contact', type: 'good', rarity: 3, mood: 5, effect: (s) => s.addStatExp('charisma', 20) },
    { id: 'good_weather', type: 'good', rarity: 1, mood: 5 },
    { id: 'good_beer_promo', type: 'good', rarity: 1, energy: 1 },
    { id: 'good_bus_ticket', type: 'good', rarity: 1, costRub: -5 },
    { id: 'good_investor', type: 'good', rarity: 5, req: (s) => s.businesses.length > 0, costDollar: -1000, effect: (s) => s.addStatExp('economy', 100) },
    { id: 'good_legacy', type: 'good', rarity: 5, costRub: -5000 },
    { id: 'good_barter', type: 'good', rarity: 2, costRub: -50, effect: (s) => s.addStatExp('economy', 20) },
    { id: 'good_kiosk_lucky', type: 'good', rarity: 1, req: (s) => s.job && s.job.id === 'kiosk_seller', costRub: -50 },
    { id: 'good_study_easy', type: 'good', rarity: 2, req: (s) => Object.keys(s.education).length > 1, energy: 1, effect: (s) => s.addStatExp('intel', 20) },
    { id: 'good_car_start', type: 'good', rarity: 1, req: (s) => s.inventory['car'], mood: 5 },
    { id: 'good_tv_show', type: 'good', rarity: 1, mood: 5 },
    { id: 'good_neighbor_pie', type: 'good', rarity: 1, energy: 1 },
    { id: 'good_street_cred', type: 'good', rarity: 3, req: (s) => s.inventory['jacket'], mood: 10, effect: (s) => s.addStatExp('authority', 30) },
    { id: 'good_find_chain', type: 'good', rarity: 4, effect: (s) => { s.inventory.gold_chain = true; } },
    { id: 'good_vodka_gift', type: 'good', rarity: 1, costRub: -20 },
    { id: 'good_tax_refund', type: 'good', rarity: 4, costRub: -500 },

    // --- НЕЙТРАЛЬНЫЕ (NEUTRAL) 35+ ---
    { id: 'neu_rain', type: 'neutral', rarity: 1 },
    { id: 'neu_cat', type: 'neutral', rarity: 1, mood: 2 },
    { id: 'neu_news_pol', type: 'neutral', rarity: 1 },
    { id: 'neu_news_eco', type: 'neutral', rarity: 1 },
    { id: 'neu_music_stall', type: 'neutral', rarity: 1, mood: 1 },
    { id: 'neu_granny_talk', type: 'neutral', rarity: 1 },
    { id: 'neu_dog_bark', type: 'neutral', rarity: 1 },
    { id: 'neu_kids_play', type: 'neutral', rarity: 1 },
    { id: 'neu_power_blink', type: 'neutral', rarity: 1 },
    { id: 'neu_drunk_song', type: 'neutral', rarity: 1 },
    { id: 'neu_car_alarm', type: 'neutral', rarity: 1 },
    { id: 'neu_market_noise', type: 'neutral', rarity: 1 },
    { id: 'neu_pigeon', type: 'neutral', rarity: 1 },
    { id: 'neu_poster', type: 'neutral', rarity: 1 },
    { id: 'neu_graffiti', type: 'neutral', rarity: 1 },
    { id: 'neu_tram_wait', type: 'neutral', rarity: 1 },
    { id: 'neu_queue_milk', type: 'neutral', rarity: 1 },
    { id: 'neu_lenin_statue', type: 'neutral', rarity: 1 },
    { id: 'neu_kvas', type: 'neutral', rarity: 1, energy: 1 },
    { id: 'neu_sunflower', type: 'neutral', rarity: 1 },
    { id: 'neu_domino', type: 'neutral', rarity: 1, effect: (s) => s.addStatExp('intel', 5) },
    { id: 'neu_carpet_wall', type: 'neutral', rarity: 1 },
    { id: 'neu_balcony_smoke', type: 'neutral', rarity: 1 },
    { id: 'neu_radio_pop', type: 'neutral', rarity: 1 },
    { id: 'neu_radio_rock', type: 'neutral', rarity: 1 },
    { id: 'neu_tv_swan', type: 'neutral', rarity: 3 },
    { id: 'neu_new_kiosk', type: 'neutral', rarity: 1 },
    { id: 'neu_road_hole', type: 'neutral', rarity: 1 },
    { id: 'neu_snow', type: 'neutral', rarity: 1 },
    { id: 'neu_leaves', type: 'neutral', rarity: 1 },
    { id: 'neu_bird_shit', type: 'neutral', rarity: 1, mood: -1 },
    { id: 'neu_find_penny', type: 'neutral', rarity: 1, costRub: -1 },
    { id: 'neu_lost_pen', type: 'neutral', rarity: 1 },
    { id: 'neu_see_friend', type: 'neutral', rarity: 1, mood: 2 },
    { id: 'neu_watch_time', type: 'neutral', rarity: 1 }
];

export const Events = {
    // Получить случайное событие определенного типа
    getRandom: (type, state) => {
        // Фильтр по типу и требованиям
        const pool = EVENTS_DB.filter(e => {
            if (e.type !== type) return false;
            if (e.req && !e.req(state)) return false;
            return true;
        });

        if (pool.length === 0) return null;

        // Взвешенный рандом по редкости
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
        return processEventEffect(evt, state);
    }
};

function processEventEffect(evt, state) {
    let result = {
        id: evt.id,
        textKey: `events.${evt.id}`,
        type: evt.type,
        rarity: evt.rarity
    };

    // Apply effects
    if (evt.money) state.money += evt.money;

    if (evt.costRub) {
        // Positive cost = remove money. Negative cost = add money.
        let val = evt.costRub;
        // if (val > 0) val = Math.floor(val * state.exchangeRate * 0.2); // Removed scaling for now to keep it simple, or re-enable if desired
        // if (val < 0) val = Math.floor(val * state.exchangeRate * 0.1);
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
