<script setup>
import { useRouter } from 'vue-router'

const router = useRouter()
</script>

<template>
  <div>
    <div class="hero" style="height: 520px">
      <img
        src="https://lh3.googleusercontent.com/aida-public/AB6AXuBtJ108WqY6O5SllJreKOcZTgWUGazK14JluCkvkxXRgEg2hMtYNUKY1X9Ozzul4-YHp7Hs8AQo4X4ZJyainsKzjvFt-UGeNZqNhVkWZ-JTV2P6ew04mPgLBsolXg0IZtcUGCNbIWfZ-CLuLIn9L1SEjyy2zgQqdUzYnhgzsI-LCH9NHZDYlY5S-hB4SgfT2prPaQaiUJZGZkgXozSz-3EoP7hMu9EQe4yFnm8gvPl7fjGBzDRWdnRWwEecl_kLXur-EuOVxwyMl08"
        alt="Hotel exterior"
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
          >Established in 2008</span
        >
        <h1
          style="
            font-family: 'Noto Serif', serif;
            font-size: clamp(2.5rem, 5vw, 4rem);
            font-weight: 400;
          "
        >
          Our Story
        </h1>
      </div>
    </div>

    <div class="section">
      <div
        class="container"
        style="
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 5rem;
          align-items: start;
        "
      >
        <div>
          <span
            class="label"
            style="color: #be8c32; display: block; margin-bottom: 0.75rem"
            >The Spirit of Ratna Inn</span
          >
          <h2
            style="
              font-family: 'Noto Serif', serif;
              font-size: 2.25rem;
              font-weight: 400;
              line-height: 1.2;
              margin-bottom: 1rem;
            "
          >
            A Legacy of Warm Nepali Hospitality
          </h2>
          <div class="gold-line"></div>
          <p style="color: #4c4546; line-height: 1.75; margin-bottom: 1.5rem">
            Founded in 2008 in the heart of Dharan, Hotel The Ratna Inn was
            built on a simple belief: every guest deserves to feel at home, no
            matter how far they have traveled.
          </p>
          <p style="color: #4c4546; line-height: 1.75; margin-bottom: 1.5rem">
            Nestled in Binayak Path, we have become the preferred stay for
            corporate travelers, government delegations, and leisure seekers
            exploring Eastern Nepal — a gateway to the hills and the terai.
          </p>
          <p style="color: #4c4546; line-height: 1.75">
            Our staff — many from the Dharan community itself — bring genuine
            warmth and local knowledge to every interaction, ensuring your stay
            is not just comfortable, but memorable.
          </p>
        </div>
        <div>
          <img
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuAVqFAkv2XxdOUWyjpxdS1gxwnUs4OpnKhhkpyeXU9lwLZot1Q2olBbLE-IoFqAQb865GWadc_EvVr3egQxLx6xxhrCKgjcP1Elcx8Tc4vfdeepyedn5zp6lbn9gA_dOD4quktZTlumuozFHEvxz5-j8S-28mh00IEjlIluGhGZGWaiwl_uEaMdqDL1X0hQuuh1VRISZEl6Sp0Nl7U7EITNGug3DHoAfHioQykjhNsKwk2KBkNUDPsO9NRQPRyhCuIZCoOWLrtWeks"
            alt="Hotel lobby"
            style="width: 100%; aspect-ratio: 4/5; object-fit: cover"
          />
        </div>
      </div>
    </div>

    <!-- Values -->
    <div style="background: #eeeeee; padding: 80px 2rem">
      <div class="container">
        <h2
          style="
            font-family: 'Noto Serif', serif;
            font-size: 2rem;
            font-weight: 400;
            text-align: center;
            margin-bottom: 3rem;
          "
        >
          Our Core Values
        </h2>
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
              >star</span
            >
            <h3
              style="
                font-family: 'Noto Serif', serif;
                font-size: 1.35rem;
                margin-bottom: 0.75rem;
              "
            >
              Unmatched Quality
            </h3>
            <p style="color: #4c4546; line-height: 1.65; font-size: 0.9rem">
              We hold every aspect of the guest experience to the highest
              standard — from the thread count of our linens to the response
              time of our team.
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
              >favorite</span
            >
            <h3
              style="
                font-family: 'Noto Serif', serif;
                font-size: 1.35rem;
                margin-bottom: 0.75rem;
              "
            >
              Guest First
            </h3>
            <p style="color: #4c4546; line-height: 1.65; font-size: 0.9rem">
              Every decision we make begins with one question: how does this
              serve our guest? Your comfort is our highest priority.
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
              >verified</span
            >
            <h3
              style="
                font-family: 'Noto Serif', serif;
                font-size: 1.35rem;
                margin-bottom: 0.75rem;
              "
            >
              Integrity
            </h3>
            <p style="color: #4c4546; line-height: 1.65; font-size: 0.9rem">
              Transparent pricing, honest communication, and a commitment to
              doing the right thing — always.
            </p>
          </div>
        </div>
      </div>
    </div>

    <!-- Testimonials -->
    <div class="section">
      <div class="container">
        <h2
          style="
            font-family: 'Noto Serif', serif;
            font-size: 2rem;
            font-weight: 400;
            margin-bottom: 3rem;
          "
        >
          What Our Guests Say
        </h2>
        <div class="grid-2">
          <div style="border-left: 4px solid #be8c32; padding-left: 1.5rem">
            <p
              style="
                font-family: 'Noto Serif', serif;
                font-style: italic;
                font-size: 1.05rem;
                line-height: 1.7;
                margin-bottom: 1.25rem;
                color: #1b1b1b;
              "
            >
              "The Ratna Inn was the perfect base for our corporate retreat in
              Dharan. The seminar hall is excellent, the food is wonderful, and
              the staff goes above and beyond."
            </p>
            <div style="display: flex; align-items: center; gap: 1rem">
              <img
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuA3JJAS6jdc9THtKsg91vqtl5W1sp9PD8WgS6HJaNOxyDtUNUlb26I4xKPu_yl_q1yAAt68LYibxEY2EUVEQ-A_AaqOc1Km1iEKS003FiqVSXnJbXNEhBLVyd5Z7gcH71GXv5N9Dd6JHt8IITzwxQEn7d3gOUGu6_vgkhov1NUFcjMgaq0WMGfE17E8-VFQ1dZmBcZ-_cUslttD-HT6Ros92MK5OoxkfeEJxFLrTkpshzBhLdjt6tF26ffLA8LJ3WKjbC4bFQXGv_w"
                alt="Guest"
                style="
                  width: 48px;
                  height: 48px;
                  border-radius: 50%;
                  object-fit: cover;
                "
              />
              <div>
                <div style="font-weight: 700; font-size: 0.875rem">
                  Rajesh Mehta
                </div>
                <div style="font-size: 0.78rem; color: #535353">
                  Business Traveler, Kathmandu
                </div>
              </div>
            </div>
          </div>
          <div style="border-left: 4px solid #be8c32; padding-left: 1.5rem">
            <p
              style="
                font-family: 'Noto Serif', serif;
                font-style: italic;
                font-size: 1.05rem;
                line-height: 1.7;
                margin-bottom: 1.25rem;
                color: #1b1b1b;
              "
            >
              "We hosted our daughter's wedding reception here. The team was
              incredibly accommodating and the catering was superb. Highly
              recommended to anyone in Eastern Nepal."
            </p>
            <div style="display: flex; align-items: center; gap: 1rem">
              <img
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuB8qHbU-8h0Z2RIk_Dic9DU3oQd_O6ahBzkkGWP4bOodTwuSEQ5W1L5saJ2XRlN6SjCq5_LBVcY6FHPs2tP-N9yYhASkfTyOC--UDTTC5R-qS1hwRwEpU72zVJF5F50w5Z44JAJRtUR7MiXhVSw4ib287Xlpr3wR70Z5SgQfhohoj7JZip2RdIxsx80I5qhC9AK_FRZ-TcdjH3FHVkZa9c4TxqScFiWwkaQPzBz5DHiNmMucXhbmUSqzFKdDG8YCkkeieK9oxlFFb4"
                alt="Guest"
                style="
                  width: 48px;
                  height: 48px;
                  border-radius: 50%;
                  object-fit: cover;
                "
              />
              <div>
                <div style="font-weight: 700; font-size: 0.875rem">
                  Ananya Sharma
                </div>
                <div style="font-size: 0.78rem; color: #535353">
                  Event Coordinator, Biratnagar
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- CTA -->
    <div style="background: #000; padding: 80px 2rem; text-align: center">
      <h2
        style="
          font-family: 'Noto Serif', serif;
          font-size: 2rem;
          color: #fff;
          margin-bottom: 0.75rem;
        "
      >
        Experience Our Hospitality
      </h2>
      <p style="color: rgba(255, 255, 255, 0.7); margin-bottom: 2rem">
        Join the thousands of guests who call The Ratna Inn their home in
        Dharan
      </p>
      <button
        class="btn-gold"
        style="padding: 1rem 2.5rem"
        @click="router.push('/booking')"
      >
        Book Your Stay
      </button>
    </div>
  </div>
</template>
