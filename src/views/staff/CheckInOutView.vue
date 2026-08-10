<script setup>
import { onMounted, ref } from 'vue'
import '../../assets/staff.css'
import { fetchCheckInOut } from '../../data/staff/checkinout.js'
import CheckInOutStats from '../../components/staff/CheckInOutStats.vue'
import DailyRoster from '../../components/staff/DailyRoster.vue'
import RoomInventoryWidget from '../../components/staff/RoomInventoryWidget.vue'
import RecentTransactionsList from '../../components/staff/RecentTransactionsList.vue'

const status = ref('loading') // loading | ready | error
const data = ref(null)
const searchQuery = ref('')

onMounted(async () => {
  try {
    data.value = await fetchCheckInOut()
    status.value = 'ready'
  } catch (err) {
    console.error('Check-in/out mock fetch failed', err)
    status.value = 'error'
  }
})

function stub(action, payload) {
  console.log(`[staff-checkin stub] ${action}`, payload ?? '')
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
      Unable to load check-in / check-out roster. Please try again.
    </div>

    <template v-else-if="data">
      <header class="staff-welcome">
        <div class="staff-date">Staff Portal</div>
        <h1>Check-in / Check-out</h1>
        <p>Today's arrivals, departures, and room inventory.</p>
      </header>

      <div class="cio-search">
        <label class="form-label" for="cio-search">Search guests</label>
        <input
          id="cio-search"
          v-model="searchQuery"
          class="form-input"
          type="search"
          placeholder="Search guests…"
        />
      </div>

      <CheckInOutStats :stats="data.stats" />

      <div class="cio-grid">
        <DailyRoster
          :roster="data.roster"
          :search-query="searchQuery"
          @check-in="stub('check-in', $event)"
          @settle-payment="stub('settle-payment', $event)"
          @check-out="stub('check-out', $event)"
          @view-details="stub('view-details', $event)"
        />

        <div class="cio-side">
          <RoomInventoryWidget
            :inventory-by-category="data.inventoryByCategory"
            @view-calendar="stub('view-calendar')"
          />
          <RecentTransactionsList
            :transactions="data.recentTransactions"
            @full-audit="stub('full-financial-audit')"
          />
        </div>
      </div>
    </template>
  </div>
</template>
