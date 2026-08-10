<script setup>
import { computed, ref } from 'vue'

const props = defineProps({
  roster: {
    type: Array,
    default: () => [],
  },
  searchQuery: {
    type: String,
    default: '',
  },
})

const emit = defineEmits([
  'check-in',
  'settle-payment',
  'check-out',
  'view-details',
])

const activeTab = ref('all') // all | arrivals | departures

function isArrival(row) {
  return row.status === 'Confirmed Arrival'
}

function isDeparture(row) {
  return row.status === 'Due Departure'
}

const filteredRoster = computed(() => {
  const q = props.searchQuery.trim().toLowerCase()
  let rows = props.roster

  if (activeTab.value === 'arrivals') {
    rows = rows.filter(isArrival)
  } else if (activeTab.value === 'departures') {
    rows = rows.filter(isDeparture)
  }

  if (!q) return rows
  return rows.filter(
    (row) =>
      row.guestName.toLowerCase().includes(q) ||
      row.roomNumber.toLowerCase().includes(q) ||
      row.roomType.toLowerCase().includes(q),
  )
})

function formatNpr(amount) {
  return new Intl.NumberFormat('ne-NP', {
    style: 'currency',
    currency: 'NPR',
    maximumFractionDigits: 0,
  }).format(amount)
}

function can(row, action) {
  return Array.isArray(row.actionsAllowed) && row.actionsAllowed.includes(action)
}
</script>

<template>
  <section class="staff-overview cio-roster">
    <div class="staff-overview-header">
      <h2>Daily Roster</h2>
    </div>

    <div class="cio-tabs" role="tablist">
      <button
        type="button"
        role="tab"
        class="cio-tab"
        :class="{ 'cio-tab--active': activeTab === 'all' }"
        :aria-selected="activeTab === 'all'"
        @click="activeTab = 'all'"
      >
        All Guests
      </button>
      <button
        type="button"
        role="tab"
        class="cio-tab"
        :class="{ 'cio-tab--active': activeTab === 'arrivals' }"
        :aria-selected="activeTab === 'arrivals'"
        @click="activeTab = 'arrivals'"
      >
        Arrivals
      </button>
      <button
        type="button"
        role="tab"
        class="cio-tab"
        :class="{ 'cio-tab--active': activeTab === 'departures' }"
        :aria-selected="activeTab === 'departures'"
        @click="activeTab = 'departures'"
      >
        Departures
      </button>
    </div>

    <p v-if="!filteredRoster.length" class="staff-empty">
      No guests match this filter.
    </p>

    <div
      v-for="(row, index) in filteredRoster"
      :key="`${row.roomNumber}-${index}`"
      class="staff-row"
      :class="{ 'staff-row--muted': row.status === 'Checked-in' }"
    >
      <div class="staff-row-meta">
        <p class="staff-row-title">{{ row.guestName }}</p>
        <p class="staff-row-sub">
          {{ row.roomType }} • {{ row.roomNumber }}
        </p>
        <p class="staff-row-sub">
          Status: {{ row.status }}
          <template v-if="row.balanceNpr != null && row.balanceNpr > 0">
            — Balance
            <span class="cio-balance">{{ formatNpr(row.balanceNpr) }}</span>
          </template>
        </p>
      </div>
      <div class="staff-row-actions">
        <button
          v-if="can(row, 'check_in')"
          type="button"
          class="btn-primary"
          @click="emit('check-in', row)"
        >
          Check-in
        </button>
        <button
          v-if="can(row, 'settle_payment')"
          type="button"
          class="btn-outline"
          @click="emit('settle-payment', row)"
        >
          Settle Payment
        </button>
        <button
          v-if="can(row, 'check_out')"
          type="button"
          class="btn-primary"
          @click="emit('check-out', row)"
        >
          Check-out
        </button>
        <button
          v-if="can(row, 'details')"
          type="button"
          class="btn-outline"
          :disabled="row.status === 'Checked-in'"
          @click="emit('view-details', row)"
        >
          Details View
        </button>
      </div>
    </div>
  </section>
</template>
