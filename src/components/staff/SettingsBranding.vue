<script setup>
defineProps({
  form: {
    type: Object,
    required: true,
  },
})

const emit = defineEmits(['stub-upload'])
</script>

<template>
  <section class="settings-card" aria-label="Branding and identity">
    <header class="menu-section-head">
      <h2>Branding &amp; Identity</h2>
      <p>Property name, brand color, and logo</p>
    </header>

    <div class="form-field">
      <label class="form-label" for="settings-property">Property Name</label>
      <input
        id="settings-property"
        v-model="form.propertyName"
        class="form-input"
        type="text"
        autocomplete="organization"
      />
    </div>

    <div class="form-field">
      <span class="form-label">Brand Primary Color</span>
      <div class="settings-brand-color">
        <span
          class="settings-brand-swatch"
          :style="{ background: form.brandColor }"
          aria-hidden="true"
        />
        <span class="settings-brand-hex">{{ form.brandColor }}</span>
      </div>
    </div>

    <div class="form-field">
      <span class="form-label">Upload Logo</span>
      <div class="settings-logo-row">
        <button
          type="button"
          class="btn-outline"
          @click="emit('stub-upload')"
        >
          Choose File
        </button>
        <span class="settings-logo-hint">No file chosen (upload stub)</span>
      </div>
    </div>
  </section>
</template>
