<script setup>
import { computed, ref, watch } from 'vue'

const props = defineProps({
  guests: {
    type: Array,
    default: () => [],
  },
  searchQuery: {
    type: String,
    default: '',
  },
})

const emit = defineEmits(['row-action', 'download'])

const tab = ref('all') // all | returning | vip
const page = ref(1)
const pageSize = 4

const tabs = [
  { id: 'all', label: 'All Guests' },
  { id: 'returning', label: 'Returning' },
  { id: 'vip', label: 'VIP' },
]

watch([() => props.searchQuery, tab], () => {
  page.value = 1
})

const filtered = computed(() => {
  let list = props.guests
  if (tab.value === 'returning') {
    list = list.filter((g) => g.isReturning)
  } else if (tab.value === 'vip') {
    list = list.filter((g) => g.isVip)
  }
  const q = props.searchQuery.trim().toLowerCase()
  if (!q) return list
  return list.filter((g) => {
    const hay = [g.guestName, g.email, g.room, g.status, ...(g.preferences || [])]
      .filter(Boolean)
      .join(' ')
      .toLowerCase()
    return hay.includes(q)
  })
})

const totalPages = computed(() =>
  Math.max(1, Math.ceil(filtered.value.length / pageSize)),
)

const pageRows = computed(() => {
  const start = (page.value - 1) * pageSize
  return filtered.value.slice(start, start + pageSize)
})

function formatNpr(amount) {
  return `रू ${Number(amount).toLocaleString('en-NP')}`
}

function prevPage() {
  if (page.value > 1) page.value -= 1
}

function nextPage() {
  if (page.value < totalPages.value) page.value += 1
}
</script>

<template>
  <div class="gh-table-wrap">
    <div class="gh-table-toolbar">
      <div class="gh-tabs" role="tablist">
        <button
          v-for="t in tabs"
          :key="t.id"
          type="button"
          role="tab"
          class="gh-tab"
          :class="{ 'gh-tab--active': tab === t.id }"
          :aria-selected="tab === t.id"
          @click="tab = t.id"
        >
          {{ t.label }}
        </button>
      </div>
      <button
        type="button"
        class="btn-outline gh-download-btn"
        @click="emit('download')"
      >
        Download
      </button>
    </div>

    <p v-if="!pageRows.length" class="staff-empty">No in-house guests match.</p>

    <div v-else class="gh-table-scroll">
      <table class="gh-table">
        <thead>
          <tr>
            <th>Guest Information</th>
            <th>Status</th>
            <th>Last Stay</th>
            <th>Preferences</th>
            <th>Total Spent</th>
            <th></th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="guest in pageRows" :key="guest.guestName + guest.roomNumber">
            <td>
              <p class="gh-guest-name">{{ guest.guestName }}</p>
              <p class="gh-guest-email">{{ guest.email || '—' }}</p>
            </td>
            <td>
              <span class="gh-status" data-status="in-house">{{ guest.status }}</span>
            </td>
            <td>
              <p class="gh-stay-range">{{ guest.lastStayOrActiveRange }}</p>
              <p class="gh-stay-room">{{ guest.room }}</p>
            </td>
            <td>
              <div class="gh-prefs">
                <span
                  v-for="pref in guest.preferences"
                  :key="pref"
                  class="gh-pref"
                >
                  {{ pref }}
                </span>
                <span v-if="!guest.preferences?.length">—</span>
              </div>
            </td>
            <td class="gh-spent">{{ formatNpr(guest.totalSpentNpr) }}</td>
            <td class="gh-actions-cell">
              <button
                type="button"
                class="gh-row-action"
                aria-label="Guest actions"
                @click="emit('row-action', guest)"
              >
                ⋮
              </button>
            </td>
          </tr>
        </tbody>
      </table>
    </div>

    <div class="gh-pagination">
      <span>
        Showing
        {{ filtered.length ? (page - 1) * pageSize + 1 : 0 }}–{{
          Math.min(page * pageSize, filtered.length)
        }}
        of {{ filtered.length }}
      </span>
      <div class="gh-page-btns">
        <button type="button" class="btn-outline" :disabled="page <= 1" @click="prevPage">
          Previous
        </button>
        <button
          type="button"
          class="btn-outline"
          :disabled="page >= totalPages"
          @click="nextPage"
        >
          Next
        </button>
      </div>
    </div>
  </div>
</template>
