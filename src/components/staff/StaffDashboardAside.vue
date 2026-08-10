<script setup>
defineProps({
  meeting: {
    type: Object,
    required: true,
  },
  weather: {
    type: Object,
    required: true,
  },
})
</script>

<template>
  <aside class="staff-aside">
    <div class="staff-aside-card staff-aside-card--meeting">
      <div class="staff-aside-label">Staff Meeting</div>
      <h3>{{ meeting.title }}</h3>
      <p>{{ meeting.time }} in {{ meeting.place }}</p>
    </div>

    <div class="staff-aside-card">
      <div class="staff-aside-label">Weather Forecast</div>
      <p class="staff-weather-temp">{{ weather.tempC }}°C</p>
      <p>{{ weather.note }}</p>
    </div>
  </aside>
</template>
