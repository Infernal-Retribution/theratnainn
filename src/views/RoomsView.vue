<script setup>
import { ref, computed } from 'vue'
import { useRouter } from 'vue-router'
import { roomData } from '../data/rooms.js'
import RoomModal from '../components/RoomModal.vue'

const router = useRouter()

const modalOpen = ref(false)
const selectedRoom = ref(null)

function openRoomModal(key) {
  const room = roomData[key]
  if (!room) return
  selectedRoom.value = room
  modalOpen.value = true
}

const estRoom = ref('4500')
const estNights = ref(1)
const estGuests = ref('1 Adult')

const estimatedTotal = computed(() => {
  const pricePerNight = parseInt(estRoom.value || 4500)
  const nights = parseInt(estNights.value || 1)
  const total = pricePerNight * (nights < 1 ? 1 : nights)
  const formatted = new Intl.NumberFormat('ne-NP').format(total)
  return 'रू ' + formatted
})

function bookNow(e) {
  e?.stopPropagation()
  router.push('/booking')
}
</script>

<template>
  <div>
    <!-- Hero -->
    <div class="hero" style="height: 480px">
      <img
        src="https://lh3.googleusercontent.com/aida-public/AB6AXuDLHzVnDVnR3XyChO5_x8ivExXKUdl2keM2jPtXomE74rt5VaNRxEeReR3gFxw6OwNhiAF4XE-VgocQ1WF4C3vxWGAHOvqpp2hRXXoKUQT1IVZKQzLU3sr-Z9XjJ0-FpyEeiwReI9AimS7sK7f0x9q8ivVhDRZx7scaXduKkvihTbrtjFmdlb0jgCMp8HY73z1OoDKBojc7_OU1A0zV-e3zsjNs46xrEnJVKHax9yqNPLmMfelr3TOj2-ZPxMargZ2Q8MzTqZwpFnc"
        alt="Rooms hero"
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
          >Refined Comfort</span
        >
        <h1
          style="
            font-family: 'Noto Serif', serif;
            font-size: clamp(2.5rem, 5vw, 4rem);
            font-weight: 400;
            margin-bottom: 0.75rem;
          "
        >
          Our Accommodations
        </h1>
        <p style="font-size: 1.05rem; color: rgba(255, 255, 255, 0.85)">
          17 meticulously designed rooms blending professional efficiency with
          boutique warmth.
        </p>
      </div>
    </div>

    <div class="section">
      <div class="container">
        <div
          style="
            display: flex;
            justify-content: space-between;
            align-items: flex-end;
            border-left: 4px solid #be8c32;
            padding-left: 2rem;
            margin-bottom: 3.5rem;
          "
        >
          <div>
            <h2
              style="
                font-family: 'Noto Serif', serif;
                font-size: clamp(1.8rem, 3vw, 2.75rem);
                font-weight: 400;
              "
            >
              The Sanctuary Collection
            </h2>
            <p style="color: #4c4546; margin-top: 0.5rem; max-width: 520px">
              Discover our collection of 17 rooms, each tailored to provide an
              unparalleled stay for business and leisure travelers alike.
            </p>
          </div>
          <div style="text-align: right; flex-shrink: 0; margin-left: 2rem">
            <div
              style="
                font-family: 'Noto Serif', serif;
                font-size: 3rem;
                color: #be8c32;
                line-height: 1;
              "
            >
              17
            </div>
            <div class="label" style="color: #535353">Total Rooms</div>
          </div>
        </div>

        <!-- Room Grid -->
        <div
          style="
            display: grid;
            grid-template-columns: 2fr 1fr;
            gap: 1rem;
            margin-bottom: 1rem;
          "
        >
          <!-- Deluxe King - Large -->
          <div
            class="room-card"
            style="height: 440px"
            @click="openRoomModal('deluxe')"
          >
            <img
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuB5tz3rznKgDO2ffTXNbAhGVoundwGFdBOcQ9uhfXtk8PefzzqIVfSQX2SbpspMnxyh7w7hqdHancYrFlA15g3RiSTHUcs3FekzkN5yAoP_te0BXkeR-uP6kXaqM3wm7QuSj_dDISgCe_IXpLaZ1KF3x392IlUXw-WHKlv1MDq4Ms3BbqTUn1gRGGT4Z581IZJyyen9h5fwnVgBJ7WA_rAlmd8AfFgAp0db0UjPHMB-e8Gyg8LaTe6OYLfpKXcyXSMjLoEk-0mfiaI"
              alt="Deluxe King"
            />
            <div class="room-card-overlay"></div>
            <div class="room-card-info">
              <span class="tag tag-gold" style="margin-bottom: 0.75rem"
                >Most Popular</span
              >
              <h3
                style="
                  font-family: 'Noto Serif', serif;
                  font-size: 1.75rem;
                  margin-bottom: 0.35rem;
                "
              >
                Deluxe King Room
              </h3>
              <p
                style="
                  color: rgba(255, 255, 255, 0.78);
                  margin-bottom: 1rem;
                  font-size: 0.9rem;
                "
              >
                Spacious king bed with city views and premium amenities.
              </p>
              <div
                style="
                  display: flex;
                  justify-content: space-between;
                  align-items: center;
                "
              >
                <div>
                  <span
                    style="
                      font-size: 0.65rem;
                      letter-spacing: 0.1em;
                      text-transform: uppercase;
                      color: rgba(255, 255, 255, 0.6);
                    "
                    >From</span
                  >
                  <div
                    style="
                      font-family: 'Noto Serif', serif;
                      font-size: 1.5rem;
                    "
                  >
                    रू 4,500<span
                      style="
                        font-size: 0.75rem;
                        font-family: 'Be Vietnam Pro', sans-serif;
                        color: rgba(255, 255, 255, 0.6);
                      "
                      >/night</span
                    >
                  </div>
                </div>
                <button
                  class="btn-gold"
                  style="font-size: 0.7rem; padding: 0.65rem 1.25rem"
                  @click="bookNow"
                >
                  Book Now
                </button>
              </div>
            </div>
          </div>

          <!-- Twin Room -->
          <div
            class="room-card"
            style="height: 440px"
            @click="openRoomModal('twin')"
          >
            <img
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuCIi9PreH1zDa1UcfT_xH2OAxfZnC3T2WeL6mU_slFj_9hV7oRTgbJj1QXWXOyDc8lP51oCLg8lsts23yuBDbEr9b7a5UlALG2TDUKubZUUWSFz_-MYO15Sh4dqHyC2k3ABHC6vxaA-jV9nBs0CC5LixKvXT0HVehei0EOGqlzveteZaFLfgmbDxH1kx8PLjpBWYdARFhH22qqYL5gZVp6hCMVC3ccxLa5Naz0wsRoqvRIZAaNS00Ge8wj03UqQsNl1dqNiA9oda_w"
              alt="Twin Room"
            />
            <div class="room-card-overlay"></div>
            <div class="room-card-info">
              <h3
                style="
                  font-family: 'Noto Serif', serif;
                  font-size: 1.5rem;
                  margin-bottom: 0.25rem;
                "
              >
                Luxury Twin
              </h3>
              <p
                style="
                  color: rgba(255, 255, 255, 0.75);
                  margin-bottom: 0.75rem;
                  font-size: 0.85rem;
                "
              >
                Perfect for colleagues or friends.
              </p>
              <div
                style="font-family: 'Noto Serif', serif; font-size: 1.25rem"
              >
                रू 3,800<span
                  style="
                    font-size: 0.7rem;
                    font-family: 'Be Vietnam Pro', sans-serif;
                    color: rgba(255, 255, 255, 0.6);
                  "
                  >/night</span
                >
              </div>
            </div>
          </div>
        </div>

        <div style="display: grid; grid-template-columns: 1fr 2fr; gap: 1rem">
          <!-- Studio -->
          <div
            class="room-card"
            style="height: 340px"
            @click="openRoomModal('studio')"
          >
            <img
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuAJeCPlcBd7XmjnOZJ0Vhmb13j3CJfkq09sB2W_Ud48FVUg4eTIvU2_m-vMX-ODJU551u8bquJ8EUx5EFgS8M6DLW-12AvaLjm1WtYqFOlFw8G9tI6J2sjoV38JcSvVMbzfFVsTN847HRctwWL_FHJ5yVRcg54XZaHYblxfFjLwXlkGwFa_EDl3C7RYK2RsfyP-MdkTew7i3D2NXHTbW83dLr1Uvotwla_KxLj2WTpluLOplmZ394-590-1l6nf4uLpUIBKaAHoERM"
              alt="Studio"
            />
            <div class="room-card-overlay"></div>
            <div class="room-card-info">
              <h3
                style="
                  font-family: 'Noto Serif', serif;
                  font-size: 1.4rem;
                  margin-bottom: 0.25rem;
                "
              >
                Boutique Studio
              </h3>
              <span
                style="
                  color: #be8c32;
                  font-size: 0.7rem;
                  letter-spacing: 0.1em;
                  text-transform: uppercase;
                "
                >Cozy &amp; Quiet</span
              >
              <div
                style="
                  margin-top: 0.5rem;
                  font-family: 'Noto Serif', serif;
                  font-size: 1.1rem;
                "
              >
                रू 3,200<span
                  style="
                    font-size: 0.7rem;
                    font-family: 'Be Vietnam Pro', sans-serif;
                    color: rgba(255, 255, 255, 0.6);
                  "
                  >/night</span
                >
              </div>
            </div>
          </div>

          <!-- Royal Suite -->
          <div
            class="room-card"
            style="height: 340px"
            @click="openRoomModal('suite')"
          >
            <img
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuB7KWx9kWnrL7DGksgzdnVRyz_ZeHkbzQ_NYzRsx4arjTNXIezpOPF2VINy-YTfllLUG2k6Lr-uWItG24c1u6qj-mScVRT0RoO0SIAHqzlG38JcyEffoM9vnsn2UZggPAS3cySZy0284YXgrBa_1aVDkpQxcVNDK3wdeEYKX1TDwYOZsQtbO76ryFs3lhVrLwmkV6O3C_fBEcHufooENfbK3z4wdOz46-UebPuX7jrGgVQnz3RUqbyV7IZQ2v7qONvbrD6U2IlZLq4"
              alt="Royal Suite"
            />
            <div class="room-card-overlay"></div>
            <div class="room-card-info">
              <span
                class="tag"
                style="background: #be8c32; margin-bottom: 0.75rem"
                >Premium</span
              >
              <h3
                style="
                  font-family: 'Noto Serif', serif;
                  font-size: 1.75rem;
                  margin-bottom: 0.35rem;
                "
              >
                The Royal Suite
              </h3>
              <p
                style="
                  color: rgba(255, 255, 255, 0.78);
                  margin-bottom: 0.75rem;
                  font-size: 0.9rem;
                "
              >
                Our most prestigious accommodation with panoramic views of
                Dharan.
              </p>
              <div
                style="
                  display: flex;
                  justify-content: space-between;
                  align-items: center;
                "
              >
                <div
                  style="font-family: 'Noto Serif', serif; font-size: 1.5rem"
                >
                  रू 8,500<span
                    style="
                      font-size: 0.7rem;
                      font-family: 'Be Vietnam Pro', sans-serif;
                      color: rgba(255, 255, 255, 0.6);
                    "
                    >/night</span
                  >
                </div>
                <div style="display: flex; gap: 0.75rem">
                  <span
                    class="material-symbols-outlined"
                    title="Luxury Bath"
                    style="color: rgba(255, 255, 255, 0.8)"
                    >bathtub</span
                  >
                  <span
                    class="material-symbols-outlined"
                    title="Balcony"
                    style="color: rgba(255, 255, 255, 0.8)"
                    >balcony</span
                  >
                  <span
                    class="material-symbols-outlined"
                    title="Mini Bar"
                    style="color: rgba(255, 255, 255, 0.8)"
                    >wine_bar</span
                  >
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- Amenities -->
    <div style="background: #fff; padding: 80px 2rem">
      <div class="container">
        <div style="text-align: center; margin-bottom: 3.5rem">
          <h2
            style="
              font-family: 'Noto Serif', serif;
              font-size: 2.25rem;
              font-weight: 400;
              margin-bottom: 0.5rem;
            "
          >
            Uncompromising Standards
          </h2>
          <p style="color: #4c4546">Included in all 17 rooms</p>
        </div>
        <div class="grid-4">
          <div class="amenity-icon">
            <span
              class="material-symbols-outlined"
              style="font-size: 2.5rem; color: #be8c32"
              >restaurant</span
            >
            <div
              style="
                font-size: 0.7rem;
                letter-spacing: 0.1em;
                text-transform: uppercase;
                font-weight: 700;
              "
            >
              24/7 Dining
            </div>
            <p style="font-size: 0.85rem; color: #4c4546; text-align: center">
              In-room gourmet service anytime
            </p>
          </div>
          <div class="amenity-icon">
            <span
              class="material-symbols-outlined"
              style="font-size: 2.5rem; color: #be8c32"
              >wifi</span
            >
            <div
              style="
                font-size: 0.7rem;
                letter-spacing: 0.1em;
                text-transform: uppercase;
                font-weight: 700;
              "
            >
              Gigabit Wi-Fi
            </div>
            <p style="font-size: 0.85rem; color: #4c4546; text-align: center">
              Seamless connectivity for work
            </p>
          </div>
          <div class="amenity-icon">
            <span
              class="material-symbols-outlined"
              style="font-size: 2.5rem; color: #be8c32"
              >security</span
            >
            <div
              style="
                font-size: 0.7rem;
                letter-spacing: 0.1em;
                text-transform: uppercase;
                font-weight: 700;
              "
            >
              Secure Stay
            </div>
            <p style="font-size: 0.85rem; color: #4c4546; text-align: center">
              Electronic safes &amp; 24hr security
            </p>
          </div>
          <div class="amenity-icon">
            <span
              class="material-symbols-outlined"
              style="font-size: 2.5rem; color: #be8c32"
              >ac_unit</span
            >
            <div
              style="
                font-size: 0.7rem;
                letter-spacing: 0.1em;
                text-transform: uppercase;
                font-weight: 700;
              "
            >
              Climate Control
            </div>
            <p style="font-size: 0.85rem; color: #4c4546; text-align: center">
              Individual A/C in every room
            </p>
          </div>
        </div>
      </div>
    </div>

    <!-- Price Estimator -->
    <div class="section" style="background: #f9f9f9">
      <div class="container">
        <div
          style="
            display: grid;
            grid-template-columns: 1fr 1fr;
            gap: 5rem;
            align-items: start;
          "
        >
          <div>
            <h2
              style="
                font-family: 'Noto Serif', serif;
                font-size: 2.25rem;
                font-weight: 400;
                margin-bottom: 1rem;
              "
            >
              Plan Your Stay
            </h2>
            <div class="gold-line"></div>
            <p style="color: #4c4546; line-height: 1.7; margin-bottom: 2rem">
              Use our estimator to preview your stay costs. All rates are in
              Nepali Rupee and include taxes and service fees.
            </p>
            <div style="display: flex; flex-direction: column; gap: 1.25rem">
              <div style="display: flex; gap: 1rem; align-items: flex-start">
                <span
                  style="
                    color: #be8c32;
                    font-weight: 700;
                    font-size: 1.1rem;
                    flex-shrink: 0;
                  "
                  >01</span
                >
                <div>
                  <h4
                    style="
                      font-size: 0.8rem;
                      letter-spacing: 0.08em;
                      text-transform: uppercase;
                      font-weight: 700;
                      margin-bottom: 0.2rem;
                    "
                  >
                    Select Room Type
                  </h4>
                  <p style="color: #4c4546; font-size: 0.9rem">
                    Choose the space that fits your journey.
                  </p>
                </div>
              </div>
              <div style="display: flex; gap: 1rem; align-items: flex-start">
                <span
                  style="
                    color: #be8c32;
                    font-weight: 700;
                    font-size: 1.1rem;
                    flex-shrink: 0;
                  "
                  >02</span
                >
                <div>
                  <h4
                    style="
                      font-size: 0.8rem;
                      letter-spacing: 0.08em;
                      text-transform: uppercase;
                      font-weight: 700;
                      margin-bottom: 0.2rem;
                    "
                  >
                    Define Duration
                  </h4>
                  <p style="color: #4c4546; font-size: 0.9rem">
                    Select number of nights.
                  </p>
                </div>
              </div>
              <div style="display: flex; gap: 1rem; align-items: flex-start">
                <span
                  style="
                    color: #be8c32;
                    font-weight: 700;
                    font-size: 1.1rem;
                    flex-shrink: 0;
                  "
                  >03</span
                >
                <div>
                  <h4
                    style="
                      font-size: 0.8rem;
                      letter-spacing: 0.08em;
                      text-transform: uppercase;
                      font-weight: 700;
                      margin-bottom: 0.2rem;
                    "
                  >
                    Get Your Quote
                  </h4>
                  <p style="color: #4c4546; font-size: 0.9rem">
                    Transparent estimate, no hidden fees.
                  </p>
                </div>
              </div>
            </div>
          </div>
          <div
            style="
              background: #fff;
              padding: 2.5rem;
              border: 1px solid #e2e2e2;
            "
          >
            <div class="form-field" style="margin-bottom: 1.5rem">
              <label class="form-label">Room Category</label>
              <select v-model="estRoom" class="form-input" id="est-room">
                <option value="4500">
                  Deluxe King Room — रू 4,500/night
                </option>
                <option value="3800">
                  Luxury Twin Room — रू 3,800/night
                </option>
                <option value="3200">Boutique Studio — रू 3,200/night</option>
                <option value="8500">The Royal Suite — रू 8,500/night</option>
              </select>
            </div>
            <div
              style="
                display: grid;
                grid-template-columns: 1fr 1fr;
                gap: 1.5rem;
                margin-bottom: 1.5rem;
              "
            >
              <div class="form-field">
                <label class="form-label">Nights</label>
                <input
                  v-model.number="estNights"
                  class="form-input"
                  type="number"
                  id="est-nights"
                  min="1"
                />
              </div>
              <div class="form-field">
                <label class="form-label">Guests</label>
                <select v-model="estGuests" class="form-input" id="est-guests">
                  <option>1 Adult</option>
                  <option>2 Adults</option>
                  <option>2 Adults, 1 Child</option>
                </select>
              </div>
            </div>
            <div
              style="
                border-top: 1px solid #e2e2e2;
                padding-top: 1.5rem;
                display: flex;
                justify-content: space-between;
                align-items: center;
              "
            >
              <div>
                <div
                  class="label"
                  style="color: #535353; margin-bottom: 0.25rem"
                >
                  Estimated Total
                </div>
                <div class="price-display" id="est-total">
                  {{ estimatedTotal }}
                </div>
                <p
                  style="
                    font-size: 0.75rem;
                    color: #4c4546;
                    margin-top: 0.25rem;
                  "
                >
                  *Inclusive of taxes and service fees
                </p>
              </div>
              <button
                class="btn-primary"
                style="padding: 1rem 1.5rem"
                @click="router.push('/booking')"
              >
                Book Now
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>

    <RoomModal v-model="modalOpen" :room="selectedRoom" />
  </div>
</template>
