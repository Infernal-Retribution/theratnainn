<script setup>
import { computed, ref, watch } from 'vue'

const props = defineProps({
  employees: {
    type: Array,
    default: () => [],
  },
})

const emit = defineEmits(['row-action', 'view-all'])

const departmentFilter = ref('all')
const statusFilter = ref('all')

const departments = computed(() => {
  const set = new Set(props.employees.map((e) => e.department))
  return ['all', ...Array.from(set).sort()]
})

watch([departmentFilter, statusFilter], () => {
  /* filters drive computed list */
})

const filtered = computed(() => {
  let list = [...props.employees]
  if (departmentFilter.value !== 'all') {
    list = list.filter((e) => e.department === departmentFilter.value)
  }
  if (statusFilter.value !== 'all') {
    list = list.filter((e) => e.status === statusFilter.value)
  }
  return list
})

function starsDisplay(count) {
  const filled = Math.max(0, Math.min(5, Number(count) || 0))
  return { filled, empty: 5 - filled }
}

function statusLabel(status) {
  return status === 'on_duty' ? 'On Duty' : 'Off Duty'
}
</script>

<template>
  <section class="team-directory" aria-label="Staff directory">
    <header class="team-directory-head">
      <div>
        <h2>Active Members</h2>
        <p>Filter by department and duty status</p>
      </div>
      <div class="team-directory-filters">
        <div class="form-field">
          <label class="form-label" for="team-dept">Department</label>
          <select
            id="team-dept"
            v-model="departmentFilter"
            class="form-input"
          >
            <option value="all">All Departments</option>
            <option
              v-for="dept in departments.filter((d) => d !== 'all')"
              :key="dept"
              :value="dept"
            >
              {{ dept }}
            </option>
          </select>
        </div>
        <div class="form-field">
          <label class="form-label" for="team-status">Status</label>
          <select
            id="team-status"
            v-model="statusFilter"
            class="form-input"
          >
            <option value="all">All Statuses</option>
            <option value="on_duty">On Duty</option>
            <option value="off_duty">Off Duty</option>
          </select>
        </div>
      </div>
    </header>

    <div v-if="!filtered.length" class="staff-state">
      No staff match the current filters.
    </div>

    <div v-else class="team-table-wrap">
      <table class="team-table">
        <thead>
          <tr>
            <th>Name</th>
            <th>Title</th>
            <th>Department</th>
            <th>Schedule</th>
            <th>Performance</th>
            <th>Status</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="emp in filtered" :key="emp.name">
            <td class="team-name">{{ emp.name }}</td>
            <td>{{ emp.title }}</td>
            <td>{{ emp.department }}</td>
            <td>{{ emp.schedule }}</td>
            <td>
              <span
                class="team-stars"
                :aria-label="`${emp.performanceStars} of 5 stars`"
              >
                <span
                  v-for="n in starsDisplay(emp.performanceStars).filled"
                  :key="`f-${emp.name}-${n}`"
                  class="team-star team-star--filled"
                >★</span>
                <span
                  v-for="n in starsDisplay(emp.performanceStars).empty"
                  :key="`e-${emp.name}-${n}`"
                  class="team-star team-star--empty"
                >★</span>
              </span>
            </td>
            <td>
              <span
                class="team-duty"
                :class="
                  emp.status === 'on_duty'
                    ? 'team-duty--on'
                    : 'team-duty--off'
                "
              >{{ statusLabel(emp.status) }}</span>
            </td>
            <td>
              <button
                type="button"
                class="menu-more-btn"
                aria-label="Row actions"
                @click="emit('row-action', emp)"
              >
                ⋮
              </button>
            </td>
          </tr>
        </tbody>
      </table>
    </div>

    <div class="team-directory-foot">
      <button
        type="button"
        class="btn-outline"
        @click="emit('view-all')"
      >
        View All Directory Entries
      </button>
    </div>
  </section>
</template>
