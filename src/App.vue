<script setup>
import { ref } from 'vue';
import CategoryCarousel from './components/CategoryCarousel.vue';
import QuizQuestion from './components/QuizQuestion.vue';
import QuizResults from './components/QuizResults.vue';
import StreakModal from './components/StreakModal.vue';
import UsageGuide from './components/UsageGuide.vue';
import Footer from './components/Footer.vue';

const selectedCategory = ref(null);
const currentQuestionIndex = ref(0);
const correctAnswers = ref(0);
const incorrectAnswers = ref(0);
const showResults = ref(false);
const currentStreak = ref(0);
const showStreakModal = ref(false);
const streakModalType = ref('genius');

const questions = [
  {
    text: "¿Las empresas de servicios públicos de acueducto y alcantarillado son:",
    options: ["Oligopolios", "Monopolios naturales", "Monopolios artificiales", "Ninguna de las anteriores"],
    correctAnswer: 1
  },
  {
    text: "¿Qué tipo de tratamiento se utiliza para remover contaminantes específicos como metales pesados y productos químicos tóxicos?",
    options: ["Tratamiento primario", "Tratamiento secundario", "Tratamiento terciario", "Tratamiento biológico"],
    correctAnswer: 2
  },
  {
    text: "¿Qué es el tratamiento primario en una planta de tratamiento de aguas residuales?",
    options: ["Un proceso de eliminación de nutrientes", "La separación de sólidos suspendidos a través de sedimentación", "Un proceso de desinfección con cloro", "La filtración de arena"],
    correctAnswer: 1
  },
  {
    text: "¿Qué normativa en Colombia regula la protección y manejo del agua para garantizar su uso sostenible?",
    options: ["Ley 99 de 1993", "Ley 1450 de 2011", "Decreto 3930 de 2010", "Ley 1715 de 2014"],
    correctAnswer: 0
  }
];

const handleCategorySelect = (category) => {
  selectedCategory.value = category;
  currentQuestionIndex.value = 0;
  correctAnswers.value = 0;
  incorrectAnswers.value = 0;
  showResults.value = false;
  currentStreak.value = 0;
};

const handleAnswerSubmit = (isCorrect) => {
  if (isCorrect) {
    correctAnswers.value++;
    currentStreak.value = currentStreak.value > 0 ? currentStreak.value + 1 : 1;
    
    if (currentStreak.value === 3) {
      streakModalType.value = 'genius';
      showStreakModal.value = true;
      currentStreak.value = 0;
    }
  } else {
    incorrectAnswers.value++;
    currentStreak.value = currentStreak.value < 0 ? currentStreak.value - 1 : -1;
    
    if (currentStreak.value === -3) {
      streakModalType.value = 'vacation';
      showStreakModal.value = true;
      currentStreak.value = 0;
    }
  }
  
  if (currentQuestionIndex.value < questions.length - 1) {
    currentQuestionIndex.value++;
  } else {
    showResults.value = true;
  }
};

const restartQuiz = () => {
  selectedCategory.value = null;
  currentQuestionIndex.value = 0;
  correctAnswers.value = 0;
  incorrectAnswers.value = 0;
  showResults.value = false;
  currentStreak.value = 0;
};

const handleModalClose = () => {
  showStreakModal.value = false;
};
</script>

<template>
  <div class="min-h-screen bg-gradient-to-br from-blue-50 via-white to-indigo-50 py-8 px-4">
    <div class="max-w-4xl mx-auto">
      <!-- Header with Logo -->
      <div class="text-center mb-8">
        <div>
          <h1 class="text-4xl font-bold text-gray-800 mb-2">Quiz Interactivo</h1>
          <p class="text-[#1361c4] text-lg font-medium">EAAB - Empresa de Acueducto y Alcantarillado de Bogotá</p>
        </div>
      </div>

      <!-- Usage Guide -->
      <UsageGuide />

      <!-- Categories -->
      <div class="mb-12">
        <h2 class="text-xl font-semibold text-gray-700 mb-6">
          Selecciona una categoría
        </h2>
        <CategoryCarousel @select="handleCategorySelect" />
      </div>

      <div v-if="selectedCategory">
        <!-- Score Counter -->
        <div v-if="!showResults" class="text-center mb-6">
          <div class="inline-flex gap-4 bg-white px-6 py-3 rounded-lg shadow-lg border border-blue-100">
            <span class="text-green-600">Correctas: {{ correctAnswers }}</span>
            <span class="text-red-600">Incorrectas: {{ incorrectAnswers }}</span>
          </div>
        </div>

        <!-- Quiz Section -->
        <div v-if="!showResults" class="mt-8">
          <QuizQuestion
            :question="questions[currentQuestionIndex]"
            :currentQuestion="currentQuestionIndex + 1"
            :totalQuestions="questions.length"
            @answer="handleAnswerSubmit"
          />
        </div>

        <!-- Results Section -->
        <div v-if="showResults" class="mt-8">
          <QuizResults
            :correctAnswers="correctAnswers"
            :incorrectAnswers="incorrectAnswers"
            @restart="restartQuiz"
          />
        </div>
      </div>
    </div>

    <!-- Streak Modal -->
    <StreakModal
      :show="showStreakModal"
      :type="streakModalType"
      @close="handleModalClose"
    />
  </div>
  
  <!-- Footer -->
  <Footer />
</template>