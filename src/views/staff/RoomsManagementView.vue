<script setup>
import { onMounted, ref } from 'vue'
import { useRouter } from 'vue-router'
import '../../assets/staff.css'
import { fetchRooms } from '../../data/staff/rooms.js'
import RoomInventoryStats from '../../components/staff/RoomInventoryStats.vue'
import StaffRoomCard from '../../components/staff/StaffRoomCard.vue'
import RoomInventoryToolbar from '../../components/staff/RoomInventoryToolbar.vue'

const router = useRouter()
const status = ref('loading') // loading | ready | error
const data = ref(null)

onMounted(async () => {
  try {
    data.value = await fetchRooms()
    status.value = 'ready'
  } catch (err) {
    console.error('Rooms mock fetch failed', err)
    status.value = 'error'
  }
})

function stub(action, payload) {
  console.log(`[staff-rooms stub] ${action}`, payload ?? '')
}

function onManageGuest(room) {
  // 03_BLUEPRINT.md evidenced connection: rooms_management → guests_database
  router.push({
    name: 'staff-guests',
    query: { room: room.number },
  })
}

function onEdit(room) {
  stub('edit-details', room)
}

function onServiceLog(room) {
  stub('service-log', room)
}
</script>

<template>
  <div class="staff-page">
    <div
      v-if="status === 'loading'"
      class="staff-state staff-skeleton"
      aria-busy="true"
    >
      <p>Loading...</p>
      <div class="staff-skeleton-block" />
      <div class="staff-skeleton-block" />
      <div class="staff-skeleton-block" />
    </div>

    <div v-else-if="status === 'error'" class="staff-state staff-state--error">
      Unable to load room inventory. Please try again.
    </div>

    <template v-else-if="data">
      <header class="staff-welcome rm-header">
        <div class="rm-header-main">
          <h1>Room Inventory</h1>
          <p>Managing {{ data.totalUnits }} total units across all floors.</p>
        </div>
        <RoomInventoryStats
          :stats="data.stats"
          @add-room="stub('add-new-room')"
        />
      </header>

      <div v-if="!data.rooms.length" class="staff-empty">
        No rooms in inventory.
      </div>

      <div v-else class="rm-grid">
        <StaffRoomCard
          v-for="room in data.rooms"
          :key="room.number"
          :room="room"
          @edit="onEdit"
          @manage-guest="onManageGuest"
          @service-log="onServiceLog"
        />
      </div>

      <RoomInventoryToolbar
        :legend="data.legend"
        @export-list="stub('export-list')"
        @bulk-update="stub('bulk-update')"
      />
    </template>
  </div>
</template>
