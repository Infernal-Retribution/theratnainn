<script setup>
defineProps({
  stats: {
    type: Object,
    required: true,
  },
})
</script>

<template>
  <div class="order-stats staff-metrics">
    <div class="staff-metric-card">
      <div class="staff-metric-label">Most Ordered</div>
      <div class="staff-metric-value order-stats-value">{{ stats.mostOrdered }}</div>
    </div>
    <div class="staff-metric-card">
      <div class="staff-metric-label">Avg. Prep Time</div>
      <div class="staff-metric-value">{{ stats.avgPrepMinutes }}m</div>
    </div>
    <div class="staff-metric-card staff-metric-card--banner">
      <div class="staff-metric-label">Service Rating</div>
      <div class="staff-metric-value">{{ stats.serviceRatingPercent }}%</div>
    </div>
  </div>
</template>
