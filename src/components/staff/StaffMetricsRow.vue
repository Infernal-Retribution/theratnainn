<script setup>
defineProps({
  metrics: {
    type: Object,
    required: true,
  },
})
</script>

<template>
  <div class="staff-metrics team-metrics">
    <div class="staff-metric-card">
      <div class="staff-metric-label">Total Workforce</div>
      <div class="staff-metric-value">{{ metrics.totalWorkforce }}</div>
      <div class="staff-metric-note">
        +{{ metrics.workforceTrendPercent }}% vs last period
      </div>
    </div>
    <div class="staff-metric-card">
      <div class="staff-metric-label">Current Shifts</div>
      <div class="staff-metric-value">{{ metrics.currentShifts }}</div>
    </div>
    <div class="staff-metric-card">
      <div class="staff-metric-label">Average Performance</div>
      <div class="staff-metric-value">{{ metrics.averagePerformance }}</div>
    </div>
    <div class="staff-metric-card staff-metric-card--banner">
      <div class="staff-metric-label">Staff Attendance</div>
      <div class="staff-metric-value">{{ metrics.staffAttendancePercent }}%</div>
    </div>
  </div>
</template>
