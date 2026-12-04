<script setup>
import { computed, ref } from 'vue'

const props = defineProps({
  rooms: {
    type: Array,
    default: () => [],
  },
  searchQuery: {
    type: String,
    default: '',
  },
})

const floorFilter = ref('floor2') // blueprint default: Floor 2 active

const floors = [
  { id: 'floor1', label: 'Floor 1' },
  { id: 'floor2', label: 'Floor 2' },
  { id: 'suites', label: 'Suites' },
]

const statusLabel = {
  clean: 'Clean',
  dirty: 'Dirty',
  repair: 'Repair',
}

const filteredRooms = computed(() => {
  const q = props.searchQuery.trim().toLowerCase()
  return props.rooms.filter((room) => {
    if (room.floor !== floorFilter.value) return false
    if (!q) return true
    const hay = [room.number, room.roomType, room.meta, room.status]
      .join(' ')
      .toLowerCase()
    return hay.includes(q)
  })
})
</script>

<template>
  <section class="hk-grid-section">
    <div class="hk-grid-header">
      <h2>Room Status Grid</h2>
      <div class="hk-floor-tabs" role="tablist" aria-label="Floor filter">
        <button
          v-for="floor in floors"
          :key="floor.id"
          type="button"
          role="tab"
          class="hk-floor-tab"
          :class="{ 'hk-floor-tab--active': floorFilter === floor.id }"
          :aria-selected="floorFilter === floor.id"
          @click="floorFilter = floor.id"
        >
          {{ floor.label }}
        </button>
      </div>
    </div>

    <p v-if="!filteredRooms.length" class="staff-empty">
      No rooms match this floor filter.
    </p>

    <div v-else class="hk-room-grid">
      <article
        v-for="room in filteredRooms"
        :key="`${room.floor}-${room.number}`"
        class="hk-room-card"
        :data-status="room.status"
      >
        <div class="hk-room-card-top">
          <span class="hk-room-number">{{ room.number }}</span>
          <span class="hk-room-status" :data-status="room.status">
            {{ statusLabel[room.status] }}
          </span>
        </div>
        <p class="hk-room-type">{{ room.roomType }}</p>
        <p class="hk-room-meta">{{ room.meta }}</p>
      </article>
    </div>
  </section>
</template>
