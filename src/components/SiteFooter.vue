<template>
  <footer>
    <div class="footer-inner">
      <div class="footer-grid">
        <div>
          <div
            style="
              font-family: 'Noto Serif', serif;
              font-size: 1.1rem;
              font-weight: 700;
              margin-bottom: 1rem;
            "
          >
            Hotel The Ratna Inn
          </div>
          <p
            style="
              color: #9ca3af;
              font-size: 0.875rem;
              line-height: 1.6;
              margin-bottom: 1.25rem;
              font-family: 'Noto Serif', serif;
            "
          >
            Experience a stay defined by elegance and genuine Nepali hospitality
            in the heart of Dharan.
          </p>
          <div style="display: flex; gap: 0.75rem">
            <span
              class="material-symbols-outlined"
              style="color: #be8c32; cursor: pointer"
              title="Website"
              >public</span
            >
            <span
              class="material-symbols-outlined"
              style="color: #be8c32; cursor: pointer"
              title="Instagram"
              >photo_camera</span
            >
            <span
              class="material-symbols-outlined"
              style="color: #be8c32; cursor: pointer"
              title="Email"
              >mail</span
            >
          </div>
        </div>
        <div>
          <div
            style="
              font-size: 0.7rem;
              letter-spacing: 0.12em;
              text-transform: uppercase;
              font-weight: 700;
              margin-bottom: 1.25rem;
              color: #fff;
            "
          >
            Navigation
          </div>
          <router-link class="footer-link" to="/">Home</router-link>
          <router-link class="footer-link" to="/rooms"
            >Rooms &amp; Suites</router-link
          >
          <router-link class="footer-link" to="/seminar"
            >Seminar Hall</router-link
          >
          <router-link class="footer-link" to="/dining">Restaurant</router-link>
          <router-link class="footer-link" to="/about">About Us</router-link>
        </div>
        <div>
          <div
            style="
              font-size: 0.7rem;
              letter-spacing: 0.12em;
              text-transform: uppercase;
              font-weight: 700;
              margin-bottom: 1.25rem;
              color: #fff;
            "
          >
            Company
          </div>
          <router-link class="footer-link" to="/about">Our Story</router-link>
          <a class="footer-link" href="#">Careers</a>
          <a class="footer-link" href="#">Privacy Policy</a>
          <a class="footer-link" href="#">Terms of Service</a>
        </div>
        <div>
          <div
            style="
              font-size: 0.7rem;
              letter-spacing: 0.12em;
              text-transform: uppercase;
              font-weight: 700;
              margin-bottom: 1.25rem;
              color: #fff;
            "
          >
            Contact
          </div>
          <p
            style="
              color: #9ca3af;
              font-size: 0.875rem;
              line-height: 1.7;
              font-family: 'Noto Serif', serif;
            "
          >
            Binayak Path<br />Dharan 56700, Sunsari<br />Province No. 1, Nepal
          </p>
          <p
            style="
              color: #9ca3af;
              font-size: 0.875rem;
              margin-top: 0.75rem;
              font-family: 'Noto Serif', serif;
            "
          >
            T: 025-528397<br />E: stay@theratnainn.com.np
          </p>
        </div>
      </div>
      <div
        style="
          border-top: 1px solid #374151;
          padding-top: 1.5rem;
          display: flex;
          justify-content: space-between;
          align-items: center;
          flex-wrap: wrap;
          gap: 1rem;
        "
      >
        <p
          style="
            color: #6b7280;
            font-size: 0.78rem;
            font-family: 'Noto Serif', serif;
          "
        >
          © 2025 Hotel The Ratna Inn. All rights reserved.
        </p>
        <p
          style="
            color: #6b7280;
            font-size: 0.78rem;
            font-family: 'Noto Serif', serif;
          "
        >
          Binayak Path, Dharan, Nepal
        </p>
      </div>
    </div>
  </footer>
</template>
