import { createRouter, createWebHistory } from 'vue-router'
import HomeView from '../views/HomeView.vue'
import RoomsView from '../views/RoomsView.vue'
import BookingView from '../views/BookingView.vue'
import DiningView from '../views/DiningView.vue'
import SeminarView from '../views/SeminarView.vue'
import AboutView from '../views/AboutView.vue'

const routes = [
  { path: '/', name: 'home', component: HomeView },
  { path: '/rooms', name: 'rooms', component: RoomsView },
  { path: '/booking', name: 'booking', component: BookingView },
  { path: '/dining', name: 'dining', component: DiningView },
  { path: '/seminar', name: 'seminar', component: SeminarView },
  { path: '/about', name: 'about', component: AboutView },
]

const router = createRouter({
  history: createWebHistory(),
  routes,
  scrollBehavior() {
    return { top: 0 }
  },
})

export default router
