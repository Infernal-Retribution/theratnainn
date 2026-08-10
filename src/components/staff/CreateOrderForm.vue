<script setup>
import { computed, reactive, watch } from 'vue'
import { menuItems } from '../../data/staff/menu.js'
import { roomGuestLookup } from '../../data/staff/orders.js'

const emit = defineEmits(['submit', 'stub-account'])

const form = reactive({
  room: '',
  guestName: '',
  menuItemId: '',
  qty: 1,
  priority: 'normal',
  notes: '',
})

const visibleMenuOptions = computed(() =>
  menuItems.filter((m) => m.visible && m.status === 'published'),
)

watch(
  () => form.room,
  (room) => {
    const key = String(room).trim()
    form.guestName = roomGuestLookup[key] || (key ? 'Searching account…' : '')
  },
)

watch(visibleMenuOptions, (opts) => {
  if (form.menuItemId && !opts.some((o) => o.id === form.menuItemId)) {
    form.menuItemId = ''
  }
})

const canSubmit = computed(() => {
  const knownGuest =
    form.guestName && form.guestName !== 'Searching account…'
  return (
    Boolean(form.room.trim()) &&
    knownGuest &&
    Boolean(form.menuItemId) &&
    Number(form.qty) >= 1
  )
})

function onSubmit() {
  if (!canSubmit.value) return
  const item = visibleMenuOptions.value.find((m) => m.id === form.menuItemId)
  if (!item) return
  emit('submit', {
    guestName: form.guestName,
    room: form.room.trim(),
    menuItemName: item.name,
    qty: Number(form.qty),
    priority: form.priority,
    notes: form.notes.trim(),
  })
  form.menuItemId = ''
  form.qty = 1
  form.priority = 'normal'
  form.notes = ''
}
</script>

<template>
  <section class="order-form-panel" aria-label="Create new order">
    <header class="menu-section-head">
      <h2>Create New Order</h2>
      <p>Room service from the live menu</p>
    </header>

    <form class="order-form" @submit.prevent="onSubmit">
      <div class="form-field">
        <label class="form-label" for="order-room">Guest Room Number</label>
        <input
          id="order-room"
          v-model="form.room"
          class="form-input"
          type="text"
          placeholder="e.g. 402"
          autocomplete="off"
        />
      </div>

      <div class="form-field">
        <label class="form-label" for="order-guest">Guest Name</label>
        <input
          id="order-guest"
          class="form-input"
          type="text"
          :value="form.guestName"
          readonly
          placeholder="Enter room to look up guest"
        />
      </div>

      <div class="form-field">
        <label class="form-label" for="order-menu">Select Menu Items</label>
        <select
          id="order-menu"
          v-model="form.menuItemId"
          class="form-input"
        >
          <option disabled value="">Choose a visible menu item…</option>
          <option
            v-for="item in visibleMenuOptions"
            :key="item.id"
            :value="item.id"
          >
            {{ item.name }} — रू {{ item.priceNpr.toLocaleString('en-NP') }}
          </option>
        </select>
        <p v-if="!visibleMenuOptions.length" class="order-form-hint">
          No visible menu items. Toggle visibility in Menu Management.
        </p>
      </div>

      <div class="order-form-row">
        <div class="form-field">
          <label class="form-label" for="order-qty">Quantity</label>
          <input
            id="order-qty"
            v-model.number="form.qty"
            class="form-input"
            type="number"
            min="1"
            max="20"
          />
        </div>
        <div class="form-field">
          <label class="form-label" for="order-priority">Priority</label>
          <select
            id="order-priority"
            v-model="form.priority"
            class="form-input"
          >
            <option value="normal">Normal</option>
            <option value="urgent">Urgent</option>
            <option value="vip">VIP</option>
          </select>
        </div>
      </div>

      <div class="form-field">
        <label class="form-label" for="order-notes">Special Instructions</label>
        <textarea
          id="order-notes"
          v-model="form.notes"
          class="form-input"
          rows="3"
          placeholder="Allergies, delivery notes…"
        />
      </div>

      <div class="order-form-actions">
        <button
          type="button"
          class="btn-outline"
          @click="emit('stub-account')"
        >
          Add Order to Account
        </button>
        <button
          type="submit"
          class="btn-primary"
          :disabled="!canSubmit"
        >
          Submit Order
        </button>
      </div>
    </form>
  </section>
</template>
