<script setup>
defineProps({
  customers: {
    type: Array,
    default: () => [],
  },
})

defineEmits(['view-details'])

const paymentLabel = {
  settled: 'Settled',
  pending: 'Pending',
  overdue: 'Overdue',
}
</script>

<template>
  <div class="cu-table-scroll">
    <p v-if="!customers.length" class="staff-empty">No customers match filters.</p>
    <table v-else class="cu-table">
      <thead>
        <tr>
          <th>Name &amp; Identity</th>
          <th>Loyalty Status</th>
          <th>Contact Details</th>
          <th>Stay History</th>
          <th>Payment</th>
          <th class="cu-th-actions">Actions</th>
        </tr>
      </thead>
      <tbody>
        <tr v-for="customer in customers" :key="customer.id">
          <td>
            <p class="cu-name">{{ customer.name }}</p>
            <p class="cu-id">Guest ID: {{ customer.id }}</p>
          </td>
          <td>
            <span
              class="cu-loyalty"
              :data-tier="customer.loyaltyTier"
            >
              {{ customer.loyaltyTier }}
            </span>
          </td>
          <td>
            <p class="cu-email">{{ customer.email }}</p>
            <p class="cu-phone">{{ customer.phone }}</p>
          </td>
          <td>
            <p class="cu-stays">
              {{ customer.staysCount }} Stays
              <span class="cu-sep">|</span>
              {{ customer.nightsCount }} Nights
            </p>
            <p class="cu-last-stay">
              Last: {{ customer.lastStay.room }}, {{ customer.lastStay.date }}
            </p>
          </td>
          <td>
            <span
              class="cu-payment"
              :data-status="customer.paymentStatus"
            >
              {{ paymentLabel[customer.paymentStatus] }}
            </span>
          </td>
          <td class="cu-actions">
            <button
              type="button"
              class="btn-outline"
              @click="$emit('view-details', customer)"
            >
              View Details
            </button>
          </td>
        </tr>
      </tbody>
    </table>
  </div>
</template>
