<script setup>
import { formatMenuPrice } from '../../data/staff/menu.js'

defineProps({
  item: {
    type: Object,
    required: true,
  },
})

const emit = defineEmits(['edit', 'delete', 'toggle-visible'])
</script>

<template>
  <article class="menu-card">
    <div class="menu-card-media" aria-hidden="true">
      <div v-if="!item.imageUrl" class="menu-card-placeholder">
        {{ item.name.charAt(0) }}
      </div>
      <img v-else :src="item.imageUrl" :alt="item.name" />
    </div>
    <div class="menu-card-body">
      <div class="menu-card-top">
        <h3>{{ item.name }}</h3>
        <span class="menu-card-price">{{ formatMenuPrice(item.priceNpr) }}</span>
      </div>
      <p class="menu-card-desc">{{ item.description }}</p>
      <div class="menu-card-tags">
        <span
          v-for="tag in item.tags"
          :key="tag"
          class="menu-tag"
        >{{ tag }}</span>
        <span
          v-if="item.stock === 'low_stock'"
          class="menu-tag menu-tag--warn"
        >Low Stock</span>
        <span
          v-if="item.status === 'draft'"
          class="menu-tag menu-tag--draft"
        >Draft</span>
      </div>
      <div class="menu-card-actions">
        <label class="menu-visible">
          <input
            type="checkbox"
            :checked="item.visible"
            @change="emit('toggle-visible', item.id)"
          />
          Visible
        </label>
        <div class="menu-card-btns">
          <button
            type="button"
            class="btn-outline"
            @click="emit('edit', item)"
          >
            Edit
          </button>
          <button
            type="button"
            class="btn-outline menu-btn-danger"
            @click="emit('delete', item)"
          >
            Delete
          </button>
        </div>
      </div>
    </div>
  </article>
</template>
