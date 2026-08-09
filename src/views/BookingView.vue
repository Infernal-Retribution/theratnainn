<script setup>
import { ref, reactive, computed } from 'vue'
import SuccessModal from '../components/SuccessModal.vue'

const currentStep = ref(1)
const selectedPayment = ref('fonepay')
const successOpen = ref(false)

const bookingForm = reactive({
  name: '',
  email: '',
  phone: '',
  nationality: '',
  idType: 'Citizenship Card',
  idNumber: '',
  checkin: '',
  checkout: '',
  roomType: '4500',
  adults: 1,
  children: 0,
  requests: '',
})

const roomOptions = [
  { value: '4500', label: 'Deluxe King — रू 4,500' },
  { value: '3800', label: 'Luxury Twin — रू 3,800' },
  { value: '3200', label: 'Boutique Studio — रू 3,200' },
  { value: '8500', label: 'Royal Suite — रू 8,500' },
]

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

function setStep(n) {
  currentStep.value = n
  if (n === 3) selectedPayment.value = 'fonepay'
}

function selectPayment(method) {
  selectedPayment.value = method
}

function tabStyle(n) {
  const active = currentStep.value === n
  return {
    padding: '0.75rem 1.5rem',
    fontSize: '0.72rem',
    letterSpacing: '0.08em',
    textTransform: 'uppercase',
    fontWeight: '700',
    cursor: 'pointer',
    borderBottom: `2px solid ${active ? '#000' : 'transparent'}`,
    marginBottom: '-2px',
    color: active ? '#000' : '#535353',
  }
}

const selectedRoomOption = computed(() => {
  return (
    roomOptions.find((o) => o.value === bookingForm.roomType) || roomOptions[0]
  )
})

const sumRoom = computed(() => {
  return selectedRoomOption.value.label.split('—')[0].trim() || 'Deluxe King'
})

const sumCheckin = computed(() => {
  if (!bookingForm.checkin) return '—'
  return new Date(bookingForm.checkin).toLocaleDateString('en-NP', {
    day: 'numeric',
    month: 'short',
  })
})

const sumCheckout = computed(() => {
  if (!bookingForm.checkout) return '—'
  return new Date(bookingForm.checkout).toLocaleDateString('en-NP', {
    day: 'numeric',
    month: 'short',
  })
})

const nights = computed(() => {
  if (!bookingForm.checkin || !bookingForm.checkout) return 0
  return Math.max(
    0,
    Math.round(
      (new Date(bookingForm.checkout) - new Date(bookingForm.checkin)) /
        86400000,
    ),
  )
})

const sumNights = computed(() => {
  const n = nights.value
  return n > 0 ? n + ' night' + (n > 1 ? 's' : '') : '—'
})

const sumTotal = computed(() => {
  const roomPrice = parseInt(bookingForm.roomType || 4500)
  const n = nights.value
  const total =
    n > 0
      ? new Intl.NumberFormat('ne-NP').format(roomPrice * n)
      : new Intl.NumberFormat('ne-NP').format(roomPrice)
  return 'रू ' + total
})

function submitBooking() {
  const name = bookingForm.name.trim()
  const email = bookingForm.email.trim()
  const phone = bookingForm.phone.trim()
  if (!name || !email || !phone) {
    showToast('Please fill in your name, email, and phone number.')
    setStep(1)
    return
  }
  const checkin = bookingForm.checkin
  const checkout = bookingForm.checkout
  if (!checkin || !checkout) {
    showToast('Please select your check-in and check-out dates.')
    setStep(2)
    return
  }
  successOpen.value = true
}
</script>

<template>
  <div>
    <!-- Hero -->
    <div class="hero" style="height: 320px">
      <img
        src="https://lh3.googleusercontent.com/aida-public/AB6AXuAhryaKZULrfOK4hH5fp02Vhdp_X27mB-LFluswblIFTdlMKwZ5bpXqxfjszkrRbptuuFX3sewJRR1NOIkrISYDB9KRBqZ4aljKKu469Bl54TV_q6WrAHz64oSGIV78zabcN7N_e4_QG6L37Pim0vjAYedxzEW3X9gxdf-EmV4jFilxHbZMQf1gimopPm9Y3bBaMlOJPUetqQ8ZOQaJeqOJdRhuSJX7eeAHC-qS_VLguiS4Jpw3zghesTUMFSxAvHo1seUzIgxaJng"
        alt="Booking hero"
      />
      <div class="hero-overlay"></div>
      <div
        class="hero-content"
        style="text-align: center; width: 100%; padding: 0 2rem"
      >
        <h1
          style="
            font-family: 'Noto Serif', serif;
            font-size: clamp(2rem, 4vw, 3.5rem);
            font-weight: 400;
            margin-bottom: 0.5rem;
          "
        >
          Reservations
        </h1>
        <p style="color: rgba(255, 255, 255, 0.85); font-size: 1rem">
          Secure your sanctuary at Hotel The Ratna Inn, Dharan
        </p>
      </div>
    </div>

    <div class="section">
      <div
        class="container"
        style="display: grid; grid-template-columns: 7fr 5fr; gap: 4rem"
      >
        <!-- Left: Form -->
        <div>
          <h2
            style="
              font-family: 'Noto Serif', serif;
              font-size: 2rem;
              font-weight: 400;
              margin-bottom: 0.5rem;
            "
          >
            Check Availability
          </h2>
          <div class="gold-line"></div>
          <p style="color: #4c4546; margin-bottom: 2.5rem; line-height: 1.6">
            Our reservation team will confirm your booking within 24 hours and
            send a confirmation to your email.
          </p>

          <!-- Step indicator -->
          <div
            style="
              display: flex;
              gap: 0;
              margin-bottom: 2.5rem;
              border-bottom: 2px solid #e2e2e2;
            "
          >
            <div id="step-tab-1" :style="tabStyle(1)" @click="setStep(1)">
              1. Your Details
            </div>
            <div id="step-tab-2" :style="tabStyle(2)" @click="setStep(2)">
              2. Stay Details
            </div>
            <div id="step-tab-3" :style="tabStyle(3)" @click="setStep(3)">
              3. Payment
            </div>
          </div>

          <!-- Step 1: Personal Info -->
          <div v-show="currentStep === 1" id="booking-step-1">
            <div class="grid-2" style="margin-bottom: 2rem">
              <div class="form-field">
                <label class="form-label">Full Name *</label>
                <input
                  v-model="bookingForm.name"
                  class="form-input"
                  type="text"
                  id="b-name"
                  placeholder="Ram Bahadur Thapa"
                />
              </div>
              <div class="form-field">
                <label class="form-label">Email Address *</label>
                <input
                  v-model="bookingForm.email"
                  class="form-input"
                  type="email"
                  id="b-email"
                  placeholder="ram@example.com"
                />
              </div>
            </div>
            <div class="grid-2" style="margin-bottom: 2rem">
              <div class="form-field">
                <label class="form-label">Phone Number *</label>
                <input
                  v-model="bookingForm.phone"
                  class="form-input"
                  type="tel"
                  id="b-phone"
                  placeholder="+977 9800000000"
                />
              </div>
              <div class="form-field">
                <label class="form-label">Nationality</label>
                <input
                  v-model="bookingForm.nationality"
                  class="form-input"
                  type="text"
                  id="b-nationality"
                  placeholder="Nepali"
                />
              </div>
            </div>
            <div class="grid-2" style="margin-bottom: 2.5rem">
              <div class="form-field">
                <label class="form-label">ID Type</label>
                <select
                  v-model="bookingForm.idType"
                  class="form-input"
                  id="b-idtype"
                >
                  <option>Citizenship Card</option>
                  <option>Passport</option>
                  <option>Driving License</option>
                  <option>Voter ID</option>
                </select>
              </div>
              <div class="form-field">
                <label class="form-label">ID Number</label>
                <input
                  v-model="bookingForm.idNumber"
                  class="form-input"
                  type="text"
                  id="b-idnum"
                  placeholder="ID Number"
                />
              </div>
            </div>
            <button
              class="btn-primary"
              style="padding: 1rem 2.5rem"
              @click="setStep(2)"
            >
              Continue →
            </button>
          </div>

          <!-- Step 2: Stay Details -->
          <div v-show="currentStep === 2" id="booking-step-2">
            <div class="grid-3" style="margin-bottom: 2rem">
              <div class="form-field">
                <label class="form-label">Check-In *</label>
                <input
                  v-model="bookingForm.checkin"
                  class="form-input"
                  type="date"
                  id="b-checkin"
                />
              </div>
              <div class="form-field">
                <label class="form-label">Check-Out *</label>
                <input
                  v-model="bookingForm.checkout"
                  class="form-input"
                  type="date"
                  id="b-checkout"
                />
              </div>
              <div class="form-field">
                <label class="form-label">Room Type *</label>
                <select
                  v-model="bookingForm.roomType"
                  class="form-input"
                  id="b-roomtype"
                >
                  <option
                    v-for="opt in roomOptions"
                    :key="opt.value"
                    :value="opt.value"
                  >
                    {{ opt.label }}
                  </option>
                </select>
              </div>
            </div>
            <div class="grid-2" style="margin-bottom: 2rem">
              <div class="form-field">
                <label class="form-label">Adults</label>
                <input
                  v-model.number="bookingForm.adults"
                  class="form-input"
                  type="number"
                  id="b-adults"
                  min="1"
                  max="4"
                />
              </div>
              <div class="form-field">
                <label class="form-label">Children</label>
                <input
                  v-model.number="bookingForm.children"
                  class="form-input"
                  type="number"
                  id="b-children"
                  min="0"
                  max="3"
                />
              </div>
            </div>
            <div class="form-field" style="margin-bottom: 2.5rem">
              <label class="form-label">Special Requests</label>
              <textarea
                v-model="bookingForm.requests"
                class="form-input"
                id="b-requests"
                rows="3"
                placeholder="Dietary needs, late arrival, extra pillows, etc."
                style="resize: none"
              ></textarea>
            </div>
            <div style="display: flex; gap: 1rem">
              <button class="btn-outline" @click="setStep(1)">← Back</button>
              <button
                class="btn-primary"
                style="padding: 1rem 2.5rem"
                @click="setStep(3)"
              >
                Continue →
              </button>
            </div>
          </div>

          <!-- Step 3: Payment -->
          <div v-show="currentStep === 3" id="booking-step-3">
            <h3
              style="
                font-family: 'Noto Serif', serif;
                font-size: 1.4rem;
                margin-bottom: 0.5rem;
                font-weight: 400;
              "
            >
              Select Payment Method
            </h3>
            <p
              style="color: #4c4546; font-size: 0.9rem; margin-bottom: 1.5rem"
            >
              All payments are processed in Nepali Rupee (रू / NPR)
            </p>

            <div
              style="
                display: flex;
                flex-direction: column;
                gap: 0.75rem;
                margin-bottom: 2rem;
              "
            >
              <div
                class="payment-option"
                id="pay-fonepay"
                :class="{ selected: selectedPayment === 'fonepay' }"
                @click="selectPayment('fonepay')"
              >
                <div class="check" id="check-fonepay"></div>
                <div
                  style="
                    display: flex;
                    align-items: center;
                    gap: 1rem;
                    flex: 1;
                  "
                >
                  <span
                    class="material-symbols-outlined"
                    style="color: #be8c32; font-size: 1.75rem"
                    >smartphone</span
                  >
                  <div>
                    <div style="font-weight: 700; font-size: 0.9rem">
                      FonePay
                    </div>
                    <div style="font-size: 0.8rem; color: #535353">
                      Scan QR code to pay via any Nepali bank app
                    </div>
                  </div>
                  <div
                    style="
                      margin-left: auto;
                      background: #be8c32;
                      color: #fff;
                      font-size: 0.65rem;
                      padding: 0.2rem 0.6rem;
                      font-weight: 700;
                      letter-spacing: 0.08em;
                      text-transform: uppercase;
                    "
                  >
                    Recommended
                  </div>
                </div>
              </div>
              <div
                class="payment-option"
                id="pay-cash"
                :class="{ selected: selectedPayment === 'cash' }"
                @click="selectPayment('cash')"
              >
                <div class="check" id="check-cash"></div>
                <div style="display: flex; align-items: center; gap: 1rem">
                  <span
                    class="material-symbols-outlined"
                    style="color: #535353; font-size: 1.75rem"
                    >payments</span
                  >
                  <div>
                    <div style="font-weight: 700; font-size: 0.9rem">
                      Cash on Arrival
                    </div>
                    <div style="font-size: 0.8rem; color: #535353">
                      Pay in Nepali Rupee at check-in
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <!-- FonePay QR Placeholder -->
            <div
              v-show="selectedPayment === 'fonepay'"
              id="fonepay-section"
              style="
                background: #fffbf0;
                border: 1px solid #be8c32;
                padding: 1.5rem;
                margin-bottom: 2rem;
              "
            >
              <p
                style="
                  font-size: 0.8rem;
                  font-weight: 700;
                  text-transform: uppercase;
                  letter-spacing: 0.08em;
                  margin-bottom: 1rem;
                "
              >
                FonePay QR Code
              </p>
              <div style="display: flex; gap: 1.5rem; align-items: center">
                <div
                  style="
                    width: 110px;
                    height: 110px;
                    background: #f0f0f0;
                    border: 1px dashed #cfc4c5;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    flex-shrink: 0;
                  "
                >
                  <span
                    class="material-symbols-outlined"
                    style="font-size: 3rem; color: #cfc4c5"
                    >qr_code_2</span
                  >
                </div>
                <div>
                  <p
                    style="
                      font-size: 0.85rem;
                      color: #4c4546;
                      line-height: 1.6;
                      margin-bottom: 0.75rem;
                    "
                  >
                    Open your bank's mobile app → Scan QR → Enter amount →
                    Confirm payment.
                  </p>
                  <p style="font-size: 0.75rem; color: #535353">
                    A unique QR will be sent to your email after you submit.
                    Upload screenshot after payment for verification.
                  </p>
                </div>
              </div>
            </div>

            <div style="display: flex; gap: 1rem">
              <button class="btn-outline" @click="setStep(2)">← Back</button>
              <button
                class="btn-primary"
                style="padding: 1rem 2.5rem"
                @click="submitBooking"
              >
                Confirm Reservation
              </button>
            </div>
          </div>
        </div>

        <!-- Right: Summary + Map -->
        <div style="display: flex; flex-direction: column; gap: 2rem">
          <!-- Booking Summary -->
          <div
            style="background: #fff; border: 1px solid #e2e2e2; padding: 2rem"
          >
            <h3
              style="
                font-family: 'Noto Serif', serif;
                font-size: 1.25rem;
                margin-bottom: 1.25rem;
                font-weight: 400;
              "
            >
              Booking Summary
            </h3>
            <div
              style="
                display: flex;
                flex-direction: column;
                gap: 0.75rem;
                padding-bottom: 1.25rem;
                border-bottom: 1px solid #e2e2e2;
                margin-bottom: 1.25rem;
              "
            >
              <div
                style="
                  display: flex;
                  justify-content: space-between;
                  font-size: 0.875rem;
                "
              >
                <span style="color: #535353">Room</span>
                <span id="sum-room">{{ sumRoom }}</span>
              </div>
              <div
                style="
                  display: flex;
                  justify-content: space-between;
                  font-size: 0.875rem;
                "
              >
                <span style="color: #535353">Check-In</span>
                <span id="sum-checkin">{{ sumCheckin }}</span>
              </div>
              <div
                style="
                  display: flex;
                  justify-content: space-between;
                  font-size: 0.875rem;
                "
              >
                <span style="color: #535353">Check-Out</span>
                <span id="sum-checkout">{{ sumCheckout }}</span>
              </div>
              <div
                style="
                  display: flex;
                  justify-content: space-between;
                  font-size: 0.875rem;
                "
              >
                <span style="color: #535353">Nights</span>
                <span id="sum-nights">{{ sumNights }}</span>
              </div>
            </div>
            <div
              style="
                display: flex;
                justify-content: space-between;
                align-items: center;
              "
            >
              <span class="label" style="color: #535353">Estimated Total</span>
              <div
                style="font-family: 'Noto Serif', serif; font-size: 1.5rem"
                id="sum-total"
              >
                {{ sumTotal }}
              </div>
            </div>
            <p style="font-size: 0.72rem; color: #535353; margin-top: 0.5rem">
              *Final amount confirmed at check-in
            </p>
          </div>

          <!-- Contact & Map -->
          <div
            style="background: #fff; border: 1px solid #e2e2e2; padding: 2rem"
          >
            <h3
              style="
                font-family: 'Noto Serif', serif;
                font-size: 1.25rem;
                margin-bottom: 1.25rem;
                font-weight: 400;
              "
            >
              Location
            </h3>
            <div style="margin-bottom: 1.25rem; overflow: hidden">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3564.084478644558!2d87.28038457631313!3d26.808994376709852!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x39ef419860768765%3A0xffd43ba8b1a748b7!2sHotel%20The%20Ratna%20Inn!5e0!3m2!1sen!2snp!4v1714000000000!5m2!1sen!2snp"
                width="100%"
                height="200"
                style="border: 0"
                allowfullscreen=""
                loading="lazy"
                referrerpolicy="no-referrer-when-downgrade"
              ></iframe>
            </div>
            <div style="display: flex; flex-direction: column; gap: 1rem">
              <div
                style="display: flex; gap: 0.75rem; align-items: flex-start"
              >
                <span
                  class="material-symbols-outlined"
                  style="
                    color: #be8c32;
                    font-size: 1.25rem;
                    margin-top: 2px;
                    flex-shrink: 0;
                  "
                  >location_on</span
                >
                <div>
                  <div
                    class="label"
                    style="
                      font-size: 0.65rem;
                      color: #535353;
                      margin-bottom: 0.2rem;
                    "
                  >
                    Address
                  </div>
                  <p style="font-size: 0.875rem">
                    Binayak Path, Dharan 56700, Nepal
                  </p>
                </div>
              </div>
              <div
                style="display: flex; gap: 0.75rem; align-items: flex-start"
              >
                <span
                  class="material-symbols-outlined"
                  style="
                    color: #be8c32;
                    font-size: 1.25rem;
                    margin-top: 2px;
                    flex-shrink: 0;
                  "
                  >call</span
                >
                <div>
                  <div
                    class="label"
                    style="
                      font-size: 0.65rem;
                      color: #535353;
                      margin-bottom: 0.2rem;
                    "
                  >
                    Phone
                  </div>
                  <p style="font-size: 0.875rem">025-528397</p>
                </div>
              </div>
              <div
                style="display: flex; gap: 0.75rem; align-items: flex-start"
              >
                <span
                  class="material-symbols-outlined"
                  style="
                    color: #be8c32;
                    font-size: 1.25rem;
                    margin-top: 2px;
                    flex-shrink: 0;
                  "
                  >mail</span
                >
                <div>
                  <div
                    class="label"
                    style="
                      font-size: 0.65rem;
                      color: #535353;
                      margin-bottom: 0.2rem;
                    "
                  >
                    Email
                  </div>
                  <p style="font-size: 0.875rem">stay@theratnainn.com.np</p>
                </div>
              </div>
            </div>
          </div>

          <!-- Amenities Quick -->
          <div class="grid-2">
            <div
              style="
                background: #fff;
                border: 1px solid #e2e2e2;
                padding: 1.25rem;
                display: flex;
                flex-direction: column;
                gap: 0.5rem;
                align-items: flex-start;
              "
            >
              <span class="material-symbols-outlined" style="color: #be8c32"
                >wifi</span
              >
              <span class="label" style="font-size: 0.65rem">Free Wi-Fi</span>
            </div>
            <div
              style="
                background: #fff;
                border: 1px solid #e2e2e2;
                padding: 1.25rem;
                display: flex;
                flex-direction: column;
                gap: 0.5rem;
                align-items: flex-start;
              "
            >
              <span class="material-symbols-outlined" style="color: #be8c32"
                >ac_unit</span
              >
              <span class="label" style="font-size: 0.65rem"
                >Air-Conditioned</span
              >
            </div>
            <div
              style="
                background: #fff;
                border: 1px solid #e2e2e2;
                padding: 1.25rem;
                display: flex;
                flex-direction: column;
                gap: 0.5rem;
                align-items: flex-start;
              "
            >
              <span class="material-symbols-outlined" style="color: #be8c32"
                >restaurant</span
              >
              <span class="label" style="font-size: 0.65rem"
                >In-Room Dining</span
              >
            </div>
            <div
              style="
                background: #fff;
                border: 1px solid #e2e2e2;
                padding: 1.25rem;
                display: flex;
                flex-direction: column;
                gap: 0.5rem;
                align-items: flex-start;
              "
            >
              <span class="material-symbols-outlined" style="color: #be8c32"
                >local_parking</span
              >
              <span class="label" style="font-size: 0.65rem">Free Parking</span>
            </div>
          </div>
        </div>
      </div>
    </div>

    <SuccessModal v-model="successOpen" />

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
