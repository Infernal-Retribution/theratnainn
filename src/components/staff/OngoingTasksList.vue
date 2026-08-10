<script setup>
defineProps({
  tasks: {
    type: Array,
    default: () => [],
  },
})
</script>

<template>
  <section class="team-tasks" aria-label="Ongoing tasks">
    <header class="menu-section-head">
      <h2>Ongoing Tasks</h2>
      <p>Active operational assignments</p>
    </header>

    <div v-if="!tasks.length" class="staff-state">
      No ongoing tasks.
    </div>

    <ul v-else class="team-task-list">
      <li v-for="task in tasks" :key="task.title" class="team-task-row">
        <strong>{{ task.title }}</strong>
        <p>{{ task.detail }}</p>
      </li>
    </ul>
  </section>
</template>
