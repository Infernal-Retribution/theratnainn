<script setup>
import { computed } from 'vue'

const props = defineProps({
  orders: {
    type: Array,
    default: () => [],
  },
  ordersToday: {
    type: Number,
    default: 0,
  },
  searchQuery: {
    type: String,
    default: '',
  },
})

const emit = defineEmits(['more', 'view-historical'])

const statusLabel = {
  preparing: 'Preparing',
  out_for_delivery: 'Out for Delivery',
  delivered: 'Delivered',
}

const filtered = computed(() => {
  const q = props.searchQuery.trim().toLowerCase()
  if (!q) return props.orders
  return props.orders.filter((o) => {
    const items = (o.items || []).map((i) => `${i.name} ${i.qty}`).join(' ')
    const hay = [o.id, o.guestName, o.room, o.status, o.priority, items]
      .join(' ')
      .toLowerCase()
    return hay.includes(q)
  })
})

function itemsLabel(items) {
  return (items || []).map((i) => `${i.name} ×${i.qty}`).join(', ')
}
</script>

<template>
  <section class="order-table-panel" aria-label="Active room service orders">
    <header class="menu-section-head order-table-head">
      <div>
        <h2>Active Room Service Orders</h2>
        <p>
          <span class="order-today-badge">{{ ordersToday }} Orders Today</span>
        </p>
      </div>
      <button
        type="button"
        class="btn-outline"
        @click="emit('view-historical')"
      >
        View All Historical Orders
      </button>
    </header>

    <div v-if="!filtered.length" class="staff-state">
      No active orders.
    </div>

    <div v-else class="order-table-wrap">
      <table class="order-table">
        <thead>
          <tr>
            <th>Order</th>
            <th>Guest / Room</th>
            <th>Items</th>
            <th>Priority</th>
            <th>Status</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="order in filtered" :key="order.id">
            <td class="order-id">{{ order.id }}</td>
            <td>
              <strong>{{ order.guestName }}</strong>
              <span class="order-room">Room {{ order.room }}</span>
            </td>
            <td>{{ itemsLabel(order.items) }}</td>
            <td>
              <span
                class="order-priority"
                :class="`order-priority--${order.priority}`"
              >{{ order.priority }}</span>
            </td>
            <td>
              <span
                class="order-status"
                :class="`order-status--${order.status}`"
              >{{ statusLabel[order.status] || order.status }}</span>
            </td>
            <td>
              <button
                type="button"
                class="menu-more-btn"
                aria-label="Order actions"
                @click="emit('more', order)"
              >
                ⋮
              </button>
            </td>
          </tr>
        </tbody>
      </table>
    </div>
  </section>
</template>
