<template>
  <fieldset class="section-box finance-box">
    <legend>Капитал</legend>
    <div class="stat-row large">
      <span>Нал:</span><span class="val">{{ game.money }} ₽</span>
    </div>
    <div class="stat-row large">
      <span>У.Е.:</span><span class="val">{{ game.dollars }} $</span>
    </div>
    <div class="stat-row warning">
      <span>Долг:</span><span class="val">{{ game.debt }} ₽</span>
    </div>
    <div class="stat-row">
      <span>Энергия:</span><span class="val">⚡{{ game.energy }}/{{ game.maxEnergy }}</span>
    </div>
    <div class="stat-row">
      <span>Настроение:</span><span class="val">😊{{ game.mood }}%</span>
    </div>
  </fieldset>
</template>

<script setup>
import { useGameStore } from '../stores/game';
const game = useGameStore();
</script>

<style scoped>
.section-box {
  background: #e0e0e0;
  border: 2px solid #555;
  padding: 5px 8px;
  margin-bottom: 0;
  box-shadow: 3px 3px 0 rgba(0,0,0,0.2);
  height: 100%;
  box-sizing: border-box;
}
.stat-row {
  display: flex;
  justify-content: space-between;
  margin-bottom: 2px;
  font-family: 'Courier New', monospace;
  font-size: 14px;
  white-space: nowrap;
}
.stat-row.large {
  font-size: 16px;
  font-weight: bold;
}
.val {
  color: #000080;
}
.warning .val {
  color: #d32f2f;
}
</style>
