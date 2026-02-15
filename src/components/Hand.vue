<template>
  <div class="hand-area-wrapper">
    <div class="hand-label">ВАШИ КАРТЫ (Разыграйте перед ходом):</div>
    <div class="hand-container">
      <div
        v-for="(cardId, index) in game.hand"
        :key="index"
        class="win95-window card"
        @click="playCard(index)"
      >
        <div class="win95-title-bar" :class="{ 'expensive': getCard(cardId).cost > game.energy }">
          <div class="win95-title-text">{{ getCard(cardId).name }}</div>
          <div class="win95-title-controls">
          </div>
        </div>
        <div class="win95-content">
          <div class="card-desc">{{ getCard(cardId).desc }}</div>
          <div class="card-info">
             <span class="cost-text" :class="{ 'not-enough': getCard(cardId).cost > game.energy }">
               {{ getCard(cardId).cost }}⚡
             </span>
          </div>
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
  padding: 5px;
  flex-shrink: 0;
}
.hand-label { font-weight: bold; margin-bottom: 10px; font-size: 14px; text-transform: uppercase; color: #333; }
.hand-container { display: flex; gap: 10px; min-height: 170px; overflow-x: auto; padding: 10px 5px; }

/* Win95 Window Styles */
.win95-window {
  background: #c0c0c0;
  border: 2px solid;
  border-color: #dfdfdf #404040 #404040 #dfdfdf;
  font-family: 'MS Sans Serif', sans-serif;
  font-size: 12px;
  color: #000;
  box-shadow: 2px 2px 5px rgba(0,0,0,0.3);
  display: flex;
  flex-direction: column;
}

.card {
  width: 140px;
  height: 160px;
  flex-shrink: 0;
  cursor: pointer;
  transition: transform 0.1s;
}

.card:hover {
  transform: translateY(-5px);
}

.card:active {
  border-color: #404040 #dfdfdf #dfdfdf #404040;
}

.win95-title-bar {
  background: #000080;
  color: white;
  padding: 2px 4px;
  display: flex;
  justify-content: space-between;
  align-items: center;
  font-weight: bold;
  font-size: 11px;
}

.win95-title-bar.expensive {
  background: #800000;
}

.win95-title-text {
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
  margin-right: 4px;
}

.win95-title-controls {
  display: flex;
  gap: 2px;
}

.win95-title-controls button {
  background: #c0c0c0;
  border: 1px solid;
  border-color: #dfdfdf #404040 #404040 #dfdfdf;
  font-size: 9px;
  font-weight: bold;
  width: 14px;
  height: 12px;
  line-height: 10px;
  padding: 0;
  cursor: pointer;
  color: black;
}

.win95-title-controls button:active {
  border-color: #404040 #dfdfdf #dfdfdf #404040;
}

.win95-content {
  padding: 8px;
  display: flex;
  flex-direction: column;
  flex-grow: 1;
}

.card-desc {
  flex-grow: 1;
  font-size: 11px;
  line-height: 1.2;
  margin-bottom: 5px;
  color: #000;
}

.card-info {
  text-align: right;
  font-weight: bold;
  border-top: 1px solid #808080;
  padding-top: 4px;
  margin-top: auto;
}

.cost-text {
  color: #008000;
}
.cost-text.not-enough {
  color: #d00000;
}
</style>
