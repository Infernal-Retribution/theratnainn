<script setup>
defineProps({
  auditLog: {
    type: Array,
    default: () => [],
  },
})
</script>

<template>
  <aside class="pay-audit">
    <h3>Audit Log</h3>
    <p v-if="!auditLog.length" class="staff-empty">No audit entries.</p>
    <ul v-else class="pay-audit-list">
      <li v-for="(entry, index) in auditLog" :key="index" class="pay-audit-row">
        <span class="pay-audit-actor">{{ entry.actor }}</span>
        <span class="pay-audit-msg">{{ entry.message }} • {{ entry.age }}</span>
      </li>
    </ul>
  </aside>
</template>
