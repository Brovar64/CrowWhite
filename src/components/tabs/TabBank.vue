<template>
  <div class="bank-container">
    <!-- ТАБЛО КУРСОВ -->
    <div class="bank-board">
      <div class="board-header">ОБМЕН ВАЛЮТЫ "МММ-ИНВЕСТ"</div>
      <div class="board-row">
        <span class="currency">USD</span>
        <div class="rates">
          <span class="label">ПОКУПКА:</span> <span class="led-digits red">{{ buyRate }}</span>
          <span class="label">ПРОДАЖА:</span> <span class="led-digits green">{{ sellRate }}</span>
        </div>
      </div>
    </div>

    <div class="bank-operations">
        <!-- Exchange -->
        <fieldset class="bank-section">
            <legend>Валютные операции</legend>
            <div class="op-controls">
                <input type="number" v-model.number="exchangeAmount" min="10" step="10">
                <button class="btn-bank buy" @click="buyDollars">КУПИТЬ $</button>
                <button class="btn-bank sell" @click="sellDollars">ПРОДАТЬ $</button>
            </div>
        </fieldset>
    </div>
  </div>
</template>

<script setup>
import { useGameStore } from '../../stores/game';
import { computed, ref } from 'vue';
import { CONFIG } from '../../data/config';

const game = useGameStore();
const exchangeAmount = ref(100);

const buyRate = computed(() => (game.exchangeRate * (1 + CONFIG.BANK.SPREAD)).toFixed(2));
const sellRate = computed(() => (game.exchangeRate * (1 - CONFIG.BANK.SPREAD)).toFixed(2));

function buyDollars() {
    const cost = Math.ceil(exchangeAmount.value * parseFloat(buyRate.value));
    if (game.money >= cost) {
        game.money -= cost;
        game.dollars += exchangeAmount.value;
        game.addLog(`Купил ${exchangeAmount.value}$ за ${cost}₽`);
    } else {
        game.addLog("Не хватает рублей!");
    }
}

function sellDollars() {
    if (game.dollars >= exchangeAmount.value) {
        const profit = Math.floor(exchangeAmount.value * parseFloat(sellRate.value));
        game.dollars -= exchangeAmount.value;
        game.money += profit;
        game.addLog(`Продал ${exchangeAmount.value}$ за ${profit}₽`);
    } else {
        game.addLog("Не хватает долларов!");
    }
}
</script>

<style scoped>
.bank-container { display: flex; flex-direction: column; gap: 15px; }
.bank-board { background: #111; color: #0f0; padding: 10px; border: 4px inset #555; font-family: 'Courier New', monospace; text-align: center; margin-bottom: 10px; }
.board-header { font-size: 18px; font-weight: bold; margin-bottom: 10px; color: #ffeb3b; text-shadow: 0 0 5px #ffeb3b; }
.board-row { display: flex; justify-content: space-between; align-items: center; font-size: 20px; }
.led-digits { font-family: 'Digital', monospace; font-size: 24px; }
.led-digits.red { color: #ff3333; text-shadow: 0 0 5px #ff0000; }
.led-digits.green { color: #33ff33; text-shadow: 0 0 5px #00ff00; }

.bank-section { border: 1px solid #999; padding: 10px; margin-bottom: 10px; background: #eee; }
.op-controls { display: flex; gap: 5px; margin-top: 5px; }
input { width: 80px; padding: 5px; font-size: 14px; }
.btn-bank { padding: 5px 10px; cursor: pointer; font-weight: bold; border: 1px solid #555; }
.btn-bank.buy { background: #e0f2f1; color: #00695c; }
.btn-bank.sell { background: #ffebee; color: #c62828; }
</style>
