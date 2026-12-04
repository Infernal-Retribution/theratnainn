<script setup>
defineProps({
  guidelines: {
    type: Array,
    default: () => [],
  },
})
</script>

<template>
  <aside class="pay-guidelines">
    <h3>Verification Guidelines</h3>
    <ul>
      <li v-for="(item, index) in guidelines" :key="index">{{ item }}</li>
    </ul>
  </aside>
</template>
