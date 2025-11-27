import { createRouter, createWebHistory } from 'vue-router'
import Accueil from '../pages/accueil.vue'
import Menu from '../pages/menu.vue'
import Reservation from '../pages/reservation.vue'
import Contact from '../pages/contact.vue'

const routes = [
  { path: '/', name: 'Accueil', component: Accueil },
  { path: '/menu', name: 'Menu', component: Menu },
  { path: '/reservation', name: 'Reservation', component: Reservation },
  { path: '/contact', name: 'Contact', component: Contact }
]

const router = createRouter({
  history: createWebHistory(),
  routes
})

export default router