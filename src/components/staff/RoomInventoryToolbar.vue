<script setup>
defineProps({
  legend: {
    type: Object,
    required: true,
  },
})

defineEmits(['export-list', 'bulk-update'])
</script>

<template>
  <div class="rm-toolbar">
    <div class="rm-legend">
      <div class="rm-legend-item">
        <span class="rm-legend-swatch rm-legend-swatch--available" />
        <span>Available: {{ legend.availablePercent }}%</span>
      </div>
      <div class="rm-legend-item">
        <span class="rm-legend-swatch rm-legend-swatch--occupied" />
        <span>Occupied: {{ legend.occupiedPercent }}%</span>
      </div>
      <div class="rm-legend-item">
        <span class="rm-legend-swatch rm-legend-swatch--service" />
        <span>Service: {{ legend.servicePercent }}%</span>
      </div>
    </div>
    <div class="rm-toolbar-actions">
      <button
        type="button"
        class="btn-outline"
        @click="$emit('export-list')"
      >
        Export List
      </button>
      <button
        type="button"
        class="btn-outline"
        @click="$emit('bulk-update')"
      >
        Bulk Update
      </button>
    </div>
  </div>
</template>
