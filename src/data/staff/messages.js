// MOCK — messages (05_BUILD_SPEC.md ### Messages)
// Shape (spec): threads[{ id, name, age, preview, selected }];
//   messages[{ author, role, time, body, type: 'text'|'alert' }];
//   channel{ description, contributors[{ name, role }], mediaCount }
// Messages/channel are keyed by thread id so selecting a thread switches
// the chat pane (same per-message / channel object shapes as above).
// add-thread visual DISCREPANCY unresolved in spec — UI uses gold #BE8C32
// square + white “+” (screen.png style; brand gold not amber/brown).

import { reactive } from 'vue'

export const threads = reactive([
  {
    id: 'th-front-desk',
    name: 'Front Desk Team',
    age: '2m',
    preview: 'Room 402 plumbing reported',
    selected: true,
  },
  {
    id: 'th-kitchen',
    name: 'Kitchen Staff',
    age: '18m',
    preview: 'Order #ORD-2841 plating now',
    selected: false,
  },
  {
    id: 'th-maintenance',
    name: 'Maintenance Manager',
    age: '1h',
    preview: 'HVAC check on floor 3 complete',
    selected: false,
  },
  {
    id: 'th-hk-north',
    name: 'Housekeeping North',
    age: '3h',
    preview: 'Suite 501 ready for inspection',
    selected: false,
  },
  {
    id: 'th-night',
    name: 'Night Security',
    age: '5h',
    preview: 'Lobby quiet — all clear',
    selected: false,
  },
])

/** @type {Record<string, Array<{ author: string, role: string, time: string, body: string, type: 'text'|'alert' }>>} */
export const messagesByThread = reactive({
  'th-front-desk': [
    {
      author: 'Sarah M.',
      role: 'STAFF',
      time: '09:12',
      body: 'Good morning — check-in queue looks light until 11.',
      type: 'text',
    },
    {
      author: 'Manager',
      role: 'ME',
      time: '09:18',
      body: 'Noted. Keep VIP arrival on Suite 501 flagged.',
      type: 'text',
    },
    {
      author: 'James K.',
      role: 'STAFF',
      time: '09:41',
      body: 'Guest in 204 asked about late checkout — can we approve 1pm?',
      type: 'text',
    },
    {
      author: 'Manager',
      role: 'ME',
      time: '09:45',
      body: 'Yes, approve 1pm for 204. Update the roster.',
      type: 'text',
    },
    {
      author: 'System',
      role: 'ALERT',
      time: '10:02',
      body: 'Urgent Notification — Room 402 plumbing issue reported. Please dispatch maintenance.',
      type: 'alert',
    },
    {
      author: 'Sarah M.',
      role: 'STAFF',
      time: '10:05',
      body: 'Acknowledged. Maintenance Manager pinged and guest moved to lounge.',
      type: 'text',
    },
    {
      author: 'James K.',
      role: 'STAFF',
      time: '10:14',
      body: 'Shuttle for airport pickup confirmed for 14:30.',
      type: 'text',
    },
    {
      author: 'Manager',
      role: 'ME',
      time: '10:16',
      body: 'Thanks team — keep this thread for front-desk handoff.',
      type: 'text',
    },
  ],
  'th-kitchen': [
    {
      author: 'Chef R.',
      role: 'STAFF',
      time: '09:50',
      body: 'Order #ORD-2841 plating now — Signature Lamb.',
      type: 'text',
    },
    {
      author: 'Manager',
      role: 'ME',
      time: '09:55',
      body: 'Expedite VIP tray for Room 308.',
      type: 'text',
    },
  ],
  'th-maintenance': [
    {
      author: 'Dev M.',
      role: 'STAFF',
      time: '08:40',
      body: 'HVAC check on floor 3 complete. No leaks found.',
      type: 'text',
    },
  ],
  'th-hk-north': [
    {
      author: 'Priya S.',
      role: 'STAFF',
      time: '07:20',
      body: 'Suite 501 ready for inspection.',
      type: 'text',
    },
    {
      author: 'System',
      role: 'ALERT',
      time: '07:55',
      body: 'Request Clean — Room 204 turnover after late checkout.',
      type: 'alert',
    },
  ],
  'th-night': [
    {
      author: 'Night Lead',
      role: 'STAFF',
      time: '02:10',
      body: 'Lobby quiet — all clear through 02:00 sweep.',
      type: 'text',
    },
  ],
})

/** @type {Record<string, { description: string, contributors: Array<{ name: string, role: string }>, mediaCount: number }>} */
export const channelsByThread = reactive({
  'th-front-desk': {
    description: 'Front desk coordination — arrivals, guest issues, and lobby handoffs.',
    contributors: [
      { name: 'Sarah Miller', role: 'ADMIN' },
      { name: 'James Kim', role: 'STAFF' },
    ],
    mediaCount: 6,
  },
  'th-kitchen': {
    description: 'Kitchen and room-service ticket coordination.',
    contributors: [
      { name: 'Chef Rivera', role: 'STAFF' },
      { name: 'Manager', role: 'ADMIN' },
    ],
    mediaCount: 2,
  },
  'th-maintenance': {
    description: 'Building maintenance and urgent repair dispatch.',
    contributors: [
      { name: 'Dev Malik', role: 'STAFF' },
    ],
    mediaCount: 4,
  },
  'th-hk-north': {
    description: 'Housekeeping North wing status and turnover.',
    contributors: [
      { name: 'Priya Sharma', role: 'STAFF' },
      { name: 'Sarah Miller', role: 'ADMIN' },
    ],
    mediaCount: 3,
  },
  'th-night': {
    description: 'Overnight security and lobby watch.',
    contributors: [
      { name: 'Night Lead', role: 'STAFF' },
    ],
    mediaCount: 1,
  },
})

const QUICK_ALERT_BODIES = {
  'Need Assistance': 'Need Assistance — staff support requested at the front desk.',
  'Guest Arrived': 'Guest Arrived — please greet and begin check-in.',
  'Request Clean': 'Request Clean — housekeeping turnover needed.',
  'Security Alert': 'Security Alert — immediate attention required.',
}

function nowTimeLabel() {
  const d = new Date()
  return d.toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit' })
}

export function selectThread(threadId) {
  threads.forEach((t) => {
    t.selected = t.id === threadId
  })
}

export function appendTextMessage(threadId, body) {
  const list = messagesByThread[threadId]
  if (!list || !body?.trim()) return null
  const msg = {
    author: 'Manager',
    role: 'ME',
    time: nowTimeLabel(),
    body: body.trim(),
    type: 'text',
  }
  list.push(msg)
  const thread = threads.find((t) => t.id === threadId)
  if (thread) {
    thread.preview = msg.body.slice(0, 48)
    thread.age = 'now'
  }
  return msg
}

export function appendQuickAlert(threadId, alertLabel) {
  const list = messagesByThread[threadId]
  const body = QUICK_ALERT_BODIES[alertLabel]
  if (!list || !body) return null
  const msg = {
    author: 'System',
    role: 'ALERT',
    time: nowTimeLabel(),
    body,
    type: 'alert',
  }
  list.push(msg)
  const thread = threads.find((t) => t.id === threadId)
  if (thread) {
    thread.preview = body.slice(0, 48)
    thread.age = 'now'
  }
  return msg
}

/** Async-shaped accessor — shared reactive refs (not cloned). */
export function fetchMessages() {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({
        threads,
        messagesByThread,
        channelsByThread,
      })
    }, 400)
  })
}
