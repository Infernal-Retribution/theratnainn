<script setup>
defineProps({
  stats: {
    type: Object,
    required: true,
  },
})
</script>

<template>
  <div class="staff-metrics">
    <div class="staff-metric-card">
      <div class="staff-metric-label">Expected Arrivals</div>
      <div class="staff-metric-value">{{ stats.expectedArrivals }}</div>
      <p class="staff-metric-note">Today</p>
    </div>
    <div class="staff-metric-card">
      <div class="staff-metric-label">Scheduled Departures</div>
      <div class="staff-metric-value">
        {{ String(stats.scheduledDepartures).padStart(2, '0') }}
      </div>
      <p class="staff-metric-note">Today</p>
    </div>
    <div class="staff-metric-card">
      <div class="staff-metric-label">Room Availability</div>
      <div class="staff-metric-value">
        {{ String(stats.suitesLeft).padStart(2, '0') }}
      </div>
      <p class="staff-metric-note">Suites Left</p>
    </div>
    <div class="staff-metric-card staff-metric-card--alert">
      <div class="staff-metric-label">Pending Payments</div>
      <div class="staff-metric-value staff-metric-value--alert">
        {{ String(stats.pendingPayments).padStart(2, '0') }}
      </div>
      <p class="staff-metric-note">High Priority</p>
    </div>
  </div>
</template>
