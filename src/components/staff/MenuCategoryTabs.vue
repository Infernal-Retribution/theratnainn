<script setup>
const props = defineProps({
  modelValue: {
    type: String,
    default: 'all',
  },
})

const emit = defineEmits(['update:modelValue'])

const tabs = [
  { id: 'all', label: 'All Items' },
  { id: 'starters', label: 'Signature Starters' },
  { id: 'main', label: 'Main Course' },
  { id: 'desserts', label: 'Desserts & Cakes' },
  { id: 'beverage', label: 'Beverage List' },
]

function select(id) {
  emit('update:modelValue', id)
}
</script>

<template>
  <div class="menu-tabs" role="tablist" aria-label="Menu categories">
    <button
      v-for="tab in tabs"
      :key="tab.id"
      type="button"
      role="tab"
      class="menu-tab"
      :class="{ 'menu-tab--active': props.modelValue === tab.id }"
      :aria-selected="props.modelValue === tab.id"
      @click="select(tab.id)"
    >
      {{ tab.label }}
    </button>
  </div>
</template>
