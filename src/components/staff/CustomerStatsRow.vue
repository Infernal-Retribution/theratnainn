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
      <div class="staff-metric-label">Total Guests</div>
      <div class="staff-metric-value">
        {{ stats.totalGuests.toLocaleString('en-NP') }}
      </div>
    </div>
    <div class="staff-metric-card">
      <div class="staff-metric-label">Loyalty Members</div>
      <div class="staff-metric-value">
        {{ stats.loyaltyMembers.toLocaleString('en-NP') }}
      </div>
    </div>
    <div class="staff-metric-card">
      <div class="staff-metric-label">Active Stays</div>
      <div class="staff-metric-value staff-metric-value--gold">
        {{ stats.activeStays }}
      </div>
    </div>
    <div class="staff-metric-card">
      <div class="staff-metric-label">Avg. Satisfaction</div>
      <div class="staff-metric-value">{{ stats.avgSatisfaction }}</div>
      <p class="staff-metric-note">Out of 5.0</p>
    </div>
  </div>
</template>
