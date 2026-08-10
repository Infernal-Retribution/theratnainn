<script setup>
import { computed, ref, watch } from 'vue'

const props = defineProps({
  transactions: {
    type: Array,
    default: () => [],
  },
  searchQuery: {
    type: String,
    default: '',
  },
})

const emit = defineEmits(['verify', 'receipt', 'flag'])

const methodFilter = ref('fonepay') // FonePay only — Visa/Bank/UPI deferred
const sortOrder = ref('newest') // newest | amount_desc
const page = ref(1)
const pageSize = 10

watch([() => props.searchQuery, methodFilter, sortOrder], () => {
  page.value = 1
})

const filtered = computed(() => {
  let list = [...props.transactions]

  // v1: method filter is FonePay-only (or all = same set, all rows are fonepay)
  if (methodFilter.value === 'fonepay') {
    list = list.filter((t) => t.method === 'fonepay')
  }

  const q = props.searchQuery.trim().toLowerCase()
  if (q) {
    list = list.filter((t) => {
      const hay = [t.id, t.guestName, t.roomSummary, t.status, t.method]
        .join(' ')
        .toLowerCase()
      return hay.includes(q)
    })
  }

  if (sortOrder.value === 'amount_desc') {
    list.sort((a, b) => b.amountNpr - a.amountNpr)
  } else {
    // Newest first — higher sortTime within same day order as provided; reverse list index fallback
    list.sort((a, b) => (b.sortTime || 0) - (a.sortTime || 0))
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
  if (!total) return 'Showing 0 of 0 transactions'
  const start = (page.value - 1) * pageSize + 1
  const end = Math.min(page.value * pageSize, total)
  return `Showing ${start}–${end} of ${total} transactions`
})

const statusLabel = {
  pending: 'Pending',
  verified: 'Verified',
  flagged: 'Flagged',
}

function formatNpr(amount) {
  return `रू ${Number(amount).toLocaleString('en-NP', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })}`
}

function methodLabel(method) {
  return method === 'fonepay' ? 'FonePay' : method
}

function prevPage() {
  if (page.value > 1) page.value -= 1
}

function nextPage() {
  if (page.value < totalPages.value) page.value += 1
}
</script>

<template>
  <div class="pay-queue">
    <div class="pay-queue-header">
      <h2>Transaction Queue</h2>
      <div class="pay-queue-filters">
        <label class="pay-filter">
          <span class="visually-hidden">Method</span>
          <select v-model="methodFilter" class="form-input">
            <!-- Visa / Bank Transfer / UPI omitted — deferred (05_BUILD_SPEC.md) -->
            <option value="all">All Methods</option>
            <option value="fonepay">FonePay</option>
          </select>
        </label>
        <label class="pay-filter">
          <span class="visually-hidden">Sort</span>
          <select v-model="sortOrder" class="form-input">
            <option value="newest">Newest First</option>
            <option value="amount_desc">Amount: High-Low</option>
          </select>
        </label>
      </div>
    </div>

    <p v-if="!pageRows.length" class="staff-empty">No transactions in queue.</p>

    <div v-else class="pay-table-scroll">
      <table class="pay-table">
        <thead>
          <tr>
            <th>Transaction ID</th>
            <th>Guest Name</th>
            <th>Date/Time</th>
            <th>Amount</th>
            <th>Method</th>
            <th>Status</th>
            <th class="pay-th-actions">Actions</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="txn in pageRows" :key="txn.id">
            <td class="pay-txn-id">{{ txn.id }}</td>
            <td>
              <p class="pay-guest">{{ txn.guestName }}</p>
              <p class="pay-room">{{ txn.roomSummary }}</p>
            </td>
            <td class="pay-datetime">{{ txn.datetime }}</td>
            <td class="pay-amount">{{ formatNpr(txn.amountNpr) }}</td>
            <td>{{ methodLabel(txn.method) }}</td>
            <td>
              <span class="pay-status" :data-status="txn.status">
                {{ statusLabel[txn.status] }}
              </span>
            </td>
            <td class="pay-actions">
              <button
                v-if="txn.status === 'pending'"
                type="button"
                class="btn-primary"
                @click="emit('verify', txn)"
              >
                Verify
              </button>
              <button
                v-if="txn.status === 'flagged'"
                type="button"
                class="btn-outline pay-btn-flag"
                @click="emit('flag', txn)"
              >
                Flag
              </button>
              <button
                type="button"
                class="btn-outline"
                @click="emit('receipt', txn)"
              >
                Receipt
              </button>
            </td>
          </tr>
        </tbody>
      </table>
    </div>

    <div class="pay-pagination">
      <span>{{ showingLabel }}</span>
      <div class="pay-page-btns">
        <button
          type="button"
          class="btn-outline"
          :disabled="page <= 1"
          @click="prevPage"
        >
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
