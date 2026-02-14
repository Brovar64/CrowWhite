import { ui } from './ui.js';
import { CARDS_DB } from './data.js';

export const Cards = {
    getCost: (game, cardId) => {
        const card = CARDS_DB[cardId];
        if (!card) return 0;

    let cost = card.cost;

        // Perk: Driver (Taxi cost 0)
        // Check if current job is driver and card is taxi
        if (game.job && game.job.id === 'driver' && cardId === 'taxi') {
            cost = 0;
        }

    return cost;
    },

renderHand: (game) => {
    const cont = document.getElementById('player-hand');
    cont.innerHTML = '';

    game.hand.forEach((cardId, idx) => {
        const data = CARDS_DB[cardId];
        if (!data) return;

        const cost = Cards.getCost(game, cardId);

        const div = document.createElement('div');
        div.className = 'game-card';
        if(game.energy < cost) div.classList.add('disabled');

        div.innerHTML = `
            <div class="card-header">${data.name}</div>
            <div class="card-desc">${data.desc}</div>
            <div class="card-cost">⚡${cost}</div>
        `;
        div.onclick = () => game.playCard(cardId, idx);
        cont.appendChild(div);
    });
},

playCard: (game, cardId, index) => {
    const card = CARDS_DB[cardId];
    const cost = Cards.getCost(game, cardId); // Use computed cost

    if (game.energy < cost) {
        ui.log(`Не хватает энергии! (Нужно ${cost}⚡)`);
        return;
    }

    // Применяем эффект
    game.energy -= cost;
    game.hand.splice(index, 1); // Убираем из руки

    Cards.applyEffect(game, card);
    game.renderAll();
},

applyEffect: (game, card) => {
    if(card.type === 'move') {
        game.movePlayer(card.val);
    } else if(card.type === 'energy') {
        game.energy += card.val;
        if(game.energy > 5) game.energy = 5;
        ui.log("Энергия восстановлена!");
    }

    if (card.mood) {
        game.mood += card.mood;
        if (game.mood > 100) game.mood = 100;
        ui.log(`Настроение: +${card.mood}%`);
    }

    if (card.type === 'market') {
                  const s = game.stocks.find(x => x.id === card.target);
          if(s) s.price = Math.round(s.price * card.val);
          ui.log(`Слух: ${s.name} теперь стоит ${s.price}₽`);
      } else if(card.type === 'buff') {
        game.activeBuffs.push(card.effect);
        ui.log("Защита активирована!");
    }
}
};
