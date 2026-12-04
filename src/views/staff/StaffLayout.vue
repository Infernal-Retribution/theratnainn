<script setup>
import { computed } from 'vue'
import { useRouter } from 'vue-router'
import { session, setRole } from '../../data/staff/session.js'

const router = useRouter()

const navLinks = computed(() => {
  const staffRoute = router.options.routes.find((r) => r.path === '/staff')
  const children = staffRoute?.children ?? []
  return children
    .filter((child) => child.name && child.path)
    .filter((child) => {
      const roles = child.meta?.roles
      if (!Array.isArray(roles) || roles.length === 0) return true
      return roles.includes(session.role)
    })
    .map((child) => ({
      name: child.name,
      to: `/staff/${child.path}`,
      label: String(child.name).replace(/^staff-/, '').replace(/-/g, ' '),
    }))
})

function onRoleChange(event) {
  setRole(event.target.value)
}
</script>

<template>
  <div class="staff-layout">
    <header class="staff-topbar">
      <span class="staff-brand">Hotel The Ratna Inn — Staff</span>
      <label class="staff-role-switcher">
        Viewing as (dev only)
        <select
          class="form-input"
          :value="session.role"
          @change="onRoleChange"
        >
          <option value="super_admin">Super Admin</option>
          <option value="staff">Staff</option>
        </select>
      </label>
    </header>

    <div class="staff-body">
      <aside class="staff-sidebar">
        <nav>
          <router-link
            v-for="link in navLinks"
            :key="link.name"
            :to="link.to"
            class="staff-nav-link"
            active-class="staff-nav-link-active"
          >
            {{ link.label }}
          </router-link>
        </nav>
      </aside>

      <main class="staff-main container">
        <router-view />
      </main>
    </div>
  </div>
</template>

<style scoped>
.staff-layout {
  min-height: 100vh;
  background: #f9f9f9;
  color: #1b1b1b;
  font-family: 'Be Vietnam Pro', sans-serif;
}

.staff-topbar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 1rem;
  padding: 0.75rem 1.25rem;
  background: #000;
  color: #fff;
}

.staff-brand {
  font-family: 'Noto Serif', serif;
}

.staff-role-switcher {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  font-size: 0.875rem;
}

.staff-role-switcher :deep(select),
.staff-role-switcher select {
  background: #fff;
  color: #1b1b1b;
  min-width: 10rem;
}

.staff-body {
  display: flex;
  min-height: calc(100vh - 3.5rem);
}

.staff-sidebar {
  width: 14rem;
  flex-shrink: 0;
  background: #eeeeee;
  padding: 1rem 0;
  border-right: 1px solid #e2e2e2;
}

.staff-nav-link {
  display: block;
  padding: 0.5rem 1rem;
  text-transform: capitalize;
  color: #535353;
  border-right: 3px solid transparent;
}

.staff-nav-link:hover {
  color: #000;
  background: #f9f9f9;
}

.staff-nav-link-active {
  color: #be8c32;
  border-right-color: #be8c32;
  background: #fff;
}

.staff-main {
  flex: 1;
  padding: 1.5rem;
}
</style>
