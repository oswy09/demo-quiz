<script setup>
import { ref, defineEmits } from 'vue';
import { Swiper, SwiperSlide } from 'swiper/vue';
import { Navigation } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/navigation';

const emit = defineEmits(['select']);

const categories = [
  { id: 1, name: 'Análisis de datos, Estadística y Ofimática', icon: '📚', color: 'bg-blue-100' },
  { id: 2, name: 'Cambio climático y resiliencia', icon: '🌦️', color: 'bg-green-100' },
  { id: 3, name: 'Gestion ambiental y tratamiento', icon: '🌿', color: 'bg-purple-100' },
  { id: 4, name: 'Gestión Documental y archivo', icon: '📁', color: 'bg-yellow-100' },
  { id: 5, name: 'Hidráulica básica y Geotecnia', icon: '👷', color: 'bg-red-100' },
  { id: 6, name: 'Historia institucional Acueducto', icon: '🐸', color: 'bg-pink-100' },
  { id: 7, name: 'Materiales y construcción', icon: '🚧', color: 'bg-indigo-100' },
  { id: 8, name: 'Normatividad y sistemas integrados', icon: '📖', color: 'bg-orange-100' },
  { id: 9, name: 'Seguridad industrial y salud ocupacional', icon: '⚕️', color: 'bg-teal-100' },
  { id: 10, name: 'Sistema de acueducto y alcantarillado', icon: '💧', color: 'bg-amber-100' },
  { id: 11, name: 'Otros', icon: '🌿', color: 'bg-lime-100' },
  { id: 12, name: 'Matemáticas', icon: '🔢', color: 'bg-cyan-100' },
];

const selectedCategory = ref(null);

const selectCategory = (category) => {
  selectedCategory.value = category;
  emit('select', category);
}; 
</script>

<template>
  <swiper
    :modules="[Navigation]"
    :slides-per-view="3"
    :space-between="20"
    navigation
    :breakpoints="{
      '320': {
        slidesPerView: 1,
        spaceBetween: 10
      },
      '640': {
        slidesPerView: 2,
        spaceBetween: 20
      },
      '968': {
        slidesPerView: 3,
        spaceBetween: 20
      }
    }"
    class="w-full"
  >
    <swiper-slide v-for="category in categories" :key="category.id">
      <div
        @click="selectCategory(category)"
        class="category-card cursor-pointer p-6 rounded-xl shadow-md text-center transition-all"
        :class="[
          category.color,
          selectedCategory?.id === category.id ? 'ring-4 ring-blue-200' : ''
        ]"
      >
        <div class="text-4xl mb-3">{{ category.icon }}</div>
        <h3 class="text-l font-semibold">{{ category.name }}</h3>
      </div>
    </swiper-slide>
  </swiper>
</template>