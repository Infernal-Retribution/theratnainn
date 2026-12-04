<script setup>
import { computed, ref, watch } from 'vue'

const props = defineProps({
  thread: {
    type: Object,
    default: null,
  },
  messages: {
    type: Array,
    default: () => [],
  },
  participantCount: {
    type: Number,
    default: 0,
  },
})

const emit = defineEmits(['send', 'quick-alert', 'stub-call', 'stub-video', 'stub-info'])

const draft = ref('')

const quickAlerts = [
  'Need Assistance',
  'Guest Arrived',
  'Request Clean',
  'Security Alert',
]

watch(
  () => props.thread?.id,
  () => {
    draft.value = ''
  },
)

const hasThread = computed(() => Boolean(props.thread))

function submit() {
  const body = draft.value.trim()
  if (!body || !hasThread.value) return
  emit('send', body)
  draft.value = ''
}

function onQuick(label) {
  if (!hasThread.value) return
  emit('quick-alert', label)
}
</script>

<template>
  <section class="msg-chat" aria-label="Conversation">
    <div v-if="!hasThread" class="msg-chat-empty staff-state">
      <h2>No thread selected</h2>
      <p>Select a conversation from the thread list to view messages.</p>
    </div>

    <template v-else>
      <header class="msg-chat-header">
        <div>
          <h2>{{ thread.name }}</h2>
          <p>{{ participantCount || '—' }} participants</p>
        </div>
        <div class="msg-chat-header-actions">
          <button
            type="button"
            class="msg-icon-btn"
            aria-label="Call"
            @click="emit('stub-call')"
          >
            Call
          </button>
          <button
            type="button"
            class="msg-icon-btn"
            aria-label="Video"
            @click="emit('stub-video')"
          >
            Video
          </button>
          <button
            type="button"
            class="msg-icon-btn"
            aria-label="Channel info"
            @click="emit('stub-info')"
          >
            Info
          </button>
        </div>
      </header>

      <div class="msg-bubbles" role="log" aria-live="polite">
        <div
          v-for="(msg, idx) in messages"
          :key="`${msg.time}-${idx}-${msg.body.slice(0, 12)}`"
          class="msg-bubble"
          :class="{
            'msg-bubble--me': msg.role === 'ME',
            'msg-bubble--alert': msg.type === 'alert',
          }"
        >
          <div class="msg-bubble-meta">
            <span class="msg-bubble-author">{{ msg.author }}</span>
            <span class="msg-bubble-role">{{ msg.role }}</span>
            <span class="msg-bubble-time">{{ msg.time }}</span>
          </div>
          <p class="msg-bubble-body">{{ msg.body }}</p>
        </div>
      </div>

      <div class="msg-quick-alerts" aria-label="Quick alerts">
        <button
          v-for="label in quickAlerts"
          :key="label"
          type="button"
          class="msg-quick-btn"
          @click="onQuick(label)"
        >
          {{ label }}
        </button>
      </div>

      <form class="msg-composer" @submit.prevent="submit">
        <label class="form-label" for="msg-composer-input">Message</label>
        <div class="msg-composer-row">
          <input
            id="msg-composer-input"
            v-model="draft"
            class="form-input"
            type="text"
            placeholder="Type a message…"
            autocomplete="off"
          />
          <button type="submit" class="btn-primary" :disabled="!draft.trim()">
            Send
          </button>
        </div>
      </form>
    </template>
  </section>
</template>
