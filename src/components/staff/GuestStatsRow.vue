<script setup>
defineProps({
  stats: {
    type: Object,
    required: true,
  },
})
</script>

<template>
  <!-- In-house scope only: In-House Now + Upcoming Arrivals
       (Total Guests / Loyalty Members dropped — CRM metrics per Decisions /
       05_BUILD_SPEC.md ### Guests Database) -->
  <div class="staff-metrics gh-stats">
    <div class="staff-metric-card staff-metric-card--banner">
      <div class="staff-metric-label">In-House Now</div>
      <div class="staff-metric-value">{{ stats.inHouseNow }}</div>
      <p class="staff-metric-note">Currently checked in / due departure</p>
    </div>
    <div class="staff-metric-card">
      <div class="staff-metric-label">Upcoming Arrivals</div>
      <div class="staff-metric-value">{{ stats.upcomingArrivals }}</div>
      <p class="staff-metric-note">Confirmed arrivals (not yet checked in)</p>
    </div>
  </div>
</template>
