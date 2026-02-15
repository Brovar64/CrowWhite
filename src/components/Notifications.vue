<template>
  <div class="notifications-container">
    <transition-group name="notif-pop">
      <div 
        v-for="notif in notifications" 
        :key="notif.id" 
        class="win95-window notification-card"
        :class="['rarity-' + notif.rarity, notif.type]"
      >
        <div class="win95-title-bar">
          <div class="win95-title-text">
            <span v-if="notif.type === 'bad'">{{ $t('notify.bad') }}</span>
            <span v-else-if="notif.type === 'good'">{{ $t('notify.good') }}</span>
            <span v-else>{{ $t('notify.info') }}</span>
          </div>
          <div class="win95-title-controls">
            <button @click="removeNotification(notif.id)">X</button>
          </div>
        </div>
        <div class="win95-content">
          <div class="rarity-badge">
            <span v-for="n in notif.rarity" :key="n">★</span>
          </div>
          <p class="message">{{ notif.message }}</p>
          
          <div class="changes" v-if="hasChanges(notif)">
            <div v-if="notif.moneyChange" :class="notif.moneyChange > 0 ? 'plus' : 'minus'">
              {{ notif.moneyChange > 0 ? '+' : ''}}{{ notif.moneyChange }} ₽
            </div>
            <div v-if="notif.dollarChange" :class="notif.dollarChange > 0 ? 'plus' : 'minus'">
              {{ notif.dollarChange > 0 ? '+' : ''}}{{ notif.dollarChange }} $
            </div>
            <div v-if="notif.energyChange" :class="notif.energyChange > 0 ? 'plus' : 'minus'">
              {{ notif.energyChange > 0 ? '+' : ''}}{{ notif.energyChange }} ⚡
            </div>
            <div v-if="notif.moodChange" :class="notif.moodChange > 0 ? 'plus' : 'minus'">
              {{ notif.moodChange > 0 ? '+' : ''}}{{ notif.moodChange }} 😊
            </div>
          </div>

          <div class="actions">
            <button @click="removeNotification(notif.id)">OK</button>
          </div>
        </div>
      </div>
    </transition-group>
  </div>
</template>

<script setup>
import { computed } from 'vue';
import { useGameStore } from '../stores/game';

const game = useGameStore();
const notifications = computed(() => game.notifications);

function removeNotification(id) {
  game.removeNotification(id);
}

function hasChanges(n) {
  return n.moneyChange || n.dollarChange || n.energyChange || n.moodChange;
}
</script>

<style scoped>
.notifications-container {
  position: fixed;
  bottom: 20px;
  right: 20px;
  width: 300px;
  display: flex;
  flex-direction: column;
  gap: 10px;
  z-index: 9999;
  pointer-events: none; /* Let clicks pass through empty areas */
}

.notification-card {
  pointer-events: auto; /* Enable clicks on cards */
  box-shadow: 4px 4px 10px rgba(0,0,0,0.5);
}

/* Win95 Window Styles */
.win95-window {
  background: #c0c0c0;
  border: 2px solid;
  border-color: #dfdfdf #404040 #404040 #dfdfdf;
  font-family: 'MS Sans Serif', sans-serif;
  font-size: 14px;
  color: #000;
}

.win95-title-bar {
  background: #000080;
  color: white;
  padding: 2px 4px;
  display: flex;
  justify-content: space-between;
  align-items: center;
  font-weight: bold;
}

.win95-title-controls button {
  background: #c0c0c0;
  border: 1px solid;
  border-color: #dfdfdf #404040 #404040 #dfdfdf;
  font-size: 10px;
  font-weight: bold;
  width: 16px;
  height: 14px;
  line-height: 10px;
  padding: 0;
  cursor: pointer;
}

.win95-title-controls button:active {
  border-color: #404040 #dfdfdf #dfdfdf #404040;
}

.win95-content {
  padding: 10px;
}

/* Rarity Styles */
.rarity-badge {
  color: #daa520; /* Gold stars */
  font-size: 16px;
  margin-bottom: 5px;
  text-shadow: 1px 1px 0 #000;
}

.notification-card.bad .win95-title-bar {
  background: #800000; /* Dark Red */
}

.notification-card.good .win95-title-bar {
  background: #008000; /* Dark Green */
}

.message {
  margin: 5px 0;
  line-height: 1.4;
}

.changes {
  display: flex;
  gap: 10px;
  margin-top: 8px;
  font-weight: bold;
  font-size: 12px;
}

.plus { color: #008000; }
.minus { color: #d00000; }

.actions {
  display: flex;
  justify-content: flex-end;
  margin-top: 10px;
}

.actions button {
  padding: 4px 12px;
  border: 2px solid;
  border-color: #dfdfdf #404040 #404040 #dfdfdf;
  background: #c0c0c0;
  cursor: pointer;
}
.actions button:active {
  border-color: #404040 #dfdfdf #dfdfdf #404040;
}

/* Transition Animations */
.notif-pop-enter-active,
.notif-pop-leave-active {
  transition: all 0.3s ease;
}
.notif-pop-enter-from {
  opacity: 0;
  transform: translateX(50px);
}
.notif-pop-leave-to {
  opacity: 0;
  transform: translateX(50px);
}
</style>
