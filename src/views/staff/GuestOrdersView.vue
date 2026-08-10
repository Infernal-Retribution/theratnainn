<script setup>
import { onMounted, ref } from 'vue'
import '../../assets/staff.css'
import { createOrder, fetchOrders } from '../../data/staff/orders.js'
import OrderStatsRow from '../../components/staff/OrderStatsRow.vue'
import CreateOrderForm from '../../components/staff/CreateOrderForm.vue'
import ActiveOrdersTable from '../../components/staff/ActiveOrdersTable.vue'

const status = ref('loading') // loading | ready | error
const ordersList = ref([])
const stats = ref(null)
const searchQuery = ref('')

onMounted(async () => {
  try {
    const data = await fetchOrders()
    ordersList.value = data.orders
    stats.value = data.stats
    status.value = 'ready'
  } catch (err) {
    console.error('Orders mock fetch failed', err)
    status.value = 'error'
  }
})

function stub(action, payload) {
  console.log(`[staff-orders stub] ${action}`, payload ?? '')
}

function onCreate(payload) {
  createOrder(payload)
}
</script>

<template>
  <div class="staff-page">
    <div
      v-if="status === 'loading'"
      class="staff-state staff-skeleton"
      aria-busy="true"
    >
      <p>Loading...</p>
      <div class="staff-skeleton-block" />
      <div class="staff-skeleton-block" />
      <div class="staff-skeleton-block" />
    </div>

    <div v-else-if="status === 'error'" class="staff-state staff-state--error">
      Unable to load guest orders. Please try again.
    </div>

    <template v-else-if="stats">
      <header class="staff-welcome order-header">
        <div class="order-header-main">
          <h1>Guest Orders</h1>
          <p>Create room-service orders and track active kitchen tickets.</p>
        </div>
      </header>

      <div class="order-search">
        <label class="form-label" for="order-search">Search orders</label>
        <input
          id="order-search"
          v-model="searchQuery"
          class="form-input"
          type="search"
          placeholder="Search orders…"
        />
      </div>

      <OrderStatsRow :stats="stats" />

      <div class="order-layout">
        <CreateOrderForm
          @submit="onCreate"
          @stub-account="stub('add-order-to-account')"
        />
        <ActiveOrdersTable
          :orders="ordersList"
          :orders-today="stats.ordersToday"
          :search-query="searchQuery"
          @more="stub('more-vert', $event)"
          @view-historical="stub('view-all-historical-orders')"
        />
      </div>
    </template>
  </div>
</template>
