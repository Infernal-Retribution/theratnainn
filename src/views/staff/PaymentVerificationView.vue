<script setup>
import { onMounted, ref } from 'vue'
import '../../assets/staff.css'
import { fetchPayments } from '../../data/staff/payments.js'
import PaymentStatsRow from '../../components/staff/PaymentStatsRow.vue'
import PaymentQueueTable from '../../components/staff/PaymentQueueTable.vue'
import VerificationGuidelines from '../../components/staff/VerificationGuidelines.vue'
import PaymentAuditLog from '../../components/staff/PaymentAuditLog.vue'

const status = ref('loading') // loading | ready | error
const data = ref(null)
const searchQuery = ref('')

onMounted(async () => {
  try {
    data.value = await fetchPayments()
    status.value = 'ready'
  } catch (err) {
    console.error('Payments mock fetch failed', err)
    status.value = 'error'
  }
})

function stub(action, payload) {
  console.log(`[staff-payments stub] ${action}`, payload ?? '')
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
      Unable to load payment verification queue. Please try again.
    </div>

    <template v-else-if="data">
      <header class="staff-welcome pay-header">
        <div class="pay-header-main">
          <h1>Payment Verification</h1>
          <p>Review guest transactions and confirm settlement status.</p>
        </div>
        <div class="pay-header-actions">
          <button
            type="button"
            class="btn-outline"
            @click="stub('export-report')"
          >
            Export Report
          </button>
          <button
            type="button"
            class="btn-primary"
            @click="stub('manual-entry')"
          >
            Manual Entry
          </button>
        </div>
      </header>

      <PaymentStatsRow :stats="data.stats" />

      <div class="pay-search">
        <label class="form-label" for="pay-search">Search transactions</label>
        <input
          id="pay-search"
          v-model="searchQuery"
          class="form-input"
          type="search"
          placeholder="Search transactions…"
        />
      </div>

      <PaymentQueueTable
        :transactions="data.transactions"
        :search-query="searchQuery"
        @verify="stub('verify', $event)"
        @receipt="stub('receipt', $event)"
        @flag="stub('flag', $event)"
      />

      <div class="pay-side-grid">
        <VerificationGuidelines :guidelines="data.guidelines" />
        <PaymentAuditLog :audit-log="data.auditLog" />
      </div>
    </template>
  </div>
</template>
