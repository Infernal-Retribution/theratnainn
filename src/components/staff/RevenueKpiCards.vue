<script setup>
defineProps({
  kpis: {
    type: Object,
    required: true,
  },
})

function formatNpr(amount) {
  return `रू ${Number(amount).toLocaleString('en-NP')}`
}

function trendClass(direction) {
  return direction === 'up' ? 'rev-trend--up' : 'rev-trend--down'
}

function trendPrefix(direction) {
  return direction === 'up' ? '+' : '-'
}
</script>

<template>
  <div class="staff-metrics">
    <div class="staff-metric-card">
      <div class="staff-metric-label">Gross Revenue</div>
      <div class="staff-metric-value staff-metric-value--gold">
        {{ formatNpr(kpis.grossNpr) }}
      </div>
      <p
        class="staff-metric-note"
        :class="trendClass(kpis.trends.grossDirection)"
      >
        {{ trendPrefix(kpis.trends.grossDirection)
        }}{{ kpis.trends.grossPercent }}% vs Last Month
      </p>
    </div>
    <div class="staff-metric-card">
      <div class="staff-metric-label">Average ADR</div>
      <div class="staff-metric-value">{{ formatNpr(kpis.adrNpr) }}</div>
      <p
        class="staff-metric-note"
        :class="trendClass(kpis.trends.adrDirection)"
      >
        {{ trendPrefix(kpis.trends.adrDirection)
        }}{{ kpis.trends.adrPercent }}% vs Last Month
      </p>
    </div>
    <div class="staff-metric-card">
      <div class="staff-metric-label">Net Profit</div>
      <div class="staff-metric-value">{{ formatNpr(kpis.netProfitNpr) }}</div>
      <p
        class="staff-metric-note"
        :class="trendClass(kpis.trends.netProfitDirection)"
      >
        {{ trendPrefix(kpis.trends.netProfitDirection)
        }}{{ kpis.trends.netProfitPercent }}% vs Last Month
      </p>
    </div>
    <div class="staff-metric-card">
      <div class="staff-metric-label">RevPAR</div>
      <div class="staff-metric-value">{{ formatNpr(kpis.revparNpr) }}</div>
      <p
        class="staff-metric-note"
        :class="trendClass(kpis.trends.revparDirection)"
      >
        {{ trendPrefix(kpis.trends.revparDirection)
        }}{{ kpis.trends.revparPercent }}% vs Last Month
      </p>
    </div>
  </div>
</template>
