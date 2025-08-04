<template>
  <div class="min-h-screen bg-gray-50 flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8">
    <div class="max-w-md w-full space-y-8">
      <div>
        <h2 class="mt-6 text-center text-3xl font-extrabold text-gray-900">
          {{ isSignUp ? 'Crear una cuenta' : 'Iniciar sesión' }}
        </h2>
      </div>
      
      <form class="mt-8 space-y-6" @submit.prevent="handleSubmit">
        <div class="rounded-md shadow-sm space-y-4">
          <div v-if="isSignUp">
            <label for="name" class="sr-only">Nombre</label>
            <input
              id="name"
              v-model="name"
              type="text"
              required
              class="appearance-none rounded-md relative block w-full px-3 py-2 border border-gray-300 placeholder-gray-500 text-gray-900 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 focus:z-10 sm:text-sm"
              placeholder="Nombre completo"
            />
          </div>
          
          <div>
            <label for="email" class="sr-only">Email</label>
            <input
              id="email"
              v-model="email"
              type="email"
              required
              class="appearance-none rounded-md relative block w-full px-3 py-2 border border-gray-300 placeholder-gray-500 text-gray-900 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 focus:z-10 sm:text-sm"
              placeholder="Correo electrónico"
            />
          </div>
          
          <div>
            <label for="password" class="sr-only">Contraseña</label>
            <input
              id="password"
              v-model="password"
              type="password"
              required
              class="appearance-none rounded-md relative block w-full px-3 py-2 border border-gray-300 placeholder-gray-500 text-gray-900 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 focus:z-10 sm:text-sm"
              placeholder="Contraseña"
            />
          </div>
        </div>

        <div>
          <button
            type="submit"
            class="group relative w-full flex justify-center py-2 px-4 border border-transparent text-sm font-medium rounded-md text-white bg-[#1361c4] hover:bg-[#0d4799] focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500"
          >
            {{ isSignUp ? 'Registrarse' : 'Iniciar sesión' }}
          </button>
        </div>

        <div class="text-center">
          <button
            type="button"
            class="text-sm text-[#1361c4] hover:text-[#0d4799]"
            @click="isSignUp = !isSignUp"
          >
            {{ isSignUp ? '¿Ya tienes una cuenta? Inicia sesión' : '¿No tienes una cuenta? Regístrate' }}
          </button>
        </div>
      </form>

      <div v-if="error" class="mt-4 text-center text-red-600">
        {{ error }}
      </div>

      <div v-if="successMessage" class="mt-4 text-center text-green-600">
        {{ successMessage }}
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { supabase } from '../lib/supabase'
import { useRouter } from 'vue-router'

const router = useRouter()
const isSignUp = ref(false)
const email = ref('')
const password = ref('')
const name = ref('')
const error = ref('')
const successMessage = ref('')

const handleSubmit = async () => {
  try {
    error.value = ''
    successMessage.value = ''

    if (isSignUp.value) {
      const { data, error: signUpError } = await supabase.auth.signUp({
        email: email.value,
        password: password.value
      })

      if (signUpError) throw signUpError

      if (data.user) {
        await supabase.from('profiles').insert({
          id: data.user.id,
          name: name.value
        })

        successMessage.value = 'Cuenta creada exitosamente. Por favor espera la aprobación del administrador.'
      }
    } else {
      const { error: signInError } = await supabase.auth.signInWithPassword({
        email: email.value,
        password: password.value
      })

      if (signInError) throw signInError

      router.push('/quiz')
    }
  } catch (e) {
    error.value = e.message
  }
}
</script>