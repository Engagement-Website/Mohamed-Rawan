"use strict";

/* ============ إعدادات الدعوة ============ */

const SETTINGS = {

  eventDate: "2027-03-13T14:00:00",

  displayDate: "13 MARCH 2027",

  displayTime: "2:00 PM",

  venueName: "Nile Capital VIP & Plaza Hall",

  venueAddress: "Nile Corniche, Al-Agouza, Giza Governorate",

  mapUrl: "https://www.google.com/maps/dir/29.994557,31.1597981/Nile+capital+%22+VIP+%26+plaza+%22+hall%22%D8%8C+3667%2BJX6%2C+%D9%83%D9%88%D8%B1%D9%86%D9%8A%D8%B4+%D8%A7%D9%84%D9%86%D9%8A%D9%84%D8%8C+%D9%85%D8%AF%D9%8A%D9%86%D8%A9+%D8%A7%D9%84%D8%A3%D8%B9%D9%84%D8%A7%D9%85%D8%8C+%D8%AD%D9%8A+%D8%A7%D9%84%D8%B9%D8%AC%D9%88%D8%B2%D8%A9%D8%8C+%D9%85%D8%AD%D8%A7%D9%81%D8%B8%D8%A9+%D8%A7%D9%84%D8%AC%D9%8A%D8%B2%D8%A9+3753713%E2%80%AD/@30.0248973,31.2489038,23236m/data=!3m2!1e3!4b1!4m10!4m9!1m1!4e1!1m5!1m1!1s0x145841267d4ab3a1:0xb9f85133c58ed6bc!2m2!1d31.2152558!2d30.0602874!3e0!5m1!1e1?entry=ttu&g_ep=EgoyMDI2MTIxNi4wIKXMDSoASAFQAw%3D%3D",

  formspreeEndpoint: "https://formspree.io/f/mbgyqvbj",

  musicVolume: 0.42

};

/* ============ الموسيقى ============ */

const bgMusic = document.getElementById("bgMusic");
const musicBtn = document.getElementById("musicBtn");
let musicOn = false;
let musicTried = false;

function startMusic() {
  if (!bgMusic) return;

  if (!bgMusic.paused) {
    musicOn = true;
    musicBtn.classList.add("playing");
    musicBtn.setAttribute("aria-label", "إيقاف الموسيقى");
    musicBtn.title = "إيقاف الموسيقى";
    return;
  }

  bgMusic.volume = SETTINGS.musicVolume;
  const p = bgMusic.play();

  if (p && typeof p.then === "function") {
    p.then(() => {
      musicOn = true;
      musicBtn.classList.add("playing");
      musicBtn.setAttribute("aria-label", "إيقاف الموسيقى");
      musicBtn.title = "إيقاف الموسيقى";
    }).catch(() => {
      musicOn = false;
      musicBtn.classList.remove("playing");
      musicBtn.setAttribute("aria-label", "تشغيل الموسيقى");
      musicBtn.title = "اضغط لتشغيل الأغنية";
    });
  } else {
    musicOn = true;
    musicBtn.classList.add("playing");
    musicBtn.setAttribute("aria-label", "إيقاف الموسيقى");
    musicBtn.title = "إيقاف الموسيقى";
  }
}

function toggleMusic() {
  if (!bgMusic) return;

  if (bgMusic.paused) {
    startMusic();
  } else {
    bgMusic.pause();
    musicOn = false;
    musicBtn.classList.remove("playing");
    musicBtn.setAttribute("aria-label", "تشغيل الموسيقى");
    musicBtn.title = "تشغيل موسيقى الدعوة";
  }
}

function tryAutostart(e) {
  if (musicTried) return;
  if (e && e.target && e.target.closest && e.target.closest(".music-btn")) {
    return;
  }
  musicTried = true;
  startMusic();
}

["pointerdown", "touchstart", "keydown", "click", "scroll"].forEach(evt =>
  window.addEventListener(evt, tryAutostart, { passive: true })
);

if (bgMusic) {
  bgMusic.addEventListener("error", () => {
    if (musicBtn) {
      musicBtn.title = "ضع ملف الأغنية باسم ellyla.mp3 بجوار ملف الدعوة";
      musicBtn.setAttribute("aria-label", "ملف الأغنية غير موجود");
      musicBtn.classList.remove("playing");
    }
  }, true);
}

/* ============ انفجار القلوب الأحمر ============ */

function launchRomanticBurst() {
  const page = document.querySelector(".page");
  const wrap = document.getElementById("envelopeWrap");
  if (!page || !wrap) return;
  const pageRect = page.getBoundingClientRect();
  const wrapRect = wrap.getBoundingClientRect();
  const originX = wrapRect.left - pageRect.left + wrapRect.width / 2;
  const originY = wrapRect.top - pageRect.top + wrapRect.height * .58;
  const hearts = ["♥", "❤", "♡", "❣"];
  const reds = ["#8f1731", "#a81736", "#bd2344", "#641b2b", "#d13b55"];
  const total = 46;

  for (let i = 0; i < total; i++) {
    const particle = document.createElement("span");
    const angle = (Math.PI * 2 * i / total) + (Math.random() - .5) * .34;
    const distance = 105 + Math.random() * 175;
    const dx = Math.cos(angle) * distance;
    const dy = Math.sin(angle) * distance - 28;

    particle.className = "burst-particle";
    particle.textContent = hearts[Math.floor(Math.random() * hearts.length)];
    particle.style.color = reds[Math.floor(Math.random() * reds.length)];
    particle.style.setProperty("--x", `${originX}px`);
    particle.style.setProperty("--y", `${originY}px`);
    particle.style.setProperty("--dx", `${dx}px`);
    particle.style.setProperty("--dy", `${dy}px`);
    particle.style.setProperty("--rot", `${(Math.random() - .5) * 240}deg`);
    particle.style.setProperty("--size", `${14 + Math.random() * 16}px`);
    particle.style.setProperty("--duration", `${1.4 + Math.random() * 1.1}s`);
    page.appendChild(particle);

    particle.addEventListener("animationend", () => {
      particle.remove();
    }, { once: true });
  }
}

/* ============ فتح الدعوة ============ */

let inviteOpened = false;

function openInvite() {
  if (inviteOpened) return;
  inviteOpened = true;

  const envelope = document.getElementById("envelope");
  const cover = document.getElementById("cover");
  const content = document.getElementById("content");

  if (envelope) envelope.classList.add("open");

  launchRomanticBurst();
  startMusic();

  setTimeout(() => {
    if (cover) cover.style.display = "none";
    if (content) content.classList.add("show");
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, 1050);
}

const envelopeWrapEl = document.getElementById("envelopeWrap");
if (envelopeWrapEl) {
  envelopeWrapEl.addEventListener("click", openInvite);
  envelopeWrapEl.addEventListener("keydown", (e) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      openInvite();
    }
  });
}

const openInviteHint = document.getElementById("openInviteHint");
if (openInviteHint) {
  openInviteHint.addEventListener("click", openInvite);
  openInviteHint.addEventListener("keydown", (e) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      openInvite();
    }
  });
}

const heroPhotoImage = document.getElementById("heroPhotoImage");
const heroPhotoPlaceholder = document.getElementById("heroPhotoPlaceholder");
if (heroPhotoImage) {
  heroPhotoImage.addEventListener("error", () => {
    heroPhotoImage.hidden = true;
    if (heroPhotoPlaceholder) heroPhotoPlaceholder.style.display = "grid";
  }, { once: true });
}

if (musicBtn) musicBtn.addEventListener("click", toggleMusic);
const thankYouCloseBtn = document.getElementById("thankYouCloseBtn");
if (thankYouCloseBtn) thankYouCloseBtn.addEventListener("click", closeThankYou);

/* ============ العد التنازلي ============ */

function updateCountdown() {
  const target = new Date(SETTINGS.eventDate).getTime();
  const now = Date.now();
  let diff = target - now;
  if (diff < 0) diff = 0;

  const days = Math.floor(diff / 86400000);
  const hours = Math.floor((diff % 86400000) / 3600000);
  const minutes = Math.floor((diff % 3600000) / 60000);
  const seconds = Math.floor((diff % 60000) / 1000);

  const pad = (n) => String(n).padStart(2, "0");
  const setText = (id, val) => {
    const el = document.getElementById(id);
    if (el) el.textContent = pad(val);
  };

  setText("days", days);
  setText("hours", hours);
  setText("minutes", minutes);
  setText("seconds", seconds);
}

updateCountdown();
setInterval(updateCountdown, 1000);

/* ============ مزامنة بيانات المناسبة ============ */

(function syncEventDetails() {
  const timeEl = document.getElementById("eventTime");
  if (timeEl && SETTINGS.displayTime) timeEl.textContent = SETTINGS.displayTime;

  const dateEl = document.getElementById("eventDate");
  if (dateEl && SETTINGS.displayDate) dateEl.textContent = SETTINGS.displayDate;

  const venueEl = document.getElementById("venueName");
  if (venueEl && SETTINGS.venueName) venueEl.textContent = SETTINGS.venueName;

  const addressEl = document.getElementById("venueAddress");
  if (addressEl && SETTINGS.venueAddress) addressEl.textContent = SETTINGS.venueAddress;

  const mapBtn = document.getElementById("mapButton");
  if (mapBtn && SETTINGS.mapUrl) mapBtn.href = SETTINGS.mapUrl;
})();

/* ============ رسالة الشكر و RSVP ============ */

const thankYouOverlay = document.getElementById("thankYouOverlay");
const rsvpForm = document.getElementById("rsvpForm");
const rsvpSubmitButton = document.getElementById("rsvpSubmitButton");

function closeThankYou() {
  if (thankYouOverlay) {
    thankYouOverlay.classList.remove("show");
  }
}

if (rsvpForm) {
  rsvpForm.addEventListener("submit", async (e) => {
    e.preventDefault();

    const originalText = rsvpSubmitButton ? rsvpSubmitButton.textContent : "SEND MESSAGE ♥";

    if (rsvpSubmitButton) {
      rsvpSubmitButton.disabled = true;
      rsvpSubmitButton.textContent = "SENDING...";
    }

    try {
      const formData = new FormData(rsvpForm);
      const response = await fetch(SETTINGS.formspreeEndpoint, {
        method: "POST",
        body: formData,
        headers: { Accept: "application/json" }
      });

      if (response.ok) {
        rsvpForm.reset();
        if (thankYouOverlay) {
          thankYouOverlay.classList.add("show");
        }
      } else {
        alert("حدث خطأ أثناء إرسال الرسالة، يرجى المحاولة مرة أخرى.");
      }
    } catch (err) {
      alert("حدث خطأ في الاتصال، يرجى المحاولة مرة أخرى.");
    } finally {
      if (rsvpSubmitButton) {
        rsvpSubmitButton.disabled = false;
        rsvpSubmitButton.textContent = originalText;
      }
    }
  });
}

if (thankYouOverlay) {
  thankYouOverlay.addEventListener("click", (e) => {
    if (e.target === thankYouOverlay) {
      closeThankYou();
    }
  });
}

document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") {
    closeThankYou();
  }
});
