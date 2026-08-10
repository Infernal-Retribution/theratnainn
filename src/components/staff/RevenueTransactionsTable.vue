<script setup>
import { computed } from 'vue'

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

defineEmits(['view-all'])

const statusLabel = {
  verified: 'Verified',
  pending: 'Pending',
}

const filtered = computed(() => {
  const q = props.searchQuery.trim().toLowerCase()
  if (!q) return props.transactions
  return props.transactions.filter((t) => {
    const hay = [t.id, t.date, t.category, t.party, t.status]
      .join(' ')
      .toLowerCase()
    return hay.includes(q)
  })
})

function formatNpr(amount) {
  const abs = Math.abs(amount)
  const formatted = `रू ${abs.toLocaleString('en-NP', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })}`
  return amount < 0 ? `(${formatted})` : formatted
}
</script>

<template>
  <section class="rev-tx">
    <div class="rev-tx-header">
      <h2>Recent Transactions</h2>
      <button type="button" class="rev-view-all" @click="$emit('view-all')">
        View All Activity
      </button>
    </div>

    <p v-if="!filtered.length" class="staff-empty">No recent transactions.</p>

    <div v-else class="rev-tx-scroll">
      <table class="rev-tx-table">
        <thead>
          <tr>
            <th>Transaction ID</th>
            <th>Date</th>
            <th>Category</th>
            <th>Guest / Vendor</th>
            <th>Amount</th>
            <th>Status</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="txn in filtered" :key="txn.id">
            <td class="rev-tx-id">{{ txn.id }}</td>
            <td>{{ txn.date }}</td>
            <td>
              <span class="rev-tx-cat">{{ txn.category }}</span>
            </td>
            <td class="rev-tx-party">{{ txn.party }}</td>
            <td class="rev-tx-amount">{{ formatNpr(txn.amountNpr) }}</td>
            <td>
              <span class="rev-tx-status" :data-status="txn.status">
                {{ statusLabel[txn.status] || txn.status }}
              </span>
            </td>
          </tr>
        </tbody>
      </table>
    </div>
  </section>
</template>
