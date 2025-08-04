<script setup>
import { computed } from 'vue';
import { Bar } from 'vue-chartjs';
import { Chart as ChartJS, CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend } from 'chart.js';
import ResultAnimation from './ResultAnimation.vue';

ChartJS.register(CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend);

const props = defineProps({
  correctAnswers: {
    type: Number,
    required: true
  },
  incorrectAnswers: {
    type: Number,
    required: true
  }
});

const emit = defineEmits(['restart']);

const percentage = computed(() => {
  const total = props.correctAnswers + props.incorrectAnswers;
  return total > 0 ? (props.correctAnswers / total) * 100 : 0;
});

const chartData = {
  labels: ['Correctas', 'Incorrectas'],
  datasets: [{
    label: 'Resultados',
    data: [props.correctAnswers, props.incorrectAnswers],
    backgroundColor: ['#4CAF50', '#f44336'],
    borderRadius: 8
  }]
};

const chartOptions = {
  responsive: true,
  maintainAspectRatio: false,
  plugins: {
    legend: {
      display: false
    }
  },
  scales: {
    y: {
      beginAtZero: true,
      ticks: {
        stepSize: 1,
        font: {
          size: 12
        }
      },
      grid: {
        display: false
      }
    },
    x: {
      grid: {
        display: false
      }
    }
  }
};
</script>

<template>
  <div class="w-full max-w-2xl mx-auto p-6">
    <h2 class="text-2xl font-bold text-center mb-8">Resultados del Quiz</h2>
    
    <ResultAnimation :percentage="percentage" />
    
    <div class="mb-8 h-32 mt-8">
      <Bar :data="chartData" :options="chartOptions" />
    </div>
    
    <div class="text-center mb-8">
      <p class="text-lg">
        Respuestas correctas: <span class="text-green-600 font-bold">{{ correctAnswers }}</span>
        <br>
        Respuestas incorrectas: <span class="text-red-600 font-bold">{{ incorrectAnswers }}</span>
      </p>
    </div>

    <div class="flex justify-center">
      <button
        @click="emit('restart')"
        class="px-6 py-3 bg-[#1361c4] text-white rounded-lg font-semibold hover:bg-[#0d4799] transition"
      >
        Iniciar Quiz Nuevamente
      </button>
    </div>
  </div>
</template>