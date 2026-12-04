<script setup>
defineProps({
  booking: {
    type: Object,
    default: null,
  },
})

const emit = defineEmits(['modify', 'send-invoice', 'proceed-check-in'])

function formatNpr(amount) {
  return `रू ${Number(amount).toLocaleString('en-NP')}`
}
</script>

<template>
  <div class="bk-detail">
    <div v-if="!booking" class="staff-empty">
      Select a booking on the calendar to view details.
    </div>

    <template v-else>
      <div class="bk-detail-main">
        <div class="bk-detail-header">
          <h2>Active Booking Detail</h2>
          <span class="bk-status">{{ booking.status }}</span>
        </div>

        <div class="bk-detail-grid">
          <div>
            <p class="bk-field-label">Guest Name</p>
            <p class="bk-field-value">{{ booking.guestName }}</p>
            <p v-if="booking.guestPhone" class="bk-field-sub">
              {{ booking.guestPhone }}
            </p>
          </div>
          <div>
            <p class="bk-field-label">Room Category</p>
            <p class="bk-field-value">{{ booking.roomLabel }}</p>
            <p v-if="booking.roomMeta || booking.roomNumber" class="bk-field-sub">
              {{ booking.roomMeta || `Room ${booking.roomNumber}` }}
            </p>
          </div>
          <div>
            <p class="bk-field-label">Check-in Date</p>
            <p class="bk-field-value">{{ booking.checkIn || '—' }}</p>
          </div>
          <div>
            <p class="bk-field-label">Check-out Date</p>
            <p class="bk-field-value">{{ booking.checkOut || '—' }}</p>
          </div>
        </div>

        <div v-if="booking.services?.length" class="bk-services">
          <p class="bk-field-label">Service History</p>
          <div
            v-for="(service, idx) in booking.services"
            :key="idx"
            class="bk-service-row"
          >
            <span>{{ service.name }}</span>
            <span class="bk-service-amount">{{ formatNpr(service.amountNpr) }}</span>
          </div>
        </div>
      </div>

      <div class="bk-detail-side">
        <div class="bk-actions">
          <h3>Actions</h3>
          <button
            type="button"
            class="bk-action-btn"
            @click="emit('modify', booking)"
          >
            Modify Booking
          </button>
          <button
            type="button"
            class="bk-action-btn"
            @click="emit('send-invoice', booking)"
          >
            Send Invoice
          </button>
          <button
            type="button"
            class="btn-gold bk-action-btn bk-action-btn--gold"
            @click="emit('proceed-check-in', booking)"
          >
            Proceed to Check-in
          </button>
        </div>

        <div v-if="booking.specialRequests" class="bk-requests">
          <h3>Special Requests</h3>
          <p>“{{ booking.specialRequests }}”</p>
        </div>
      </div>
    </template>
  </div>
</template>
