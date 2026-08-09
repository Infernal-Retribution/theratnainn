<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import RoomCard from '../components/RoomCard.vue'

const router = useRouter()

const checkinDate = ref('')
const checkoutDate = ref('')
const guests = ref('1 Adult')
const roomType = ref('Any')

const newsletterEmail = ref('')
const subscribed = ref(false)
const toastVisible = ref(false)
const toastMsg = ref('')
let toastTimer = null

function showToast(msg) {
  toastMsg.value = msg
  toastVisible.value = true
  clearTimeout(toastTimer)
  toastTimer = setTimeout(() => {
    toastVisible.value = false
  }, 3500)
}

function subscribeEmail() {
  subscribed.value = true
  showToast("Thank you! You've been subscribed.")
}

const bentoCards = [
  {
    image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuDJcO27Ac7EvEeE2xpoXTdLoYd2GmZ1mnXGtVYbn4pF2AnN9Ixpq3kRcZmk_dRxvGQbgwSWb8LWSYxK9lPyEf95Lt3mI0d2fWnE-u7jgwQg-M-JaZ9-7RKD_nwL3kOPOvmaNbyAy9eNOAgrNfIAbSp1_BSLx57SfD3uie58gxF2RNjxe5ptSeaW23i-4tJNop-c0XwHIKlm4UzlN2bR_MppOnhUHIiQzqCLN2G9mFBkyqxKxQjSuyl_KNWjm3jYgi67JkExa3SlI48',
    title: 'Seminar Hall',
    subtitle: 'State-of-the-art facilities',
    route: '/seminar',
  },
  {
    image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuDqJdwpWLQuKivhGJjqui2LxDv5N0geDLeEsDyboxUCNkYo43TIr0YnFJSGUZ37K6fUJVXIqU-s1lD9XDpXdX7AYIPx5eRQwgo7Ys6l0djglfgHmzQm_XOA-0FIgV5dqf1d2LokNDNM1CArlaXzZwUvgYQkwlnWKJYHTqKADzpgDmwQ_ozfyBRE1c-mXiHnO_rDgRvj404hM2Q60e5vUORiR4PG5k42r5QDGavd0xNvLYtNms5LRkB_swHe98unj28h1RJuoszr3Ck',
    title: 'Luxury Rooms',
    subtitle: 'Unmatched comfort',
    route: '/rooms',
  },
  {
    image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuDGXWDPwwxtH4ugHy-272l95AgCdSPaKiBsQm_5VcfOxV7s0Bp1QIlCG2edibMJyFis-XtFn96dMD0kFkWQl_tqWofIDb_7mLZEJbWPiM1rE3HkJSZ-z2t-_TeXN8bvc5FTs_kQ-EwshIqwu4f5JhF4RACSU-aIg8ymBCOVta1JoWVxSVY7VFh5zAo6h8T4yT_fd9HHIldHFEC3MBZjLYcLsdVGaWxr_v-D1wzypCZdEWjW5jtwBLiNLDpz9t5VBrKq8nJI8ROvdr8',
    title: 'Restaurant',
    subtitle: 'Culinary mastery',
    route: '/dining',
  },
]
</script>

<template>
  <div>
    <!-- Hero -->
    <div class="hero" style="height: 90vh">
      <img
        src="https://lh3.googleusercontent.com/aida-public/AB6AXuBnWk9E_3nvXY7MRxJSxWpSG2kJrNCvY_kOzg_NW2evIysvde2VHHhdGGuMVjVyL0zps0adDzp3wVH053FX2pkVeKafhSZZroWNtSToiDH2pCBgKxmslm7BCAVgoRgsIypoJH5LYDr0Shy449ZBAXwcHLLtdMQBGhAr63ADKprHJWUPMtdESIk6XEPhB8Rq6Fn-E7P-pLcXkIXrSsHotWgsvO6sjfip_gxOKK3BQEIv_kcu-2XPrE9kiIqC0tRQ6j_dvx05sH-E3ZU"
        alt="Hotel exterior"
      />
      <div class="hero-overlay"></div>
      <div class="hero-content container" style="padding: 0 2rem; width: 100%">
        <div style="max-width: 600px">
          <span
            class="label"
            style="
              color: #be8c32;
              letter-spacing: 0.25em;
              display: block;
              margin-bottom: 1rem;
            "
            >Welcome to Excellence</span
          >
          <h1
            style="
              font-family: 'Noto Serif', serif;
              font-size: clamp(2.5rem, 5vw, 4.5rem);
              line-height: 1.1;
              font-weight: 400;
              margin-bottom: 1.25rem;
            "
          >
            A Sanctuary of<br />Quiet Luxury
          </h1>
          <p
            style="
              font-size: 1.1rem;
              line-height: 1.7;
              color: rgba(255, 255, 255, 0.88);
              margin-bottom: 2rem;
              max-width: 480px;
            "
          >
            Experience the perfect blend of professional efficiency and boutique
            warmth in the heart of Dharan.
          </p>
          <div style="display: flex; gap: 1rem; flex-wrap: wrap">
            <button
              class="btn-primary"
              style="padding: 1rem 2rem; font-size: 0.75rem"
              @click="router.push('/rooms')"
            >
              Explore Rooms
            </button>
            <button
              class="btn-outline"
              style="
                padding: 1rem 2rem;
                font-size: 0.75rem;
                border-color: #fff;
                color: #fff;
              "
              @click="router.push('/about')"
            >
              Our Story
            </button>
          </div>
        </div>
      </div>
    </div>

    <!-- Quick Booking Bar -->
    <div style="background: #000; color: #fff; padding: 1.5rem 2rem">
      <div
        class="container"
        style="display: flex; align-items: center; gap: 1.5rem; flex-wrap: wrap"
      >
        <div style="flex: 1; min-width: 140px">
          <div
            class="label"
            style="color: #be8c32; font-size: 0.6rem; margin-bottom: 0.3rem"
          >
            Check-In
          </div>
          <input
            v-model="checkinDate"
            type="date"
            id="quick-checkin"
            style="
              background: transparent;
              border: none;
              border-bottom: 1px solid #535353;
              color: #fff;
              padding: 0.3rem 0;
              font-family: 'Be Vietnam Pro', sans-serif;
              font-size: 0.9rem;
              width: 100%;
              outline: none;
            "
          />
        </div>
        <div style="flex: 1; min-width: 140px">
          <div
            class="label"
            style="color: #be8c32; font-size: 0.6rem; margin-bottom: 0.3rem"
          >
            Check-Out
          </div>
          <input
            v-model="checkoutDate"
            type="date"
            id="quick-checkout"
            style="
              background: transparent;
              border: none;
              border-bottom: 1px solid #535353;
              color: #fff;
              padding: 0.3rem 0;
              font-family: 'Be Vietnam Pro', sans-serif;
              font-size: 0.9rem;
              width: 100%;
              outline: none;
            "
          />
        </div>
        <div style="flex: 1; min-width: 120px">
          <div
            class="label"
            style="color: #be8c32; font-size: 0.6rem; margin-bottom: 0.3rem"
          >
            Guests
          </div>
          <select
            v-model="guests"
            style="
              background: transparent;
              border: none;
              border-bottom: 1px solid #535353;
              color: #fff;
              padding: 0.3rem 0;
              font-family: 'Be Vietnam Pro', sans-serif;
              font-size: 0.9rem;
              width: 100%;
              outline: none;
              appearance: none;
            "
          >
            <option style="color: #000">1 Adult</option>
            <option style="color: #000">2 Adults</option>
            <option style="color: #000">2 Adults, 1 Child</option>
          </select>
        </div>
        <div style="flex: 1; min-width: 120px">
          <div
            class="label"
            style="color: #be8c32; font-size: 0.6rem; margin-bottom: 0.3rem"
          >
            Room Type
          </div>
          <select
            v-model="roomType"
            style="
              background: transparent;
              border: none;
              border-bottom: 1px solid #535353;
              color: #fff;
              padding: 0.3rem 0;
              font-family: 'Be Vietnam Pro', sans-serif;
              font-size: 0.9rem;
              width: 100%;
              outline: none;
              appearance: none;
            "
          >
            <option style="color: #000">Any</option>
            <option style="color: #000">Standard</option>
            <option style="color: #000">Deluxe</option>
            <option style="color: #000">Suite</option>
          </select>
        </div>
        <button
          class="btn-gold"
          style="padding: 0.9rem 2rem; flex-shrink: 0"
          @click="router.push('/booking')"
        >
          Check Availability
        </button>
      </div>
    </div>

    <!-- Value Proposition -->
    <div class="section">
      <div class="container">
        <div
          style="
            display: grid;
            grid-template-columns: 1fr 1fr;
            gap: 4rem;
            align-items: center;
            margin-bottom: 4rem;
          "
        >
          <div>
            <span
              class="label"
              style="color: #be8c32; margin-bottom: 0.5rem; display: block"
              >Our Promise</span
            >
            <h2
              style="
                font-family: 'Noto Serif', serif;
                font-size: clamp(2rem, 3.5vw, 3rem);
                font-weight: 400;
                line-height: 1.2;
                margin-bottom: 1rem;
              "
            >
              Refined Spaces for Every Occasion
            </h2>
            <div class="gold-line"></div>
            <p style="color: #4c4546; line-height: 1.7; font-size: 1.05rem">
              From high-stakes corporate meetings to intimate culinary
              experiences, we provide the canvas for your most significant
              moments in Dharan.
            </p>
          </div>
          <div
            style="
              background: #eeeeee;
              padding: 2.5rem;
              border-left: 4px solid #be8c32;
            "
          >
            <span
              class="material-symbols-outlined"
              style="
                font-size: 3rem;
                color: #be8c32;
                margin-bottom: 1rem;
                display: block;
              "
              >workspace_premium</span
            >
            <h3
              style="
                font-family: 'Noto Serif', serif;
                font-size: 1.5rem;
                margin-bottom: 0.75rem;
              "
            >
              Dharan's Premier Stay
            </h3>
            <p style="color: #4c4546; line-height: 1.6">
              Recognized as the leading boutique hotel for corporate and leisure
              travelers visiting Dharan and Eastern Nepal.
            </p>
          </div>
        </div>

        <!-- Bento Grid -->
        <div
          style="
            display: grid;
            grid-template-columns: repeat(3, 1fr);
            gap: 1rem;
          "
        >
          <RoomCard
            v-for="card in bentoCards"
            :key="card.route"
            :image="card.image"
            :title="card.title"
            :subtitle="card.subtitle"
            :route="card.route"
          />
        </div>
      </div>
    </div>

    <!-- Services Section -->
    <div style="background: #fff; padding: 80px 2rem">
      <div
        class="container"
        style="
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 5rem;
          align-items: center;
        "
      >
        <div>
          <img
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuCPAaf7ySXTMAhAEKsWY_9Ig8xGlyyXYCdaxsip7w74_672osAPaW4d_AUOBaV5iEQlG33J61aW1G2MjsuFs9remDxUSDRs-0nQtmrmIMvQzclAS0pvgxnsiEg7bwvvuGM_7Vwrq7C0-GbWyQPZLwWk1jZeLY0dqC1Dqba7n87R1t9FalfUMlrxiKLFJ5Cudv55BZjIsKm_4j144MYlDfyiXDMD3U75GfotTebaNFmNeYkF9lS5HQLKOGMBMD-XZIzbqGHYp1-Eq-U"
            alt="Service"
            style="width: 100%; aspect-ratio: 4/5; object-fit: cover"
          />
        </div>
        <div>
          <span
            class="label"
            style="color: #be8c32; display: block; margin-bottom: 0.75rem"
            >Our Services</span
          >
          <h2
            style="
              font-family: 'Noto Serif', serif;
              font-size: clamp(1.8rem, 3vw, 2.75rem);
              font-weight: 400;
              line-height: 1.2;
              margin-bottom: 2.5rem;
            "
          >
            Where Business<br />Meets Leisure
          </h2>
          <div style="display: flex; flex-direction: column; gap: 2rem">
            <div style="display: flex; gap: 1.25rem; align-items: flex-start">
              <span
                class="material-symbols-outlined"
                style="
                  color: #be8c32;
                  font-size: 1.75rem;
                  margin-top: 2px;
                  flex-shrink: 0;
                "
                >meeting_room</span
              >
              <div>
                <h4
                  style="
                    font-size: 0.8rem;
                    letter-spacing: 0.08em;
                    text-transform: uppercase;
                    font-weight: 700;
                    margin-bottom: 0.5rem;
                  "
                >
                  Seminar Hall &amp; Events
                </h4>
                <p style="color: #4c4546; line-height: 1.65">
                  Equipped with the latest conferencing technology and flexible
                  layouts for up to 200 guests.
                </p>
              </div>
            </div>
            <div style="display: flex; gap: 1.25rem; align-items: flex-start">
              <span
                class="material-symbols-outlined"
                style="
                  color: #be8c32;
                  font-size: 1.75rem;
                  margin-top: 2px;
                  flex-shrink: 0;
                "
                >restaurant</span
              >
              <div>
                <h4
                  style="
                    font-size: 0.8rem;
                    letter-spacing: 0.08em;
                    text-transform: uppercase;
                    font-weight: 700;
                    margin-bottom: 0.5rem;
                  "
                >
                  The Ratna Kitchen
                </h4>
                <p style="color: #4c4546; line-height: 1.65">
                  A menu celebrating local Nepali flavors alongside international
                  cuisine, open for all guests.
                </p>
              </div>
            </div>
            <div style="display: flex; gap: 1.25rem; align-items: flex-start">
              <span
                class="material-symbols-outlined"
                style="
                  color: #be8c32;
                  font-size: 1.75rem;
                  margin-top: 2px;
                  flex-shrink: 0;
                "
                >hotel</span
              >
              <div>
                <h4
                  style="
                    font-size: 0.8rem;
                    letter-spacing: 0.08em;
                    text-transform: uppercase;
                    font-weight: 700;
                    margin-bottom: 0.5rem;
                  "
                >
                  Corporate Suites
                </h4>
                <p style="color: #4c4546; line-height: 1.65">
                  Quiet, spacious rooms designed for both focus and relaxation
                  with ergonomic workspaces.
                </p>
              </div>
            </div>
          </div>
          <button
            class="btn-primary"
            style="margin-top: 2.5rem"
            @click="router.push('/rooms')"
          >
            View All Rooms
          </button>
        </div>
      </div>
    </div>

    <!-- CTA Newsletter -->
    <div style="background: #eeeeee; padding: 80px 2rem; text-align: center">
      <div class="container" style="max-width: 560px">
        <h2
          style="
            font-family: 'Noto Serif', serif;
            font-size: 2rem;
            font-weight: 400;
            margin-bottom: 0.75rem;
          "
        >
          Stay Connected
        </h2>
        <p style="color: #4c4546; margin-bottom: 2rem; line-height: 1.6">
          Subscribe to receive exclusive offers and updates from Hotel The Ratna
          Inn.
        </p>
        <div style="display: flex; gap: 0">
          <input
            v-model="newsletterEmail"
            class="form-input"
            type="email"
            placeholder="Your email address"
            style="
              flex: 1;
              border: none;
              border-bottom: 2px solid #535353;
              padding: 0.9rem 1rem;
              background: #fff;
            "
          />
          <button
            class="btn-primary"
            style="flex-shrink: 0"
            @click="subscribeEmail"
          >
            Subscribe
          </button>
        </div>
        <p
          v-if="subscribed"
          style="color: #be8c32; margin-top: 1rem; font-size: 0.875rem"
        >
          You're on the list — thank you for subscribing.
        </p>
      </div>
    </div>

    <div class="toast" :class="{ show: toastVisible }">
      <span
        class="material-symbols-outlined"
        style="font-size: 1.25rem; color: #be8c32"
        >check_circle</span
      >
      <span>{{ toastMsg }}</span>
    </div>
  </div>
</template>
