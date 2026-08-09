<script setup>
import { useRouter } from 'vue-router'

defineProps({
  modelValue: { type: Boolean, default: false },
})

const emit = defineEmits(['update:modelValue'])
const router = useRouter()

function close() {
  emit('update:modelValue', false)
}

function onBackdropClick(e) {
  if (e.target === e.currentTarget) close()
}

function backToHome() {
  close()
  router.push('/')
}
</script>

<template>
  <div
    class="modal-backdrop"
    id="success-modal"
    :class="{ open: modelValue }"
    @click="onBackdropClick"
  >
    <div class="modal" style="text-align: center; padding: 3rem 2.5rem">
      <span
        class="material-symbols-outlined"
        style="
          font-size: 3.5rem;
          color: #be8c32;
          display: block;
          margin-bottom: 1rem;
        "
        >check_circle</span
      >
      <h2
        style="
          font-family: 'Noto Serif', serif;
          font-size: 1.75rem;
          margin-bottom: 0.75rem;
        "
      >
        Reservation Received!
      </h2>
      <p style="color: #4c4546; margin-bottom: 0.5rem">
        Thank you for choosing Hotel The Ratna Inn, Dharan.
      </p>
      <p style="color: #4c4546; margin-bottom: 2rem">
        A confirmation email has been sent to your address. Our team will
        contact you within 24 hours to confirm your booking.
      </p>
      <div
        style="
          background: #f9f9f9;
          border: 1px solid #e2e2e2;
          padding: 1.25rem;
          margin-bottom: 2rem;
          text-align: left;
        "
      >
        <div
          class="label"
          style="font-size: 0.65rem; color: #535353; margin-bottom: 0.5rem"
        >
          For queries, contact us:
        </div>
        <p style="font-size: 0.9rem; font-weight: 600">025-528397</p>
        <p style="font-size: 0.875rem; color: #4c4546">
          stay@theratnainn.com.np
        </p>
      </div>
      <button class="btn-primary" style="width: 100%" @click="backToHome">
        Back to Home
      </button>
    </div>
  </div>
</template>
