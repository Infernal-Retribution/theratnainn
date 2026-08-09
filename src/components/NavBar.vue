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
      <button
        class="hamburger"
        id="hamburger"
        type="button"
        aria-label="Open menu"
        @click="mobileOpen = !mobileOpen"
      >
        <span></span><span></span><span></span>
      </button>
    </div>
    <div class="mobile-menu" id="mobile-menu" :class="{ open: mobileOpen }">
      <router-link
        class="nav-link"
        :class="{ active: route.path === '/' }"
        to="/"
        @click="mobileOpen = false"
        >Home</router-link
      >
      <router-link
        class="nav-link"
        :class="{ active: route.path === '/rooms' }"
        to="/rooms"
        @click="mobileOpen = false"
        >Rooms</router-link
      >
      <router-link
        class="nav-link"
        :class="{ active: route.path === '/seminar' }"
        to="/seminar"
        @click="mobileOpen = false"
        >Seminar Hall</router-link
      >
      <router-link
        class="nav-link"
        :class="{ active: route.path === '/dining' }"
        to="/dining"
        @click="mobileOpen = false"
        >Restaurant</router-link
      >
      <router-link
        class="nav-link"
        :class="{ active: route.path === '/about' }"
        to="/about"
        @click="mobileOpen = false"
        >About Us</router-link
      >
      <button
        class="btn-primary"
        type="button"
        style="margin-top: 0.5rem"
        @click="go('/booking')"
      >
        Book Now
      </button>
    </div>
  </nav>
</template>
