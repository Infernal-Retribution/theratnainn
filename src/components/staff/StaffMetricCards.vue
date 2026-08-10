<script setup>
defineProps({
  metrics: {
    type: Object,
    required: true,
  },
})

const emit = defineEmits(['view-log'])
</script>

<template>
  <div class="staff-metrics">
    <div class="staff-metric-card">
      <div class="staff-metric-label">Occupancy Rate</div>
      <div class="staff-metric-value">{{ metrics.occupancyPercent }}%</div>
      <div class="staff-metric-bar" aria-hidden="true">
        <div
          class="staff-metric-bar-fill"
          :style="{ width: `${metrics.occupancyPercent}%` }"
        />
      </div>
      <p class="staff-metric-note">{{ metrics.roomsAvailableNote }}</p>
    </div>

    <div class="staff-metric-card staff-metric-card--dark">
      <div class="staff-metric-label">Guest Requests</div>
      <div class="staff-metric-value">{{ metrics.guestRequestsCount }}</div>
      <p class="staff-metric-note">
        {{ metrics.highPriorityCount }} High priority tasks
      </p>
    </div>

    <div class="staff-metric-card">
      <div class="staff-metric-label">Check-outs</div>
      <div class="staff-metric-value">
        {{ String(metrics.checkoutsRemaining).padStart(2, '0') }}
      </div>
      <p class="staff-metric-note">Remaining for today</p>
    </div>

    <div class="staff-metric-card staff-metric-card--banner">
      <div class="staff-metric-label">Active Maintenance</div>
      <div class="staff-metric-banner-title">
        {{ metrics.maintenanceTasksInProgress }} Tasks in progress
      </div>
      <p class="staff-metric-note">
        Next Scheduled — {{ metrics.nextMaintenanceLabel }}
      </p>
      <button
        type="button"
        class="btn-outline"
        style="margin-top: 0.75rem; padding: 0.4rem 0.85rem; font-size: 0.65rem"
        @click="emit('view-log')"
      >
        View Log
      </button>
    </div>
  </div>
</template>
