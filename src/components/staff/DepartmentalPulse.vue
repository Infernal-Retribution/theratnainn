<script setup>
defineProps({
  pulse: {
    type: Array,
    default: () => [],
  },
})
</script>

<template>
  <section class="team-pulse" aria-label="Departmental pulse">
    <header class="menu-section-head">
      <h2>Departmental Pulse</h2>
      <p>Operational readiness by department</p>
    </header>

    <div v-if="!pulse.length" class="staff-state">
      No pulse data.
    </div>

    <ul v-else class="team-pulse-list">
      <li v-for="item in pulse" :key="item.label" class="team-pulse-row">
        <div class="team-pulse-meta">
          <strong>{{ item.label }}</strong>
          <span>{{ item.percent }}%</span>
        </div>
        <div
          class="team-pulse-track"
          role="progressbar"
          :aria-valuenow="item.percent"
          aria-valuemin="0"
          aria-valuemax="100"
          :aria-label="`${item.label} ${item.percent} percent`"
        >
          <div
            class="team-pulse-fill"
            :style="{ width: `${item.percent}%` }"
          />
        </div>
      </li>
    </ul>
  </section>
</template>
