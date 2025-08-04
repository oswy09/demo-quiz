<script setup>
import { ref, watch, computed } from 'vue';

const props = defineProps({
  show: Boolean,
  type: String, // 'genius' or 'vacation'
});

const emit = defineEmits(['close']);

const isVisible = ref(false);

watch(() => props.show, (newValue) => {
  if (newValue) {
    isVisible.value = true;
    setTimeout(() => {
      isVisible.value = false;
      emit('close');
    }, 5000); // Modal will close after 3 seconds
  }
});

const getGifUrl = computed(() => {
  return props.type === 'genius' 
    ? 'https://oswal.com.co/wp-content/uploads/2025/03/Frio.gif'
    : 'https://oswal.com.co/wp-content/uploads/2025/03/haciendo-muecas.gif';
});

const getMessage = computed(() => {
  return props.type === 'genius'
    ? '¡Cerebro nivel genio activado! ¿Quieres que te reserve un Nobel?'
    : '¡Alerta! ¡Tu cerebro está en modo vacaciones! ¿Quieres que te reserve un vuelo?';
});
</script>

<template>
  <Transition name="fade">
    <div v-if="isVisible" class="fixed inset-0 flex items-center justify-center z-50">
      <div class="absolute inset-0 bg-black bg-opacity-50"></div>
      <div class="relative bg-white rounded-lg p-8 max-w-md w-full mx-4 text-center">
        <img 
          :src="getGifUrl" 
          :alt="type"
          class="w-48 h-48 mx-auto mb-4 object-contain"
        />
        <p class="text-xl font-bold text-gray-800">{{ getMessage }}</p>
      </div>
    </div>
  </Transition>
</template>

<style scoped>
.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.3s ease;
}

.fade-enter-from,
.fade-leave-to {
  opacity: 0;
}
</style>