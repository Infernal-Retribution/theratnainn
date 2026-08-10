// MOCK — payment verification (05_BUILD_SPEC.md ### Payment Verification)
// Shape: transactions[{ id, guestName, roomSummary, datetime, amountNpr,
//                       method: 'fonepay', status: 'pending'|'verified'|'flagged' }],
//        stats, auditLog[{ actor, message, age }]
// v1 method = FonePay only (Decisions). Visa / Bank Transfer / UPI DEFERRED.
// Currency: NPR (blueprint ₹ → NPR display; numeric magnitudes from code.html).
// Trend DISCREPANCY (+12% HTML vs -12% PNG): using HTML +12% for verifiedTrend.

export const paymentsMock = {
  stats: {
    pendingVerification: 24,
    pendingLabel: 'High Priority',
    verifiedToday: 142,
    verifiedTrendPercent: 12,
    verifiedTrendDirection: 'up', // HTML code.html +12% (not PNG -12%)
    volumeNpr: 840000, // ₹8.4L → रू 8.4L NPR display
    instantSettlementActive: true,
  },
  transactions: [
    {
      id: '#TXN-88291',
      guestName: 'Arjun Kapoor',
      roomSummary: 'Premium Suite • 3 Nights',
      datetime: 'Oct 24, 2024 • 14:22',
      amountNpr: 42500,
      method: 'fonepay',
      status: 'pending',
      sortTime: 1422,
    },
    {
      id: '#TXN-88289',
      guestName: 'Sarah Mitchell',
      roomSummary: 'Deluxe Room • 1 Night',
      datetime: 'Oct 24, 2024 • 13:10',
      amountNpr: 12200,
      method: 'fonepay',
      status: 'verified',
      sortTime: 1310,
    },
    {
      id: '#TXN-88285',
      guestName: 'Robert Wilson',
      roomSummary: 'Executive Suite • 5 Nights',
      datetime: 'Oct 24, 2024 • 09:45',
      amountNpr: 95000,
      method: 'fonepay',
      status: 'flagged',
      sortTime: 945,
    },
    {
      id: '#TXN-88280',
      guestName: 'Elena Rodriguez',
      roomSummary: 'Deluxe Mountain View • 2 Nights',
      datetime: 'Oct 24, 2024 • 08:30',
      amountNpr: 166160,
      method: 'fonepay',
      status: 'pending',
      sortTime: 830,
    },
    {
      id: '#TXN-88276',
      guestName: 'Marcus Sterling',
      roomSummary: 'Garden Terrace • 4 Nights',
      datetime: 'Oct 23, 2024 • 19:05',
      amountNpr: 60225,
      method: 'fonepay',
      status: 'verified',
      sortTime: 1905,
    },
    {
      id: '#TXN-88271',
      guestName: 'Amelia Brooks',
      roomSummary: 'Junior Suite • 3 Nights',
      datetime: 'Oct 23, 2024 • 16:40',
      amountNpr: 28140,
      method: 'fonepay',
      status: 'pending',
      sortTime: 1640,
    },
    {
      id: '#TXN-88268',
      guestName: 'Julian Chen',
      roomSummary: 'Superior Twin • 2 Nights',
      datetime: 'Oct 23, 2024 • 11:15',
      amountNpr: 20100,
      method: 'fonepay',
      status: 'flagged',
      sortTime: 1115,
    },
    {
      id: '#TXN-88260',
      guestName: 'Omar Hassan',
      roomSummary: 'Standard Twin • 1 Night',
      datetime: 'Oct 22, 2024 • 21:50',
      amountNpr: 11040,
      method: 'fonepay',
      status: 'verified',
      sortTime: 2150,
    },
  ],
  guidelines: [
    "Confirm that the Bank Reference Number (UTR) matches the guest's provided screenshot.",
    'Ensure the full amount (including taxes) has been successfully credited to the primary account.',
    "Issue the Digital Receipt immediately upon verification to the guest's registered email.",
  ],
  auditLog: [
    {
      actor: 'System',
      message: 'Automated FonePay Check',
      age: '2 mins ago',
    },
    {
      actor: 'Manager Smith',
      message: 'Verified #TXN-88289',
      age: '15 mins ago',
    },
    {
      actor: 'System',
      message: 'Flagged #TXN-88285',
      age: '1 hour ago',
    },
  ],
}

/** Async-shaped accessor — swap for real API later. */
export function fetchPayments() {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve(structuredClone(paymentsMock))
    }, 400)
  })
}
