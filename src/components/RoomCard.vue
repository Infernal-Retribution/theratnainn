<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'

const props = defineProps({
  image: { type: String, required: true },
  title: { type: String, required: true },
  subtitle: { type: String, required: true },
  route: { type: String, required: true },
})

const router = useRouter()
const imgFilter = ref('grayscale(40%)')

function onEnter() {
  imgFilter.value = ''
}

function onLeave() {
  imgFilter.value = 'grayscale(40%)'
}
</script>

<template>
  <div
    class="room-card"
    style="height: 380px"
    @click="router.push(route)"
    @mouseenter="onEnter"
    @mouseleave="onLeave"
  >
    <img
      :src="image"
      :alt="title"
      :style="{ filter: imgFilter, transition: 'filter 0.5s' }"
    />
    <div class="room-card-overlay"></div>
    <div class="room-card-info">
      <h4
        style="
          font-family: 'Noto Serif', serif;
          font-size: 1.5rem;
          margin-bottom: 0.25rem;
        "
      >
        {{ title }}
      </h4>
      <p
        style="
          font-size: 0.7rem;
          letter-spacing: 0.12em;
          text-transform: uppercase;
          color: rgba(255, 255, 255, 0.7);
        "
      >
        {{ subtitle }}
      </p>
    </div>
  </div>
</template>
