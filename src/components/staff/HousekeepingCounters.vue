<script setup>
defineProps({
  counters: {
    type: Object,
    required: true,
  },
})
</script>

<template>
  <div class="hk-counters">
    <div class="hk-counter">
      <p class="staff-metric-label">Clean</p>
      <p class="staff-metric-value">{{ counters.clean }}</p>
    </div>
    <div class="hk-counter">
      <p class="staff-metric-label">Dirty</p>
      <p class="staff-metric-value staff-metric-value--gold">
        {{ String(counters.dirty).padStart(2, '0') }}
      </p>
    </div>
    <div class="hk-counter">
      <p class="staff-metric-label">Maintenance</p>
      <p class="staff-metric-value staff-metric-value--alert">
        {{ String(counters.maintenance).padStart(2, '0') }}
      </p>
    </div>
  </div>
</template>
