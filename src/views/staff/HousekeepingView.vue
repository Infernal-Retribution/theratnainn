<script setup>
import { onMounted, ref } from 'vue'
import '../../assets/staff.css'
import { fetchHousekeeping } from '../../data/staff/housekeeping.js'
import HousekeepingCounters from '../../components/staff/HousekeepingCounters.vue'
import HousekeepingRoomGrid from '../../components/staff/HousekeepingRoomGrid.vue'
import MaintenanceLog from '../../components/staff/MaintenanceLog.vue'
import HousekeepingRosters from '../../components/staff/HousekeepingRosters.vue'

const status = ref('loading') // loading | ready | error
const data = ref(null)
const searchQuery = ref('')

onMounted(async () => {
  try {
    data.value = await fetchHousekeeping()
    status.value = 'ready'
  } catch (err) {
    console.error('Housekeeping mock fetch failed', err)
    status.value = 'error'
  }
})

function stub(action, payload) {
  console.log(`[staff-housekeeping stub] ${action}`, payload ?? '')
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
      Unable to load housekeeping status. Please try again.
    </div>

    <template v-else-if="data">
      <header class="staff-welcome hk-header">
        <div class="hk-header-main">
          <div class="staff-date">Management Overview</div>
          <h1>Housekeeping &amp; Maintenance</h1>
        </div>
        <HousekeepingCounters :counters="data.counters" />
      </header>

      <div class="hk-search">
        <label class="form-label" for="hk-search">Search rooms or tasks</label>
        <input
          id="hk-search"
          v-model="searchQuery"
          class="form-input"
          type="search"
          placeholder="Search rooms or tasks…"
        />
      </div>

      <div class="hk-main-grid">
        <HousekeepingRoomGrid
          :rooms="data.rooms"
          :search-query="searchQuery"
        />
        <MaintenanceLog
          :issues="data.issues"
          @log-repair="stub('log-repair', $event)"
          @assign-tech="stub('assign-tech', $event)"
          @view-details="stub('view-details', $event)"
          @report-issue="stub('report-new-issue')"
        />
      </div>

      <HousekeepingRosters
        :teams="data.teams"
        @view-full-schedule="stub('view-full-schedule')"
      />
    </template>
  </div>
</template>
