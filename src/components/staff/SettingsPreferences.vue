<script setup>
const emit = defineEmits([
  'manage-templates',
  'pms-api-settings',
  'edit-policies',
])
</script>

<template>
  <section class="settings-card" aria-label="System preferences">
    <header class="menu-section-head">
      <h2>System Preferences</h2>
      <p>Email templates, PMS integration, inventory rules</p>
    </header>

    <ul class="settings-pref-list">
      <li class="settings-pref-row">
        <div>
          <strong>Email Templates</strong>
          <p>Real editors NOT YET VERIFIED</p>
        </div>
        <button
          type="button"
          class="btn-outline"
          @click="emit('manage-templates')"
        >
          Manage Templates
        </button>
      </li>
      <li class="settings-pref-row">
        <div>
          <strong>PMS Integration</strong>
          <p>API key settings (stub)</p>
        </div>
        <button
          type="button"
          class="btn-outline"
          @click="emit('pms-api-settings')"
        >
          API Key Settings
        </button>
      </li>
      <li class="settings-pref-row">
        <div>
          <strong>Inventory Rules</strong>
          <p>Policy editor (stub)</p>
        </div>
        <button
          type="button"
          class="btn-outline"
          @click="emit('edit-policies')"
        >
          Edit Policies
        </button>
      </li>
    </ul>
  </section>
</template>
