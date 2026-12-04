// MOCK — revenue dashboard (05_BUILD_SPEC.md ### Revenue Dashboard)
// Shape: kpis{ grossNpr, adrNpr, netProfitNpr, revparNpr, trends },
//        flow[{ month, incomeNpr, expenseNpr, incomePct, expensePct }],
//        expenses[{ category, percent }],
//        transactions[{ id, date, category, party, amountNpr, status }]
// Source: staffp blueprint/revenue_dashboard/code.html
// $ → NPR (×134). Chart bar % heights from HTML (prefer over empty PNG).
// No glass-card styling (unused in blueprint — do not carry over).

export const revenueMock = {
  periodLabel: 'Q4 2023',
  kpis: {
    grossNpr: 64715300,
    adrNpr: 46230,
    netProfitNpr: 25781600,
    revparNpr: 38659,
    trends: {
      grossPercent: 12.5,
      grossDirection: 'up',
      adrPercent: 3.2,
      adrDirection: 'up',
      netProfitPercent: 1.4,
      netProfitDirection: 'down',
      revparPercent: 5.1,
      revparDirection: 'up',
    },
  },
  // incomePct / expensePct match code.html bar heights (h-[60%], etc.)
  flow: [
    { month: 'Oct', incomePct: 60, expensePct: 30, incomeNpr: 38829180, expenseNpr: 19414590 },
    { month: 'Nov', incomePct: 75, expensePct: 25, incomeNpr: 48536475, expenseNpr: 16178825 },
    { month: 'Dec', incomePct: 90, expensePct: 40, incomeNpr: 58243770, expenseNpr: 25886120 },
    { month: 'Jan', incomePct: 55, expensePct: 35, incomeNpr: 35593415, expenseNpr: 22650355 },
    { month: 'Feb', incomePct: 80, expensePct: 20, incomeNpr: 51772240, expenseNpr: 12943060 },
    { month: 'Mar', incomePct: 65, expensePct: 45, incomeNpr: 42064945, expenseNpr: 29121885 },
  ],
  expenses: [
    { category: 'Staff Payroll', percent: 45 },
    { category: 'Property Maintenance', percent: 22 },
    { category: 'Marketing & Sales', percent: 18 },
    { category: 'Utilities & Supplies', percent: 15 },
  ],
  expenseNote:
    'Expense ratios are within target range for high-occupancy seasons.',
  transactions: [
    {
      id: '#TX-94021',
      date: 'Oct 24, 2023',
      category: 'Accommodation',
      party: 'Mr. Julian Thorne',
      amountNpr: 166160,
      status: 'verified',
    },
    {
      id: '#TX-94022',
      date: 'Oct 23, 2023',
      category: 'Maintenance',
      party: 'Pure Water Solutions',
      amountNpr: -60225,
      status: 'pending',
    },
    {
      id: '#TX-94023',
      date: 'Oct 23, 2023',
      category: 'Dining',
      party: 'Ms. Sarah Chen',
      amountNpr: 24857,
      status: 'verified',
    },
    {
      id: '#TX-94024',
      date: 'Oct 22, 2023',
      category: 'Events',
      party: 'Venture Partners Ltd',
      amountNpr: 643200,
      status: 'verified',
    },
  ],
}

/** Async-shaped accessor — swap for real API later. */
export function fetchRevenue() {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve(structuredClone(revenueMock))
    }, 400)
  })
}
