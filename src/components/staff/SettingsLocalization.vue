<script setup>
defineProps({
  form: {
    type: Object,
    required: true,
  },
  currencyOptions: {
    type: Array,
    default: () => ['NPR', 'USD', 'EUR', 'INR'],
  },
  timezoneOptions: {
    type: Array,
    default: () => [],
  },
})
</script>

<template>
  <section class="settings-card" aria-label="Localization">
    <header class="menu-section-head">
      <h2>Localization</h2>
      <p>Default currency and timezone</p>
    </header>

    <div class="settings-two-col">
      <div class="form-field">
        <label class="form-label" for="settings-currency">Default Currency</label>
        <select
          id="settings-currency"
          v-model="form.currency"
          class="form-input"
        >
          <option
            v-for="code in currencyOptions"
            :key="code"
            :value="code"
          >
            {{ code }}
          </option>
        </select>
      </div>

      <div class="form-field">
        <label class="form-label" for="settings-timezone">Timezone</label>
        <select
          id="settings-timezone"
          v-model="form.timezone"
          class="form-input"
        >
          <option
            v-for="tz in timezoneOptions"
            :key="tz"
            :value="tz"
          >
            {{ tz }}
          </option>
        </select>
      </div>
    </div>
  </section>
</template>
