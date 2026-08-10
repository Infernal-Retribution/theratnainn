<script setup>
import { onMounted, ref } from 'vue'
import '../../assets/staff.css'
import { fetchRevenue } from '../../data/staff/revenue.js'
import RevenueKpiCards from '../../components/staff/RevenueKpiCards.vue'
import RevenueFlowChart from '../../components/staff/RevenueFlowChart.vue'
import ExpenseDistribution from '../../components/staff/ExpenseDistribution.vue'
import RevenueTransactionsTable from '../../components/staff/RevenueTransactionsTable.vue'

const status = ref('loading') // loading | ready | error
const data = ref(null)
const searchQuery = ref('')

onMounted(async () => {
  try {
    data.value = await fetchRevenue()
    status.value = 'ready'
  } catch (err) {
    console.error('Revenue mock fetch failed', err)
    status.value = 'error'
  }
})

function stub(action, payload) {
  console.log(`[staff-revenue stub] ${action}`, payload ?? '')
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
      Unable to load revenue analytics. Please try again.
    </div>

    <template v-else-if="data">
      <header class="staff-welcome rev-header">
        <div class="rev-header-main">
          <h1>Revenue Analytics</h1>
          <p>
            Comprehensive financial overview for {{ data.periodLabel }}
          </p>
        </div>
        <div class="rev-header-actions">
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
            @click="stub('generate-report')"
          >
            Generate Report
          </button>
        </div>
      </header>

      <div class="rev-search">
        <label class="form-label" for="rev-search">Search reports</label>
        <input
          id="rev-search"
          v-model="searchQuery"
          class="form-input"
          type="search"
          placeholder="Search reports…"
        />
      </div>

      <RevenueKpiCards :kpis="data.kpis" />

      <div class="rev-main-grid">
        <RevenueFlowChart :flow="data.flow" />
        <ExpenseDistribution
          :expenses="data.expenses"
          :note="data.expenseNote"
        />
      </div>

      <RevenueTransactionsTable
        :transactions="data.transactions"
        :search-query="searchQuery"
        @view-all="stub('view-all-activity')"
      />
    </template>
  </div>
</template>
