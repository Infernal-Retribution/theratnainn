<script setup>
import { computed } from 'vue'
import { formatMenuPrice } from '../../data/staff/menu.js'

const props = defineProps({
  items: {
    type: Array,
    default: () => [],
  },
})

const emit = defineEmits(['publish'])

const drafts = computed(() =>
  props.items.filter((i) => i.status === 'draft'),
)
</script>

<template>
  <section class="menu-draft-panel" aria-label="Draft menu additions">
    <header class="menu-section-head">
      <h2>New Addition</h2>
      <p>Draft items awaiting publish</p>
    </header>

    <div v-if="!drafts.length" class="staff-state">
      No draft items.
    </div>

    <ul v-else class="menu-draft-list">
      <li v-for="item in drafts" :key="item.id" class="menu-draft-row">
        <div>
          <strong>{{ item.name }}</strong>
          <span class="menu-draft-meta">Draft · {{ formatMenuPrice(item.priceNpr) }}</span>
        </div>
        <button
          type="button"
          class="btn-primary"
          @click="emit('publish', item.id)"
        >
          Publish Now
        </button>
      </li>
    </ul>
  </section>
</template>
