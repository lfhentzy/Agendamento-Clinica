<template>
  <div class="appointment-form">
    <h2>Agendar Consulta</h2>
    <form @submit.prevent="createAppointment">
      <label>
        Nome do Paciente:
        <input v-model="patientName" type="text" required />
      </label>

      <label>
        Profissional:
        <input v-model="professional" type="text" />
      </label>

      <label>
        Data e Hora:
        <input v-model="date" type="datetime-local" required />
      </label>

      <label>
        Duração (min):
        <input v-model.number="durationMin" type="number" min="15" max="180" />
      </label>

      <label>
        Motivo:
        <input v-model="reason" type="text" />
      </label>

      <label>
        CEP:
        <input v-model="cep" type="text" @blur="fetchAddress" maxlength="8" />
      </label>

      <div v-if="address.city">
        <p>Endereço: {{ address.street }}, {{ address.neighborhood }}, {{ address.city }} - {{ address.state }}</p>
      </div>

      <div v-if="weather">
        <p>Precipitação prevista: {{ getPrecipitation() }} mm</p>
      </div>

      <button type="submit">Agendar</button>
      <p v-if="error" class="error">{{ error }}</p>
      <p v-if="success" class="success">{{ success }}</p>
    </form>
  </div>
</template>

<script setup>
import { ref, watch } from 'vue'
import api from '../api/axios'

const patientName = ref('')
const professional = ref('')
const date = ref('')
const durationMin = ref(30)
const reason = ref('')
const cep = ref('')
const address = ref({})
const weather = ref(null)
const error = ref('')
const success = ref('')

const emit = defineEmits(['appointment-created'])

async function fetchAddress() {
  error.value = ''
  address.value = {}
  weather.value = null

  if (!cep.value || cep.value.length !== 8) {
    error.value = 'Digite um CEP válido com 8 dígitos'
    return
  }

  try {
    const res = await api.get(`https://viacep.com.br/ws/${cep.value}/json/`)
    if (res.data.erro) throw new Error('CEP inválido')

    const { localidade, uf, logradouro, bairro } = res.data
    let lat = null, lon = null

    try {
      const geo = await api.get('https://nominatim.openstreetmap.org/search', {
        params: { q: `${logradouro}, ${localidade}, ${uf}`, format: 'json', limit: 1 }
      })
      if (geo.data.length > 0) {
        lat = parseFloat(geo.data[0].lat)
        lon = parseFloat(geo.data[0].lon)
      }
    } catch (e) {
      console.warn('Falha ao buscar coordenadas:', e.message)
    }

    address.value = { city: localidade, state: uf, street: logradouro, neighborhood: bairro, lat, lon }

    if (lat && lon && date.value) {
      const dateISO = date.value.split('T')[0]
      const weatherRes = await api.get('https://api.open-meteo.com/v1/forecast', {
        params: {
          latitude: lat,
          longitude: lon,
          hourly: 'precipitation',
          start: `${dateISO}T00:00:00Z`,
          end: `${dateISO}T23:59:00Z`,
          timezone: 'America/Sao_Paulo'
        }
      })
      weather.value = weatherRes.data
    }

  } catch (err) {
    error.value = err.message
  }
}

async function createAppointment() {
  error.value = ''
  success.value = ''

  if (!patientName.value || !date.value || !durationMin.value) {
    error.value = 'Preencha os campos obrigatórios'
    return
  }

  try {
    
    const payload = {
      patientName: patientName.value,
      date: date.value,
      duration: durationMin.value,
      professional: professional.value,
      reason: reason.value,
      cep: cep.value
    }

    const res = await api.post('/appointments', payload)
    success.value = 'Agendamento criado com sucesso!'

    emit('appointment-created', {
      id: res.data._id,
      patientName: res.data.patientName,
      professional: res.data.professional,
      date: res.data.date,
      durationMin: res.data.duration,
      reason: res.data.reason
    })

    patientName.value = ''
    professional.value = ''
    date.value = ''
    durationMin.value = 30
    reason.value = ''
    cep.value = ''
    address.value = {}
    weather.value = null

  } catch (err) {
    console.error(err)
    error.value = err.response?.data?.error || 'Erro ao criar agendamento'
  }
}

watch(date, async () => {
  if (address.value.lat && address.value.lon) {
    await fetchAddress()
  }
})

function getPrecipitation() {
  if (!weather.value || !weather.value.hourly?.time || !weather.value.hourly?.precipitation) return 0
  const targetHour = date.value.split('T')[1].slice(0,2) + ':00'
  const idx = weather.value.hourly.time.findIndex(t => t.endsWith(targetHour + ':00Z'))
  return idx >= 0 ? weather.value.hourly.precipitation[idx] : 0
}
</script>

<style scoped>
.error { color: red; }
.success { color: green; }
form { display: flex; flex-direction: column; gap: 10px; }
</style>
