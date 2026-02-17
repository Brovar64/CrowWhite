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

          <div class="choices-list" v-if="notif.choices && notif.choices.length > 0">
            <button
              v-for="choice in notif.choices"
              :key="choice.id"
              class="choice-btn"
              :disabled="!canChoose(choice)"
              @click="resolveChoice(notif.id, choice)"
            >
              <div class="choice-content">
                <span class="choice-text">{{ $t(choice.textKey) || choice.id }}</span>
                <span v-if="choice.reqStats" class="req-text" :class="{ 'req-met': canChoose(choice), 'req-unmet': !canChoose(choice) }">
                  Условие: {{ getReqText(choice) }}
                </span>
                <div v-if="choice.changes" class="choice-changes">
                  <b>Итог:</b>
                  <span v-for="(val, key) in choice.changes" :key="key" :class="getChangeClass(val)">
                      {{ localizedChanges[key] || key }}: {{ val > 0 ? '+' : ''}}{{ val }}
                  </span>
                </div>
              </div>
            </button>
          </div>

          <div class="actions" v-else>
            <button class="ok-btn" @click="removeNotification(notif.id)">OK</button>
          </div>
        </div>
      </div>
    </transition-group>
  </div>
</template>

<script setup>
import { computed } from 'vue';
import { useGameStore } from '../stores/game';
import { i18n } from '../i18n';

const game = useGameStore();
const notifications = computed(() => game.notifications);
// Новая computed для локализованных changes
const localizedChanges = computed(() => ({
  money: i18n.global.t('common.stats.money'),
  dollars: i18n.global.t('common.stats.dollars'),
  energy: i18n.global.t('common.stats.energy'),
  mood: i18n.global.t('common.stats.mood'),
  strength: i18n.global.t('common.stats.strength'),
  charisma: i18n.global.t('common.stats.charisma'),
  intel: i18n.global.t('common.stats.intel'),
  tech: i18n.global.t('common.stats.tech'),
  economy: i18n.global.t('common.stats.economy'),
  authority: i18n.global.t('common.stats.authority'),
  strength_exp: i18n.global.t('common.stats.strength_exp'),
  charisma_exp: i18n.global.t('common.stats.charisma_exp'),
  intel_exp: i18n.global.t('common.stats.intel_exp'),
  tech_exp: i18n.global.t('common.stats.tech_exp'),
  economy_exp: i18n.global.t('common.stats.economy_exp'),
  authority_exp: i18n.global.t('common.stats.authority_exp'),
  chance: i18n.global.t('common.stats.chance'),
  desc: i18n.global.t('common.stats.desc')
}));


function removeNotification(id) {
  game.removeNotification(id);
}

function resolveChoice(notifId, choice) {
  // Execute effect
  if (choice.effect) {
    choice.effect(game);
  }
  removeNotification(notifId);
  game.isEventLocked = false;
}

function hasChanges(n) {
  return n.moneyChange || n.dollarChange || n.energyChange || n.moodChange;
}

function canChoose(choice) {
  if (!choice.req) return true;
  return choice.req(game);
}

// function getReqText(choice) {
//   if (!choice.reqStats) return '';
//   let parts = [];
//   for (const [key, val] of Object.entries(choice.reqStats)) {
//       parts.push(`${key}: ${val}`);
//   }
//   return parts.join(', ');
// }
function getReqText(choice) {
  if (!choice.reqStats) return '';
  let parts = [];
  for (const [key, val] of Object.entries(choice.reqStats)) {
    const statName = i18n.global.t(`common.stats.${key}`);  // "Сила"
    if (val === true) {
      parts.push(statName); // Просто "Малиновый пиджак"
    } else {
      parts.push(`${statName}: ${val}`); // "Сила: 3"
    }
  }
  return parts.join(', ');
}

function getChangeClass(val) {
    if (typeof val === 'number') {
        return val > 0 ? 'plus' : 'minus';
    }
    return '';
}
</script>

<style scoped>
.notifications-container {
  position: fixed;
  bottom: 20px;
  right: 20px;
  width: 320px;
  display: flex;
  flex-direction: column;
  gap: 10px;
  z-index: 9999;
  pointer-events: none;
}

.notification-card {
  pointer-events: auto;
  box-shadow: 4px 4px 10px rgba(0,0,0,0.5);
  animation: popIn 0.3s ease-out;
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
  padding: 3px 4px;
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

.rarity-badge {
  color: #daa520;
  font-size: 16px;
  margin-bottom: 5px;
  text-shadow: 1px 1px 0 #000;
}

.notification-card.bad .win95-title-bar {
  background: #800000;
}

.notification-card.good .win95-title-bar {
  background: #008000;
}

.message {
  margin: 5px 0 10px 0;
  line-height: 1.4;
  font-weight: bold;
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

.choices-list {
  display: flex;
  flex-direction: column;
  gap: 5px;
  margin-top: 10px;
}

.choice-btn {
  padding: 6px 10px;
  border: 2px solid;
  border-color: #dfdfdf #404040 #404040 #dfdfdf;
  background: #c0c0c0;
  cursor: pointer;
  text-align: left;
  font-size: 13px;
  display: flex;
  flex-direction: column;
}

.choice-content {
    display: flex;
    flex-direction: column;
    gap: 2px;
}

.choice-changes {
    font-size: 11px;
    display: flex;
    gap: 8px;
    flex-wrap: wrap;
}

.choice-btn:active {
  border-color: #404040 #dfdfdf #dfdfdf #404040;
}

.choice-btn:disabled {
  color: #888;
  cursor: not-allowed;
  border-color: #c0c0c0;
  background: #d4d4d4;
}

.req-text {
  font-size: 11px;
  color: #555;
  margin-bottom: 2px;
}
.req-text.req-unmet {
  color: #d00000;
}
.req-text.req-met {
  color: #008000;
}
.choice-btn:disabled .req-text {
  color: #a00000;
}

.actions {
  display: flex;
  justify-content: flex-end;
  margin-top: 10px;
}

.ok-btn {
  padding: 4px 12px;
  border: 2px solid;
  border-color: #dfdfdf #404040 #404040 #dfdfdf;
  background: #c0c0c0;
  cursor: pointer;
  font-weight: bold;
}
.ok-btn:active {
  border-color: #404040 #dfdfdf #dfdfdf #404040;
}

@keyframes popIn {
  from { opacity: 0; transform: translateY(20px); }
  to { opacity: 1; transform: translateY(0); }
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
