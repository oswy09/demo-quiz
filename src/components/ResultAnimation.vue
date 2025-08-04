<script setup>
import { computed } from 'vue';

const props = defineProps({
  percentage: {
    type: Number,
    required: true
  }
});

const animationState = computed(() => {
  if (props.percentage > 80) return 'happy';
  if (props.percentage > 20) return 'normal';
  return 'sad';
});

const feedbackMessage = computed(() => {
  if (props.percentage > 80) {
    return '¡Excelente trabajo! 🌟 Has demostrado un dominio excepcional del tema.';
  } else if (props.percentage > 20) {
    return '¡Buen intento! 🤔 Estás en el camino correcto, pero hay espacio para mejorar.';
  } else {
    return '¡No te desanimes! 😢 Cada error es una oportunidad para aprender.';
  }
});

const getGifUrl = computed(() => {
  switch(animationState.value) {
    case 'happy':
      return 'https://oswal.com.co/wp-content/uploads/2025/03/sonrisa.gif';
    case 'normal':
      return 'https://oswal.com.co/wp-content/uploads/2025/03/Mmm.gif';
    case 'sad':
      return 'https://oswal.com.co/wp-content/uploads/2025/03/llorar.gif';
    default:
      return 'https://oswal.com.co/wp-content/uploads/2025/03/sonrisa.gif';
  }
});
</script>

<template>
  <div class="text-center">
    <div class="w-48 h-48 mx-auto mb-4 flex items-center justify-center">
      <img 
        :src="getGifUrl" 
        :alt="animationState"
        class="w-full h-full object-contain"
      />
    </div>
    
    <p class="text-xl font-semibold text-gray-800 mt-4">
      {{ feedbackMessage }}
    </p>
  </div>
</template>