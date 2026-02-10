export const Stock = {
    render: (stocks, game) => { // Передаем game, чтобы обработчик клика мог вызвать логику
        const tbody = document.getElementById('stock-list-ui');
        tbody.innerHTML = '';
        stocks.forEach((s, idx) => {
            const tr = document.createElement('tr');
            tr.innerHTML = `<td>${s.name}</td><td>${s.price}$</td><td>${s.owned}</td>`;
            tr.onclick = () => {
                // Простой выбор строки
                document.querySelectorAll('.stock-table tr').forEach(r => r.classList.remove('selected'));
                tr.classList.add('selected');
                game.selectedStock = idx;
            }
            tbody.appendChild(tr);
        });
    },

    marketFluctuation: (stocks) => {
        stocks.forEach(s => {
            const change = 1 + (Math.random() - 0.5) * 0.1; // +/- 5%
            s.price = Math.round(s.price * change);
        });
    },
    
    trade: (game, type) => {
        if (game.selectedStock === undefined) return;
        const stock = game.stocks[game.selectedStock];
        if(type === 'buy') {
            if(game.money >= stock.price) {
                game.money -= stock.price;
                stock.owned++;
            }
        } else {
            if(stock.owned > 0) {
                game.money += stock.price;
                stock.owned--;
            }
        }
        game.renderAll(); // Нужно убедиться, что game.renderAll доступен или передать коллбэк
    }
};
