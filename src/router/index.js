
import { createRouter, createWebHistory } from 'vue-router'
import Home from '../views/Home.vue'
import Register from '../views/Register.vue'
import Login from '../views/Login.vue'
import Reservation from '../views/Reservation.vue'

const routes = [
  { path: '/', name: 'Home', component: Home },
  { path: '/register', name: 'Register', component: Register },
  { path: '/login', name: 'Login', component: Login },
  { path: '/reservation', name: 'Reservation', component: Reservation },
  { path: '/contact', name: 'Contact', component: () => import('../Footer/contact.vue') },
  { path: '/about', name: 'About', component: () => import('../Footer/About.vue') },
  { path: '/policy', name: 'Policy', component: () => import('../Footer/Policy.vue') },
]

const router = createRouter({
  history: createWebHistory(),
  routes,
})

export default router
