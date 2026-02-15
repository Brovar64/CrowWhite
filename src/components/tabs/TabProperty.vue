<template>
  <div class="property-tab">
    <div class="header">
      <h3>Имущество</h3>
      <p>Статус меряется вещами. Чем больше золота, тем меньше вопросов.</p>
    </div>
    
    <div class="assets-list">
      <div 
        v-for="(prop, key) in list" 
        :key="key" 
        class="prop-card"
        :class="{ owned: hasProperty(key) }"
      >
        <div class="prop-info">
          <h4>{{ prop.name }}</h4>
          <p class="desc">{{ prop.desc }}</p>
          <div class="bonus" v-if="prop.bonus">
             <span v-for="(val, k) in prop.bonus" :key="k">
               {{ getBonusName(k) }}: +{{ val }}
             </span>
          </div>
          <p class="flavor-text" v-if="prop.text">"{{ prop.text }}"</p>
        </div>
        <div class="prop-action">
          <div v-if="hasProperty(key)" class="owned-badge">ЕСТЬ</div>
          <button 
            v-else 
            @click="buy(key)" 
            :disabled="!canBuy(prop)" 
            class="buy-btn"
          >
             {{ getCostString(prop) }}
          </button>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { computed } from 'vue';
import { useGameStore, XP_PER_LEVEL } from '@/stores/game';
import { PROPERTY_DB } from '@/data/property';

const game = useGameStore();
const list = computed(() => PROPERTY_DB);

function hasProperty(key) {
  return game.property[key];
}

function canBuy(prop) {
  if (prop.currency === 'dollars') {
     return game.dollars >= prop.cost;
  }
  return game.money >= prop.cost;
}

function buy(key) {
  const prop = PROPERTY_DB[key];
  if (!prop) return;

  if (prop.currency === 'dollars') {
     game.dollars -= prop.cost;
  } else {
     game.money -= prop.cost;
  }
  game.property[key] = true;
  game.addLog(`Куплено: ${prop.name}`);

  // Apply stats immediately if any static bonuses
  if (prop.bonus) {
      for(const [stat, val] of Object.entries(prop.bonus)) {
          // Grant full levels for property bonuses (assuming they are permanent boosts)
          // Since the user wants progress bars for stats, giving +1 stat means +XP_PER_LEVEL
          // HOWEVER: Property bonuses usually mean "while you have this item, you get +X".
          // If we use XP system, these should probably just add levels permanently.
          // Or we should separate "Base Stats" (XP based) and "Bonus Stats" (Item based).
          // Given the request "1 полный стат - это 100 единиц заполнения", let's assume permanent growth for simplicity or "learning" from owning it.
          // If the item is lost/sold, we might not remove XP easily without tracking.
          // Let's assume property is permanent.
          game.addStatExp(stat, val * XP_PER_LEVEL);
      }
  }
}

function getCostString(prop) {
  return `${prop.cost}${prop.currency === 'dollars' ? '$' : '₽'}`;
}

function getBonusName(k) {
    const map = {
        authority: 'Авторитет',
        charisma: 'Харизма',
        mood: 'Настроение',
        intel: 'Интеллект',
        strength: 'Сила',
        economy: 'Коммерция',
        move: 'Ход',
        defense: 'Защита'
    };
    return map[k] || k;
}
</script>

<style scoped>
.property-tab {
    display: flex;
    flex-direction: column;
    gap: 10px;
    height: 100%;
    padding: 10px;
    box-sizing: border-box;
}
.header {
    border-bottom: 1px solid #555;
    padding-bottom: 5px;
}
.header h3 {
    margin: 0 0 5px 0;
}
.header p {
    margin: 0;
    font-size: 0.9em;
    color: #666;
}
.assets-list {
    flex: 1;
    overflow-y: auto;
    display: flex;
    flex-direction: column;
    gap: 8px;
}
.prop-card {
    border: 1px solid #999;
    padding: 8px;
    background: #fff;
    display: flex;
    justify-content: space-between;
    align-items: center;
    border-radius: 4px;
    box-shadow: 1px 1px 3px rgba(0,0,0,0.1);
}
.prop-card.owned {
    background: #e1f5fe;
    border-color: #0288d1;
}
.prop-info {
    flex: 1;
    margin-right: 10px;
}
.prop-info h4 {
    margin: 0;
    color: #333;
    font-size: 1.1em;
}
.desc {
    font-size: 0.85em;
    color: #555;
    margin: 2px 0;
}
.flavor-text {
    font-size: 0.8em;
    font-style: italic;
    color: #777;
    margin-top: 3px;
}
.bonus {
    font-size: 0.8em;
    color: #c2185b;
    font-weight: bold;
    margin-top: 2px;
}
.bonus span {
    margin-right: 5px;
}
.buy-btn {
    background: #ff9800;
    color: black;
    border: 1px solid #e65100;
    padding: 6px 12px;
    cursor: pointer;
    font-weight: bold;
    border-radius: 4px;
}
.buy-btn:disabled {
    background: #ccc;
    border-color: #999;
    color: #666;
    cursor: not-allowed;
}
.buy-btn:hover:not(:disabled) {
    background: #f57c00;
}
.owned-badge {
    color: #0288d1;
    font-weight: bold;
    border: 2px solid #0288d1;
    padding: 2px 5px;
    transform: rotate(-10deg);
    font-size: 0.9em;
    border-radius: 3px;
}
</style>
