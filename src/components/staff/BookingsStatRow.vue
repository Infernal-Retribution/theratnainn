<script setup>
defineProps({
  stats: {
    type: Object,
    required: true,
  },
})

defineEmits(['review-requests'])

function formatForecastNpr(amount) {
  // Blueprint shows "$14.2k"; NPR equivalent abbreviated for the same card chrome
  if (amount >= 100000) {
    return `रू ${(amount / 100000).toFixed(1)}L`
  }
  return `रू ${Number(amount).toLocaleString('en-NP')}`
}
</script>

<template>
  <div class="staff-metrics">
    <div class="staff-metric-card">
      <div class="staff-metric-label">Occupancy</div>
      <div class="staff-metric-value">{{ stats.occupancyPercent }}%</div>
      <div class="staff-metric-bar" aria-hidden="true">
        <div
          class="staff-metric-bar-fill"
          :style="{ width: `${stats.occupancyPercent}%` }"
        />
      </div>
    </div>
    <div class="staff-metric-card">
      <div class="staff-metric-label">Check-ins Today</div>
      <div class="staff-metric-value">{{ stats.checkInsToday }}</div>
      <p class="staff-metric-note">+{{ stats.checkInsDelta }} from yesterday</p>
    </div>
    <div class="staff-metric-card">
      <div class="staff-metric-label">Pending Hall Requests</div>
      <div class="staff-metric-value">
        {{ String(stats.pendingHallRequests).padStart(2, '0') }}
      </div>
      <button
        type="button"
        class="bk-stat-link"
        @click="$emit('review-requests')"
      >
        Review requests
      </button>
    </div>
    <div class="staff-metric-card">
      <div class="staff-metric-label">Revenue Forecast</div>
      <div class="staff-metric-value">
        {{ formatForecastNpr(stats.revenueForecastNpr) }}
      </div>
      <p class="staff-metric-note">Next 7 days</p>
    </div>
  </div>
</template>
