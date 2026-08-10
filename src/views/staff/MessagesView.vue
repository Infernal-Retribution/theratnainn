<script setup>
import { computed, onMounted, ref } from 'vue'
import '../../assets/staff.css'
import {
  appendQuickAlert,
  appendTextMessage,
  fetchMessages,
  selectThread,
} from '../../data/staff/messages.js'
import MessageThreadList from '../../components/staff/MessageThreadList.vue'
import MessageChatPane from '../../components/staff/MessageChatPane.vue'
import MessageChannelDetails from '../../components/staff/MessageChannelDetails.vue'

const status = ref('loading') // loading | ready | error
const threads = ref([])
const messagesByThread = ref({})
const channelsByThread = ref({})
const selectedId = ref(null)

onMounted(async () => {
  try {
    const data = await fetchMessages()
    threads.value = data.threads
    messagesByThread.value = data.messagesByThread
    channelsByThread.value = data.channelsByThread
    const preselected = data.threads.find((t) => t.selected)
    selectedId.value = preselected?.id ?? null
    status.value = 'ready'
  } catch (err) {
    console.error('Messages mock fetch failed', err)
    status.value = 'error'
  }
})

const selectedThread = computed(() =>
  threads.value.find((t) => t.id === selectedId.value) || null,
)

const activeMessages = computed(() => {
  if (!selectedId.value) return []
  return messagesByThread.value[selectedId.value] || []
})

const activeChannel = computed(() => {
  if (!selectedId.value) return null
  return channelsByThread.value[selectedId.value] || null
})

const participantCount = computed(() => {
  const fromChannel = activeChannel.value?.contributors?.length
  return fromChannel || 0
})

function stub(action, payload) {
  console.log(`[staff-messages stub] ${action}`, payload ?? '')
}

function onSelect(id) {
  selectThread(id)
  selectedId.value = id
}

function onSend(body) {
  if (!selectedId.value) return
  appendTextMessage(selectedId.value, body)
}

function onQuickAlert(label) {
  if (!selectedId.value) return
  appendQuickAlert(selectedId.value, label)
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
      Unable to load messages. Please try again.
    </div>

    <template v-else>
      <header class="staff-welcome msg-header">
        <div>
          <p class="staff-date">Staff Portal</p>
          <h1>Messaging Center</h1>
          <p>Coordinate teams across front desk, kitchen, and operations.</p>
        </div>
      </header>

      <div class="msg-shell">
        <MessageThreadList
          :threads="threads"
          :selected-id="selectedId"
          @select="onSelect"
          @archive-all="stub('archive-all-chats')"
          @add-thread="stub('add-thread')"
        />

        <MessageChatPane
          :thread="selectedThread"
          :messages="activeMessages"
          :participant-count="participantCount"
          @send="onSend"
          @quick-alert="onQuickAlert"
          @stub-call="stub('call')"
          @stub-video="stub('video')"
          @stub-info="stub('info')"
        />

        <MessageChannelDetails
          :channel="activeChannel"
          :thread-name="selectedThread?.name || ''"
          @view-all-files="stub('view-all-files')"
        />
      </div>
    </template>
  </div>
</template>
