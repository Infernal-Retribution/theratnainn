<script setup>
import { computed, onMounted, ref } from 'vue'
import '../../assets/staff.css'
import {
  fetchMenu,
  publishMenuItem,
  toggleMenuVisible,
} from '../../data/staff/menu.js'
import MenuCategoryTabs from '../../components/staff/MenuCategoryTabs.vue'
import MenuItemCard from '../../components/staff/MenuItemCard.vue'
import MenuDraftPanel from '../../components/staff/MenuDraftPanel.vue'
import MenuBulkEditTable from '../../components/staff/MenuBulkEditTable.vue'

const status = ref('loading') // loading | ready | error
const items = ref([])
const category = ref('all')
const searchQuery = ref('')

onMounted(async () => {
  try {
    const data = await fetchMenu()
    items.value = data.items
    status.value = 'ready'
  } catch (err) {
    console.error('Menu mock fetch failed', err)
    status.value = 'error'
  }
})

const filteredCards = computed(() => {
  let list = items.value.filter((i) => i.status === 'published')
  if (category.value !== 'all') {
    list = list.filter((i) => i.category === category.value)
  }
  const q = searchQuery.value.trim().toLowerCase()
  if (q) {
    list = list.filter((i) => {
      const hay = [i.name, i.description, i.category, ...(i.tags || [])]
        .join(' ')
        .toLowerCase()
      return hay.includes(q)
    })
  }
  return list
})

const bulkItems = computed(() =>
  items.value.filter((i) => i.status === 'published'),
)

function stub(action, payload) {
  console.log(`[staff-menu stub] ${action}`, payload ?? '')
}

function onToggleVisible(id) {
  toggleMenuVisible(id)
}

function onPublish(id) {
  publishMenuItem(id)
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
      Unable to load menu management. Please try again.
    </div>

    <template v-else>
      <header class="staff-welcome menu-header">
        <div class="menu-header-main">
          <h1>Menu Management</h1>
          <p>Publish dishes, control visibility, and manage inventory.</p>
        </div>
        <div class="menu-header-actions">
          <button
            type="button"
            class="btn-outline"
            @click="stub('print-menu')"
          >
            Print Menu
          </button>
          <button
            type="button"
            class="btn-primary"
            @click="stub('create-new-item')"
          >
            Create New Item
          </button>
        </div>
      </header>

      <div class="menu-search">
        <label class="form-label" for="menu-search">Search menu</label>
        <input
          id="menu-search"
          v-model="searchQuery"
          class="form-input"
          type="search"
          placeholder="Search menu items…"
        />
      </div>

      <MenuCategoryTabs v-model="category" />

      <div v-if="!filteredCards.length" class="staff-state">
        No menu items in this category.
      </div>

      <div v-else class="menu-grid">
        <MenuItemCard
          v-for="item in filteredCards"
          :key="item.id"
          :item="item"
          @edit="stub('edit', $event)"
          @delete="stub('delete', $event)"
          @toggle-visible="onToggleVisible"
        />
      </div>

      <div class="menu-lower">
        <MenuDraftPanel :items="items" @publish="onPublish" />
        <MenuBulkEditTable
          :items="bulkItems"
          @toggle-visible="onToggleVisible"
          @bulk-action="stub('bulk-visibility-action', $event)"
          @view-full="stub('view-full-inventory')"
        />
      </div>
    </template>
  </div>
</template>
