<template>
  <div class="app-container">
    <div class="main-window">
      <div class="menubar">
        <span>{{ $t('menu.file') }}</span>
        <span>{{ $t('menu.options') }}</span>
        <span>{{ $t('menu.help') }}</span>
        <div class="lang-switcher" style="margin-left: auto; padding-right: 10px;">
          <select v-model="$i18n.locale">
            <option value="ru">RU</option>
            <option value="en">EN</option>
            <option value="pl">PL</option>
          </select>
        </div>
      </div>

      <div class="dashboard-area">
        <!-- Status Box -->
        <fieldset class="section-box status-box">
            <div class="date-info">
                {{ $t('main.day') }} <span id="day-num">{{ game.day }}</span> ({{ $t('main.month') }} <span id="month-num">{{ game.currentMonth }}</span>)
            </div>
            <div class="today-action">
                <div class="label">{{ $t('main.event') }}</div>
                <div class="value" id="today-event">{{ currentEventText }}</div>
            </div>
            <Dice :disabled="isRollDisabled" @roll="game.makeTurn()" />
        </fieldset>
      </div>

      <div class="middle-area">
        <div class="left-sidebar">
          <Stats />
        </div>

        <!-- Main Workspace -->
        <div class="main-work-area">
            <div class="tabs-bar">
                <button 
                    v-for="tab in tabs" 
                    :key="tab.id"
                    class="tab-btn" 
                    :class="{ active: currentTab === tab.id }"
                    @click="currentTab = tab.id"
                >
                    {{ $t(`main.tabs.${tab.id}`) }}
                </button>
            </div>

            <div class="workspace-split">
                <ContentPanel :currentTab="currentTab">
                    <component :is="activeTabComponent" />
                </ContentPanel>

                <!-- Calendar -->
                <div class="calendar-wrapper">
                  <Calendar />
                </div>
            </div>
        </div>
      </div>
      
      <!-- Hand -->
      <Hand />

      <FloatingNumbers />

      <!-- Notifications -->
      <Notifications />

    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue';
import { useGameStore } from './stores/game';
import { useI18n } from 'vue-i18n';
import Stats from './components/Stats.vue';
import Dice from './components/Dice.vue';
// GameLog removed
import Notifications from './components/Notifications.vue';
import ContentPanel from './components/ContentPanel.vue';
import Calendar from './components/Calendar.vue';
import Hand from './components/Hand.vue';
import FloatingNumbers from './components/FloatingNumbers.vue';

// Tabs
import TabBank from './components/tabs/TabBank.vue';
import TabStock from './components/tabs/TabStock.vue';
import TabJobs from './components/tabs/TabJobs.vue';
import TabCards from './components/tabs/TabCards.vue';
import TabBusiness from './components/tabs/TabBusiness.vue';
import TabPc from './components/tabs/TabPc.vue';
import TabEducation from './components/tabs/TabEducation.vue';
import TabProperty from './components/tabs/TabProperty.vue';

const game = useGameStore();
const isRollDisabled = computed(() => game.isEventLocked);
const { t } = useI18n();

const currentTab = ref('bank');
const tabs = [
    { id: 'bank', name: 'Банк' },
    { id: 'stock', name: 'Биржа' },
    { id: 'pc', name: 'Компьютер' },
    { id: 'jobs', name: 'Работа' },
    { id: 'business', name: 'Бизнес' },
    { id: 'education', name: 'Учеба' },
    { id: 'property', name: 'Имущество' }
];

const activeTabComponent = computed(() => {
    switch(currentTab.value) {
        case 'bank': return TabBank;
        case 'stock': return TabStock;
        case 'jobs': return TabJobs;
        case 'business': return TabBusiness;
        case 'pc': return TabPc;
        case 'education': return TabEducation;
        case 'property': return TabProperty;
        default: return null;
    }
});

const currentEventText = computed(() => {
    return t('main.wait'); 
});

onMounted(() => {
    game.initGame();
});
</script>

<style>
@import './assets/base.css';
</style>
