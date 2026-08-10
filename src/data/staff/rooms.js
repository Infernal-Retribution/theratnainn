// MOCK — rooms management panel (05_BUILD_SPEC.md ### Rooms Management)
// Shape: rooms[{ number, title, subtitle, status: 'available'|'occupied'|'maintenance',
//                priceNpr, actionType: 'edit'|'manage_guest'|'service_log' }],
//        stats{ available, occupied, maintenance }, totalUnits
// Source: staffp blueprint/rooms_management/code.html
// Room count: totalUnits copy = 17 (code.html / DOCUMENTATION alignment per 03_BLUEPRINT.md).
// Grid shows 8 evidenced cards only — remaining units representation NOT YET VERIFIED
// (05_BUILD_SPEC.md open item). Do not invent the other 9 rooms.
// Prices: blueprint $ → NPR (×134, same as checkinout/bookings mocks).

export const roomsMock = {
  totalUnits: 17,
  stats: {
    available: 8,
    occupied: 6,
    maintenance: 3,
  },
  legend: {
    availablePercent: 47,
    occupiedPercent: 35,
    servicePercent: 18,
  },
  rooms: [
    {
      number: '101',
      title: 'Deluxe Suite',
      subtitle: 'Garden View, King Bed',
      status: 'available',
      priceNpr: 32160,
      actionType: 'edit',
    },
    {
      number: '102',
      title: 'Executive Studio',
      subtitle: 'City View, Queen Bed',
      status: 'occupied',
      priceNpr: 24120,
      actionType: 'manage_guest',
    },
    {
      number: '103',
      title: 'Premier Suite',
      subtitle: 'AC Unit Replacement',
      status: 'maintenance',
      priceNpr: 46900,
      actionType: 'service_log',
    },
    {
      number: '104',
      title: 'Twin Standard',
      subtitle: 'Pool View, Twin Beds',
      status: 'available',
      priceNpr: 20100,
      actionType: 'edit',
    },
    {
      number: '201',
      title: 'Royal Suite',
      subtitle: 'Penthouse, Master King',
      status: 'occupied',
      priceNpr: 119260,
      actionType: 'manage_guest',
    },
    {
      number: '202',
      title: 'Junior Suite',
      subtitle: 'Balcony, Queen Bed',
      status: 'available',
      priceNpr: 28140,
      actionType: 'edit',
    },
    {
      number: '203',
      title: 'Heritage Room',
      subtitle: 'Traditional Decor, King Bed',
      status: 'available',
      priceNpr: 37520,
      actionType: 'edit',
    },
    {
      number: '204',
      title: 'Standard Queen',
      subtitle: 'Deep Cleaning In Progress',
      status: 'maintenance',
      priceNpr: 18760,
      actionType: 'service_log',
    },
  ],
}

/** Async-shaped accessor — swap for real API later. */
export function fetchRooms() {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve(structuredClone(roomsMock))
    }, 400)
  })
}
