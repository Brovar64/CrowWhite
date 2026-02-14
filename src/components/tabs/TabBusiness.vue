<template>
  <div class="tab-content business-layout">

    <!-- Левая колонка: Магазин -->
    <div class="col-shop">
      <div class="header-bar">Рынок возможностей</div>

      <!-- Список скроллится внутри этого блока -->
      <div class="shop-list">
        <div v-for="biz in businessList" :key="biz.id" class="shop-item">
          <div class="shop-top">
            <div class="name">{{ biz.name }}</div>
            <div class="cost-badge">{{ biz.cost }}{{ biz.currency === 'dollars' ? '$' : '₽' }}</div>
          </div>

          <div class="desc">{{ biz.desc }}</div>

          <div class="shop-bottom">
            <div class="stats">
              <span class="income">+{{ biz.income }}₽/д</span>
              <span class="risk">Риск: {{ biz.risk }}</span>
            </div>
            <button @click="buyBusiness(biz.id)">Купить</button>
          </div>
        </div>
      </div>
    </div>

    <!-- Правая колонка: Активы -->
    <div class="col-owned">
      <div class="header-bar">Ваши активы</div>

      <!-- Обертка для скролла правой части -->
      <div class="owned-wrapper">
        <div v-if="businessStore.businesses.length === 0" class="empty-state">
          <p>Бизнеса нет.</p>
          <p>Вы пока работаете на дядю, товарищ.</p>
        </div>

        <div v-else class="owned-list">
          <div class="total-income">
            Итого доход: <span>{{ totalDailyIncome }}₽/день</span>
          </div>
          <div v-for="b in ownedBusinesses" :key="b.instanceId" class="owned-item">
            <div class="owned-name">{{ b.name }}</div>
            <div class="owned-val">+{{ b.income }}₽</div>
          </div>
        </div>
      </div>
    </div>

  </div>
</template>

<script setup>
import { computed } from 'vue';
import { useGameStore } from '../../stores/game';
import { useBusinessStore } from '../../stores/business';
import { BUSINESS_DB } from '../../data/business';

const game = useGameStore();
const businessStore = useBusinessStore();

const businessList = computed(() => {
  return Object.values(BUSINESS_DB);
});

const ownedBusinesses = computed(() => {
  return businessStore.businesses.map(b => {
    const data = BUSINESS_DB[b.type];
    return {
      instanceId: b.id,
      name: b.name,
      income: data ? data.income : 0
    };
  });
});

const totalDailyIncome = computed(() => {
  return ownedBusinesses.value.reduce((acc, b) => acc + b.income, 0);
});

function buyBusiness(id) {
  businessStore.buyBusiness(id);
}
</script>

<style scoped>
/*
  ГЛАВНЫЙ КОНТЕЙНЕР
  Задаем явную высоту (например, 500px или 60vh - 60% от высоты экрана).
  Если оставить 100%, оно схлопнется, если у родителя нет height.
*/
.business-layout {
  display: flex;
  flex-direction: row;
  gap: 10px;

  /* ВАЖНО: Фиксированная высота, чтобы колонки растянулись */
  height: 358px;
  /* Или используйте height: 65vh; если хотите подстраиваться под окно браузера */

  overflow: hidden;
  padding: 0;
  box-sizing: border-box;
}

/* ЗАГОЛОВКИ */
.header-bar {
  background: var(--win-blue);
  color: #fff;
  padding: 6px;
  text-align: center;
  font-weight: bold;
  border: 1px solid #fff;
  box-shadow: 1px 1px 2px #000;
  flex-shrink: 0; /* Заголовок не сжимается */
  margin-bottom: 4px;
}

/* КОЛОНКИ */
.col-shop, .col-owned {
  display: flex;
  flex-direction: column;
  /* Убираем height: 100%, flex сам растянет их по высоте .business-layout */
  flex-grow: 1;
  overflow: hidden;
  border: 2px inset #fff;
  padding: 2px;
}

.col-shop {
  flex: 1.2; /* Ширина относительно второй колонки */
  background: #c0c0c0;
}

.col-owned {
  flex: 0.8;
  background: #e0e0e0;
}

/*
  ЗОНЫ ПРОКРУТКИ
  flex-grow: 1 заставляет этот блок занять всё доступное место в колонке под заголовком.
  overflow-y: auto включает скролл, если контент не влезает.
  min-height: 0 - критически важно для Firefox/Chrome, чтобы скролл работал внутри flex.
*/
.shop-list, .owned-wrapper {
  flex-grow: 1;
  overflow-y: auto;
  min-height: 0;
  padding-right: 4px;
}

/* -- Элементы списка -- */
.shop-item {
  background: #fff;
  border: 1px solid #808080;
  padding: 6px;
  box-shadow: 2px 2px 0 #888;
  display: flex;
  flex-direction: column;
  gap: 4px;
  margin-bottom: 8px;
  flex-shrink: 0; /* Чтобы элементы не плющило */
}
.shop-item:last-child { margin-bottom: 0; }

.shop-top {
  display: flex;
  justify-content: space-between;
  align-items: center;
  border-bottom: 1px dotted #ccc;
  padding-bottom: 2px;
}

.shop-item .name { font-weight: bold; color: #000; font-size: 11px; }

.cost-badge {
  background: #d00;
  color: #fff;
  padding: 1px 4px;
  font-size: 10px;
  font-weight: bold;
}

.desc { font-size: 10px; color: #555; font-style: italic; line-height: 1.1; }

.shop-bottom {
  display: flex;
  justify-content: space-between;
  align-items: flex-end;
  margin-top: 2px;
}

.stats { font-size: 9px; display: flex; gap: 8px; }
.income { color: green; font-weight: bold; }
.risk { color: #d60; }

button {
  cursor: pointer;
  background: #e0e0e0;
  border: 2px outset #fff;
  font-size: 10px;
  padding: 2px 6px;
  font-weight: bold;
}
button:active { border-style: inset; }

/* -- Правая колонка -- */
.empty-state {
  text-align: center; color: #777; font-style: italic; margin-top: 20px; padding: 10px;
}

.total-income {
  background: #000;
  color: #0f0;
  padding: 5px;
  text-align: center;
  font-family: 'Courier New', monospace;
  font-weight: bold;
  border: 1px inset #808080;
  margin-bottom: 5px;
  position: sticky;
  top: 0;
  z-index: 5;
}

.owned-item {
  background: #e0ffe0;
  border: 1px solid green;
  padding: 4px 6px;
  display: flex;
  justify-content: space-between;
  align-items: center;
  font-size: 11px;
  box-shadow: 1px 1px 0 #bbb;
  margin-bottom: 5px;
  flex-shrink: 0;
}

/* Скроллбары */
::-webkit-scrollbar { width: 6px; }
::-webkit-scrollbar-track { background: rgba(0,0,0,0.05); }
::-webkit-scrollbar-thumb { background: #808080; border: 1px solid #fff; border-radius: 2px; }
</style>