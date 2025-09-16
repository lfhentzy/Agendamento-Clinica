<template>
  <div class="appointments-page">
    <h1>Meus Agendamentos</h1>
    <div class="container">
      <div class="appointments-list">
        <h2>Agendamentos</h2>
        <ul>
          <li v-for="appt in appointments" :key="appt._id">
            {{ formatDate(appt.date) }} - {{ appt.professional }} - {{ appt.reason }}
            <div v-if="appt.addressSnapshot">
              📍 {{ appt.addressSnapshot.street }}, {{ appt.addressSnapshot.city }} - {{ appt.addressSnapshot.state }}
            </div>
            <div v-if="appt.weatherSnapshot">
              ☔ Precipitação prevista: {{ appt.weatherSnapshot.hourly.precipitation[0] ?? 0 }} mm
            </div>
          </li>
        </ul>
      </div>

      <div class="appointments-form">
        <AppointmentForm @appointment-created="loadAppointments" />
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import api from '../api/axios'
import AppointmentForm from '../components/AppointmentForm.vue'

const appointments = ref([])

function formatDate(dateStr) {
  return new Date(dateStr).toLocaleString('pt-BR')
}

async function loadAppointments() {
  try {
    const res = await api.get('/appointments')
    appointments.value = res.data
  } catch (err) {
    console.error(err)
  }
}

onMounted(loadAppointments)
</script>

<style scoped>
.container {
  display: flex;
  gap: 40px;
  margin-top: 20px;
}
.appointments-list, .appointments-form {
  flex: 1;
  border: 1px solid #ccc;
  padding: 20px;
  border-radius: 8px;
}
ul { list-style: none; padding: 0; }
li { margin-bottom: 15px; padding-bottom: 10px; border-bottom: 1px solid #eee; }
</style>
