<template>
  <div class="bg-gradient-to-r from-blue-50 to-indigo-50 rounded-xl p-6 mb-8 border border-blue-100">
    <div class="flex items-start space-x-4">
      <!-- Logo -->
      <div class="flex-shrink-0">
        <div class="w-12 h-12 bg-gradient-to-br from-[#1361c4] to-blue-600 rounded-xl flex items-center justify-center shadow-lg">
          <span class="text-white text-2xl">📚</span>
        </div>
      </div>
      
      <!-- Content -->
      <div class="flex-1">
        <h3 class="text-xl font-bold text-gray-800 mb-3 flex items-center">
          <span class="mr-2">📚</span>
          Guía de Uso - Quiz Interactivo EAAB
        </h3>
        
        <div class="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm text-gray-700">
          <div class="space-y-2">
            <div class="flex items-start">
              <span class="text-[#1361c4] mr-2 font-bold">1.</span>
              <span><strong>Selecciona una categoría</strong> de conocimiento de tu interés</span>
            </div>
            <div class="flex items-start">
              <span class="text-[#1361c4] mr-2 font-bold">2.</span>
              <span><strong>Responde las preguntas</strong> seleccionando la opción correcta</span>
            </div>
            <div class="flex items-start">
              <span class="text-[#1361c4] mr-2 font-bold">3.</span>
              <span><strong>Obtén retroalimentación</strong> inmediata sobre tus respuestas</span>
            </div>
          </div>
          
          <div class="space-y-2">
            <div class="flex items-start">
              <span class="text-green-600 mr-2">🏆 </span>
              <span><strong></strong> </span>
            </div>
            <div class="flex items-start">
              <span class="text-red-600 mr-2">😅</span>
              <span><strong></strong> </span>
            </div>
            <div class="flex items-start">
              <span class="text-blue-600 mr-2">📊</span>
              <span><strong></strong> </span>
            </div>
          </div>
        </div>
        
        <div class="mt-4 p-3 bg-white rounded-lg border border-blue-200">
          <p class="text-xs text-gray-600 flex items-center">
            <span class="mr-2">💡</span>
            <strong>Consejo:</strong> Tómate tu tiempo para leer cada pregunta cuidadosamente. ¡El aprendizaje es más importante que la velocidad!
          </p>
        </div>
      </div>
    </div>
  </div>
</template>