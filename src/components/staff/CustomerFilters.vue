<script setup>
defineProps({
  filterBy: {
    type: String,
    required: true,
  },
  stayStatus: {
    type: String,
    required: true,
  },
  showingLabel: {
    type: String,
    required: true,
  },
})

const emit = defineEmits([
  'update:filterBy',
  'update:stayStatus',
  'prev-page',
  'next-page',
])
</script>

<template>
  <div class="cu-filters">
    <div class="cu-filters-left">
      <label class="cu-filter-field">
        <span>Filter By:</span>
        <select
          class="form-input"
          :value="filterBy"
          @change="emit('update:filterBy', $event.target.value)"
        >
          <option value="all">All Guests</option>
          <option value="premium">Premium Loyalty</option>
          <option value="recent">Recent Check-outs</option>
          <option value="unpaid">Unpaid Balance</option>
        </select>
      </label>
      <label class="cu-filter-field">
        <span>Status:</span>
        <select
          class="form-input"
          :value="stayStatus"
          @change="emit('update:stayStatus', $event.target.value)"
        >
          <option value="all">All Statuses</option>
          <option value="active">Active Stays</option>
          <option value="reserved">Reserved</option>
          <option value="archived">Archived</option>
        </select>
      </label>
    </div>
    <div class="cu-filters-right">
      <span>{{ showingLabel }}</span>
      <button type="button" class="btn-outline" @click="emit('prev-page')">
        Previous
      </button>
      <button type="button" class="btn-outline" @click="emit('next-page')">
        Next
      </button>
    </div>
  </div>
</template>
