<script setup>
import { computed, onMounted, ref, watch } from 'vue'
import '../../assets/staff.css'
import { fetchCustomers } from '../../data/staff/customers.js'
import CustomerStatsRow from '../../components/staff/CustomerStatsRow.vue'
import CustomerFilters from '../../components/staff/CustomerFilters.vue'
import CustomerTable from '../../components/staff/CustomerTable.vue'

const status = ref('loading') // loading | ready | error
const data = ref(null)
const searchQuery = ref('')
const filterBy = ref('all')
const stayStatus = ref('all')
const page = ref(1)
const pageSize = 10

onMounted(async () => {
  try {
    data.value = await fetchCustomers()
    status.value = 'ready'
  } catch (err) {
    console.error('Customers mock fetch failed', err)
    status.value = 'error'
  }
})

watch([searchQuery, filterBy, stayStatus], () => {
  page.value = 1
})

const filtered = computed(() => {
  if (!data.value) return []
  let list = data.value.customers

  if (filterBy.value === 'premium') {
    list = list.filter((c) => c.isPremiumLoyalty)
  } else if (filterBy.value === 'recent') {
    list = list.filter((c) => c.recentCheckout)
  } else if (filterBy.value === 'unpaid') {
    list = list.filter((c) => c.unpaidBalance)
  }

  if (stayStatus.value !== 'all') {
    list = list.filter((c) => c.stayStatus === stayStatus.value)
  }

  const q = searchQuery.value.trim().toLowerCase()
  if (q) {
    list = list.filter((c) => {
      const hay = [c.name, c.id, c.email, c.phone, c.loyaltyTier]
        .join(' ')
        .toLowerCase()
      return hay.includes(q)
    })
  }
  return list
})

const totalPages = computed(() =>
  Math.max(1, Math.ceil(filtered.value.length / pageSize)),
)

const pageRows = computed(() => {
  const start = (page.value - 1) * pageSize
  return filtered.value.slice(start, start + pageSize)
})

const showingLabel = computed(() => {
  const total = filtered.value.length
  if (!total) return 'Showing 0 of 0'
  const start = (page.value - 1) * pageSize + 1
  const end = Math.min(page.value * pageSize, total)
  return `Showing ${start}–${end} of ${total}`
})

function stub(action, payload) {
  console.log(`[staff-customers stub] ${action}`, payload ?? '')
}

function prevPage() {
  if (page.value > 1) page.value -= 1
}

function nextPage() {
  if (page.value < totalPages.value) page.value += 1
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
      Unable to load customer database. Please try again.
    </div>

    <template v-else-if="data">
      <header class="staff-welcome cu-header">
        <div class="cu-header-main">
          <div class="staff-date">Management Dashboard</div>
          <h1>Customer Database</h1>
          <p>Master guest CRM — past and present records.</p>
        </div>
        <div class="cu-header-actions">
          <button
            type="button"
            class="btn-outline"
            @click="stub('export-csv')"
          >
            Export CSV
          </button>
          <button
            type="button"
            class="btn-primary"
            @click="stub('add-new-guest')"
          >
            Add New Guest
          </button>
        </div>
      </header>

      <CustomerStatsRow :stats="data.stats" />

      <div class="cu-search">
        <label class="form-label" for="cu-search">Search guests</label>
        <input
          id="cu-search"
          v-model="searchQuery"
          class="form-input"
          type="search"
          placeholder="Search guests…"
        />
      </div>

      <CustomerFilters
        :filter-by="filterBy"
        :stay-status="stayStatus"
        :showing-label="showingLabel"
        @update:filter-by="filterBy = $event"
        @update:stay-status="stayStatus = $event"
        @prev-page="prevPage"
        @next-page="nextPage"
      />

      <CustomerTable
        :customers="pageRows"
        @view-details="stub('view-details', $event)"
      />
    </template>
  </div>
</template>
