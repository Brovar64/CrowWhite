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

    <hr style="margin: 5px 0; border: 0; border-top: 1px dashed #777;">

    <div class="stats-list">
      <div class="stat-progress-row" v-for="stat in mainStats" :key="stat.key">
         <div class="stat-label">
           <span>{{ stat.icon }} {{ stat.name }}</span>
           <span class="stat-lvl">{{ game.stats[stat.key] }}</span>
         </div>
         <div class="progress-bar-container">
            <div class="progress-bar-fill" :style="{ width: getProgress(stat.key) + '%' }"></div>
         </div>
      </div>
    </div>
  </fieldset>
</template>

<script setup>
import { computed } from 'vue';
import { useGameStore, XP_PER_LEVEL } from '../stores/game';

const game = useGameStore();

const mainStats = [
  { key: 'strength', name: 'Сила', icon: '💪' },
  { key: 'intel', name: 'Интеллект', icon: '🧠' },
  { key: 'charisma', name: 'Харизма', icon: '😎' },
  { key: 'economy', name: 'Коммерция', icon: '💰' }
];

const getProgress = (key) => {
    const exp = game.statsExp[key] || 0;
    // Calculate percentage based on current exp vs XP_PER_LEVEL
    // Ensure it doesn't exceed 100% just in case, though leveling should prevent that
    return Math.min(100, Math.floor((exp / XP_PER_LEVEL) * 100));
};
</script>

<style scoped>
.section-box {
  width: 250px;
  background: #e0e0e0;
  border: 2px solid #555;
  padding: 5px 8px;
  margin-bottom: 5px;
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
.stats-list {
  margin-top: 5px;
}
.stat-progress-row {
  margin-bottom: 4px;
}
.stat-label {
  font-size: 12px;
  display: flex;
  justify-content: space-between;
  margin-bottom: 2px;
}
.stat-lvl {
  font-weight: bold;
}
.progress-bar-container {
  height: 6px;
  background: #bbb;
  border: 1px solid #777;
  position: relative;
}
.progress-bar-fill {
  height: 100%;
  background: #4caf50;
  width: 0%;
  transition: width 0.3s;
}
</style>
