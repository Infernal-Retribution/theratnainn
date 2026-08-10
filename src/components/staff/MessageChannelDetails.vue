<script setup>
import { computed } from 'vue'

const props = defineProps({
  channel: {
    type: Object,
    default: null,
  },
  threadName: {
    type: String,
    default: '',
  },
})

const emit = defineEmits(['view-all-files'])

const hasChannel = computed(() => Boolean(props.channel))
</script>

<template>
  <aside class="msg-channel" aria-label="Channel details">
    <div v-if="!hasChannel" class="staff-state msg-channel-empty">
      <p>Select a thread to view channel details.</p>
    </div>

    <template v-else>
      <header class="msg-channel-header">
        <h2>Channel Details</h2>
        <p v-if="threadName">{{ threadName }}</p>
      </header>

      <p class="msg-channel-desc">{{ channel.description }}</p>

      <section class="msg-channel-section" aria-label="Top contributors">
        <h3>Top Contributors</h3>
        <ul class="msg-contributors">
          <li
            v-for="person in channel.contributors"
            :key="`${person.name}-${person.role}`"
            class="msg-contributor"
          >
            <span class="msg-contributor-avatar" aria-hidden="true">
              {{ person.name.charAt(0) }}
            </span>
            <div>
              <strong>{{ person.name }}</strong>
              <span class="msg-contributor-role">{{ person.role }}</span>
            </div>
          </li>
        </ul>
      </section>

      <section class="msg-channel-section" aria-label="Shared media">
        <h3>Shared Media</h3>
        <p class="msg-media-count">{{ channel.mediaCount }} files</p>
        <div class="msg-media-placeholders" aria-hidden="true">
          <span
            v-for="n in Math.min(channel.mediaCount, 4)"
            :key="n"
            class="msg-media-tile"
          />
        </div>
        <button
          type="button"
          class="btn-outline"
          @click="emit('view-all-files')"
        >
          View All Files
        </button>
      </section>
    </template>
  </aside>
</template>
