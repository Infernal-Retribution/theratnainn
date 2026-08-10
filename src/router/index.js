import { createRouter, createWebHistory } from 'vue-router'
import HomeView from '../views/HomeView.vue'
import RoomsView from '../views/RoomsView.vue'
import BookingView from '../views/BookingView.vue'
import DiningView from '../views/DiningView.vue'
import SeminarView from '../views/SeminarView.vue'
import AboutView from '../views/AboutView.vue'
import StaffLayout from '../views/staff/StaffLayout.vue'
import StaffPlaceholderView from '../views/staff/StaffPlaceholderView.vue'
import StaffDashboardView from '../views/staff/StaffDashboardView.vue'
import BookingsView from '../views/staff/BookingsView.vue'
import CheckInOutView from '../views/staff/CheckInOutView.vue'
import RoomsManagementView from '../views/staff/RoomsManagementView.vue'
import HousekeepingView from '../views/staff/HousekeepingView.vue'
import GuestsInHouseView from '../views/staff/GuestsInHouseView.vue'
import CustomerDatabaseView from '../views/staff/CustomerDatabaseView.vue'
import PaymentVerificationView from '../views/staff/PaymentVerificationView.vue'
import RevenueDashboardView from '../views/staff/RevenueDashboardView.vue'
import MenuManagementView from '../views/staff/MenuManagementView.vue'
import GuestOrdersView from '../views/staff/GuestOrdersView.vue'
import MessagesView from '../views/staff/MessagesView.vue'
import StaffManagementView from '../views/staff/StaffManagementView.vue'

const staffRoles = {
  both: ['super_admin', 'staff'],
  admin: ['super_admin'],
}

const routes = [
  { path: '/', name: 'home', component: HomeView },
  { path: '/rooms', name: 'rooms', component: RoomsView },
  { path: '/booking', name: 'booking', component: BookingView },
  { path: '/dining', name: 'dining', component: DiningView },
  { path: '/seminar', name: 'seminar', component: SeminarView },
  { path: '/about', name: 'about', component: AboutView },
  {
    path: '/staff',
    name: 'staff',
    component: StaffLayout,
    redirect: '/staff/dashboard',
    children: [
      {
        path: 'dashboard',
        name: 'staff-dashboard',
        component: StaffDashboardView,
        meta: { roles: staffRoles.both },
      },
      {
        path: 'bookings',
        name: 'staff-bookings',
        component: BookingsView,
        meta: { roles: staffRoles.both },
      },
      {
        path: 'checkin',
        name: 'staff-checkin',
        component: CheckInOutView,
        meta: { roles: staffRoles.both },
      },
      {
        path: 'rooms',
        name: 'staff-rooms',
        component: RoomsManagementView,
        meta: { roles: staffRoles.both },
      },
      {
        path: 'housekeeping',
        name: 'staff-housekeeping',
        component: HousekeepingView,
        meta: { roles: staffRoles.both },
      },
      {
        path: 'guests',
        name: 'staff-guests',
        component: GuestsInHouseView,
        meta: { roles: staffRoles.both },
      },
      {
        path: 'customers',
        name: 'staff-customers',
        component: CustomerDatabaseView,
        meta: { roles: staffRoles.admin },
      },
      {
        path: 'payments',
        name: 'staff-payments',
        component: PaymentVerificationView,
        meta: { roles: staffRoles.admin },
      },
      {
        path: 'revenue',
        name: 'staff-revenue',
        component: RevenueDashboardView,
        meta: { roles: staffRoles.admin },
      },
      {
        path: 'menu',
        name: 'staff-menu',
        component: MenuManagementView,
        meta: { roles: staffRoles.admin },
      },
      {
        path: 'orders',
        name: 'staff-orders',
        component: GuestOrdersView,
        meta: { roles: staffRoles.both },
      },
      {
        path: 'messages',
        name: 'staff-messages',
        component: MessagesView,
        meta: { roles: staffRoles.both },
      },
      {
        path: 'team',
        name: 'staff-team',
        component: StaffManagementView,
        meta: { roles: staffRoles.admin },
      },
      {
        path: 'settings',
        name: 'staff-settings',
        component: StaffPlaceholderView,
        meta: { roles: staffRoles.admin },
      },
    ],
  },
]

const router = createRouter({
  history: createWebHistory(),
  routes,
  scrollBehavior() {
    return { top: 0 }
  },
})

export default router
