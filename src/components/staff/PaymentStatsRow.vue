<script setup>
defineProps({
  stats: {
    type: Object,
    required: true,
  },
})

function formatVolumeNpr(amount) {
  // Blueprint: ₹8.4L → रू 8.4L
  const lakhs = amount / 100000
  return `रू ${lakhs.toFixed(1)}L`
}
</script>

<template>
  <div class="staff-metrics pay-stats">
    <div class="staff-metric-card">
      <div class="staff-metric-label">Pending Verification</div>
      <div class="staff-metric-value">{{ stats.pendingVerification }}</div>
      <p class="staff-metric-note pay-priority">{{ stats.pendingLabel }}</p>
    </div>
    <div class="staff-metric-card">
      <div class="staff-metric-label">Total Verified Today</div>
      <div class="staff-metric-value">{{ stats.verifiedToday }}</div>
      <p class="staff-metric-note pay-trend">
        {{ stats.verifiedTrendDirection === 'up' ? '+' : '-'
        }}{{ stats.verifiedTrendPercent }}%
      </p>
    </div>
    <div class="staff-metric-card">
      <div class="staff-metric-label">Transaction Volume</div>
      <div class="staff-metric-value">
        {{ formatVolumeNpr(stats.volumeNpr) }}
      </div>
    </div>
    <div class="staff-metric-card staff-metric-card--gold">
      <div class="staff-metric-label staff-metric-label--on-gold">
        Instant Settlement
      </div>
      <div class="staff-metric-value staff-metric-value--on-gold">
        {{ stats.instantSettlementActive ? 'Active' : 'Inactive' }}
      </div>
    </div>
  </div>
</template>
