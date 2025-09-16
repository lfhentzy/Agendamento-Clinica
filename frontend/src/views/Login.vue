<template>
  <div class="login-page">
    <h2>Login</h2>
    <form @submit.prevent="login">
      <label>Email: <input v-model="email" type="email" required /></label>
      <label>Senha: <input v-model="password" type="password" required /></label>
      <button type="submit">Entrar</button>
      <p v-if="error" class="error">{{ error }}</p>
    </form>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import api from '../api/axios'
import { useRouter } from 'vue-router'

const email = ref('')
const password = ref('')
const error = ref('')

const router = useRouter()

async function login() {
  error.value = ''
  try {
    const res = await api.post('/auth/login', { email: email.value, password: password.value })
    localStorage.setItem('token', res.data.token)
    router.push('/appointments')
  } catch (err) {
    error.value = err.response?.data?.error || 'Erro ao fazer login'
  }
}
</script>

<style scoped>
.error { color: red; }
form { display: flex; flex-direction: column; gap: 10px; }
</style>
