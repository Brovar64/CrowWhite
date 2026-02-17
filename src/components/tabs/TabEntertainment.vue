<template>
  <div class="entertainment-tab">
    <div class="header">
      <h3>Развлечения</h3>
      <p>Работа — не волк, а вот скука — настоящий зверь. Развлекайся, пока молодой!</p>
      <div class="mood-info">
        <span>Настроение: </span>
        <strong :style="{ color: getMoodColor(game.mood) }">{{ game.mood }}%</strong>
      </div>
    </div>

    <div class="entertainment-list">
      <div 
        v-for="item in entertainmentList" 
        :key="item.id" 
        class="entertainment-card"
        :class="{ disabled: !canAfford(item) }"
      >
        <div class="icon">{{ item.image }}</div>
        
        <div class="info">
          <div class="title-row">
            <h4>{{ item.name }}</h4>
            <div class="badges">
               <span class="badge mood">+{{ item.mood }} 😊</span>
               <span v-if="item.energyRestore" class="badge energy-up">+{{ item.energyRestore }} ⚡</span>
            </div>
          </div>
          
          <p class="desc">{{ item.description }}</p>

          <div class="cost-row">
            <span class="cost" :class="{ 'no-money': game.money < getCost(item.cost) }">
              {{ item.cost > 0 ? getCost(item.cost) + '₽' : 'Бесплатно' }}
            </span>
            <span class="energy-cost" v-if="item.energyCost > 0">
               -{{ item.energyCost }} ⚡
            </span>
            <span class="energy-cost free" v-else>
               0 ⚡
            </span>
          </div>

          <div v-if="item.buff" class="buff-info">
             <small>Бонус: {{ item.buff.name }} ({{ item.buff.desc }})</small>
          </div>
        </div>

        <button 
          @click="doEntertainment(item)" 
          :disabled="!canAfford(item)"
          class="action-btn"
        >
          Отдохнуть
        </button>
      </div>
    </div>
  </div>
</template>

<script setup>
import { computed } from 'vue';
import { useGameStore } from '@/stores/game';
import { ENTERTAINMENT } from '@/data/entertainment';

const game = useGameStore();

const entertainmentList = computed(() => ENTERTAINMENT);

function getCost(baseCost) {
  if (baseCost === 0) return 0;
  // Use game store method to calculate cost with inflation if applicable, 
  // or just use local cost logic. 
  // The store has getLocalCost which applies LOCAL_INFLATION. 
  // Entertainment feels like a local service/good.
  return game.getLocalCost(baseCost); 
}

function canAfford(item) {
  const cost = getCost(item.cost);
  if (game.money < cost) return false;
  if (game.energy < item.energyCost) return false;
  
  // Check specific requirements if any
  if (item.req) {
     if (!game.checkRequirements(item.req)) return false;
  }
  
  return true;
}

function doEntertainment(item) {
  if (!canAfford(item)) return;

  const cost = getCost(item.cost);
  
  game.money -= cost;
  game.energy -= item.energyCost;
  
  // Restore energy if item provides it (e.g. snack)
  if (item.energyRestore) {
      game.energy += item.energyRestore;
      if (game.energy > game.maxEnergy) game.energy = game.maxEnergy;
  }

  game.mood += item.mood;
  if (game.mood > 100) game.mood = 100;

  // Apply buff if exists
  if (item.buff) {
      // Logic to add buff to game state. 
      // The game store currently has activeBuffs as array of strings (ids), 
      // but the item.buff is an object.
      // We need to extend game store to handle complex buffs or just push ID if simple.
      // Looking at game.js: activeBuffs is array of strings. 
      // Example: 'shield'.
      // But entertainment.js defines buff as object with duration/effect.
      
      // Let's implement a custom action for this in the component or call a store action if we add one.
      // For now, I will add a method to game store or handle it here if store allows.
      // The store seems to only check 'shield' in activeBuffs. 
      // To support "max_energy" buff, we need to modify the store.
      
      // I will dispatch a custom action to store to handle complex buffs.
      game.applyBuff(item.buff); 
  }

  game.addLog(`Отдых: ${item.name} (Настроение +${item.mood})`);
}

function getMoodColor(val) {
    if (val < 30) return '#d32f2f';
    if (val < 60) return '#f57c00';
    return '#388e3c';
}
</script>

<style scoped>
.entertainment-tab {
    display: flex;
    flex-direction: column;
    height: 100%;
    overflow: hidden;
}

.header {
    padding: 10px;
    background: #fff;
    border-bottom: 1px solid #ddd;
}

.header h3 {
    margin: 0 0 5px 0;
}

.header p {
    margin: 0 0 10px 0;
    color: #666;
    font-size: 0.9em;
}

.mood-info {
    font-size: 1.1em;
}

.entertainment-list {
    flex: 1;
    overflow-y: auto;
    padding: 10px;
    display: flex;
    flex-direction: column;
    gap: 10px;
}

.entertainment-card {
    display: flex;
    align-items: center;
    background: #fff;
    border: 1px solid #ccc;
    border-radius: 8px;
    padding: 10px;
    box-shadow: 0 2px 4px rgba(0,0,0,0.05);
    transition: transform 0.1s;
}

.entertainment-card:hover:not(.disabled) {
    transform: translateY(-2px);
    box-shadow: 0 4px 8px rgba(0,0,0,0.1);
}

.entertainment-card.disabled {
    opacity: 0.6;
    background: #f5f5f5;
}

.icon {
    font-size: 2.5em;
    margin-right: 15px;
    width: 50px;
    text-align: center;
}

.info {
    flex: 1;
}

.title-row {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-bottom: 5px;
}

.title-row h4 {
    margin: 0;
    font-size: 1.1em;
    color: #333;
}

.badges {
    display: flex;
    gap: 5px;
}

.badge {
    font-size: 0.8em;
    padding: 2px 6px;
    border-radius: 4px;
    font-weight: bold;
}

.badge.mood {
    background: #e8f5e9;
    color: #2e7d32;
}

.badge.energy-up {
    background: #fff3e0;
    color: #ef6c00;
}

.desc {
    margin: 0 0 8px 0;
    font-size: 0.9em;
    color: #555;
    line-height: 1.3;
}

.cost-row {
    font-size: 0.95em;
    display: flex;
    gap: 15px;
}

.cost {
    font-weight: bold;
    color: #333;
}

.cost.no-money {
    color: #d32f2f;
}

.energy-cost {
    color: #ef6c00;
    font-weight: bold;
}
.energy-cost.free {
    color: #388e3c;
}

.buff-info {
    margin-top: 5px;
    color: #1976d2;
    font-size: 0.85em;
}

.action-btn {
    margin-left: 10px;
    padding: 8px 16px;
    background: #2196f3;
    color: white;
    border: none;
    border-radius: 4px;
    cursor: pointer;
    font-weight: bold;
    white-space: nowrap;
}

.action-btn:disabled {
    background: #ccc;
    cursor: not-allowed;
}

.action-btn:hover:not(:disabled) {
    background: #1976d2;
}
</style>
