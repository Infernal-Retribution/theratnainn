// MOCK — check-in/out panel data (05_BUILD_SPEC.md ### Check-in / Check-out)
// Shape: roster[{ guestName, roomType, roomNumber, status, balanceNpr|null, actionsAllowed }],
//        stats, inventoryByCategory, recentTransactions[{ room, label, amountNpr, time, method }]

export const checkInOutMock = {
  stats: {
    expectedArrivals: 12,
    scheduledDepartures: 8,
    suitesLeft: 4,
    pendingPayments: 3,
  },
  roster: [
    {
      guestName: 'Alister Thorne',
      roomType: 'Royal Heritage Suite',
      roomNumber: '402',
      status: 'Confirmed Arrival',
      balanceNpr: null,
      actionsAllowed: ['check_in'],
    },
    {
      guestName: 'Elena Rodriguez',
      roomType: 'Deluxe Mountain View',
      roomNumber: '208',
      status: 'Due Departure',
      balanceNpr: 166160,
      actionsAllowed: ['settle_payment', 'check_out'],
    },
    {
      guestName: 'Marcus Sterling',
      roomType: 'Garden Terrace',
      roomNumber: '105',
      status: 'Checked-in',
      balanceNpr: null,
      actionsAllowed: ['details'],
    },
    {
      guestName: 'Priya Sharma',
      roomType: 'Deluxe King',
      roomNumber: '301',
      status: 'Confirmed Arrival',
      balanceNpr: null,
      actionsAllowed: ['check_in'],
    },
    {
      guestName: 'Julian Chen',
      roomType: 'Superior Twin',
      roomNumber: '204',
      status: 'Due Departure',
      balanceNpr: 0,
      actionsAllowed: ['check_out'],
    },
    {
      guestName: 'Sarah Jenkins',
      roomType: 'Executive Suite',
      roomNumber: '501',
      status: 'Confirmed Arrival',
      balanceNpr: 45200,
      actionsAllowed: ['settle_payment', 'check_in'],
    },
    {
      guestName: 'Omar Hassan',
      roomType: 'Standard Twin',
      roomNumber: '112',
      status: 'Checked-in',
      balanceNpr: null,
      actionsAllowed: ['details'],
    },
    {
      guestName: 'Amelia Brooks',
      roomType: 'Junior Suite',
      roomNumber: '310',
      status: 'Due Departure',
      balanceNpr: 12800,
      actionsAllowed: ['settle_payment', 'check_out'],
    },
  ],
  inventoryByCategory: {
    suites: { label: 'Suites', available: 2 },
    deluxe: { label: 'Deluxe Rooms', available: 1 },
    standard: { label: 'Standard Rooms', available: 0 },
  },
  recentTransactions: [
    {
      room: '402',
      label: 'Deposit',
      amountNpr: 60225,
      time: '10:24 AM',
      method: 'FonePay',
    },
    {
      room: '208',
      label: 'Dining',
      amountNpr: 11040,
      time: '09:15 AM',
      method: 'Charged to Room',
    },
    {
      room: '105',
      label: 'Spa Settle',
      amountNpr: 16060,
      time: 'Yesterday',
      method: 'Cash',
    },
  ],
}

/** Async-shaped accessor — swap for real API later. */
export function fetchCheckInOut() {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve(structuredClone(checkInOutMock))
    }, 400)
  })
}
