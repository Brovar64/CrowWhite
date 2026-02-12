<template>
  <div class="hand-area-wrapper">
    <div class="hand-label">ВАШИ КАРТЫ (Разыграйте перед ходом):</div>
    <div class="hand-container">
      <div v-for="(cardId, index) in game.hand" :key="index" class="card" @click="playCard(index)">
        <div class="card-name">{{ getCard(cardId).name }}</div>
        <div class="card-desc">{{ getCard(cardId).desc }}</div>
        <div class="card-cost" :class="{ expensive: getCard(cardId).cost > game.energy }">
            {{ getCard(cardId).cost }}⚡
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { useGameStore } from '../stores/game';
import { CARDS_DB } from '../data/cards';

const game = useGameStore();

function getCard(id) {
    return CARDS_DB[id];
}

function playCard(index) {
    game.playCard(index);
}
</script>

<style scoped>
.hand-area-wrapper {
  margin-top: 5px;
  background: #ccc;
  padding: 5px;
  border: 2px solid #555;
  box-shadow: inset 0 0 10px rgba(0,0,0,0.2);
  flex-shrink: 0;
}
.hand-label { font-weight: bold; margin-bottom: 10px; font-size: 14px; text-transform: uppercase; color: #333; }
.hand-container { display: flex; gap: 10px; min-height: 120px; overflow-x: auto; padding-bottom: 5px; }

.card {
  width: 100px;
  height: 140px;
  background: white;
  border: 2px solid #333;
  border-radius: 6px;
  padding: 5px;
  display: flex;
  flex-direction: column;
  position: relative;
  cursor: pointer;
  transition: transform 0.1s;
  box-shadow: 2px 2px 5px rgba(0,0,0,0.3);
  flex-shrink: 0;
}
.card:hover { transform: translateY(-5px); border-color: #000; }
.card-name { font-weight: bold; font-size: 12px; margin-bottom: 5px; text-align: center; border-bottom: 1px solid #eee; padding-bottom: 2px; }
.card-desc { font-size: 10px; color: #555; line-height: 1.2; flex-grow: 1; }
.card-cost {
  position: absolute;
  bottom: 5px;
  right: 5px;
  background: #2196F3;
  color: white;
  width: 20px;
  height: 20px;
  border-radius: 50%;
  font-size: 11px;
  display: flex;
  justify-content: center;
  align-items: center;
  font-weight: bold;
}
.card-cost.expensive { background: #f44336; }
</style>
