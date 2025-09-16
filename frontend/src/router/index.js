import { createRouter, createWebHistory } from 'vue-router'
import Login from '../views/Login.vue'
import Register from '../views/Register.vue'
import Appointments from '../views/Appointments.vue'
import Admin from '../views/Admin.vue'

const routes = [
  { path: '/login', component: Login },
  { path: '/register', component: Register },
  { path: '/appointments', component: Appointments },
  { path: '/admin', component: Admin },
]

const router = createRouter({
  history: createWebHistory(),
  routes
})

export default router
