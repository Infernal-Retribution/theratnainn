<script setup>
defineProps({
  inventoryByCategory: {
    type: Object,
    required: true,
  },
})

const emit = defineEmits(['view-calendar'])

function availabilityLabel(available) {
  if (available === 0) return 'Sold Out'
  return `${String(available).padStart(2, '0')} Available`
}
</script>

<template>
  <div class="cio-inventory">
    <div class="cio-inventory-header">
      <h3>Inventory</h3>
    </div>
    <ul class="cio-inventory-list">
      <li v-for="(cat, key) in inventoryByCategory" :key="key">
        <span>{{ cat.label }}</span>
        <strong
          :class="{
            'cio-inventory-soldout': cat.available === 0,
          }"
          >{{ availabilityLabel(cat.available) }}</strong
        >
      </li>
    </ul>
    <button
      type="button"
      class="btn-outline cio-inventory-btn"
      @click="emit('view-calendar')"
    >
      View Calendar
    </button>
  </div>
</template>
