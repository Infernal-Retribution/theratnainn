<script setup>
defineProps({
  issues: {
    type: Array,
    default: () => [],
  },
})

const emit = defineEmits([
  'log-repair',
  'assign-tech',
  'view-details',
  'report-issue',
])

const priorityLabel = {
  urgent: 'Urgent',
  medium: 'Medium',
  scheduled: 'Scheduled',
}

function onAction(action, issue) {
  if (action === 'log_repair') emit('log-repair', issue)
  else if (action === 'assign_tech') emit('assign-tech', issue)
  else if (action === 'details') emit('view-details', issue)
}
</script>

<template>
  <aside class="hk-log">
    <div class="hk-log-header">
      <h2>Maintenance Log</h2>
    </div>

    <p v-if="!issues.length" class="staff-empty">No maintenance issues logged.</p>

    <div v-else class="hk-log-list">
      <article
        v-for="(issue, index) in issues"
        :key="`${issue.room}-${index}`"
        class="hk-log-item"
        :data-priority="issue.priority"
        :class="{ 'hk-log-item--muted': issue.priority === 'scheduled' }"
      >
        <div class="hk-log-meta">
          <span class="hk-log-priority" :data-priority="issue.priority">
            {{ priorityLabel[issue.priority] }}
          </span>
          <span class="hk-log-time">{{ issue.time }}</span>
        </div>
        <h3>{{ issue.title }}</h3>
        <p>{{ issue.detail }}</p>
        <div class="hk-log-actions">
          <button
            v-for="action in issue.actions"
            :key="action"
            type="button"
            class="hk-log-action"
            :class="{
              'hk-log-action--primary': action === 'log_repair',
            }"
            @click="onAction(action, issue)"
          >
            <template v-if="action === 'log_repair'">Log Repair</template>
            <template v-else-if="action === 'assign_tech'">Assign Tech</template>
            <template v-else-if="action === 'details'">Details</template>
          </button>
        </div>
      </article>
    </div>

    <button
      type="button"
      class="btn-outline hk-report-btn"
      @click="emit('report-issue')"
    >
      Report New Issue
    </button>
  </aside>
</template>
