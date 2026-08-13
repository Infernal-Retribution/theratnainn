<script setup>
import { onMounted, reactive, ref } from 'vue'
import '../../assets/staff.css'
import { fetchSettings, saveSettings } from '../../data/staff/settings.js'
import SettingsBranding from '../../components/staff/SettingsBranding.vue'
import SettingsSystemHealth from '../../components/staff/SettingsSystemHealth.vue'
import SettingsLocalization from '../../components/staff/SettingsLocalization.vue'
import SettingsSecurity from '../../components/staff/SettingsSecurity.vue'
import SettingsPreferences from '../../components/staff/SettingsPreferences.vue'

const status = ref('loading') // loading | ready | error
const form = ref(null)
const savedSnapshot = ref(null)
const currencyOptions = ref([])
const timezoneOptions = ref([])
const locationLabel = ref('Dharan, Nepal')
const adminConsoleVersion = ref('')

const saveUi = reactive({
  status: 'idle', // idle | saving | success | error
  message: '',
})

let toastTimer = null

/** Deep-clone plain settings — structuredClone fails on Vue reactive proxies. */
function cloneForm(obj) {
  return JSON.parse(JSON.stringify(obj))
}

onMounted(async () => {
  try {
    const data = await fetchSettings()
    const s = data.settings
    form.value = {
      propertyName: s.propertyName,
      brandColor: s.brandColor,
      currency: s.currency,
      timezone: s.timezone,
      twoFactorEnabled: s.twoFactorEnabled,
      sessionTimeoutMin: s.sessionTimeoutMin,
      restrictedIp: s.restrictedIp ?? '',
      health: { ...s.health },
    }
    savedSnapshot.value = cloneForm(form.value)
    currencyOptions.value = data.currencyOptions
    timezoneOptions.value = data.timezoneOptions
    locationLabel.value = s.locationLabel
    adminConsoleVersion.value = s.adminConsoleVersion
    status.value = 'ready'
  } catch (err) {
    console.error('Settings mock fetch failed', err)
    status.value = 'error'
  }
})

function stub(action, payload) {
  console.log(`[staff-settings stub] ${action}`, payload ?? '')
}

function showToast(kind, message) {
  saveUi.status = kind
  saveUi.message = message
  if (toastTimer) clearTimeout(toastTimer)
  toastTimer = setTimeout(() => {
    if (saveUi.status === 'success') {
      saveUi.status = 'idle'
      saveUi.message = ''
    }
  }, 3200)
}

function discardChanges() {
  if (!savedSnapshot.value) return
  form.value = cloneForm(savedSnapshot.value)
  saveUi.status = 'idle'
  saveUi.message = ''
}

async function saveConfiguration() {
  if (!form.value) return
  saveUi.status = 'saving'
  saveUi.message = ''
  try {
    await saveSettings(form.value)
    savedSnapshot.value = cloneForm(form.value)
    showToast('success', 'Configuration saved.')
  } catch (err) {
    console.error('Settings save failed', err)
    saveUi.status = 'error'
    saveUi.message =
      err?.message || 'Unable to save configuration. Please try again.'
  }
}
</script>

<template>
  <div class="staff-page">
    <div
      v-if="status === 'loading'"
      class="staff-state staff-skeleton"
      aria-busy="true"
    >
      <p>Loading...</p>
      <div class="staff-skeleton-block" />
      <div class="staff-skeleton-block" />
      <div class="staff-skeleton-block" />
    </div>

    <div v-else-if="status === 'error'" class="staff-state staff-state--error">
      Unable to load system settings. Please try again.
    </div>

    <template v-else-if="form">
      <header class="staff-welcome settings-header">
        <div>
          <h1>Global Settings</h1>
          <p>Configure property identity, localization, and security.</p>
        </div>
      </header>

      <div class="settings-layout">
        <SettingsBranding
          :form="form"
          @stub-upload="stub('upload-logo')"
        />
        <SettingsSystemHealth
          :health="form.health"
          @diagnostic="stub('perform-diagnostic')"
        />
        <SettingsLocalization
          :form="form"
          :currency-options="currencyOptions"
          :timezone-options="timezoneOptions"
        />
        <SettingsSecurity :form="form" />
        <SettingsPreferences
          @manage-templates="stub('manage-templates')"
          @pms-api-settings="stub('pms-api-settings')"
          @edit-policies="stub('edit-policies')"
        />
      </div>

      <div
        v-if="saveUi.status === 'error'"
        class="staff-state staff-state--error settings-save-error"
        role="alert"
      >
        {{ saveUi.message }}
      </div>

      <footer class="settings-footer">
        <p class="settings-footer-meta">
          {{ locationLabel }}
          <span class="settings-footer-sep">·</span>
          {{ adminConsoleVersion }}
        </p>
        <div class="settings-footer-actions">
          <button
            type="button"
            class="btn-outline"
            :disabled="saveUi.status === 'saving'"
            @click="discardChanges"
          >
            Discard Changes
          </button>
          <button
            type="button"
            class="btn-primary"
            :disabled="saveUi.status === 'saving'"
            @click="saveConfiguration"
          >
            {{ saveUi.status === 'saving' ? 'Saving…' : 'Save Configuration' }}
          </button>
        </div>
      </footer>

      <div
        class="toast"
        :class="{ show: saveUi.status === 'success' }"
        role="status"
        aria-live="polite"
      >
        {{ saveUi.message }}
      </div>
    </template>
  </div>
</template>
