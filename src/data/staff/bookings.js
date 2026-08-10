// MOCK — bookings panel data (05_BUILD_SPEC.md ### Bookings Management)
// Shape: bookings[{ id, guestName, guestPhone, roomLabel, roomNumber, status, checkIn,
//                   checkOut, nights, services[{ name, amountNpr }], specialRequests,
//                   calendarRowKey, spanStart, spanEnd }],
//        stats{ occupancyPercent, checkInsToday, checkInsDelta, pendingHallRequests, revenueForecastNpr }
// Source values: staffp blueprint/bookings_management/code.html; $ → NPR (×134, same as checkinout mock)

export const bookingsMock = {
  weekDays: [
    { label: 'Mon', date: 14, highlight: false },
    { label: 'Tue', date: 15, highlight: false },
    { label: 'Wed', date: 16, highlight: true },
    { label: 'Thu', date: 17, highlight: false },
    { label: 'Fri', date: 18, highlight: false },
    { label: 'Sat', date: 19, highlight: false },
    { label: 'Sun', date: 20, highlight: false },
  ],
  calendarRows: [
    { key: 'deluxe-101', label: 'Deluxe 101' },
    { key: 'suite-204', label: 'Suite 204' },
    { key: 'seminar-a', label: 'Seminar A' },
    { key: 'restaurant', label: 'Restaurant' },
  ],
  stats: {
    occupancyPercent: 84,
    checkInsToday: 12,
    checkInsDelta: 4,
    pendingHallRequests: 3,
    revenueForecastNpr: 1902800,
  },
  bookings: [
    {
      id: 'bk-arjun-mehta',
      guestName: 'Arjun Mehta',
      guestPhone: '+91 98765 43210',
      roomLabel: 'Deluxe Executive',
      roomNumber: '101',
      roomMeta: 'Floor 1, Room 101',
      status: 'Confirmed',
      checkIn: 'Oct 14, 2024',
      checkOut: 'Oct 17, 2024',
      nights: 3,
      services: [
        { name: 'Airport Pickup (Sedan)', amountNpr: 6030 },
        { name: 'In-room Dining (Oct 14)', amountNpr: 3015 },
      ],
      specialRequests:
        'Guest prefers low-floor room. Requested vegan breakfast options for the duration of stay.',
      calendarRowKey: 'deluxe-101',
      spanStart: 0,
      spanEnd: 1,
      calendarTitle: 'ARJUN MEHTA',
      calendarSubtitle: '3 Nights',
      calendarTone: 'gold',
    },
    {
      id: 'bk-elena-gilbert',
      guestName: 'Elena Gilbert',
      guestPhone: null,
      roomLabel: 'Suite',
      roomNumber: '204',
      status: 'Confirmed',
      checkIn: 'Oct 16, 2024',
      checkOut: null,
      nights: null,
      services: [],
      specialRequests: null,
      calendarRowKey: 'suite-204',
      spanStart: 2,
      spanEnd: 3,
      calendarTitle: 'ELENA GILBERT',
      calendarSubtitle: 'VIP Arrival',
      calendarTone: 'black',
    },
    {
      id: 'bk-tech-conf',
      guestName: 'Tech Conf.',
      guestPhone: null,
      roomLabel: 'Seminar A',
      roomNumber: null,
      status: 'Confirmed',
      checkIn: 'Oct 17, 2024',
      checkOut: 'Oct 17, 2024',
      nights: null,
      services: [],
      specialRequests: null,
      calendarRowKey: 'seminar-a',
      spanStart: 3,
      spanEnd: 3,
      calendarTitle: 'TECH CONF.',
      calendarSubtitle: '09:00 - 17:00',
      calendarTone: 'muted',
    },
    {
      id: 'bk-wedding-dinner',
      guestName: 'Wedding Dinner',
      guestPhone: null,
      roomLabel: 'Restaurant',
      roomNumber: null,
      status: 'Confirmed',
      checkIn: 'Oct 19, 2024',
      checkOut: 'Oct 19, 2024',
      nights: null,
      services: [],
      specialRequests: null,
      calendarRowKey: 'restaurant',
      // HTML places block in Sat column only (01_INVENTORY.md DISCREPANCY vs screen Sat–Sun)
      spanStart: 5,
      spanEnd: 5,
      calendarTitle: 'WEDDING DINNER',
      calendarSubtitle: 'Table 4-12',
      calendarTone: 'gold-soft',
    },
  ],
}

/** Async-shaped accessor — swap for real API later. */
export function fetchBookings() {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve(structuredClone(bookingsMock))
    }, 400)
  })
}
