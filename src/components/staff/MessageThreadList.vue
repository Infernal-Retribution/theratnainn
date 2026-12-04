<script setup>
import { computed, ref, watch } from 'vue'

const props = defineProps({
  threads: {
    type: Array,
    default: () => [],
  },
  selectedId: {
    type: String,
    default: null,
  },
})

const emit = defineEmits(['select', 'archive-all', 'add-thread'])

const searchQuery = ref('')

watch(
  () => props.threads,
  () => {
    /* keep search local */
  },
)

const filtered = computed(() => {
  const q = searchQuery.value.trim().toLowerCase()
  if (!q) return props.threads
  return props.threads.filter((t) => {
    const hay = [t.name, t.preview, t.age].join(' ').toLowerCase()
    return hay.includes(q)
  })
})
</script>

<template>
  <aside class="msg-threads" aria-label="Message threads">
    <div class="msg-threads-toolbar">
      <label class="form-label" for="msg-thread-search">Search chats</label>
      <input
        id="msg-thread-search"
        v-model="searchQuery"
        class="form-input"
        type="search"
        placeholder="Search chats…"
      />
    </div>

    <div class="msg-threads-actions">
      <button
        type="button"
        class="btn-outline msg-archive-btn"
        @click="emit('archive-all')"
      >
        Archive All Chats
      </button>
      <button
        type="button"
        class="msg-add-thread"
        aria-label="Add thread"
        title="Add thread"
        @click="emit('add-thread')"
      >
        +
      </button>
    </div>

    <div v-if="!filtered.length" class="staff-state msg-threads-empty">
      No threads.
    </div>

    <ul v-else class="msg-thread-list" role="listbox" aria-label="Active threads">
      <li
        v-for="thread in filtered"
        :key="thread.id"
        role="option"
        class="msg-thread-item"
        :class="{ 'msg-thread-item--active': thread.id === selectedId }"
        :aria-selected="thread.id === selectedId"
        @click="emit('select', thread.id)"
      >
        <div class="msg-thread-top">
          <strong>{{ thread.name }}</strong>
          <span class="msg-thread-age">{{ thread.age }}</span>
        </div>
        <p class="msg-thread-preview">{{ thread.preview }}</p>
      </li>
    </ul>
  </aside>
</template>
