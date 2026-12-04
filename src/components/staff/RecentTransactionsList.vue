<script setup>
defineProps({
  transactions: {
    type: Array,
    default: () => [],
  },
})

const emit = defineEmits(['full-audit'])

function formatNpr(amount) {
  const formatted = new Intl.NumberFormat('ne-NP', {
    maximumFractionDigits: 0,
  }).format(amount)
  return `+रू ${formatted}`
}
</script>

<template>
  <section class="cio-transactions">
    <h3>Recent Transactions</h3>
    <p v-if="!transactions.length" class="staff-empty">No recent transactions.</p>
    <div
      v-for="(tx, index) in transactions"
      :key="`${tx.room}-${index}`"
      class="cio-tx-row"
    >
      <div>
        <p class="staff-row-title">Room {{ tx.room }} — {{ tx.label }}</p>
        <p class="staff-row-sub">{{ tx.time }} • {{ tx.method }}</p>
      </div>
      <strong class="cio-tx-amount">{{ formatNpr(tx.amountNpr) }}</strong>
    </div>
    <button type="button" class="cio-audit-link" @click="emit('full-audit')">
      Full Financial Audit
    </button>
  </section>
</template>
