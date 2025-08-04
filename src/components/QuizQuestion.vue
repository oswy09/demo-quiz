<script setup>
import { ref, defineProps, defineEmits } from 'vue';

const props = defineProps({
  question: {
    type: Object,
    required: true
  },
  currentQuestion: {
    type: Number,
    required: true
  },
  totalQuestions: {
    type: Number,
    required: true
  }
});

const emit = defineEmits(['answer']);

const selectedAnswer = ref(null);
const isAnswerChecked = ref(false);
const isCorrect = ref(false);

const checkAnswer = () => {
  if (selectedAnswer.value === null) return;
  
  isAnswerChecked.value = true;
  isCorrect.value = selectedAnswer.value === props.question.correctAnswer;
  
  setTimeout(() => {
    emit('answer', isCorrect.value);
    selectedAnswer.value = null;
    isAnswerChecked.value = false;
    isCorrect.value = false;
  }, 2000);
};
</script>

<template>
  <div class="w-full max-w-2xl mx-auto p-6">
    <!-- Progress -->
    <div class="mb-8">
      <div class="flex justify-between text-sm text-gray-600 mb-2">
        <span>Pregunta {{ currentQuestion }} de {{ totalQuestions }}</span>
        <span>{{ Math.round((currentQuestion / totalQuestions) * 100) }}%</span>
      </div>
      <div class="w-full bg-gray-200 rounded-full h-2.5">
        <div
          class="bg-[#1361c4] h-2.5 rounded-full transition-all duration-300"
          :style="{ width: `${(currentQuestion / totalQuestions) * 100}%` }"
        ></div>
      </div>
    </div>

    <!-- Question -->
    <div class="mb-8">
      <h2 class="text-2xl font-bold text-gray-800 mb-6">{{ question.text }}</h2>
      
      <div class="space-y-4">
        <button
          v-for="(option, index) in question.options"
          :key="index"
          @click="!isAnswerChecked && (selectedAnswer = index)"
          class="option-button w-full p-4 text-left rounded-lg border-2 transition"
          :class="{
            'border-gray-200 hover:border-[#1361c4]': !isAnswerChecked,
            'correct': isAnswerChecked && index === question.correctAnswer,
            'incorrect': isAnswerChecked && selectedAnswer === index && index !== question.correctAnswer,
            'selected': selectedAnswer === index && !isAnswerChecked,
            'opacity-50': isAnswerChecked && index !== question.correctAnswer && index !== selectedAnswer
          }"
          :disabled="isAnswerChecked"
        >
          {{ option }}
        </button>
      </div>
    </div>

    <!-- Feedback -->
    <div v-if="isAnswerChecked" class="mb-6">
      <div
        class="p-4 rounded-lg"
        :class="isCorrect ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'"
      >
        {{ isCorrect ? '¡Correcto! 🎉' : '¡Incorrecto! Pasando a la siguiente pregunta... 💪' }}
      </div>
    </div>

    <!-- Actions -->
    <div class="flex justify-center">
      <button
        v-if="!isAnswerChecked"
        @click="checkAnswer"
        :disabled="selectedAnswer === null"
        class="px-6 py-3 bg-[#1361c4] text-white rounded-lg font-semibold disabled:opacity-50 disabled:cursor-not-allowed hover:bg-[#0d4799] transition"
      >
        Verificar
      </button>
    </div>
  </div>
</template>