/* ===========================================================
   Sakshi & Gaurav — Royal Udaipur Wedding Invitation Script
=========================================================== */

const MAPS_SEARCH_URL =
  "https://www.google.com/maps/search/?api=1&query=The+Grand+Lagoon+Baruasagar+Jhansi+Uttar+Pradesh";

const EVENTS = {
  sangeet: {
    title: "Sangeet Night & Engagement Ceremony — Sakshi & Gaurav",
    start: "20270208T190000",
    end: "20270208T233000",
    location: "Grand Lagoon, Baruasagar, Jhansi",
    description: `Join us for an enchanting evening of rings, melodies, dance & celebration. Maps: ${MAPS_SEARCH_URL}`,
  },
  haldi: {
    title: "Haldi Ceremony — Sakshi & Gaurav (Dress Code: Yellow)",
    start: "20270209T103000",
    end: "20270209T133000",
    location: "Grand Lagoon, Baruasagar, Jhansi",
    description: `Dress Code: Yellow! Sun-drenched turmeric blessings & golden joy. Maps: ${MAPS_SEARCH_URL}`,
  },
  wedding: {
    title: "Wedding Ceremonies — Sakshi & Gaurav",
    start: "20270209T190000",
    end: "20270210T010000",
    location: "Grand Lagoon, Baruasagar, Jhansi",
    description: `Shree Ganeshay Namah. Celebrate the royal wedding ceremonies of Sakshi & Gaurav. Maps: ${MAPS_SEARCH_URL}`,
  },
};

const WEDDING_TARGET_ISO = "2027-02-09T19:00:00+05:30";

/* ===========================================================
   NATIVE HTML5 AUDIO PLAYER ("SHUBHAARAMBH")
   Instant playback with gentle fade-in on wax-seal click.
=========================================================== */
const audio = document.getElementById("wedding-audio");
const musicDock = document.getElementById("music-dock");
const musicToggleBtn = document.getElementById("music-toggle-btn");
const musicStatus = document.getElementById("music-status");

const TARGET_VOLUME = 0.78;
let fadeTimer = null;

function updateMusicUI(playing, label) {
  if (musicToggleBtn) {
    musicToggleBtn.classList.toggle("playing", playing);
  }
  if (musicStatus) {
    musicStatus.textContent = label || (playing ? "Now playing" : "Paused");
  }
}

function fadeAudioTo(targetVol, durationMs, onComplete) {
  if (!audio) return;
  clearInterval(fadeTimer);
  const startVol = audio.volume;
  const steps = Math.max(1, Math.round(durationMs / 40));
  let step = 0;
  fadeTimer = setInterval(() => {
    step += 1;
    const progress = Math.min(1, step / steps);
    audio.volume = Math.max(0, Math.min(1, startVol + (targetVol - startVol) * progress));
    if (progress >= 1) {
      clearInterval(fadeTimer);
      fadeTimer = null;
      if (onComplete) onComplete();
    }
  }, 40);
}

function tryPlayMusic() {
  if (!audio) return;
  clearInterval(fadeTimer);
  audio.volume = 0;
  const playPromise = audio.play();
  if (playPromise && typeof playPromise.then === "function") {
    playPromise
      .then(() => {
        updateMusicUI(true, "Now playing");
        fadeAudioTo(TARGET_VOLUME, 1400);
      })
      .catch(() => {
        audio.volume = TARGET_VOLUME;
        updateMusicUI(false, "Tap to play");
      });
  } else {
    updateMusicUI(true, "Now playing");
    fadeAudioTo(TARGET_VOLUME, 1400);
  }
}

function pauseMusic() {
  if (!audio) return;
  fadeAudioTo(0, 350, () => {
    audio.pause();
    audio.volume = TARGET_VOLUME;
    updateMusicUI(false, "Paused");
  });
}

if (audio) {
  audio.addEventListener("play", () => updateMusicUI(true, "Now playing"));
  audio.addEventListener("pause", () => updateMusicUI(false, "Paused"));
  audio.addEventListener("error", () => updateMusicUI(false, "Audio error"));
}

musicToggleBtn.addEventListener("click", () => {
  if (!audio) return;
  if (audio.paused) {
    tryPlayMusic();
  } else {
    pauseMusic();
  }
});

/* ===========================================================
   CURTAIN OPENING REVEAL
=========================================================== */
const curtainOverlay = document.getElementById("curtain-overlay");
const openInviteBtn = document.getElementById("open-invite-btn");
const enterMutedBtn = document.getElementById("enter-muted-btn");

function openInvitation(withMusic) {
  document.body.classList.remove("locked");
  curtainOverlay.classList.add("opening");
  musicDock.classList.remove("hidden");
  startPetals();

  if (withMusic) {
    tryPlayMusic();
  } else {
    updateMusicUI(false, "Tap to play");
  }

  window.setTimeout(() => {
    curtainOverlay.classList.add("gone");
  }, 1180);
}

openInviteBtn.addEventListener("click", () => openInvitation(true));
enterMutedBtn.addEventListener("click", () => openInvitation(false));

/* ===========================================================
   COUNTDOWN TIMER (IST)
=========================================================== */
const cdDays = document.getElementById("cd-days");
const cdHours = document.getElementById("cd-hours");
const cdMins = document.getElementById("cd-mins");
const cdSecs = document.getElementById("cd-secs");
const cdCaption = document.getElementById("countdown-caption");
const targetTime = new Date(WEDDING_TARGET_ISO).getTime();

function pad(n) {
  return String(Math.max(0, n)).padStart(2, "0");
}

function updateCountdown() {
  const now = Date.now();
  const diff = targetTime - now;

  if (diff <= 0) {
    cdDays.textContent = "00";
    cdHours.textContent = "00";
    cdMins.textContent = "00";
    cdSecs.textContent = "00";
    cdCaption.textContent = "The celebration has begun! Wishing Sakshi & Gaurav a lifetime of joy.";
    return;
  }

  const days = Math.floor(diff / (1000 * 60 * 60 * 24));
  const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
  const mins = Math.floor((diff / (1000 * 60)) % 60);
  const secs = Math.floor((diff / 1000) % 60);

  cdDays.textContent = pad(days);
  cdHours.textContent = pad(hours);
  cdMins.textContent = pad(mins);
  cdSecs.textContent = pad(secs);
}

updateCountdown();
setInterval(updateCountdown, 1000);

/* ===========================================================
   SCROLL REVEAL OBSERVER
=========================================================== */
const reveals = document.querySelectorAll(".reveal");
if ("IntersectionObserver" in window) {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.14 }
  );
  reveals.forEach((el) => observer.observe(el));
} else {
  reveals.forEach((el) => el.classList.add("visible"));
}

/* ===========================================================
   CALENDAR (.ICS) DOWNLOAD GENERATOR
=========================================================== */
function formatICSBlock(ev, uidSuffix) {
  return [
    "BEGIN:VEVENT",
    `UID:sakshi-gaurav-${uidSuffix}@wedding-invite`,
    `DTSTAMP:20261229T180000Z`,
    `DTSTART;TZID=Asia/Kolkata:${ev.start}`,
    `DTEND;TZID=Asia/Kolkata:${ev.end}`,
    `SUMMARY:${ev.title}`,
    `LOCATION:${ev.location}`,
    `DESCRIPTION:${ev.description}`,
    "END:VEVENT",
  ].join("\r\n");
}

function downloadICS(filename, eventKeys) {
  const blocks = eventKeys.map((k) => formatICSBlock(EVENTS[k], k)).join("\r\n");
  const calendar = [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    "PRODID:-//Sakshi and Gaurav//Wedding Invitation//EN",
    "CALSCALE:GREGORIAN",
    "BEGIN:VTIMEZONE",
    "TZID:Asia/Kolkata",
    "BEGIN:STANDARD",
    "DTSTART:19700101T000000",
    "TZOFFSETFROM:+0530",
    "TZOFFSETTO:+0530",
    "TZNAME:IST",
    "END:STANDARD",
    "END:VTIMEZONE",
    blocks,
    "END:VCALENDAR",
  ].join("\r\n");

  const blob = new Blob([calendar], { type: "text/calendar;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
  showToast("Calendar invite downloaded!");
}

function openGoogleCalendar(eventKey) {
  const ev = EVENTS[eventKey];
  if (!ev) return;
  const params = new URLSearchParams({
    action: "TEMPLATE",
    text: ev.title,
    dates: `${ev.start}/${ev.end}`,
    ctz: "Asia/Kolkata",
    details: ev.description,
    location: ev.location,
  });
  const url = `https://calendar.google.com/calendar/render?${params.toString()}`;
  window.open(url, "_blank", "noopener,noreferrer");
}

document.querySelectorAll(".cal-btn").forEach((btn) => {
  btn.addEventListener("click", () => {
    const key = btn.getAttribute("data-event");
    if (EVENTS[key]) {
      openGoogleCalendar(key);
    }
  });
});

document.getElementById("save-all-ics").addEventListener("click", () => {
  downloadICS("sakshi-gaurav-wedding-events.ics", ["sangeet", "haldi", "wedding"]);
});

/* ===========================================================
   SHARE & COPY INVITE LINK
=========================================================== */
const toastEl = document.getElementById("toast");
let toastTimer = null;

function showToast(msg) {
  toastEl.textContent = msg;
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    toastEl.textContent = "";
  }, 3000);
}

const shareMessage =
  `॥ Shree Ganeshay Namah ॥\n\n` +
  `You are warmly invited to celebrate the wedding of *Sakshi & Gaurav*!\n\n` +
  `• Sangeet Night & Engagement: 8th Feb 2027, 7:00 PM onwards\n` +
  `• Haldi Ceremony: 9th Feb 2027, 10:30 AM onwards (Dress Code: Yellow)\n` +
  `• Wedding Ceremonies: 9th Feb 2027, 7:00 PM onwards\n\n` +
  `Venue: Grand Lagoon, Baruasagar, Jhansi\n` +
  `Map: ${MAPS_SEARCH_URL}\n\n` +
  `Invite Link: ${window.location.href}`;

document.getElementById("share-whatsapp-btn").href =
  `https://wa.me/?text=${encodeURIComponent(shareMessage)}`;

document.getElementById("copy-link-btn").addEventListener("click", async () => {
  try {
    await navigator.clipboard.writeText(window.location.href);
    showToast("Invitation link copied!");
  } catch (_) {
    showToast("Copy the link from your browser address bar.");
  }
});

/* ===========================================================
   SUBTLE FALLING BLUSH ROSE PETALS CANVAS
=========================================================== */
const canvas = document.getElementById("petals-canvas");
const ctx = canvas.getContext("2d");
let petals = [];
let petalsStarted = false;
const prefersReduced =
  window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

function resizeCanvas() {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
}
resizeCanvas();
window.addEventListener("resize", resizeCanvas);

function createPetal(initial) {
  const colors = [
    "rgba(232, 180, 188, 0.58)",
    "rgba(244, 210, 216, 0.62)",
    "rgba(214, 150, 162, 0.45)",
    "rgba(222, 197, 148, 0.36)",
  ];
  return {
    x: Math.random() * canvas.width,
    y: initial ? Math.random() * canvas.height : -20,
    size: 5 + Math.random() * 7,
    speedY: 0.5 + Math.random() * 0.9,
    speedX: (Math.random() - 0.5) * 0.45,
    angle: Math.random() * Math.PI * 2,
    spin: (Math.random() - 0.5) * 0.02,
    swayAmp: 0.4 + Math.random() * 0.6,
    swayPhase: Math.random() * Math.PI * 2,
    color: colors[Math.floor(Math.random() * colors.length)],
  };
}

function animatePetals() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  for (let i = 0; i < petals.length; i++) {
    const p = petals[i];
    p.swayPhase += 0.015;
    p.x += p.speedX + Math.sin(p.swayPhase) * p.swayAmp;
    p.y += p.speedY;
    p.angle += p.spin;

    if (p.y > canvas.height + 24 || p.x < -30 || p.x > canvas.width + 30) {
      petals[i] = createPetal(false);
    }

    ctx.save();
    ctx.translate(p.x, p.y);
    ctx.rotate(p.angle);
    ctx.fillStyle = p.color;
    ctx.beginPath();
    ctx.ellipse(0, 0, p.size, p.size * 0.56, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }
  requestAnimationFrame(animatePetals);
}

function startPetals() {
  if (petalsStarted || prefersReduced) return;
  petalsStarted = true;
  const count = window.innerWidth < 600 ? 18 : 28;
  petals = Array.from({ length: count }, () => createPetal(true));
  animatePetals();
}

