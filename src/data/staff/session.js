import { reactive } from 'vue'

// MOCK — no real auth, swapped for real session later.
export const session = reactive({
  role: 'super_admin',
})

export function setRole(role) {
  session.role = role
}
