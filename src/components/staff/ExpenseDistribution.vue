<script setup>
defineProps({
  expenses: {
    type: Array,
    default: () => [],
  },
  note: {
    type: String,
    default: '',
  },
})
</script>

<template>
  <aside class="rev-expenses">
    <h2>Expense Distribution</h2>
    <p v-if="!expenses.length" class="staff-empty">No expense data.</p>
    <div v-else class="rev-expense-list">
      <div v-for="item in expenses" :key="item.category" class="rev-expense-row">
        <div class="rev-expense-meta">
          <span>{{ item.category }}</span>
          <span>{{ item.percent }}%</span>
        </div>
        <div class="rev-expense-track">
          <div
            class="rev-expense-fill"
            :style="{ width: `${item.percent}%` }"
          />
        </div>
      </div>
    </div>
    <p v-if="note" class="rev-expense-note">“{{ note }}”</p>
  </aside>
</template>
