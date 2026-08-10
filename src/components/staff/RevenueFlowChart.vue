<script setup>
defineProps({
  flow: {
    type: Array,
    default: () => [],
  },
})
</script>

<template>
  <section class="rev-chart">
    <div class="rev-chart-header">
      <h2>Revenue Flow</h2>
      <div class="rev-chart-legend">
        <span class="rev-legend-item">
          <span class="rev-swatch rev-swatch--income" />
          Income
        </span>
        <span class="rev-legend-item">
          <span class="rev-swatch rev-swatch--expense" />
          Expenses
        </span>
      </div>
    </div>

    <p v-if="!flow.length" class="staff-empty">No revenue flow data.</p>

    <div v-else class="rev-chart-bars" role="img" aria-label="Revenue flow by month">
      <div v-for="month in flow" :key="month.month" class="rev-chart-col">
        <div class="rev-chart-stack">
          <div
            class="rev-bar rev-bar--expense"
            :style="{ height: `${month.expensePct}%` }"
            :title="`Expenses ${month.expensePct}%`"
          />
          <div
            class="rev-bar rev-bar--income"
            :style="{ height: `${month.incomePct}%` }"
            :title="`Income ${month.incomePct}%`"
          />
        </div>
        <span class="rev-chart-label">{{ month.month }}</span>
      </div>
    </div>
  </section>
</template>
