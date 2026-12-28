// Wedding date: 28 December 2026, 08:00 Malawi time (CAT, UTC+2)
const weddingDate = new Date("2026-12-28T08:00:00+02:00");
const pad = value => String(value).padStart(2, "0");

function updateCountdown() {
  const countdown = document.getElementById("countdown");
  if (!countdown) return;
  const now = new Date();
  const malawiDate = new Intl.DateTimeFormat("en-CA", {
    timeZone: "Africa/Blantyre", year: "numeric", month: "2-digit", day: "2-digit"
  }).format(now);
  const weddingDay = "2026-12-28";

  // Reveal the wedding-day design from midnight in Malawi.
  if (malawiDate === weddingDay || now >= weddingDate) {
    const title = document.querySelector(".countdown-main-title");
    const kicker = document.querySelector(".countdown-kicker");
    const label = document.querySelector(".countdown-film-label");
    if (title) title.innerHTML = 'The wait is over.<br><em>Today, forever begins.</em>';
    if (kicker) kicker.innerHTML = '<span></span> THE DAY WE HAVE DREAMED OF <span></span>';
    if (label) label.textContent = 'A LOVE STORY BY LOUIS & FAITH';
    countdown.innerHTML = '<div class="wedding-day-reveal"><span class="wedding-day-ornament">✦</span><span class="wedding-day-eyebrow">TWO HEARTS · ONE FOREVER</span><strong>LOUIS <i>&amp;</i> FAITH</strong><span class="wedding-day-promise">TODAY WE SAY “I DO”</span></div>';
    const footnote = document.querySelector(".countdown-footnote");
    if (footnote) footnote.textContent = "28 December 2026 · The beginning of always.";
    return;
  }
  let diff = weddingDate - now;

  const days = Math.floor(diff / 86400000);
  diff %= 86400000;
  const hours = Math.floor(diff / 3600000);
  diff %= 3600000;
  const minutes = Math.floor(diff / 60000);
  const seconds = Math.floor((diff % 60000) / 1000);

  const values = {
    days: String(days),
    hours: pad(hours),
    minutes: pad(minutes),
    seconds: pad(seconds)
  };
  Object.entries(values).forEach(([id, value]) => {
    const el = document.getElementById(id);
    if (!el) return;
    if (el.textContent !== value) {
      el.textContent = value;
      if (id === "seconds") {
        el.classList.remove("countdown-tick");
        void el.offsetWidth;
        el.classList.add("countdown-tick");
      }
    }
  });
}
updateCountdown();
setInterval(updateCountdown, 1000);

// Reveal the cinematic countdown gently as it enters the viewport.
const countdownSection = document.querySelector(".cinematic-countdown");
if (countdownSection && "IntersectionObserver" in window) {
  const countdownObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        countdownSection.classList.add("countdown-is-visible");
        countdownObserver.disconnect();
      }
    });
  }, { threshold: 0.18 });
  countdownObserver.observe(countdownSection);
} else if (countdownSection) {
  countdownSection.classList.add("countdown-is-visible");
}

// Slideshow: automatically advances every 5 seconds; arrows and dots also work.
const slides = [...document.querySelectorAll(".slide")];
const dots = [...document.querySelectorAll(".dot")];
let currentSlide = 0;
let slideTimer;

function showSlide(index) {
  currentSlide = (index + slides.length) % slides.length;
  slides.forEach((slide, i) => slide.classList.toggle("active", i === currentSlide));
  dots.forEach((dot, i) => dot.classList.toggle("active", i === currentSlide));
}
function restartSlideshow() {
  clearInterval(slideTimer);
  slideTimer = setInterval(() => showSlide(currentSlide + 1), 5000);
}
document.querySelector(".prev").addEventListener("click", () => { showSlide(currentSlide - 1); restartSlideshow(); });
document.querySelector(".next").addEventListener("click", () => { showSlide(currentSlide + 1); restartSlideshow(); });
dots.forEach((dot, i) => dot.addEventListener("click", () => { showSlide(i); restartSlideshow(); }));
restartSlideshow();

// Share button uses the phone/browser's native share sheet when available.
document.getElementById("shareButton").addEventListener("click", async () => {
  const shareData = {
    title: "Louis & Faith's Wedding",
    text: "Join us to celebrate the wedding of Louis Nyirongo and Faith Mugawa on 28 December 2026.",
    url: window.location.href
  };
  try {
    if (navigator.share) await navigator.share(shareData);
    else {
      await navigator.clipboard.writeText(shareData.url);
      alert("Invitation link copied. You can now share it with friends and family.");
    }
  } catch (error) {
    if (error.name !== "AbortError") alert("Please copy the page link from your browser and share it.");
  }
});


// The website opens directly on the main wedding landing page.

// Background music starts only after an explicit visitor action (browser policy).
const weddingMusic = document.getElementById("weddingMusic");
const musicToggle = document.getElementById("musicToggle");
const weddingPlaylist = [
  "audio/original-wedding-instrumental.wav",
  "audio/Eli-J-The-Promise.mp3"
];
let weddingTrackIndex = 0;

// Play the two wedding songs in order, then stop (no endless looping).
weddingMusic.addEventListener("ended", async () => {
  if (weddingTrackIndex === 0) {
    weddingTrackIndex = 1;
    weddingMusic.src = weddingPlaylist[weddingTrackIndex];
    weddingMusic.load();
    try {
      await weddingMusic.play();
    } catch (err) {
      musicToggle.classList.remove("is-playing");
      musicToggle.querySelector(".music-label").textContent = "PLAY MUSIC";
      musicToggle.setAttribute("aria-label", "Play background music");
    }
  } else {
    weddingTrackIndex = 0;
    weddingMusic.src = weddingPlaylist[0];
    weddingMusic.load();
    musicToggle.classList.remove("is-playing");
    musicToggle.querySelector(".music-label").textContent = "PLAY MUSIC";
    musicToggle.setAttribute("aria-label", "Play background music");
  }
});

musicToggle.addEventListener("click", async () => {
  if (weddingMusic.paused) {
    try {
      if (weddingMusic.ended) {
        weddingTrackIndex = 0;
        weddingMusic.src = weddingPlaylist[0];
        weddingMusic.load();
      }
      await weddingMusic.play();
      musicToggle.classList.add("is-playing");
      musicToggle.querySelector(".music-label").textContent = "PAUSE MUSIC";
      musicToggle.setAttribute("aria-label", "Pause background music");
    } catch (err) {
      alert("Please try playing the music again. Your browser may have blocked playback.");
    }
  } else {
    weddingMusic.pause();
    musicToggle.classList.remove("is-playing");
    musicToggle.querySelector(".music-label").textContent = "PLAY MUSIC";
    musicToggle.setAttribute("aria-label", "Play background music");
  }
});


// RSVP submission and private organiser dashboard access.
const rsvpForm = document.getElementById("rsvpForm");
if (rsvpForm) {
  const attendanceSelect = document.getElementById("rsvpAttendance");
  const eventWrap = document.getElementById("rsvpEventWrap");
  const guestsWrap = document.getElementById("rsvpGuestsWrap");
  const rsvpStatus = document.getElementById("rsvpStatus");

  attendanceSelect.addEventListener("change", () => {
    const attending = attendanceSelect.value === "yes";
    eventWrap.hidden = !attending;
    guestsWrap.hidden = !attending;
  });

  rsvpForm.addEventListener("submit", async event => {
    event.preventDefault();
    if (!rsvpForm.reportValidity()) return;

    const client = getSupabaseClient();
    if (!client) {
      rsvpStatus.textContent = "Online RSVP is temporarily unavailable. Please contact the couple on WhatsApp so your response can be recorded.";
      rsvpStatus.dataset.state = "error";
      return;
    }

    const button = rsvpForm.querySelector('button[type="submit"]');
    const attending = attendanceSelect.value === "yes";
    const payload = {
      p_name: document.getElementById("rsvpName").value.trim(),
      p_email: document.getElementById("rsvpEmail").value.trim(),
      p_phone: document.getElementById("rsvpPhone").value.trim(),
      p_attendance: attendanceSelect.value,
      p_event_choice: attending ? document.getElementById("rsvpEvent").value : null,
      p_guest_count: attending ? Number(document.getElementById("rsvpGuests").value) : 0
    };

    button.disabled = true;
    button.textContent = "SENDING RSVP…";
    rsvpStatus.textContent = "Submitting your response securely…";
    rsvpStatus.dataset.state = "info";

    try {
      // This function returns only the new RSVP ID, without exposing other guests' records.
      const { data: rsvpId, error } = await client.rpc("submit_wedding_rsvp", payload);
      if (error) throw error;
      if (!rsvpId) throw new Error("The database did not confirm the submission.");

      let emailSent = true;
      try {
        const { error: mailError } = await client.functions.invoke("send-rsvp-email", {
          body: { rsvp_id: rsvpId }
        });
        if (mailError) {
          emailSent = false;
          console.warn("RSVP saved, but email notification could not be sent:", mailError);
        }
      } catch (mailError) {
        emailSent = false;
        console.warn("RSVP saved, but email notification could not be sent:", mailError);
      }

      rsvpForm.reset();
      eventWrap.hidden = false;
      guestsWrap.hidden = false;
      rsvpStatus.textContent = emailSent
        ? "SUCCESS! Your RSVP has been received and saved. A confirmation email will arrive shortly."
        : "SUCCESS! Your RSVP has been received and saved. Email confirmation is temporarily unavailable, but the couple can see your response.";
      rsvpStatus.dataset.state = "success";
      launchCelebration();
    } catch (error) {
      console.error("RSVP submission failed:", error);
      const detail = error && error.message ? error.message : "Please try again.";
      rsvpStatus.textContent = "We couldn't confirm your RSVP. " + detail + " If this continues, please contact the couple on WhatsApp.";
      rsvpStatus.dataset.state = "error";
    } finally {
      button.disabled = false;
      button.textContent = "SEND MY RSVP ✦";
    }
  });
}

// Shared wedding guestbook powered by the same Supabase project as the photo gallery.
const guestbookForm = document.getElementById("guestbookForm");
const guestMessages = document.getElementById("guestMessages");
const guestbookStatus = document.getElementById("guestbookStatus");

function setGuestbookStatus(message, state = "info") {
  guestbookStatus.textContent = message;
  guestbookStatus.dataset.state = state;
}

function renderGuestMessages(entries) {
  guestMessages.replaceChildren();
  if (!entries.length) {
    const empty = document.createElement("p");
    empty.className = "empty-wall";
    empty.textContent = "Be the first to leave a blessing.";
    guestMessages.appendChild(empty);
    return;
  }
  entries.forEach(entry => {
    const article = document.createElement("article");
    article.className = "guest-message";
    const name = document.createElement("strong");
    name.textContent = entry.name;
    const message = document.createElement("p");
    message.textContent = entry.message;
    article.append(name, message);
    guestMessages.appendChild(article);
  });
}

let guestbookLoadInProgress = false;
let guestbookHasLoaded = false;
let guestbookRetryTimer = null;
const GUESTBOOK_CACHE_KEY = "louis-faith-guestbook-wishes-v1";

// Show the last successfully loaded wishes immediately on refresh.
// The live Supabase request then updates the wall quietly in the background.
try {
  const cachedWishes = JSON.parse(localStorage.getItem(GUESTBOOK_CACHE_KEY) || "null");
  if (Array.isArray(cachedWishes)) {
    renderGuestMessages(cachedWishes);
    guestbookHasLoaded = true;
  }
} catch (error) {
  console.warn("Could not read cached wedding wishes:", error);
}

async function loadSharedGuestMessages() {
  // Avoid overlapping requests when the automatic refresh fires during a slow response.
  if (guestbookLoadInProgress) return;

  const client = getSupabaseClient();
  if (!client) {
    if (!guestbookHasLoaded) {
      renderGuestMessages([]);
      setGuestbookStatus("The shared guestbook is not configured yet. Please contact the website administrator.", "warning");
    }
    return;
  }

  guestbookLoadInProgress = true;
  // Do not interrupt the guest experience with a connection message.
  // Cached wishes remain visible while this background refresh runs.
  if (!guestbookHasLoaded) guestMessages.setAttribute("aria-busy", "true");

  try {
    const { data, error } = await client
      .from("guest_wishes")
      .select("id, name, message, created_at")
      .order("created_at", { ascending: false })
      .limit(100);

    if (error) throw error;

    renderGuestMessages(data || []);
    guestbookHasLoaded = true;
    guestMessages.removeAttribute("aria-busy");
    try {
      localStorage.setItem(GUESTBOOK_CACHE_KEY, JSON.stringify(data || []));
    } catch (cacheError) {
      console.warn("Could not cache wedding wishes:", cacheError);
    }
    // Keep the status line quiet during routine page loads and refreshes.
    if (!guestbookStatus.textContent.startsWith("Sending") &&
        !guestbookStatus.textContent.startsWith("Your wish")) {
      setGuestbookStatus("");
    }
    if (guestbookRetryTimer) {
      clearTimeout(guestbookRetryTimer);
      guestbookRetryTimer = null;
    }
  } catch (error) {
    console.error("Could not load shared wedding wishes:", error);
    guestMessages.removeAttribute("aria-busy");
    if (!guestbookHasLoaded) {
      setGuestbookStatus("Wishes are temporarily unavailable. Please check your connection and try again.", "warning");
    }

    // Keep the first-visit experience in a loading state instead of falsely showing an empty guestbook.
    if (!guestbookHasLoaded && !guestbookRetryTimer) {
      guestbookRetryTimer = window.setTimeout(() => {
        guestbookRetryTimer = null;
        loadSharedGuestMessages();
      }, 5000);
    }
  } finally {
    guestbookLoadInProgress = false;
  }
}

guestbookForm.addEventListener("submit", async event => {
  event.preventDefault();
  const name = document.getElementById("guestName").value.trim();
  const message = document.getElementById("guestMessage").value.trim();
  if (!name || !message) return;
  if (name.length > 70 || message.length > 500) {
    setGuestbookStatus("Please keep your name under 70 characters and your wish under 500 characters.", "error");
    return;
  }
  const client = getSupabaseClient();
  if (!client) {
    setGuestbookStatus("Wishes are not connected yet. Please try again after the website administrator configures Supabase.", "warning");
    return;
  }
  const submitButton = guestbookForm.querySelector('button[type="submit"]');
  submitButton.disabled = true;
  submitButton.textContent = "SENDING YOUR WISH…";
  setGuestbookStatus("Sending your wish to the shared guestbook…", "info");
  const { error } = await client.from("guest_wishes").insert({ name, message });
  submitButton.disabled = false;
  submitButton.textContent = "SEND YOUR WISHES ✦";
  if (error) {
    setGuestbookStatus(`Your wish could not be sent: ${error.message}`, "error");
    return;
  }
  guestbookForm.reset();
  await loadSharedGuestMessages();
  launchCelebration();
});

loadSharedGuestMessages();
window.setInterval(loadSharedGuestMessages, 30000);

// Shared wedding photo gallery with animated Polaroids, live refresh and guest likes.
const guestPhotoInput = document.getElementById("guestPhotoInput");
const uploadPreview = document.getElementById("uploadPreview");
const uploadPhotosButton = document.getElementById("uploadPhotosButton");
const sharedGallery = document.getElementById("sharedGallery");
const galleryUploadStatus = document.getElementById("galleryUploadStatus");
const galleryBucket = "wedding-gallery";
const maxPhotoBytes = 10 * 1024 * 1024;
const allowedPhotoTypes = ["image/jpeg", "image/png", "image/webp", "image/gif"];
const PHOTO_LIKES_TABLE = "wedding_photo_likes";
let weddingSupabase = null;
let pendingGuestPhotos = [];
let uploadInProgress = false;
let lastPhotoNames = "";
let galleryLikes = [];
let likesTableReady = false;
let galleryRealtimeChannel = null;

function setGalleryStatus(message, state = "info") {
  galleryUploadStatus.textContent = message;
  galleryUploadStatus.dataset.state = state;
}
function getSupabaseClient() {
  const config = window.WEDDING_SUPABASE_CONFIG || {};
  if (!config.url || !config.anonKey || config.url.includes("YOUR-PROJECT") || config.anonKey.includes("YOUR-SUPABASE")) return null;
  if (!window.supabase?.createClient) return null;
  if (!weddingSupabase) weddingSupabase = window.supabase.createClient(config.url, config.anonKey);
  return weddingSupabase;
}
function getGuestLikeId() {
  const key = "louis-faith-gallery-visitor-v1";
  let id = localStorage.getItem(key);
  if (!id) {
    id = window.crypto?.randomUUID ? window.crypto.randomUUID() : `guest-${Date.now()}-${Math.random().toString(36).slice(2)}`;
    localStorage.setItem(key, id);
  }
  return id;
}
function updateUploadButton() {
  const hasPhotos = pendingGuestPhotos.length > 0;
  uploadPhotosButton.hidden = !hasPhotos;
  uploadPhotosButton.disabled = !hasPhotos || uploadInProgress;
  uploadPhotosButton.textContent = uploadInProgress ? "UPLOADING PHOTOS…" : `UPLOAD ${pendingGuestPhotos.length || ""} ${pendingGuestPhotos.length === 1 ? "PHOTO" : "PHOTOS"}`.trim();
}
function renderUploadPreviews() {
  uploadPreview.replaceChildren();
  pendingGuestPhotos.forEach(file => {
    const figure = document.createElement("figure");
    const img = document.createElement("img");
    const caption = document.createElement("figcaption");
    img.src = URL.createObjectURL(file);
    img.alt = "Photo selected for upload";
    img.onload = () => URL.revokeObjectURL(img.src);
    figure.className = "upload-photo-preview photo-reveal";
    caption.textContent = `Ready to upload: ${file.name}`;
    figure.append(img, caption);
    uploadPreview.appendChild(figure);
  });
  updateUploadButton();
}
async function optimizeGuestPhoto(file) {
  if (!["image/jpeg", "image/webp"].includes(file.type) || file.size < 700 * 1024) return file;
  if (!("createImageBitmap" in window)) return file;
  let bitmap;
  try {
    bitmap = await createImageBitmap(file);
    const maxDimension = 2000;
    const scale = Math.min(1, maxDimension / Math.max(bitmap.width, bitmap.height));
    if (scale === 1 && file.size < 1.5 * 1024 * 1024) return file;
    const canvas = document.createElement("canvas");
    canvas.width = Math.max(1, Math.round(bitmap.width * scale));
    canvas.height = Math.max(1, Math.round(bitmap.height * scale));
    canvas.getContext("2d", { alpha: false }).drawImage(bitmap, 0, 0, canvas.width, canvas.height);
    const optimized = await new Promise(resolve => canvas.toBlob(resolve, "image/webp", 0.82));
    if (!optimized || optimized.size >= file.size) return file;
    const stem = file.name.replace(/\.[^.]+$/, "");
    return new File([optimized], `${stem}.webp`, { type: "image/webp", lastModified: file.lastModified });
  } catch (error) {
    console.warn("Photo optimization skipped; uploading the original.", error);
    return file;
  } finally { bitmap?.close?.(); }
}
function launchFloatingHearts(anchor) {
  const rect = anchor.getBoundingClientRect();
  const layer = document.createElement("span");
  layer.className = "photo-heart-burst";
  layer.setAttribute("aria-hidden", "true");
  layer.style.left = `${rect.left + rect.width / 2 + window.scrollX}px`;
  layer.style.top = `${rect.top + window.scrollY}px`;
  ["♥", "♡", "♥", "❤", "♡", "♥"].forEach((symbol, index) => {
    const heart = document.createElement("i");
    heart.textContent = symbol;
    heart.style.setProperty("--heart-x", `${(index - 2.5) * 24 + (Math.random() - .5) * 16}px`);
    heart.style.setProperty("--heart-delay", `${index * 65}ms`);
    layer.appendChild(heart);
  });
  document.body.appendChild(layer);
  window.setTimeout(() => layer.remove(), 1500);
}
function renderLikeState(button, photoPath) {
  const count = galleryLikes.filter(row => row.photo_path === photoPath).length;
  const liked = galleryLikes.some(row => row.photo_path === photoPath && row.visitor_id === getGuestLikeId());
  button.classList.toggle("is-liked", liked);
  button.setAttribute("aria-pressed", String(liked));
  button.setAttribute("aria-label", `${liked ? "Unlike" : "Like"} this photo; ${count} ${count === 1 ? "like" : "likes"}`);
  button.innerHTML = `<span aria-hidden="true">${liked ? "♥" : "♡"}</span><b>${count}</b>`;
}
async function loadGalleryLikes(client) {
  const { data, error } = await client.from(PHOTO_LIKES_TABLE).select("photo_path, visitor_id");
  if (error) {
    likesTableReady = false;
    console.warn("Photo likes are not set up yet. Run the new SQL migration in supabase-setup.sql.", error);
    return;
  }
  likesTableReady = true;
  galleryLikes = data || [];
  sharedGallery.querySelectorAll(".photo-like-button").forEach(button => renderLikeState(button, button.dataset.photoPath));
}
async function togglePhotoLike(button) {
  if (!likesTableReady) {
    setGalleryStatus("Photo likes need one quick database update. Run the latest supabase-setup.sql in your Supabase SQL Editor.", "warning");
    return;
  }
  const client = getSupabaseClient();
  const photoPath = button.dataset.photoPath;
  const visitorId = getGuestLikeId();
  const existing = galleryLikes.find(row => row.photo_path === photoPath && row.visitor_id === visitorId);
  button.disabled = true;
  try {
    if (existing) {
      const { error } = await client.from(PHOTO_LIKES_TABLE).delete().eq("photo_path", photoPath).eq("visitor_id", visitorId);
      if (error) throw error;
      galleryLikes = galleryLikes.filter(row => !(row.photo_path === photoPath && row.visitor_id === visitorId));
    } else {
      const { data, error } = await client.from(PHOTO_LIKES_TABLE).insert({ photo_path: photoPath, visitor_id: visitorId }).select("photo_path, visitor_id").single();
      if (error) {
        if (error.code === "23505") return;
        throw error;
      }
      galleryLikes.push(data || { photo_path: photoPath, visitor_id: visitorId });
      launchFloatingHearts(button);
    }
    renderLikeState(button, photoPath);
  } catch (error) {
    console.error("Could not update photo like:", error);
    setGalleryStatus("We couldn't save that like. Please try again.", "error");
  } finally { button.disabled = false; }
}
// Cinematic full-screen viewer for guest-uploaded wedding memories.
let weddingPhotoLightbox;
function openWeddingPhoto(url, alt = "A shared wedding memory") {
  if (!weddingPhotoLightbox) {
    weddingPhotoLightbox = document.createElement("div");
    weddingPhotoLightbox.className = "wedding-photo-lightbox";
    weddingPhotoLightbox.setAttribute("role", "dialog");
    weddingPhotoLightbox.setAttribute("aria-modal", "true");
    weddingPhotoLightbox.setAttribute("aria-label", "Wedding photo viewer");
    weddingPhotoLightbox.innerHTML = '<button class="lightbox-close" type="button" aria-label="Close photo">×</button><button class="lightbox-prev" type="button" aria-label="Previous photo">‹</button><img alt=""><button class="lightbox-next" type="button" aria-label="Next photo">›</button><p class="lightbox-caption">A little piece of forever</p>';
    document.body.appendChild(weddingPhotoLightbox);
    weddingPhotoLightbox.querySelector(".lightbox-close").addEventListener("click", closeWeddingPhoto);
    weddingPhotoLightbox.addEventListener("click", event => { if (event.target === weddingPhotoLightbox) closeWeddingPhoto(); });
    weddingPhotoLightbox.querySelector(".lightbox-prev").addEventListener("click", () => stepWeddingPhoto(-1));
    weddingPhotoLightbox.querySelector(".lightbox-next").addEventListener("click", () => stepWeddingPhoto(1));
  }
  const cards = [...document.querySelectorAll(".shared-gallery .guest-photo-card a")];
  window.weddingLightboxPhotos = cards.map(a => ({ src: a.href, alt: a.querySelector("img")?.alt || "Wedding memory" }));
  window.weddingLightboxIndex = Math.max(0, window.weddingLightboxPhotos.findIndex(photo => photo.src === url));
  showWeddingPhoto(url, alt);
  weddingPhotoLightbox.classList.add("is-open");
  document.body.classList.add("photo-viewer-open");
  weddingPhotoLightbox.querySelector(".lightbox-close").focus();
}
function showWeddingPhoto(url, alt) {
  const image = weddingPhotoLightbox.querySelector("img");
  image.src = url; image.alt = alt;
}
function stepWeddingPhoto(direction) {
  const photos = window.weddingLightboxPhotos || [];
  if (!photos.length) return;
  window.weddingLightboxIndex = (window.weddingLightboxIndex + direction + photos.length) % photos.length;
  const photo = photos[window.weddingLightboxIndex]; showWeddingPhoto(photo.src, photo.alt);
}
function closeWeddingPhoto() {
  if (!weddingPhotoLightbox) return;
  weddingPhotoLightbox.classList.remove("is-open"); document.body.classList.remove("photo-viewer-open");
}
document.addEventListener("keydown", event => {
  if (!weddingPhotoLightbox?.classList.contains("is-open")) return;
  if (event.key === "Escape") closeWeddingPhoto();
  if (event.key === "ArrowLeft") stepWeddingPhoto(-1);
  if (event.key === "ArrowRight") stepWeddingPhoto(1);
});
function addPhotoTilt(card) {
  if (window.matchMedia("(hover: none), (prefers-reduced-motion: reduce)").matches) return;
  card.addEventListener("pointermove", event => {
    const rect = card.getBoundingClientRect();
    const x = (event.clientX - rect.left) / rect.width - .5;
    const y = (event.clientY - rect.top) / rect.height - .5;
    card.style.setProperty("--tilt-x", `${-y * 5}deg`);
    card.style.setProperty("--tilt-y", `${x * 5}deg`);
  });
  card.addEventListener("pointerleave", () => { card.style.setProperty("--tilt-x", "0deg"); card.style.setProperty("--tilt-y", "0deg"); });
}

function makePhotoCard(url, name, index = 0) {
  const figure = document.createElement("figure");
  figure.className = "guest-photo-card photo-reveal";
  figure.style.setProperty("--photo-index", index % 12);
  figure.style.setProperty("--polaroid-tilt", `${(index % 2 ? 1 : -1) * (1.1 + (index % 3) * .35)}deg`);
  const link = document.createElement("a");
  const img = document.createElement("img");
  const caption = document.createElement("figcaption");
  const photoPath = `uploads/${name}`;
  link.href = url;
  link.target = "_blank";
  link.rel = "noopener noreferrer";
  link.addEventListener("click", event => { event.preventDefault(); openWeddingPhoto(url, "A shared wedding memory"); });
  img.src = url;
  img.alt = "A shared wedding memory";
  img.loading = "lazy";
  img.decoding = "async";
  caption.textContent = "A little piece of forever";
  link.appendChild(img);
  const footer = document.createElement("div");
  footer.className = "polaroid-footer";
  const note = document.createElement("span");
  note.textContent = name ? "A wedding memory" : "Louis & Faith";
  const like = document.createElement("button");
  like.type = "button";
  like.className = "photo-like-button";
  like.dataset.photoPath = photoPath;
  like.addEventListener("click", () => togglePhotoLike(like));
  renderLikeState(like, photoPath);
  footer.append(note, like);
  figure.append(link, caption, footer);
  addPhotoTilt(figure);
  return figure;
}
async function loadSharedWeddingPhotos({ quiet = false } = {}) {
  const client = getSupabaseClient();
  if (!client) {
    if (!quiet) {
      sharedGallery.replaceChildren();
      const message = document.createElement("p");
      message.className = "empty-wall";
      message.textContent = "The shared gallery is ready to connect. Add your Supabase project details in supabase-config.js.";
      sharedGallery.appendChild(message);
      setGalleryStatus("Storage setup required: add your Supabase URL and publishable key before guests can publish photos.", "warning");
    }
    return;
  }
  const { data, error } = await client.storage.from(galleryBucket).list("uploads", {
    limit: 200, offset: 0, sortBy: { column: "created_at", order: "desc" }
  });
  if (error) {
    if (!quiet) {
      sharedGallery.replaceChildren();
      const message = document.createElement("p");
      message.className = "empty-wall";
      message.textContent = "We couldn't load the shared gallery. Please check the Supabase setup and try again.";
      sharedGallery.appendChild(message);
      setGalleryStatus(`Gallery could not load: ${error.message}. Check that supabase-setup.sql has been run.`, "error");
    }
    return;
  }
  const photos = (data || []).filter(item => item.name && !item.name.startsWith("."));
  const signature = photos.map(item => item.name).join("|");
  if (signature !== lastPhotoNames) {
    lastPhotoNames = signature;
    sharedGallery.replaceChildren();
    if (!photos.length) {
      const message = document.createElement("p");
      message.className = "empty-wall";
      message.textContent = "No guest photos yet. Be the first to share a wedding memory!";
      sharedGallery.appendChild(message);
    } else {
      photos.forEach((item, index) => {
        const { data: publicData } = client.storage.from(galleryBucket).getPublicUrl(`uploads/${item.name}`);
        sharedGallery.appendChild(makePhotoCard(publicData.publicUrl, item.name, index));
      });
    }
    await loadGalleryLikes(client);
    if (photos.length && !quiet) {
      const newest = sharedGallery.querySelector(".guest-photo-card");
      if (newest) {
        newest.classList.add("is-new-memory");
        window.setTimeout(() => newest.classList.remove("is-new-memory"), 3200);
      }
    }
  }
  // Refresh counts so likes from other guests appear on this device too.
  await loadGalleryLikes(client);
  if (!quiet) setGalleryStatus(`${photos.length} shared ${photos.length === 1 ? "photo" : "photos"} · New uploads appear automatically.`, "success");
}
guestPhotoInput.addEventListener("change", () => {
  const files = [...guestPhotoInput.files];
  if (!files.length) return;
  const validFiles = files.filter(file => {
    if (!allowedPhotoTypes.includes(file.type)) {
      setGalleryStatus(`${file.name}: unsupported image type. Use JPG, PNG, WEBP or GIF.`, "error");
      return false;
    }
    if (file.size > maxPhotoBytes) {
      setGalleryStatus(`${file.name}: larger than the 10 MB limit.`, "error");
      return false;
    }
    return true;
  });
  if (validFiles.length) {
    const existing = new Set(pendingGuestPhotos.map(file => `${file.name}:${file.size}:${file.lastModified}`));
    validFiles.forEach(file => {
      const key = `${file.name}:${file.size}:${file.lastModified}`;
      if (!existing.has(key)) pendingGuestPhotos.push(file);
    });
    renderUploadPreviews();
    if (!getSupabaseClient()) setGalleryStatus(`${pendingGuestPhotos.length} photo(s) selected. The site administrator must connect Supabase before these can be saved online.`, "warning");
    else setGalleryStatus(`${pendingGuestPhotos.length} photo(s) ready. Select Upload Photos when you're happy with your selection.`, "info");
  }
  guestPhotoInput.value = "";
});
uploadPhotosButton.addEventListener("click", async () => {
  if (uploadInProgress || !pendingGuestPhotos.length) return;
  const client = getSupabaseClient();
  if (!client) {
    setGalleryStatus("Your photos are selected, but online storage is not connected yet. Add the Supabase URL and publishable key in supabase-config.js, then try again.", "warning");
    return;
  }
  uploadInProgress = true;
  updateUploadButton();
  const failedPhotos = [];
  let uploaded = 0, completed = 0;
  const total = pendingGuestPhotos.length;
  const photosToUpload = [...pendingGuestPhotos];
  setGalleryStatus(`Preparing ${total} ${total === 1 ? "photo" : "photos"} for faster upload…`, "info");
  const uploadOne = async originalFile => {
    try {
      const file = await optimizeGuestPhoto(originalFile);
      const extension = file.type === "image/jpeg" ? "jpg" : file.type === "image/png" ? "png" : file.type === "image/gif" ? "gif" : "webp";
      const uniqueId = window.crypto?.randomUUID ? window.crypto.randomUUID() : `${Date.now()}-${Math.random().toString(36).slice(2)}`;
      const safeName = `${Date.now()}-${uniqueId}.${extension}`;
      const { error } = await client.storage.from(galleryBucket).upload(`uploads/${safeName}`, file, { cacheControl: "3600", contentType: file.type, upsert: false });
      if (error) throw error;
      uploaded++;
    } catch (error) {
      failedPhotos.push(originalFile);
      console.error(`Could not upload ${originalFile.name}:`, error);
    } finally {
      completed++;
      setGalleryStatus(`Uploading photos: ${completed} of ${total} processed (${uploaded} saved)…`, "info");
    }
  };
  for (let i = 0; i < photosToUpload.length; i += 2) await Promise.all(photosToUpload.slice(i, i + 2).map(uploadOne));
  pendingGuestPhotos = failedPhotos;
  uploadInProgress = false;
  renderUploadPreviews();
  if (uploaded) {
    setGalleryStatus(`${uploaded} ${uploaded === 1 ? "photo was" : "photos were"} uploaded successfully and saved to the shared gallery.${failedPhotos.length ? ` ${failedPhotos.length} failed; select Upload Photos to retry.` : ""}`, failedPhotos.length ? "warning" : "success");
    await loadSharedWeddingPhotos();
    if (failedPhotos.length) setGalleryStatus(`${uploaded} ${uploaded === 1 ? "photo was" : "photos were"} saved. ${failedPhotos.length} photo(s) still need to be uploaded; select Upload Photos to retry.`, "warning");
    else launchCelebration();
  } else setGalleryStatus("No photos were uploaded. Check your connection and Supabase Storage policies, then try again.", "error");
});
loadSharedWeddingPhotos();
window.setInterval(() => {
  if (document.visibilityState === "visible") loadSharedWeddingPhotos({ quiet: true });
}, 12000);
document.addEventListener("visibilitychange", () => {
  if (document.visibilityState === "visible") loadSharedWeddingPhotos({ quiet: true });
});
// Small, short-lived champagne confetti celebration.
function launchCelebration() {
  const layer = document.getElementById("confettiLayer");
  layer.replaceChildren();
  for (let i = 0; i < 90; i++) {
    const piece = document.createElement("i");
    piece.className = "confetti-piece";
    piece.style.left = `${Math.random() * 100}%`;
    piece.style.animationDelay = `${Math.random() * 0.65}s`;
    piece.style.setProperty("--drift", `${(Math.random() - 0.5) * 220}px`);
    layer.appendChild(piece);
  }
  window.setTimeout(() => layer.replaceChildren(), 3800);
}
document.getElementById("celebrateButton").addEventListener("click", launchCelebration);
