<script setup>
import { useRouter } from 'vue-router'

const props = defineProps({
  modelValue: { type: Boolean, default: false },
  room: { type: Object, default: null },
})

const emit = defineEmits(['update:modelValue'])
const router = useRouter()

function close() {
  emit('update:modelValue', false)
}

function onBackdropClick(e) {
  if (e.target === e.currentTarget) close()
}

function bookRoom() {
  close()
  router.push('/booking')
}
</script>

<template>
  <div
    class="modal-backdrop"
    id="room-modal"
    :class="{ open: modelValue }"
    @click="onBackdropClick"
  >
    <div class="modal" v-if="room">
      <button class="modal-close" @click="close">✕</button>
      <div id="modal-body">
        <img
          :src="room.img"
          :alt="room.name"
          style="width: 100%; height: 220px; object-fit: cover; margin-bottom: 1.5rem"
        />
        <h2
          style="
            font-family: 'Noto Serif', serif;
            font-size: 1.6rem;
            font-weight: 400;
            margin-bottom: 0.25rem;
          "
        >
          {{ room.name }}
        </h2>
        <div
          style="
            font-family: 'Noto Serif', serif;
            font-size: 1.25rem;
            color: #be8c32;
            margin-bottom: 1rem;
          "
        >
          {{ room.price }}
          <span
            style="
              font-size: 0.75rem;
              font-family: 'Be Vietnam Pro', sans-serif;
              color: #535353;
            "
            >/ night</span
          >
        </div>
        <p
          style="
            color: #4c4546;
            line-height: 1.65;
            font-size: 0.9rem;
            margin-bottom: 1.25rem;
          "
        >
          {{ room.desc }}
        </p>
        <div
          style="
            display: flex;
            flex-wrap: wrap;
            gap: 0.5rem;
            margin-bottom: 1.75rem;
          "
        >
          <span
            v-for="amenity in room.amenities"
            :key="amenity"
            style="
              background: #eeeeee;
              padding: 0.3rem 0.75rem;
              font-size: 0.7rem;
              letter-spacing: 0.08em;
              text-transform: uppercase;
              font-weight: 600;
            "
            >{{ amenity }}</span
          >
        </div>
        <button
          class="btn-primary"
          style="width: 100%; padding: 1rem"
          @click="bookRoom"
        >
          Book This Room
        </button>
      </div>
    </div>
  </div>
</template>
