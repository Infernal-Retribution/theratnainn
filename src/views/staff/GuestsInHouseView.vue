<script setup>
import { onMounted, ref } from 'vue'
import '../../assets/staff.css'
import { fetchGuestsInHouse } from '../../data/staff/guestsInHouse.js'
import GuestStatsRow from '../../components/staff/GuestStatsRow.vue'
import GuestTable from '../../components/staff/GuestTable.vue'

const status = ref('loading') // loading | ready | error
const data = ref(null)
const searchQuery = ref('')

onMounted(async () => {
  try {
    data.value = await fetchGuestsInHouse()
    status.value = 'ready'
  } catch (err) {
    console.error('Guests in-house mock fetch failed', err)
    status.value = 'error'
  }
})

function stub(action, payload) {
  console.log(`[staff-guests stub] ${action}`, payload ?? '')
}
</script>

<template>
  <div class="staff-page">
    <div
      v-if="status === 'loading'"
      class="staff-state staff-skeleton"
      aria-busy="true"
    >
      <p>Loading...</p>
      <div class="staff-skeleton-block" />
      <div class="staff-skeleton-block" />
      <div class="staff-skeleton-block" />
    </div>

    <div v-else-if="status === 'error'" class="staff-state staff-state--error">
      Unable to load in-house guests. Please try again.
    </div>

    <template v-else-if="data">
      <header class="staff-welcome">
        <div class="staff-date">In-House Guests</div>
        <h1>Guest Database</h1>
        <p>
          Current guests derived from bookings and check-in/out — not the full
          CRM registry.
        </p>
        <!-- Register New Guest chrome hidden: belongs to CRM per Decisions /
             05_BUILD_SPEC.md open item on in-house panel -->
      </header>

      <div class="gh-search">
        <label class="form-label" for="gh-search">Search guests</label>
        <input
          id="gh-search"
          v-model="searchQuery"
          class="form-input"
          type="search"
          placeholder="Search guests…"
        />
      </div>

      <GuestStatsRow :stats="data.stats" />

      <GuestTable
        :guests="data.guests"
        :search-query="searchQuery"
        @row-action="stub('guest-row-action', $event)"
        @download="stub('download-in-house-list')"
      />
    </template>
  </div>
</template>
