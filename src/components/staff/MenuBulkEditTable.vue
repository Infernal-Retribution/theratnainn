<script setup>
import { formatMenuPrice } from '../../data/staff/menu.js'

defineProps({
  items: {
    type: Array,
    default: () => [],
  },
})

const emit = defineEmits(['toggle-visible', 'bulk-action', 'view-full'])

function stockLabel(stock) {
  if (stock === 'in_stock') return 'In Stock'
  if (stock === 'low_stock') return 'Low Stock'
  return '—'
}
</script>

<template>
  <section class="menu-bulk" aria-label="Bulk quick edit">
    <header class="menu-section-head menu-bulk-head">
      <div>
        <h2>Bulk Quick Edit</h2>
        <p>Inventory rows and visibility</p>
      </div>
      <button
        type="button"
        class="btn-outline"
        @click="emit('view-full')"
      >
        View Full Inventory
      </button>
    </header>

    <div v-if="!items.length" class="staff-state">
      No inventory rows.
    </div>

    <div v-else class="menu-bulk-table-wrap">
      <table class="menu-bulk-table">
        <thead>
          <tr>
            <th>Item</th>
            <th>Stock</th>
            <th>Price</th>
            <th>Visible</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="item in items" :key="item.id">
            <td>{{ item.name }}</td>
            <td>
              <span
                class="menu-stock"
                :class="{
                  'menu-stock--low': item.stock === 'low_stock',
                }"
              >{{ stockLabel(item.stock) }}</span>
            </td>
            <td>{{ formatMenuPrice(item.priceNpr) }}</td>
            <td>
              <input
                type="checkbox"
                :checked="item.visible"
                :aria-label="`Toggle visibility for ${item.name}`"
                @change="emit('toggle-visible', item.id)"
              />
            </td>
            <td>
              <button
                type="button"
                class="menu-more-btn"
                aria-label="More actions"
                @click="emit('bulk-action', item)"
              >
                ⋯
              </button>
            </td>
          </tr>
        </tbody>
      </table>
    </div>
  </section>
</template>
