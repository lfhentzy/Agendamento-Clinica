<template>
  <div class="register-page">
    <h2>Cadastro</h2>
    <form @submit.prevent="register">
      <label>Nome: <input v-model="name" type="text" required /></label>
      <label>Email: <input v-model="email" type="email" required /></label>
      <label>Senha: <input v-model="password" type="password" required /></label>
      <button type="submit">Cadastrar</button>
      <p v-if="error" class="error">{{ error }}</p>
      <p v-if="success" class="success">{{ success }}</p>
    </form>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import api from '../api/axios'
import { useRouter } from 'vue-router'

const name = ref('')
const email = ref('')
const password = ref('')
const error = ref('')
const success = ref('')

const router = useRouter()

async function register() {
  error.value = ''
  success.value = ''
  try {
    await api.post('/auth/register', { name: name.value, email: email.value, password: password.value })
    success.value = 'Cadastro realizado! Faça login.'
    name.value = ''
    email.value = ''
    password.value = ''
    setTimeout(() => router.push('/login'), 1500)
  } catch (err) {
    error.value = err.response?.data?.error || 'Erro ao cadastrar'
  }
}
</script>

<style scoped>
.error { color: red; }
.success { color: green; }
form { display: flex; flex-direction: column; gap: 10px; }
</style>
