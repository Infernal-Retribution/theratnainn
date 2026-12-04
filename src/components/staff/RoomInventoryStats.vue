<script setup>
defineProps({
  stats: {
    type: Object,
    required: true,
  },
})

defineEmits(['add-room'])
</script>

<template>
  <div class="rm-stats-row">
    <div class="rm-stat-card rm-stat-card--available">
      <p class="staff-metric-label">Available</p>
      <p class="staff-metric-value">
        {{ String(stats.available).padStart(2, '0') }}
      </p>
    </div>
    <div class="rm-stat-card rm-stat-card--occupied">
      <p class="staff-metric-label">Occupied</p>
      <p class="staff-metric-value">
        {{ String(stats.occupied).padStart(2, '0') }}
      </p>
    </div>
    <div class="rm-stat-card rm-stat-card--maintenance">
      <p class="staff-metric-label">Maintenance</p>
      <p class="staff-metric-value">
        {{ String(stats.maintenance).padStart(2, '0') }}
      </p>
    </div>
    <button type="button" class="btn-primary rm-add-btn" @click="$emit('add-room')">
      Add New Room
    </button>
  </div>
</template>
