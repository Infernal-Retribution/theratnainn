// MOCK — guest orders (05_BUILD_SPEC.md ### Guest Orders Management)
// Shape: orders[{ id, guestName, room, items: [{ name, qty }],
//   status: 'preparing'|'out_for_delivery'|'delivered', priority }]
// Create form binds menu select to menuItems where visible:true
// (src/data/staff/menu.js — 03_BLUEPRINT.md connection).

import { reactive } from 'vue'

export const orders = reactive([
  {
    id: '#ORD-2841',
    guestName: 'Elena Rodriguez',
    room: '402',
    items: [{ name: 'Ratna Signature Lamb', qty: 1 }],
    status: 'preparing',
    priority: 'normal',
    notes: '',
  },
  {
    id: '#ORD-2840',
    guestName: 'Arjun Kapoor',
    room: '501',
    items: [
      { name: 'Lobster Bisque', qty: 1 },
      { name: 'Classic Beef Wellington', qty: 2 },
    ],
    status: 'out_for_delivery',
    priority: 'urgent',
    notes: 'Knock softly',
  },
  {
    id: '#ORD-2838',
    guestName: 'Sarah Mitchell',
    room: '204',
    items: [{ name: 'Midnight Ganache', qty: 2 }],
    status: 'delivered',
    priority: 'normal',
    notes: '',
  },
  {
    id: '#ORD-2835',
    guestName: 'Marcus Sterling',
    room: '308',
    items: [{ name: 'Truffle Pasta', qty: 1 }],
    status: 'preparing',
    priority: 'vip',
    notes: 'VIP tray presentation',
  },
  {
    id: '#ORD-2832',
    guestName: 'Amelia Brooks',
    room: '110',
    items: [
      { name: 'Spring Harvest Salad', qty: 1 },
      { name: 'Himalayan Cold Brew', qty: 2 },
    ],
    status: 'delivered',
    priority: 'normal',
    notes: '',
  },
])

export const orderStats = {
  mostOrdered: 'Signature Ribeye',
  avgPrepMinutes: 18,
  serviceRatingPercent: 98,
  ordersToday: 14,
}

/** Simple room → guest lookup for create form readonly name field. */
export const roomGuestLookup = {
  '110': 'Amelia Brooks',
  '204': 'Sarah Mitchell',
  '308': 'Marcus Sterling',
  '402': 'Elena Rodriguez',
  '501': 'Arjun Kapoor',
  '612': 'Julian Chen',
}

let nextOrderSeq = 2842

export function createOrder({ guestName, room, menuItemName, qty, priority, notes }) {
  const id = `#ORD-${nextOrderSeq++}`
  const order = {
    id,
    guestName,
    room: String(room),
    items: [{ name: menuItemName, qty: Number(qty) || 1 }],
    status: 'preparing',
    priority: priority || 'normal',
    notes: notes || '',
  }
  orders.unshift(order)
  return order
}

/** Async-shaped accessor — same reactive array (not cloned). */
export function fetchOrders() {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({
        orders,
        stats: orderStats,
      })
    }, 400)
  })
}
