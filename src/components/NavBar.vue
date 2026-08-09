<script setup>
import { ref, watch } from 'vue'
import { useRoute, useRouter } from 'vue-router'

const route = useRoute()
const router = useRouter()
const mobileOpen = ref(false)

watch(
  () => route.path,
  () => {
    mobileOpen.value = false
  },
)

function go(path) {
  mobileOpen.value = false
  router.push(path)
}
</script>

<template>
  <nav id="main-nav">
    <div class="nav-inner">
      <router-link class="nav-logo" to="/">Hotel The Ratna Inn</router-link>
      <div class="nav-links" id="nav-links">
        <router-link
          class="nav-link"
          :class="{ active: route.path === '/' }"
          to="/"
          >Home</router-link
        >
        <router-link
          class="nav-link"
          :class="{ active: route.path === '/rooms' }"
          to="/rooms"
          >Rooms</router-link
        >
        <router-link
          class="nav-link"
          :class="{ active: route.path === '/seminar' }"
          to="/seminar"
          >Seminar Hall</router-link
        >
        <router-link
          class="nav-link"
          :class="{ active: route.path === '/dining' }"
          to="/dining"
          >Restaurant</router-link
        >
        <router-link
          class="nav-link"
          :class="{ active: route.path === '/about' }"
          to="/about"
          >About Us</router-link
        >
        <button
          class="btn-outline"
          style="margin-left: 0.5rem"
          @click="router.push('/booking')"
        >
          Book Now
        </button>
      </div>
      <button class="hamburger" id="hamburger" @click="mobileOpen = !mobileOpen">
        <span></span><span></span><span></span>
      </button>
    </div>
    <div class="mobile-menu" id="mobile-menu" :class="{ open: mobileOpen }">
      <a class="nav-link" @click="go('/')">Home</a>
      <a class="nav-link" @click="go('/rooms')">Rooms</a>
      <a class="nav-link" @click="go('/seminar')">Seminar Hall</a>
      <a class="nav-link" @click="go('/dining')">Restaurant</a>
      <a class="nav-link" @click="go('/about')">About Us</a>
      <button
        class="btn-primary"
        style="margin-top: 0.5rem"
        @click="go('/booking')"
      >
        Book Now
      </button>
    </div>
  </nav>
</template>
