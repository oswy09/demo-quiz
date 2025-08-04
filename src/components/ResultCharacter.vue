<script setup>
import { computed } from 'vue';

const props = defineProps({
  percentage: {
    type: Number,
    required: true
  }
});

const characterState = computed(() => {
  if (props.percentage >= 80) return 'happy';
  if (props.percentage >= 60) return 'normal';
  return 'sad';
});

const characterStyle = computed(() => {
  return {
    happy: {
      character: '🐻',
      containerClass: 'bg-yellow-100',
      animation: 'animate-bounce'
    },
    normal: {
      character: '🐻',
      containerClass: 'bg-blue-50',
      animation: ''
    },
    sad: {
      character: '🐻',
      containerClass: 'bg-gray-100',
      animation: ''
    }
  }[characterState.value];
});
</script>

<template>
  <div 
    :class="[characterStyle.containerClass, 'rounded-full p-8 w-32 h-32 mx-auto mb-6 flex items-center justify-center relative']"
  >
    <div :class="[characterStyle.animation, 'text-6xl']">
      {{ characterStyle.character }}
    </div>
    <div v-if="characterState === 'happy'" class="absolute -top-2 -right-2">
      <span class="text-4xl animate-spin inline-block">🎉</span>
    </div>
  </div>
</template>