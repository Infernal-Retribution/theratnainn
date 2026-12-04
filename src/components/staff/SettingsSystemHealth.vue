<script setup>
defineProps({
  health: {
    type: Object,
    required: true,
  },
})

const emit = defineEmits(['diagnostic'])

function apiLabel(status) {
  return status === 'online' ? 'API Online' : `API ${status}`
}
</script>

<template>
  <section class="settings-card settings-health" aria-label="System health">
    <header class="menu-section-head">
      <h2>System Health</h2>
      <p>API, storage, and backup status</p>
    </header>

    <div class="settings-health-grid">
      <div class="settings-health-item">
        <span class="settings-health-label">API</span>
        <strong>{{ apiLabel(health.apiStatus) }}</strong>
      </div>
      <div class="settings-health-item">
        <span class="settings-health-label">Storage</span>
        <strong>{{ health.storagePercent }}% / {{ health.storageCap }}</strong>
        <div
          class="team-pulse-track settings-storage-track"
          role="progressbar"
          :aria-valuenow="health.storagePercent"
          aria-valuemin="0"
          aria-valuemax="100"
        >
          <div
            class="team-pulse-fill"
            :style="{ width: `${health.storagePercent}%` }"
          />
        </div>
      </div>
      <div class="settings-health-item">
        <span class="settings-health-label">Last Backup</span>
        <strong>{{ health.lastBackup }}</strong>
      </div>
    </div>

    <button
      type="button"
      class="btn-outline settings-health-btn"
      @click="emit('diagnostic')"
    >
      Perform Diagnostic
    </button>
  </section>
</template>
