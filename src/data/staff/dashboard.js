// MOCK — staff dashboard panel data (05_BUILD_SPEC.md ### Staff Dashboard)

export const dashboardMock = {
  staffDisplayName: 'Sarah',
  dateLabel: 'Monday, Oct 23',
  metrics: {
    occupancyPercent: 85,
    roomsAvailableNote: '12 rooms available for late booking',
    guestRequestsCount: 12,
    highPriorityCount: 8,
    checkoutsRemaining: 4,
    maintenanceTasksInProgress: 3,
    nextMaintenanceLabel: 'Pool Filter Clean (14:00)',
  },
  arrivals: [
    {
      guestName: 'Mr. Julian Thorne',
      room: '402',
      time: '14:30',
      vipTier: 'VIP Silver Tier',
    },
    {
      guestName: 'Elena Rodriguez',
      room: '208',
      time: '15:00',
      vipTier: null,
    },
    {
      guestName: 'Marcus Sterling',
      room: '105',
      time: '16:15',
      vipTier: 'VIP Gold Tier',
    },
    {
      guestName: 'Priya Sharma',
      room: '301',
      time: '17:00',
      vipTier: null,
    },
  ],
  messages: [
    {
      title: 'Inquiry regarding spa booking',
      preview:
        'Hello, we would like to move our massage appointment to...',
      age: '10m ago',
    },
    {
      title: 'Late checkout request',
      preview: 'Could we extend our stay in room 402 until 2 PM?',
      age: '25m ago',
    },
    {
      title: 'Airport pickup confirmation',
      preview: 'Please confirm sedan pickup for tomorrow morning.',
      age: '1h ago',
    },
  ],
  maintenanceItems: [
    {
      room: '108',
      issue: 'AC Unit Malfunction',
    },
    {
      room: '203',
      issue: 'Leaking Faucet',
    },
    {
      room: 'Lobby',
      issue: 'Wi-Fi Access Point firmware update',
    },
  ],
  meeting: {
    title: 'Afternoon Refresh',
    time: '15:00',
    place: 'Lobby',
  },
  weather: {
    tempC: 24,
    note: 'Perfect for Terrace Dining tonight',
  },
}

/** Async-shaped accessor — swap for real API later without restructuring callers. */
export function fetchDashboard() {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({ ...dashboardMock })
    }, 400)
  })
}
