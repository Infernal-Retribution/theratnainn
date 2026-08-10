<script setup>
import { computed } from 'vue'

const props = defineProps({
  weekDays: {
    type: Array,
    required: true,
  },
  calendarRows: {
    type: Array,
    required: true,
  },
  bookings: {
    type: Array,
    required: true,
  },
  selectedId: {
    type: String,
    default: null,
  },
  viewMode: {
    type: String,
    default: 'weekly', // weekly | monthly — monthly grid NOT YET VERIFIED beyond toggle chrome
  },
})

const emit = defineEmits(['select-booking', 'update:viewMode', 'new-booking'])

const bookingsByRow = computed(() => {
  const map = Object.fromEntries(props.calendarRows.map((r) => [r.key, []]))
  for (const booking of props.bookings) {
    if (map[booking.calendarRowKey]) {
      map[booking.calendarRowKey].push(booking)
    }
  }
  return map
})

function blockStyle(booking) {
  const start = booking.spanStart
  const end = booking.spanEnd
  const span = Math.max(1, end - start + 1)
  return {
    gridColumn: `${start + 1} / span ${span}`,
    gridRow: '1',
  }
}
</script>

<template>
  <div class="bk-calendar-wrap">
    <div class="bk-calendar-toolbar">
      <div class="bk-view-toggle" role="group" aria-label="Schedule view">
        <button
          type="button"
          class="bk-view-btn"
          :class="{ 'bk-view-btn--active': viewMode === 'weekly' }"
          @click="emit('update:viewMode', 'weekly')"
        >
          Weekly
        </button>
        <button
          type="button"
          class="bk-view-btn"
          :class="{ 'bk-view-btn--active': viewMode === 'monthly' }"
          @click="emit('update:viewMode', 'monthly')"
        >
          Monthly
        </button>
      </div>
      <button type="button" class="btn-primary" @click="emit('new-booking')">
        New Booking
      </button>
    </div>

    <div v-if="viewMode === 'monthly'" class="staff-empty bk-monthly-note">
      Monthly schedule grid content is not yet verified beyond the toggle
      chrome (05_BUILD_SPEC.md backlog). Switch to Weekly to view bookings.
    </div>

    <div v-else-if="!bookings.length" class="staff-empty">
      No bookings scheduled for this week.
    </div>

    <div v-else class="bk-calendar" role="grid" aria-label="Weekly booking schedule">
      <div class="bk-calendar-header">
        <div class="bk-calendar-corner" />
        <div class="bk-calendar-days">
          <div
            v-for="day in weekDays"
            :key="day.label"
            class="bk-calendar-day"
            :class="{ 'bk-calendar-day--highlight': day.highlight }"
            role="columnheader"
          >
            <p class="bk-calendar-day-label">{{ day.label }}</p>
            <p class="bk-calendar-day-num">{{ day.date }}</p>
          </div>
        </div>
      </div>

      <div
        v-for="row in calendarRows"
        :key="row.key"
        class="bk-calendar-row"
        role="row"
      >
        <div class="bk-calendar-row-label" role="rowheader">{{ row.label }}</div>
        <div class="bk-calendar-days">
          <div
            v-for="day in weekDays"
            :key="`${row.key}-${day.label}`"
            class="bk-calendar-cell"
            role="gridcell"
          />
          <button
            v-for="booking in bookingsByRow[row.key]"
            :key="booking.id"
            type="button"
            class="bk-calendar-block"
            :class="[
              `bk-calendar-block--${booking.calendarTone || 'gold'}`,
              { 'bk-calendar-block--selected': selectedId === booking.id },
            ]"
            :style="blockStyle(booking)"
            @click="emit('select-booking', booking)"
          >
            <span class="bk-calendar-block-title">{{ booking.calendarTitle }}</span>
            <span class="bk-calendar-block-sub">{{ booking.calendarSubtitle }}</span>
          </button>
        </div>
      </div>
    </div>
  </div>
</template>
