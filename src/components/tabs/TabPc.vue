<template>
  <div class="tab-content pc-build-container">
    <div class="pc-columns">
      <!-- LEFT COLUMN: Specs -->
      <div class="pc-left-col">
        <div class="pc-specs-panel">
          <h3>Мой Компьютер (1990)</h3>

          <div class="spec-row">
            <span>CPU:</span>
            <b>{{ pcBuild.cpu ? pcBuild.cpu.name : 'Нет процессора' }}</b>
          </div>
          <div class="spec-row">
            <span>GPU:</span>
            <b>{{ pcBuild.gpu ? pcBuild.gpu.name : 'Нет видеокарты' }}</b>
          </div>
          <div class="spec-row">
            <span>HDD:</span>
            <b>{{ pcBuild.hdd ? `${pcBuild.hdd.name} (${freeSpace}MB free)` : 'Нет диска' }}</b>
          </div>
          <div class="spec-row">
            <span>MON:</span>
            <b>{{ pcBuild.monitor ? pcBuild.monitor.name : 'Нет монитора' }}</b>
          </div>
          <div class="spec-row">
            <span>SND:</span>
            <b>{{ pcBuild.sound ? pcBuild.sound.name : 'Нет звука' }}</b>
          </div>
          <div class="spec-row">
            <span>DRV:</span>
            <b>{{ pcBuild.disk_drive ? pcBuild.disk_drive.name : 'Нет привода' }}</b>
          </div>
          <div class="spec-row">
            <span>MOD:</span>
            <b>{{ pcBuild.modem ? pcBuild.modem.name : 'Нет модема' }}</b>
          </div>

          <div class="pc-rating">
            Рейтинг: <span class="rating-val">{{ pcPower }}</span>
          </div>
        </div>

        <div class="pc-soft-panel">
          <h4>Установленное ПО</h4>
          <div v-if="pcBuild.software.length === 0" class="soft-empty">Пусто</div>
          <div v-else v-for="softId in pcBuild.software" :key="softId" class="soft-installed">
            - {{ getSoftwareName(softId) }}
          </div>
        </div>
      </div>

      <!-- RIGHT COLUMN: Tabs for Shop / Work / BBS -->
      <div class="pc-right-col">
        <div class="pc-subtabs">
          <button
            class="pc-tab-btn"
            :class="{ active: currentTab === 'shop' }"
            @click="currentTab = 'shop'"
          >Магазин</button>
          <button
            class="pc-tab-btn"
            :class="{ active: currentTab === 'work' }"
            @click="currentTab = 'work'"
          >Фриланс</button>
          <button
            class="pc-tab-btn"
            :class="{ active: currentTab === 'bbs' }"
            @click="currentTab = 'bbs'"
          >BBS (Сеть)</button>
        </div>

        <!-- SHOP VIEW -->
        <div v-if="currentTab === 'shop'" class="pc-view active">
          <div class="pc-shop-list">
            <!-- Hardware Categories -->
            <div v-for="cat in hardwareCategories" :key="cat.key" class="part-category">
              <h5>{{ cat.label }}</h5>
              <div class="parts-list">
                <div v-for="part in getParts(cat.key)" :key="part.id" class="part-item">
                  <div class="part-info">
                    <span class="part-name">{{ part.name }}</span>
                    <span class="part-stat">PWR: {{ part.performance || part.capacity || part.quality || 0 }}</span>
                  </div>
                  <button
                    class="shop-btn"
                    :class="getPartButtonClass(cat.key, part)"
                    @click="buyPart(cat.key, part)"
                  >
                    {{ getPartButtonText(cat.key, part) }}
                  </button>
                </div>
              </div>
            </div>

            <!-- Software Shop -->
            <div class="part-category">
              <h5>Софт (Дискета 5.25")</h5>
              <div class="parts-list">
                <div v-for="soft in softwareList" :key="soft.id" class="part-item">
                  <div class="part-info">
                    <span class="part-name">{{ soft.name }}</span>
                    <span class="part-stat">{{ soft.space }}MB</span>
                  </div>
                  <button
                    class="shop-btn"
                    :class="getSoftwareButtonClass(soft)"
                    @click="buySoftware(soft)"
                  >
                    {{ getSoftwareButtonText(soft) }}
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>

        <!-- WORK VIEW -->
        <div v-if="currentTab === 'work'" class="pc-view active">
          <div v-if="!pcBuild.cpu || !pcBuild.monitor" class="pc-msg">
            ПК не работает. Нужен процессор и монитор.
          </div>
          <div v-else-if="!hasDos" class="pc-msg">
            Система не найдена. Купите и установите MS-DOS.
          </div>
          <div v-else class="tasks-list">
            <div v-for="task in pcTasks" :key="task.id" class="task-card">
              <div class="task-header">
                <span class="task-name">{{ task.name }}</span>
                <span class="task-reward">+{{ getSalary(task.base_reward) }}₽</span>
              </div>
              <div class="task-desc">{{ task.desc }}</div>
              <div class="task-cost">⚡ -{{ task.energy }}</div>
              <button
                class="task-btn"
                :class="canDoTask(task).can ? 'btn-work' : 'btn-disabled'"
                @click="doTask(task)"
              >
                {{ canDoTask(task).can ? 'Выполнить' : canDoTask(task).reason }}
              </button>
            </div>
          </div>
        </div>

        <!-- BBS VIEW -->
        <div v-if="currentTab === 'bbs'" class="pc-view active">
          <div v-if="!hasModem" class="bbs-screen error">
            ОШИБКА: Модем не обнаружен.<br>Купите модем в магазине.
          </div>
          <div v-else-if="!hasTerm" class="bbs-screen error">
            ОШИБКА: Терминал не установлен.<br>Установите "Term (BBS)".
          </div>

          <!-- Server List -->
          <div v-else-if="!currentBbs" class="bbs-screen term">
            <div class="term-header">ATDT... CONNECT 1200 BAUD... OK</div>
            <div class="term-list">
              <div>Доступные сети (Цена входа: {{ getRubCost(5) }}₽):</div>
              <div v-for="bbs in bbsList" :key="bbs.id" class="bbs-item">
                <span class="bbs-name">{{ bbs.name }} ({{ bbs.phone }})</span>
                <span class="bbs-desc">{{ bbs.desc }}</span>
                <button
                  class="term-btn"
                  :class="{ disabled: !canConnectBbs(bbs) }"
                  @click="connectBbs(bbs)"
                >
                  {{ canConnectBbs(bbs) ? '[CONNECT]' : '[LOW SIGNAL]' }}
                </button>
              </div>
            </div>
          </div>

          <!-- Inside BBS -->
          <div v-else class="bbs-screen term">
            <div class="term-header">
              Подключено к: {{ currentBbs.name }}
              <button class="term-exit" @click="store.disconnectBbs()">[EXIT]</button>
            </div>
            <div class="term-content">
              <div v-for="(item, idx) in currentBbs.content" :key="idx" class="term-entry">
                <!-- NEWS / RUMOR -->
                <template v-if="item.type === 'news' || item.type === 'rumor'">
                  <div class="entry-title">[NEWS] {{ item.title }}</div>
                  <div class="entry-text">{{ item.text }}</div>
                  <button class="term-action" @click="store.bbsAction(idx)">
                    Читать (-{{ item.energy }}⚡)
                  </button>
                </template>

                <!-- FILE -->
                <template v-else-if="item.type === 'file'">
                  <div class="entry-title">[FILE] {{ item.name }} ({{ item.size }}MB)</div>
                  <div class="entry-text">Risk: {{ item.risk * 100 }}% Virus</div>
                  <div v-if="pcBuild.software.includes(item.id)" class="entry-status">Установлено</div>
                  <button v-else class="term-action" @click="store.bbsAction(idx)">
                    Скачать (-{{ item.energy }}⚡)
                  </button>
                </template>

                <!-- JOB -->
                <template v-else-if="item.type === 'job'">
                  <div class="entry-title">[JOB] {{ item.title }}</div>
                  <div class="entry-text">Reward: {{ getSalary(item.base_reward) }}₽</div>
                  <button class="term-action" @click="store.bbsAction(idx)">
                    Выполнить (-{{ item.energy }}⚡)
                  </button>
                </template>
              </div>
            </div>
          </div>
        </div>

      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue';
import { useGameStore } from '../../stores/game';
import { PC_PARTS, PC_TASKS, BBS_LIST } from '../../data/pc_data';

const store = useGameStore();
const currentTab = ref('shop');

const pcBuild = computed(() => store.pcBuild);
const currentBbs = computed(() => store.currentBbs);
const freeSpace = computed(() => store.getPcFreeSpace());
const pcPower = computed(() => store.getPcPower());

const hardwareCategories = [
  { key: 'cpu', label: 'Процессоры' },
  { key: 'gpu', label: 'Видеокарты' },
  { key: 'hdd', label: 'Жесткие диски' },
  { key: 'monitor', label: 'Мониторы' },
  { key: 'sound', label: 'Звуковые карты' },
  { key: 'disk_drive', label: 'Дисководы' },
  { key: 'modem', label: 'Модемы' }
];

const softwareList = computed(() => PC_PARTS.software);
const pcTasks = computed(() => PC_TASKS);
const bbsList = computed(() => BBS_LIST);

const hasDos = computed(() => pcBuild.value.software.includes('os_dos'));
const hasModem = computed(() => pcBuild.value.modem && pcBuild.value.modem.id !== 'modem_none');
const hasTerm = computed(() => pcBuild.value.software.includes('app_modem'));

// Helpers
function getParts(category) {
  return PC_PARTS[category].filter(p => p.available); // or all if we want to show unavailable
}

function getSoftwareName(id) {
  const soft = PC_PARTS.software.find(s => s.id === id);
  return soft ? soft.name : id;
}

function getSalary(base) {
  return store.getSalary(base);
}

function getRubCost(base) {
  return store.getRubCost(base);
}

// Shop Logic
function getPartButtonClass(cat, part) {
  const isOwned = pcBuild.value[cat] && pcBuild.value[cat].id === part.id;
  if (isOwned) return 'btn-owned';
  if (store.dollars >= part.base_cost) return 'btn-buy';
  return 'btn-disabled';
}

function getPartButtonText(cat, part) {
  const isOwned = pcBuild.value[cat] && pcBuild.value[cat].id === part.id;
  return isOwned ? 'Установлено' : `${part.base_cost}$`;
}

function buyPart(cat, part) {
  if (pcBuild.value[cat] && pcBuild.value[cat].id === part.id) return;
  if (store.dollars >= part.base_cost) {
    store.buyPcPart(cat, part.id);
  }
}

// Software Logic
function getSoftwareButtonClass(soft) {
  const isInstalled = pcBuild.value.software.includes(soft.id);
  const canAfford = store.dollars >= soft.base_cost;
  const hasSpace = freeSpace.value >= soft.space;

  let reqMet = true;
  if (soft.req_os && !pcBuild.value.software.includes(soft.req_os)) reqMet = false;
  if (soft.type === 'os' && !pcBuild.value.cpu) reqMet = false;

  if (isInstalled) return 'btn-owned';
  if (canAfford && hasSpace && reqMet) return 'btn-buy';
  return 'btn-disabled';
}

function getSoftwareButtonText(soft) {
  const isInstalled = pcBuild.value.software.includes(soft.id);
  if (isInstalled) return 'Установлено';

  const hasSpace = freeSpace.value >= soft.space;
  if (!hasSpace) return 'Нет места';

  let reqMet = true;
  if (soft.req_os && !pcBuild.value.software.includes(soft.req_os)) reqMet = false;
  if (soft.type === 'os' && !pcBuild.value.cpu) reqMet = false;
  if (!reqMet) return 'Требования!';

  return `${soft.base_cost}$`;
}

function buySoftware(soft) {
  const isInstalled = pcBuild.value.software.includes(soft.id);
  if (!isInstalled) {
    store.buySoftware(soft.id);
  }
}

// Task Logic
function canDoTask(task) {
  let can = true;
  let reason = '';

  if (task.req_app && !pcBuild.value.software.includes(task.req_app)) { can = false; reason = 'Нужен софт'; }
  if (task.req_cpu && (!pcBuild.value.cpu || pcBuild.value.cpu.performance < task.req_cpu)) { can = false; reason = 'Слабый CPU'; }
  if (task.req_gpu && (!pcBuild.value.gpu || pcBuild.value.gpu.performance < task.req_gpu)) { can = false; reason = 'Слабая GPU'; }
  if (task.req_modem && !pcBuild.value.modem) { can = false; reason = 'Нет модема'; }
  if (store.energy < task.energy) { can = false; reason = 'Мало энергии'; }

  return { can, reason };
}

function doTask(task) {
  const { can } = canDoTask(task);
  if (can) {
    store.doPcTask(task.id);
  }
}

// BBS Logic
function canConnectBbs(bbs) {
  const modemSpeed = pcBuild.value.modem ? pcBuild.value.modem.speed : 0;
  return modemSpeed >= bbs.req_level;
}

function connectBbs(bbs) {
  if (canConnectBbs(bbs)) {
    store.connectBbs(bbs.id);
  }
}
</script>

<style scoped>
.pc-build-container {
    display: flex;
    flex-direction: column;
    height: 100%;
    gap: 10px;
}

.pc-columns {
    display: flex;
    gap: 10px;
    height: 100%;
    min-height: 0;
}

.pc-left-col {
    width: 200px;
    flex: 0 0 200px;
    display: flex;
    flex-direction: column;
    gap: 10px;
}

.pc-right-col {
    flex: 1;
    display: flex;
    flex-direction: column;
    min-width: 0;
    border: 1px solid #808080;
    background: #e0e0e0;
    padding: 5px;
}

/* Specs */
.pc-specs-panel {
    background: #000;
    color: #0f0;
    padding: 10px;
    border: 2px inset #808080;
    font-family: 'Courier New', monospace;
    font-size: 10px;
}

.pc-specs-panel h3 {
    margin: 0 0 10px 0;
    border-bottom: 1px dashed #0f0;
    padding-bottom: 5px;
    text-align: center;
    font-size: 12px;
}

.spec-row {
    display: flex;
    justify-content: space-between;
    margin-bottom: 3px;
}

.missing { color: #555; font-style: italic; }

.pc-rating {
    margin-top: 10px;
    border-top: 1px solid #333;
    padding-top: 5px;
    text-align: right;
    color: #ff0;
}

/* Soft List */
.pc-soft-panel {
    background: #000;
    color: #0ff;
    padding: 5px;
    border: 2px inset #808080;
    font-family: 'Courier New', monospace;
    flex: 1;
    overflow-y: auto;
}
.pc-soft-panel h4 { margin: 0 0 5px 0; border-bottom: 1px dashed #0ff; font-size: 11px; }
.soft-installed { font-size: 10px; margin-bottom: 2px; }
.soft-empty { color: #555; font-style: italic; }

/* SubTabs */
.pc-subtabs {
    display: flex;
    gap: 2px;
    margin-bottom: 5px;
}

.pc-tab-btn {
    flex: 1;
    padding: 4px;
    background: #c0c0c0;
    border: 1px outset #fff;
    cursor: pointer;
    font-weight: bold;
}
.pc-tab-btn.active {
    background: #e0e0e0;
    border-style: inset;
    color: var(--win-blue);
}

.pc-view {
    flex: 1;
    overflow-y: auto;
    /* display: none; handled by v-if */
}
.pc-view.active { display: block; }

/* Shop List */
.pc-shop-list {
    display: flex;
    flex-direction: column;
    gap: 2px;
}
.pc-shop-list h4 { margin: 0 0 5px 0; background: var(--win-blue); color: #fff; padding: 2px 5px; }

.part-category { margin-bottom: 5px; background: #d4d0c8; border: 1px solid #fff; padding: 2px; }
.part-category h5 { margin: 2px 0; border-bottom: 1px solid #808080; font-size: 10px; color: #000080; }

.parts-list { display: flex; flex-direction: column; gap: 2px; }

.part-item {
    display: flex;
    justify-content: space-between;
    align-items: center;
    background: #fff;
    border: 1px solid #808080;
    padding: 2px 4px;
}

.part-info { display: flex; flex-direction: column; }
.part-name { font-weight: bold; font-size: 10px; }
.part-stat { font-size: 9px; color: #555; }

.shop-btn {
    font-size: 9px;
    padding: 1px 4px;
    cursor: pointer;
    border: 1px outset #fff;
    background: #c0c0c0;
    min-width: 60px;
    text-align: center;
}
.shop-btn:active { border-style: inset; }

.btn-owned { background: #8f8; cursor: default; border-style: inset; }
.btn-buy { background: #ffc; }
.btn-disabled { color: #888; cursor: not-allowed; opacity: 0.6; }

/* Work Tasks */
.pc-msg { padding: 20px; text-align: center; font-style: italic; color: #555; }

.tasks-list {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(140px, 1fr));
    gap: 8px;
}

.task-card {
    background: #fff;
    border: 1px solid #000;
    padding: 5px;
    box-shadow: 2px 2px 0 #888;
    display: flex;
    flex-direction: column;
    gap: 3px;
}

.task-header { display: flex; justify-content: space-between; border-bottom: 1px dotted #000; font-weight: bold; font-size: 10px; }
.task-reward { color: green; }
.task-desc { font-size: 9px; color: #333; height: 22px; overflow: hidden; }
.task-cost { font-size: 9px; color: #d00; font-weight: bold; }

.task-btn {
    margin-top: auto;
    width: 100%;
    cursor: pointer;
    font-size: 10px;
    border: 1px outset #fff;
}
.btn-work { background-color: #e0e0e0; }

/* BBS Terminal */
.bbs-screen {
    background: #000;
    color: #0f0;
    font-family: 'Courier New', monospace;
    padding: 10px;
    height: 100%;
    box-sizing: border-box;
    display: flex;
    flex-direction: column;
}
.bbs-screen.error { color: #f00; display: flex; align-items: center; justify-content: center; text-align: center; }

.term-header { border-bottom: 1px dashed #0f0; margin-bottom: 10px; padding-bottom: 5px; display: flex; justify-content: space-between; }
.term-exit { background: #f00; color: #fff; border: 1px solid #fff; cursor: pointer; font-size: 10px; }

.term-list { display: flex; flex-direction: column; gap: 8px; overflow-y: auto; }
.bbs-item { border: 1px solid #0f0; padding: 5px; display: flex; flex-direction: column; gap: 2px; }
.bbs-name { font-weight: bold; }
.bbs-desc { font-size: 10px; color: #080; }

.term-btn { background: #000; color: #0f0; border: 1px solid #0f0; cursor: pointer; align-self: flex-start; padding: 2px 5px; margin-top: 3px; }
.term-btn:hover { background: #0f0; color: #000; }
.term-btn.disabled { border-color: #555; color: #555; cursor: not-allowed; }
.term-btn.disabled:hover { background: #000; color: #555; }

.term-content { display: flex; flex-direction: column; gap: 10px; overflow-y: auto; }
.term-entry { border: 1px dotted #080; padding: 5px; }
.entry-title { font-weight: bold; margin-bottom: 2px; }
.entry-text { font-size: 10px; margin-bottom: 5px; color: #aaa; }
.entry-status { color: #888; font-style: italic; }

.term-action { background: #008; color: #fff; border: 1px solid #fff; cursor: pointer; font-size: 10px; }
</style>
