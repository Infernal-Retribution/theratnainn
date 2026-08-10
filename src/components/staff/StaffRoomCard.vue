<script setup>
defineProps({
  room: {
    type: Object,
    required: true,
  },
})

const emit = defineEmits(['edit', 'manage-guest', 'service-log'])

const statusLabel = {
  available: 'Available',
  occupied: 'Occupied',
  maintenance: 'Maintenance',
}

const actionLabel = {
  edit: 'Edit Details',
  manage_guest: 'Manage Guest',
  service_log: 'Service Log',
}

function formatNpr(amount) {
  return `रू ${Number(amount).toLocaleString('en-NP')}`
}

function onAction(room) {
  if (room.actionType === 'edit') emit('edit', room)
  else if (room.actionType === 'manage_guest') emit('manage-guest', room)
  else if (room.actionType === 'service_log') emit('service-log', room)
}
</script>

<template>
  <article
    class="staff-room-card"
    :class="{
      'staff-room-card--maintenance': room.status === 'maintenance',
      'staff-room-card--occupied': room.status === 'occupied',
    }"
  >
    <div class="staff-room-card-media" :data-status="room.status">
      <span class="staff-room-badge">Room {{ room.number }}</span>
      <span class="staff-room-status" :data-status="room.status">
        {{ statusLabel[room.status] }}
      </span>
    </div>
    <div class="staff-room-card-body">
      <h3>{{ room.title }}</h3>
      <p class="staff-room-subtitle">{{ room.subtitle }}</p>
      <div class="staff-room-card-footer">
        <span class="staff-room-price">
          {{ formatNpr(room.priceNpr)
          }}<span class="staff-room-price-unit">/night</span>
        </span>
        <button type="button" class="staff-room-action" @click="onAction(room)">
          {{ actionLabel[room.actionType] }}
        </button>
      </div>
    </div>
  </article>
</template>
