<template>
  <div class="floating-container">
    <transition-group name="float">
      <div 
        v-for="item in items" 
        :key="item.id" 
        class="floating-item"
        :class="item.type"
        :style="{ left: item.x + 'px', top: item.y + 'px' }"
      >
        {{ item.text }}
      </div>
    </transition-group>
  </div>
</template>

<script setup>
import { ref, watch } from 'vue';
import { useGameStore } from '../stores/game';

const game = useGameStore();
const items = ref([]);
let idCounter = 0;

// Функция добавления всплывающего текста
function addFloat(amount, currency, x, y) {
    const isPositive = amount > 0;
    const sign = isPositive ? '+' : '';
    const text = `${sign}${amount} ${currency}`;
    const type = isPositive ? 'positive' : 'negative';

    const id = idCounter++;
    
    // Если координаты не переданы, используем случайный разброс в центре/верхней части
    // Или фиксируем возле блока статистики (примерно левый верхний угол)
    const randomX = x || (250 + Math.random() * 50); 
    const randomY = y || (80 + Math.random() * 30);

    const item = { id, text, type, x: randomX, y: randomY };
    items.value.push(item);

    // Удаляем через 1.5 секунды
    setTimeout(() => {
        items.value = items.value.filter(i => i.id !== id);
    }, 1500);
}

// Следим за Рублями
watch(() => game.money, (newVal, oldVal) => {
    if (oldVal === undefined) return; // Игнорируем инициализацию
    const diff = newVal - oldVal;
    if (diff !== 0) {
        // Пытаемся позиционировать в районе Статистики
        addFloat(diff, '₽', 180, 50);
    }
});

// Следим за Долларами
watch(() => game.dollars, (newVal, oldVal) => {
    if (oldVal === undefined) return;
    const diff = newVal - oldVal;
    if (diff !== 0) {
        addFloat(diff, '$', 180, 80); // Чуть ниже рублей
    }
});
</script>

<style scoped>
.floating-container {
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  pointer-events: none; /* Чтобы клики проходили сквозь цифры */
  z-index: 9999;
  overflow: hidden;
}

.floating-item {
  position: absolute;
  font-family: 'Courier New', monospace;
  font-weight: bold;
  font-size: 24px;
  text-shadow: 1px 1px 0 #000;
}

.positive {
  color: #0f0; /* Зеленый терминальный */
}

.negative {
  color: #f00; /* Красный */
}

/* Vue Transition styles */
.float-enter-active {
  transition: all 1.5s ease-out;
}

.float-leave-active {
  transition: all 1s ease-out; /* Обычно удаляется js-ом, но это для подстраховки */
}

.float-enter-from {
  opacity: 1;
  transform: translateY(0);
}

.float-enter-to {
  opacity: 0;
  transform: translateY(-100px); /* Летит вверх */
}
</style>
