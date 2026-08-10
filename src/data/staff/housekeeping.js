// MOCK — housekeeping panel (05_BUILD_SPEC.md ### Housekeeping & Maintenance)
// Shape: rooms[{ number, status: 'clean'|'dirty'|'repair', roomType, meta, floor }],
//        issues[{ priority, time, room, title, detail, actions }],
//        teams[{ name, shift, floors, staffCount, muted?, beginsLabel? }],
//        counters{ clean, dirty, maintenance }
// Floor 2 rooms 201–208: staffp blueprint/housekeeping_maintenance/code.html
// Floor 1 / Suites rows: representative fill so Floor filters work (blueprint
// only renders Floor 2 grid; room numbers reused from other staff mocks).

export const housekeepingMock = {
  counters: {
    clean: 24,
    dirty: 8,
    maintenance: 3,
  },
  rooms: [
    // Floor 1 (filter demo — not shown as Floor 2 grid in blueprint)
    {
      number: '101',
      status: 'dirty',
      roomType: 'Deluxe King',
      meta: 'STAFF: SARAH W.',
      floor: 'floor1',
    },
    {
      number: '104',
      status: 'clean',
      roomType: 'Twin Standard',
      meta: 'READY FOR CHECK-IN',
      floor: 'floor1',
    },
    {
      number: '105',
      status: 'clean',
      roomType: 'Garden Terrace',
      meta: 'OCCUPIED',
      floor: 'floor1',
    },
    {
      number: '112',
      status: 'repair',
      roomType: 'Standard Twin',
      meta: 'HVAC CHECK',
      floor: 'floor1',
    },
    // Floor 2 (code.html room cards 201–208)
    {
      number: '201',
      status: 'dirty',
      roomType: 'Deluxe King',
      meta: 'STAFF: SARAH W.',
      floor: 'floor2',
    },
    {
      number: '202',
      status: 'clean',
      roomType: 'Superior Twin',
      meta: 'READY FOR CHECK-IN',
      floor: 'floor2',
    },
    {
      number: '203',
      status: 'repair',
      roomType: 'Luxury Suite',
      meta: 'AC UNIT FAILURE',
      floor: 'floor2',
    },
    {
      number: '204',
      status: 'clean',
      roomType: 'Deluxe King',
      meta: 'VACANT',
      floor: 'floor2',
    },
    {
      number: '205',
      status: 'dirty',
      roomType: 'Superior Twin',
      meta: 'STAFF: DAVID L.',
      floor: 'floor2',
    },
    {
      number: '206',
      status: 'clean',
      roomType: 'Deluxe King',
      meta: 'OCCUPIED',
      floor: 'floor2',
    },
    {
      number: '207',
      status: 'repair',
      roomType: 'Executive Suite',
      meta: 'LEAKING FAUCET',
      floor: 'floor2',
    },
    {
      number: '208',
      status: 'clean',
      roomType: 'Deluxe King',
      meta: 'READY FOR CHECK-IN',
      floor: 'floor2',
    },
    // Suites filter
    {
      number: '402',
      status: 'dirty',
      roomType: 'Royal Heritage Suite',
      meta: 'STAFF: DAVID L.',
      floor: 'suites',
    },
    {
      number: '501',
      status: 'clean',
      roomType: 'Executive Suite',
      meta: 'READY FOR CHECK-IN',
      floor: 'suites',
    },
    {
      number: '305',
      status: 'repair',
      roomType: 'Junior Suite',
      meta: 'GUEST RELOCATED FROM 203',
      floor: 'suites',
    },
  ],
  issues: [
    {
      priority: 'urgent',
      time: '10:45 AM',
      room: '203',
      title: 'Room 203: AC Unit Failure',
      detail:
        'System reporting complete compressor failure. Guest relocated to 305.',
      actions: ['log_repair', 'assign_tech'],
    },
    {
      priority: 'medium',
      time: '09:15 AM',
      room: '207',
      title: 'Room 207: Leaking Faucet',
      detail: 'Minor leak in master bathroom vanity. Parts ordered.',
      actions: ['log_repair', 'details'],
    },
    {
      priority: 'scheduled',
      time: 'Yesterday',
      room: 'Lobby',
      title: 'Lobby: Wi-Fi Access Point',
      detail: 'Routine firmware update and signal optimization.',
      actions: ['log_repair'],
    },
  ],
  teams: [
    {
      name: 'Team Alpha',
      shift: 'Morning',
      floors: 'Floors 1-3',
      staffCount: 6,
      muted: false,
    },
    {
      name: 'Team Bravo',
      shift: 'Afternoon',
      floors: 'Floors 4-6',
      staffCount: 4,
      muted: false,
    },
    {
      name: 'Emergency Response',
      shift: 'Night',
      floors: 'Global Support',
      staffCount: 2,
      muted: true,
      beginsLabel: 'Begins at 10:00 PM',
    },
  ],
}

/** Async-shaped accessor — swap for real API later. */
export function fetchHousekeeping() {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve(structuredClone(housekeepingMock))
    }, 400)
  })
}
