<script setup>
import { onMounted, ref } from 'vue'
import '../../assets/staff.css'
import { fetchTeam } from '../../data/staff/team.js'
import StaffMetricsRow from '../../components/staff/StaffMetricsRow.vue'
import StaffDirectoryTable from '../../components/staff/StaffDirectoryTable.vue'
import DepartmentalPulse from '../../components/staff/DepartmentalPulse.vue'
import OngoingTasksList from '../../components/staff/OngoingTasksList.vue'

const status = ref('loading') // loading | ready | error
const data = ref(null)

onMounted(async () => {
  try {
    data.value = await fetchTeam()
    status.value = 'ready'
  } catch (err) {
    console.error('Team mock fetch failed', err)
    status.value = 'error'
  }
})

function stub(action, payload) {
  console.log(`[staff-team stub] ${action}`, payload ?? '')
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
      Unable to load staff directory. Please try again.
    </div>

    <template v-else-if="data">
      <header class="staff-welcome team-header">
        <div class="team-header-main">
          <h1>Staff Directory</h1>
          <p>Workforce metrics, duty roster, and departmental readiness.</p>
        </div>
        <button
          type="button"
          class="btn-primary"
          @click="stub('onboard-new-staff')"
        >
          Onboard New Staff
        </button>
      </header>

      <StaffMetricsRow :metrics="data.metrics" />

      <StaffDirectoryTable
        :employees="data.employees"
        @row-action="stub('more-vert', $event)"
        @view-all="stub('view-all-directory')"
      />

      <div class="team-lower">
        <DepartmentalPulse :pulse="data.pulse" />
        <OngoingTasksList :tasks="data.tasks" />
      </div>
    </template>
  </div>
</template>
