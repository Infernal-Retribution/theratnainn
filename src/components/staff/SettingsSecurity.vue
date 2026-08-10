<script setup>
defineProps({
  form: {
    type: Object,
    required: true,
  },
})
</script>

<template>
  <section class="settings-card" aria-label="Security">
    <header class="menu-section-head">
      <h2>Security</h2>
      <p>Access controls and session policy</p>
    </header>

    <div class="form-field settings-toggle-row">
      <label class="form-label" for="settings-2fa">Two-Factor Authentication</label>
      <label class="settings-toggle">
        <input
          id="settings-2fa"
          v-model="form.twoFactorEnabled"
          type="checkbox"
        />
        <span>{{ form.twoFactorEnabled ? 'Enabled' : 'Disabled' }}</span>
      </label>
    </div>

    <div class="settings-two-col">
      <div class="form-field">
        <label class="form-label" for="settings-timeout">
          Automatic Session Timeout (min)
        </label>
        <input
          id="settings-timeout"
          v-model.number="form.sessionTimeoutMin"
          class="form-input"
          type="number"
          min="5"
          max="240"
          step="5"
        />
      </div>

      <div class="form-field">
        <label class="form-label" for="settings-ip">Restricted IP Access</label>
        <input
          id="settings-ip"
          v-model="form.restrictedIp"
          class="form-input"
          type="text"
          placeholder="Configure IP allowlist…"
          autocomplete="off"
        />
      </div>
    </div>
  </section>
</template>
