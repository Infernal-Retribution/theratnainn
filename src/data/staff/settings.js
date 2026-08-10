// MOCK — system settings (05_BUILD_SPEC.md ### System Settings)
// Shape: settings: { propertyName, brandColor, currency, timezone,
//   twoFactorEnabled, sessionTimeoutMin, … health: { apiStatus,
//   storagePercent, storageCap, lastBackup } }
// Currency: NPR default + USD/EUR/INR kept (blueprint options + NPR).
// Footer address: Dharan, Nepal (OQ9 / PROJECT_CONTEXT.md — not New Delhi).

export const settingsMock = {
  settings: {
    propertyName: 'Hotel The Ratna Inn',
    brandColor: '#BE8C32',
    currency: 'NPR',
    timezone: 'Asia/Kathmandu',
    twoFactorEnabled: true,
    sessionTimeoutMin: 30,
    restrictedIp: '',
    locationLabel: 'Dharan, Nepal',
    adminConsoleVersion: 'Admin Console v2.4.0',
    health: {
      apiStatus: 'online',
      storagePercent: 74,
      storageCap: '10TB',
      lastBackup: '2h Ago',
    },
  },
  currencyOptions: ['NPR', 'USD', 'EUR', 'INR'],
  timezoneOptions: [
    'Asia/Kathmandu',
    'Asia/Kolkata',
    'Europe/London',
    'America/New_York',
  ],
}

/** Async-shaped accessor — swap for real API later. */
export function fetchSettings() {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve(structuredClone(settingsMock))
    }, 400)
  })
}

/** Mock save — session-only; resolves success (or reject to exercise error UI). */
export function saveSettings(payload) {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (!payload?.propertyName?.trim()) {
        reject(new Error('Property name is required'))
        return
      }
      resolve({ ok: true })
    }, 350)
  })
}
