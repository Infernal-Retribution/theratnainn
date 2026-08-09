<script setup>
import { useRouter } from 'vue-router'

const router = useRouter()
</script>

<template>
  <div>
    <div class="hero" style="height: 560px">
      <img
        src="https://lh3.googleusercontent.com/aida-public/AB6AXuBl1gpYQP5OW98Ijuba7EBuU0F0Lt9xGO0dbo84uaLJPZTX3K0J4Eo-4rDJZB8_ZauJ-VXeCqzIdnlpFsbhj6qycULC_DdtFBamRN05aW42mF273fb40bptjcLAgLmvs5vRQCDeRJfPobaQbZf7EGJ_aQwbdX8TycD2vZEKNf7g9GZjZRd3DDgOFm3uvspK3taOqlyHMTkcFqzCk_NAyfF7GuSHy3VIjMV3e8sXlMG4x6BNCXqmZktFseVd3g_Y37KFDJXYsAUvkTk"
        alt="Seminar Hall"
      />
      <div class="hero-overlay"></div>
      <div
        class="hero-content"
        style="text-align: center; width: 100%; padding: 0 2rem"
      >
        <span
          class="label"
          style="
            color: #be8c32;
            letter-spacing: 0.2em;
            display: block;
            margin-bottom: 0.75rem;
          "
          >Conferences &amp; Events</span
        >
        <h1
          style="
            font-family: 'Noto Serif', serif;
            font-size: clamp(2.5rem, 5vw, 4rem);
            font-weight: 400;
            margin-bottom: 0.75rem;
          "
        >
          Event Venues
        </h1>
        <p style="font-size: 1.05rem; color: rgba(255, 255, 255, 0.85)">
          State-of-the-art facilities for up to 200 guests in the heart of
          Dharan
        </p>
      </div>
    </div>

    <div class="section">
      <div class="container">
        <div class="grid-3" style="margin-bottom: 4rem">
          <div class="room-card" style="height: 300px">
            <img
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuDk_LP_0O-NvtNJ0rNRpSgFG1tfgCFywKYqyYBW-ZkbQhjd9xW1iZaDm3p99J7Gm_k_KsqmE3jIjwdugNoRVaqsaMfSwid16HwVCQ0623X1IZ6PvUygpETBPmecSii-MokCbl_QD9VN0tc2AxWfN0CK3MLjTk0i1rZdo2g7cSRfHskWPGW-lU1zup5_OpUqWPtpLNPXehabJgu9R0aaWFQ2FsLSFhOzF8zPsiiZHs3BEcF4wDL9hov4d7OKV1qhxQWspiwqcC3oylc"
              alt="Weddings"
            />
            <div class="room-card-overlay"></div>
            <div class="room-card-info">
              <h3
                style="font-family: 'Noto Serif', serif; font-size: 1.4rem"
              >
                Weddings
              </h3>
              <p style="color: rgba(255, 255, 255, 0.75); font-size: 0.82rem">
                Celebrations up to 200 guests
              </p>
            </div>
          </div>
          <div class="room-card" style="height: 300px">
            <img
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuBXUs1NzVRW9F32K320mIax5I5JLqEu_o4CShwkioAfQZmlgZvOly8UQzT7NE7CKHcKmNQvNKYRY34lW1jpQ0BjCUaMYH-HK0SQ-XKA4-85-topYEhzOUaxZ-NIkmdRtE9pOx7bZbLpqZT-1OEVDXrQzEUGmU5LHbSNaaiPk-9Z1cb5-EDxH4Dt3Io86_jwc45jKFt2Wt8qcE_yP6B6PkQoRSkr2LFj_Wroe0EmuaOZWtKYyks3JJQhegg1rAqovuxsaBIlNXk5UNU"
              alt="Corporate"
            />
            <div class="room-card-overlay"></div>
            <div class="room-card-info">
              <h3
                style="font-family: 'Noto Serif', serif; font-size: 1.4rem"
              >
                Corporate Meetings
              </h3>
              <p style="color: rgba(255, 255, 255, 0.75); font-size: 0.82rem">
                High-speed AV &amp; connectivity
              </p>
            </div>
          </div>
          <div class="room-card" style="height: 300px">
            <img
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuCqq_ZmVJmtKTtkBFKJiQBWemXjztidCOjvgX1kz_-N7h-KskZlxo5H8nnLYdQkrrp3hXDFeq0AIhB-7Xm1-3vVpo7Io0BTg60fhR6V0MGbqjEs690JG9is626KPW6_SiGrtiKAWRIM_6ru8F_pxUU-ZPKUaYBtPeSxvluH8JdGNajvRIZJ-Y7LAK614ZbZtH7hC9SSXgr085Pjqgj6x9D8WswVorFRYnom3qcy6fd2aGe7bHmP0vvc6NDntPFLk8ytqz2p5nZLr3g"
              alt="Social"
            />
            <div class="room-card-overlay"></div>
            <div class="room-card-info">
              <h3
                style="font-family: 'Noto Serif', serif; font-size: 1.4rem"
              >
                Social Events
              </h3>
              <p style="color: rgba(255, 255, 255, 0.75); font-size: 0.82rem">
                Mixers &amp; private gatherings
              </p>
            </div>
          </div>
        </div>

        <!-- Services -->
        <div style="text-align: center; margin-bottom: 2.5rem">
          <h2
            style="
              font-family: 'Noto Serif', serif;
              font-size: 2rem;
              font-weight: 400;
              margin-bottom: 0.5rem;
            "
          >
            Comprehensive Services
          </h2>
          <p style="color: #4c4546">
            Everything you need for a flawless event
          </p>
        </div>
        <div class="grid-3">
          <div class="value-card">
            <span
              class="material-symbols-outlined"
              style="
                font-size: 2rem;
                color: #be8c32;
                margin-bottom: 1rem;
                display: block;
              "
              >restaurant</span
            >
            <h4 class="label" style="margin-bottom: 0.5rem">Catering</h4>
            <p style="font-size: 0.875rem; color: #4c4546; line-height: 1.6">
              Full menu from Nepali daal-bhaat to international cuisine for your
              guests.
            </p>
          </div>
          <div class="value-card">
            <span
              class="material-symbols-outlined"
              style="
                font-size: 2rem;
                color: #be8c32;
                margin-bottom: 1rem;
                display: block;
              "
              >tv</span
            >
            <h4 class="label" style="margin-bottom: 0.5rem">AV &amp; Tech</h4>
            <p style="font-size: 0.875rem; color: #4c4546; line-height: 1.6">
              Projectors, microphones, PA system, high-speed fibre internet
              included.
            </p>
          </div>
          <div class="value-card">
            <span
              class="material-symbols-outlined"
              style="
                font-size: 2rem;
                color: #be8c32;
                margin-bottom: 1rem;
                display: block;
              "
              >celebration</span
            >
            <h4 class="label" style="margin-bottom: 0.5rem">Décor</h4>
            <p style="font-size: 0.875rem; color: #4c4546; line-height: 1.6">
              Customizable layouts and décor packages available upon request.
            </p>
          </div>
          <div class="value-card">
            <span
              class="material-symbols-outlined"
              style="
                font-size: 2rem;
                color: #be8c32;
                margin-bottom: 1rem;
                display: block;
              "
              >support_agent</span
            >
            <h4 class="label" style="margin-bottom: 0.5rem">
              Dedicated Concierge
            </h4>
            <p style="font-size: 0.875rem; color: #4c4546; line-height: 1.6">
              A dedicated coordinator assigned to every event.
            </p>
          </div>
          <div class="value-card">
            <span
              class="material-symbols-outlined"
              style="
                font-size: 2rem;
                color: #be8c32;
                margin-bottom: 1rem;
                display: block;
              "
              >wifi</span
            >
            <h4 class="label" style="margin-bottom: 0.5rem">Connectivity</h4>
            <p style="font-size: 0.875rem; color: #4c4546; line-height: 1.6">
              Gigabit fibre broadband throughout the venue for seamless
              presentations.
            </p>
          </div>
          <div class="value-card">
            <span
              class="material-symbols-outlined"
              style="
                font-size: 2rem;
                color: #be8c32;
                margin-bottom: 1rem;
                display: block;
              "
              >local_parking</span
            >
            <h4 class="label" style="margin-bottom: 0.5rem">
              Parking &amp; Valet
            </h4>
            <p style="font-size: 0.875rem; color: #4c4546; line-height: 1.6">
              Ample parking available for all event guests.
            </p>
          </div>
        </div>
      </div>
    </div>

    <div style="background: #000; padding: 80px 2rem; text-align: center">
      <h2
        style="
          font-family: 'Noto Serif', serif;
          font-size: 2rem;
          color: #fff;
          margin-bottom: 0.75rem;
        "
      >
        Plan Your Next Event
      </h2>
      <p style="color: rgba(255, 255, 255, 0.7); margin-bottom: 2rem">
        Contact us to check availability and get a quote
      </p>
      <div
        style="
          display: flex;
          gap: 1rem;
          justify-content: center;
          flex-wrap: wrap;
        "
      >
        <a
          href="tel:025528397"
          style="
            display: inline-block;
            background: #be8c32;
            color: #fff;
            padding: 1rem 2rem;
            font-size: 0.75rem;
            letter-spacing: 0.1em;
            text-transform: uppercase;
            font-weight: 700;
            text-decoration: none;
          "
          >Call 025-528397</a
        >
        <button
          class="btn-outline"
          style="border-color: #fff; color: #fff; padding: 1rem 2rem"
          @click="router.push('/booking')"
        >
          Enquire Online
        </button>
      </div>
    </div>
  </div>
</template>
