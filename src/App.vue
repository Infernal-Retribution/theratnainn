<script setup>
import { computed } from 'vue'
import { useRoute } from 'vue-router'
import NavBar from './components/NavBar.vue'
import SiteFooter from './components/SiteFooter.vue'

const route = useRoute()
const isStaffRoute = computed(() => route.path.startsWith('/staff'))
</script>

<template>
  <NavBar v-if="!isStaffRoute" />
  <router-view v-slot="{ Component }">
    <transition name="fade" mode="out-in">
      <div :key="route.path" class="page-view">
        <component :is="Component" />
      </div>
    </transition>
  </router-view>
  <SiteFooter v-if="!isStaffRoute" />
</template>

<style scoped>
.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.25s ease;
}

.fade-enter-from,
.fade-leave-to {
  opacity: 0;
}
</style>
