<script setup>
import { computed, onMounted, ref } from 'vue'
import { useRouter } from 'vue-router'
import '../../assets/staff.css'
import { fetchBookings } from '../../data/staff/bookings.js'
import BookingsStatRow from '../../components/staff/BookingsStatRow.vue'
import BookingsCalendar from '../../components/staff/BookingsCalendar.vue'
import BookingDetailPanel from '../../components/staff/BookingDetailPanel.vue'

const router = useRouter()

const status = ref('loading') // loading | ready | error
const data = ref(null)
const searchQuery = ref('')
const viewMode = ref('weekly')
const selectedId = ref(null)

onMounted(async () => {
  try {
    data.value = await fetchBookings()
    // Default detail panel to Arjun Mehta (active booking in blueprint)
    const primary = data.value.bookings.find((b) => b.id === 'bk-arjun-mehta')
    selectedId.value = primary?.id ?? data.value.bookings[0]?.id ?? null
    status.value = 'ready'
  } catch (err) {
    console.error('Bookings mock fetch failed', err)
    status.value = 'error'
  }
})

const filteredBookings = computed(() => {
  if (!data.value) return []
  const q = searchQuery.value.trim().toLowerCase()
  if (!q) return data.value.bookings
  return data.value.bookings.filter((b) => {
    const hay = [b.guestName, b.guestPhone, b.roomLabel, b.roomNumber, b.calendarTitle]
      .filter(Boolean)
      .join(' ')
      .toLowerCase()
    return hay.includes(q)
  })
})

const selectedBooking = computed(() => {
  if (!data.value || !selectedId.value) return null
  return data.value.bookings.find((b) => b.id === selectedId.value) ?? null
})

function stub(action, payload) {
  console.log(`[staff-bookings stub] ${action}`, payload ?? '')
}

function onSelectBooking(booking) {
  selectedId.value = booking.id
}

function onProceedCheckIn(booking) {
  // Wired to existing CheckInOut route (/staff/checkin); build spec also cites /staff/check-in-out
  router.push({ name: 'staff-checkin', query: { bookingId: booking.id } })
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
      Unable to load bookings schedule. Please try again.
    </div>

    <template v-else-if="data">
      <header class="staff-welcome">
        <div class="staff-date">Management Dashboard</div>
        <h1>Booking Schedule</h1>
        <p>Weekly occupancy across rooms and venues.</p>
      </header>

      <div class="bk-search">
        <label class="form-label" for="bk-search">Search bookings</label>
        <input
          id="bk-search"
          v-model="searchQuery"
          class="form-input"
          type="search"
          placeholder="Search bookings…"
        />
      </div>

      <BookingsStatRow
        :stats="data.stats"
        @review-requests="stub('review-hall-requests')"
      />

      <BookingsCalendar
        :week-days="data.weekDays"
        :calendar-rows="data.calendarRows"
        :bookings="filteredBookings"
        :selected-id="selectedId"
        :view-mode="viewMode"
        @update:view-mode="viewMode = $event"
        @select-booking="onSelectBooking"
        @new-booking="stub('new-booking')"
      />

      <BookingDetailPanel
        :booking="selectedBooking"
        @modify="stub('modify-booking', $event)"
        @send-invoice="stub('send-invoice', $event)"
        @proceed-check-in="onProceedCheckIn"
      />
    </template>
  </div>
</template>
