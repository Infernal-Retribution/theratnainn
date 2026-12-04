<script setup>
defineProps({
  arrivals: {
    type: Array,
    default: () => [],
  },
  messages: {
    type: Array,
    default: () => [],
  },
  maintenanceItems: {
    type: Array,
    default: () => [],
  },
})

const emit = defineEmits([
  'view-arrivals',
  'recent-messages',
  'assign-room',
  'check-in',
  'reply',
  'assign-staff',
  'view-log',
])
</script>

<template>
  <section class="staff-overview">
    <div class="staff-overview-header">
      <h2>Today's Overview</h2>
      <div class="staff-overview-actions">
        <button
          type="button"
          class="btn-outline"
          @click="emit('view-arrivals')"
        >
          View Arrivals
        </button>
        <button
          type="button"
          class="btn-primary"
          @click="emit('recent-messages')"
        >
          Recent Messages
        </button>
      </div>
    </div>

    <div class="staff-overview-section">
      <h3>Arrivals</h3>
      <p v-if="!arrivals.length" class="staff-empty">No arrivals scheduled.</p>
      <div
        v-for="(arrival, index) in arrivals"
        :key="`arrival-${arrival.room}-${index}`"
        class="staff-row"
      >
        <div class="staff-row-meta">
          <p class="staff-row-title">{{ arrival.guestName }}</p>
          <p class="staff-row-sub">
            Room {{ arrival.room }} • Check-in {{ arrival.time }}
          </p>
          <span v-if="arrival.vipTier" class="staff-row-vip">{{
            arrival.vipTier
          }}</span>
        </div>
        <div class="staff-row-actions">
          <button
            type="button"
            class="btn-outline"
            @click="emit('assign-room', arrival)"
          >
            Assign Room
          </button>
          <button
            type="button"
            class="btn-primary"
            @click="emit('check-in', arrival)"
          >
            Check In
          </button>
        </div>
      </div>
    </div>

    <div class="staff-overview-section">
      <h3>Messages</h3>
      <p v-if="!messages.length" class="staff-empty">No recent messages.</p>
      <div
        v-for="(message, index) in messages"
        :key="`message-${index}`"
        class="staff-row"
      >
        <div class="staff-row-meta">
          <p class="staff-row-title">{{ message.title }}</p>
          <p class="staff-row-sub">
            Unread • {{ message.age }} — {{ message.preview }}
          </p>
        </div>
        <div class="staff-row-actions">
          <button
            type="button"
            class="btn-primary"
            @click="emit('reply', message)"
          >
            Reply
          </button>
        </div>
      </div>
    </div>

    <div class="staff-overview-section">
      <h3>Maintenance</h3>
      <p v-if="!maintenanceItems.length" class="staff-empty">
        No open maintenance items.
      </p>
      <div
        v-for="(item, index) in maintenanceItems"
        :key="`maint-${item.room}-${index}`"
        class="staff-row"
      >
        <div class="staff-row-meta">
          <p class="staff-row-title">{{ item.issue }}</p>
          <p class="staff-row-sub">Urgent Maintenance • Room {{ item.room }}</p>
        </div>
        <div class="staff-row-actions">
          <button
            type="button"
            class="btn-outline"
            @click="emit('view-log', item)"
          >
            View Log
          </button>
          <button
            type="button"
            class="btn-primary"
            @click="emit('assign-staff', item)"
          >
            Assign Staff
          </button>
        </div>
      </div>
    </div>
  </section>
</template>
