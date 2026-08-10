// DERIVED — in-house guests view (05_BUILD_SPEC.md ### Guests Database (in-house))
// Decisions (00_PROJECT_CONTEXT.md): live view from bookings_management + check_in_out,
// NOT a standalone guest table.
// Shape: guests[{ guestName, email, status, lastStayOrActiveRange, room, preferences[], totalSpentNpr }]
// Stats: In-House Now + Upcoming Arrivals only (CRM Total/Loyalty dropped per spec).

import { checkInOutMock } from './checkinout.js'
import { bookingsMock } from './bookings.js'

const IN_HOUSE_STATUSES = ['Checked-in', 'Due Departure']

function displayStatus(rosterStatus) {
  if (rosterStatus === 'Checked-in' || rosterStatus === 'Due Departure') {
    return 'In-House'
  }
  return rosterStatus
}

function enrichFromBookings(rosterRow) {
  const booking = bookingsMock.bookings.find(
    (b) =>
      b.roomNumber &&
      b.roomNumber === rosterRow.roomNumber &&
      b.guestName &&
      rosterRow.guestName.toLowerCase().includes(b.guestName.split(' ')[0].toLowerCase()),
  )
  if (!booking) return {}
  const serviceTotal = (booking.services || []).reduce(
    (sum, s) => sum + (s.amountNpr || 0),
    0,
  )
  return {
    bookingId: booking.id,
    servicesSpendNpr: serviceTotal,
  }
}

function deriveInHouseGuests() {
  const roster = checkInOutMock.roster
  const inHouseRows = roster.filter((r) => IN_HOUSE_STATUSES.includes(r.status))
  const upcomingCount = roster.filter((r) => r.status === 'Confirmed Arrival').length

  const guests = inHouseRows.map((row) => {
    const fromBooking = enrichFromBookings(row)
    return {
      guestName: row.guestName,
      email: row.email || null,
      status: displayStatus(row.status),
      rosterStatus: row.status,
      lastStayOrActiveRange: row.lastStayOrActiveRange || 'Active stay',
      room: row.roomType
        ? `${row.roomType} ${row.roomNumber}`
        : `Room ${row.roomNumber}`,
      roomNumber: row.roomNumber,
      preferences: row.preferences || [],
      totalSpentNpr: row.totalSpentNpr ?? fromBooking.servicesSpendNpr ?? 0,
      isVip: Boolean(row.isVip),
      isReturning: Boolean(row.isReturning),
      ...fromBooking,
    }
  })

  return {
    guests,
    stats: {
      inHouseNow: guests.length,
      upcomingArrivals: upcomingCount,
    },
  }
}

/** Async-shaped accessor — swap for real API later. */
export function fetchGuestsInHouse() {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve(structuredClone(deriveInHouseGuests()))
    }, 400)
  })
}
