<script setup>
defineProps({
  teams: {
    type: Array,
    default: () => [],
  },
})

defineEmits(['view-full-schedule'])
</script>

<template>
  <section class="hk-rosters">
    <div class="hk-rosters-header">
      <h2>Housekeeping Rosters</h2>
      <button
        type="button"
        class="hk-schedule-link"
        @click="$emit('view-full-schedule')"
      >
        View Full Schedule
      </button>
    </div>

    <p v-if="!teams.length" class="staff-empty">No roster teams scheduled.</p>

    <div v-else class="hk-roster-grid">
      <article
        v-for="team in teams"
        :key="team.name"
        class="hk-roster-card"
        :class="{ 'hk-roster-card--muted': team.muted }"
      >
        <div>
          <p class="hk-roster-shift">Shift {{ team.shift }}</p>
          <h3>{{ team.name }}</h3>
          <p class="hk-roster-meta">
            {{ team.floors }} • {{ team.staffCount }} Staff Members
          </p>
        </div>
        <p v-if="team.beginsLabel" class="hk-roster-begins">
          {{ team.beginsLabel }}
        </p>
      </article>
    </div>
  </section>
</template>
