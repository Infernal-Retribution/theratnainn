// MOCK — staff management (05_BUILD_SPEC.md ### Staff Management)
// Shape: employees[{ name, title, department, schedule, performanceStars,
//   status: 'on_duty'|'off_duty' }]; metrics; pulse[{ label, percent }];
//   tasks[{ title, detail }]
// Metrics from 01_INVENTORY.md staff_management: workforce 124 (+4.2%),
// shifts 42, avg performance 4.8, attendance 98%.
// Marcus Chen stars DISCREPANCY: HTML 4 filled + 1 empty vs PNG 5 filled —
// prefer HTML per 05_BUILD_SPEC.md Open items (performanceStars: 4).

export const teamMock = {
  metrics: {
    totalWorkforce: 124,
    workforceTrendPercent: 4.2,
    currentShifts: 42,
    averagePerformance: 4.8,
    staffAttendancePercent: 98,
  },
  employees: [
    {
      name: 'Elena Rodriguez',
      title: 'Front Desk Lead',
      department: 'Front Desk',
      schedule: 'Morning · Mon–Fri',
      performanceStars: 5,
      status: 'on_duty',
    },
    {
      name: 'Marcus Chen',
      title: 'Concierge',
      department: 'Front Desk',
      schedule: 'Evening · Wed–Sun',
      performanceStars: 4, // HTML preference (not PNG 5)
      status: 'off_duty',
    },
    {
      name: 'Sarah Jenkins',
      title: 'Housekeeping Supervisor',
      department: 'Housekeeping',
      schedule: 'Morning · Mon–Sat',
      performanceStars: 5,
      status: 'on_duty',
    },
    {
      name: 'Dev Malik',
      title: 'Maintenance Tech',
      department: 'Maintenance',
      schedule: 'Day · Mon–Fri',
      performanceStars: 4,
      status: 'on_duty',
    },
    {
      name: 'Priya Sharma',
      title: 'Room Attendant',
      department: 'Housekeeping',
      schedule: 'Morning · Tue–Sat',
      performanceStars: 4,
      status: 'on_duty',
    },
    {
      name: 'James Kim',
      title: 'Night Auditor',
      department: 'Front Desk',
      schedule: 'Night · Thu–Mon',
      performanceStars: 5,
      status: 'off_duty',
    },
    {
      name: 'Chef Rivera',
      title: 'Executive Chef',
      department: 'Kitchen',
      schedule: 'Day · Wed–Sun',
      performanceStars: 5,
      status: 'on_duty',
    },
    {
      name: 'Amelia Brooks',
      title: 'Sous Chef',
      department: 'Kitchen',
      schedule: 'Evening · Mon–Fri',
      performanceStars: 4,
      status: 'off_duty',
    },
    {
      name: 'Omar Hassan',
      title: 'Security Officer',
      department: 'Security',
      schedule: 'Night · Fri–Tue',
      performanceStars: 3,
      status: 'on_duty',
    },
    {
      name: 'Nina Patel',
      title: 'Events Coordinator',
      department: 'Events',
      schedule: 'Flexible · Mon–Fri',
      performanceStars: 5,
      status: 'off_duty',
    },
  ],
  pulse: [
    { label: 'Front Desk', percent: 94 },
    { label: 'Housekeeping', percent: 88 },
    { label: 'Kitchen', percent: 91 },
  ],
  tasks: [
    {
      title: 'VIP Suite Turnover',
      detail: 'Suite 501 deep clean before 14:00 arrival',
    },
    {
      title: 'Grand Hall Setup',
      detail: 'Banquet layout for wedding dinner — 80 covers',
    },
    {
      title: 'Concierge Briefing',
      detail: 'Airport transfers and restaurant reservations handoff',
    },
  ],
}

/** Async-shaped accessor — swap for real API later. */
export function fetchTeam() {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve(structuredClone(teamMock))
    }, 400)
  })
}
