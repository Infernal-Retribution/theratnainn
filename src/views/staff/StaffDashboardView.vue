<script setup>
import { onMounted, ref } from 'vue'
import { useRouter } from 'vue-router'
import '../../assets/staff.css'
import { fetchDashboard } from '../../data/staff/dashboard.js'
import StaffMetricCards from '../../components/staff/StaffMetricCards.vue'
import StaffTodayOverview from '../../components/staff/StaffTodayOverview.vue'
import StaffDashboardAside from '../../components/staff/StaffDashboardAside.vue'

const router = useRouter()
const status = ref('loading') // loading | ready | error
const data = ref(null)

onMounted(async () => {
  try {
    data.value = await fetchDashboard()
    status.value = 'ready'
  } catch (err) {
    console.error('Dashboard mock fetch failed', err)
    status.value = 'error'
  }
})

function stub(action, payload) {
  console.log(`[staff-dashboard stub] ${action}`, payload ?? '')
}

function goToHousekeeping() {
  // 03_BLUEPRINT.md: staff_dashboard maintenance View Log → housekeeping_maintenance
  router.push({ name: 'staff-housekeeping' })
}
</script>

<template>
  <div class="staff-page">
    <div v-if="status === 'loading'" class="staff-state staff-skeleton" aria-busy="true">
      <p>Loading...</p>
      <div class="staff-skeleton-block" />
      <div class="staff-skeleton-block" />
      <div class="staff-skeleton-block" />
    </div>

    <div v-else-if="status === 'error'" class="staff-state staff-state--error">
      Unable to load dashboard metrics. Please try again.
    </div>

    <template v-else-if="data">
      <header class="staff-welcome">
        <div class="staff-date">{{ data.dateLabel }}</div>
        <h1>Welcome back, {{ data.staffDisplayName }}</h1>
        <p>The property is performing at peak capacity today.</p>
      </header>

      <StaffMetricCards
        :metrics="data.metrics"
        @view-log="goToHousekeeping"
      />

      <div class="staff-dash-grid">
        <StaffTodayOverview
          :arrivals="data.arrivals"
          :messages="data.messages"
          :maintenance-items="data.maintenanceItems"
          @view-arrivals="stub('view-arrivals')"
          @recent-messages="stub('recent-messages')"
          @assign-room="stub('assign-room', $event)"
          @check-in="stub('check-in', $event)"
          @reply="stub('reply', $event)"
          @assign-staff="stub('assign-staff', $event)"
          @view-log="goToHousekeeping"
        />

        <StaffDashboardAside
          :meeting="data.meeting"
          :weather="data.weather"
        />
      </div>
    </template>
  </div>
</template>
