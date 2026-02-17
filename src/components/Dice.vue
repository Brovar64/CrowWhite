<template>
  <div class="dice-area">
    <div id="dice-visual" class="dice-3d">●</div>
    <button
        id="btn-roll"
        class="btn-roll"
        :disabled="disabled"
        @click="emit('roll')"
    >
      ХОД (Бросок)
    </button>
  </div>
</template>

<script setup>
const props = defineProps({
  disabled: {
    type: Boolean,
    default: false
  }
});
const emit = defineEmits(['roll']);
</script>


<style scoped>
.dice-area {
  margin-top: 10px;
  display: flex;
  align-items: center;
  gap: 10px;
}
.dice-3d {
  width: 40px;
  height: 40px;
  background: white;
  border: 2px solid #333;
  border-radius: 5px;
  display: flex;
  justify-content: center;
  align-items: center;
  font-size: 24px;
  font-weight: bold;
  box-shadow: 3px 3px 0 #000;
}
.btn-roll {
  flex: 1;
  background: #d32f2f;
  color: white;
  border: 2px solid #b71c1c;
  padding: 10px;
  font-weight: bold;
  cursor: pointer;
  box-shadow: inset 0 2px 0 rgba(255,255,255,0.3), 0 3px 0 #b71c1c;
}
.btn-roll:active {
  transform: translateY(2px);
  box-shadow: inset 0 2px 0 rgba(0,0,0,0.2);
}
</style>
