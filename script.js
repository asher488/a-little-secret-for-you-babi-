
const CONFIG = {
  password: "12222026",
  recipient: "babi",
  sender: "your babi",
  date: "December 22, 2026",

  letter: `Happy another month sa atin, babi ko!

Gusto ko lang samantalahin ang araw na ito para ipaalala sa'yo kung gaano ako kasaya at kapasalamat na dumating ka sa buhay ko. Hindi man palaging perpekto ang lahat, pero you make my ordinary days feel more special just by being part of them.

Salamat sa pagmamahal, pag-unawa, oras, at sa lahat ng simpleng bagay na ginagawa mo para sa akin. Kahit minsan hindi ko nasasabi, I appreciate every little thing you do. Masaya ako sa bawat kwentuhan, tawanan, lambingan, at kahit sa simpleng sandali na magkasama tayo.

Alam kong may mga pagkakataong hindi tayo nagkakaintindihan at may mga tampuhan din, pero sana huwag tayong magsawang ayusin ang lahat. I hope we never get tired of choosing each other, even on the difficult days. Gusto kong patuloy tayong matuto, mag-unawaan, at mas mahalin ang isa't isa habang tumatagal.

Marami pa akong gustong maranasan kasama ka. More dates, more pictures, more laughter, and more beautiful memories with you. Gusto kong nandiyan ako para suportahan ka sa mga pangarap mo at samahan ka sa bawat hakbang ng buhay.

I may not be perfect, but I promise to keep trying to love you better. Sana hindi ka mapagod na makasama ako, dahil ako, gusto ko pang gumawa ng napakaraming alaala kasama ka.

I hope you always remember how special you are to me. You are loved, appreciated, and someone I never want to lose.

Mahal na mahal kita, babi. Salamat dahil ikaw ang kasama ko sa kwentong ito. Sana marami pa tayong buwan at taon na pagsasaluhan.

No matter what happens, I'll keep choosing you. It's always you, babi. ♡`
};

document.addEventListener("DOMContentLoaded", () => {

  // PERSONALIZED TEXT
  const setText = (id, value) => {
    const element = document.getElementById(id);
    if (element) element.textContent = value;
  };

  setText("landingName", CONFIG.recipient);
  setText("letterName", CONFIG.recipient);
  setText("insideName", CONFIG.recipient);
  setText("senderName", CONFIG.sender);
  setText("specialDate", CONFIG.date);
  setText("letterText", CONFIG.letter);

  // BACKGROUND MUSIC
  const music = document.getElementById("bgMusic");
  const musicBtn = document.getElementById("musicBtn");
  const musicLabel = document.getElementById("musicLabel");

  async function playBackgroundMusic() {
    if (!music) return false;

    try {
      await music.play();
      if (musicLabel) musicLabel.textContent = "MUSIC ON";
      return true;
    } catch (error) {
      console.log("Browser blocked automatic music playback:", error);
      if (musicLabel) musicLabel.textContent = "TAP TO PLAY";
      return false;
    }
  }

  // PASSWORD UNLOCK
  const lockScreen = document.getElementById("lockScreen");
  const websiteContent = document.getElementById("websiteContent");
  const passwordForm = document.getElementById("passwordForm");
  const passwordInput = document.getElementById("passwordInput");
  const passwordMessage = document.getElementById("passwordMessage");

  if (passwordForm) {
    passwordForm.addEventListener("submit", (event) => {
      event.preventDefault();

      if (passwordInput.value.trim() === CONFIG.password) {
        passwordMessage.textContent = "";

        // Try to play music immediately after correct password
        playBackgroundMusic();

        lockScreen.classList.add("unlocking");

        setTimeout(() => {
          lockScreen.classList.add("hidden");
          websiteContent.classList.remove("website-locked");
          websiteContent.classList.add("website-unlocked");
        }, 900);

      } else {
        passwordMessage.textContent = "Not quite, babi. Try again. ♡";
        passwordInput.value = "";
        passwordInput.focus();
      }
    });
  }

  // OPEN GIFT BUTTON
  const openGift = document.getElementById("openGift");

  if (openGift) {
    openGift.addEventListener("click", () => {
      // Backup attempt to play music
      if (music && music.paused) {
        playBackgroundMusic();
      }

      const journey = document.getElementById("journey");
      if (journey) {
        journey.scrollIntoView({
          behavior: "smooth"
        });
      }
    });
  }

  // MUSIC BUTTON: MANUAL ON/OFF
  if (musicBtn && music) {
    musicBtn.addEventListener("click", async () => {
      if (music.paused) {
        await playBackgroundMusic();
      } else {
        music.pause();
        if (musicLabel) musicLabel.textContent = "MUSIC OFF";
      }
    });
  }

  // ENVELOPE
  const envelope = document.getElementById("envelope");
  const openLetter = document.getElementById("openLetter");

  function toggleEnvelope() {
    if (envelope) {
      envelope.classList.toggle("open");
    }
  }

  if (envelope) {
    envelope.addEventListener("click", toggleEnvelope);

    envelope.addEventListener("keydown", (event) => {
      if (event.key === "Enter" || event.key === " ") {
        event.preventDefault();
        toggleEnvelope();
      }
    });
  }

  if (openLetter) {
    openLetter.addEventListener("click", () => {
      if (envelope) envelope.classList.add("open");
    });
  }

  // PHOTO GALLERY LIGHTBOX
  const photoLightbox = document.getElementById("photoLightbox");
  const lightboxImage = document.getElementById("lightboxImage");
  const lightboxCaption = document.getElementById("lightboxCaption");
  const lightboxClose = document.getElementById("lightboxClose");

  function closePhotoLightbox() {
    if (!photoLightbox) return;
    photoLightbox.classList.remove("show");
    photoLightbox.setAttribute("aria-hidden", "true");
    if (lightboxImage) lightboxImage.src = "";
  }

  document.querySelectorAll(".memory").forEach((card) => {
    card.addEventListener("click", () => {
      const image = card.querySelector("img");
      const caption = card.querySelector("figcaption span");

      if (!image || !photoLightbox || !lightboxImage) return;

      lightboxImage.src = image.src;
      lightboxImage.alt = image.alt;

      if (lightboxCaption) {
        lightboxCaption.textContent = caption
          ? caption.textContent
          : "A favorite memory ♡";
      }

      photoLightbox.classList.add("show");
      photoLightbox.setAttribute("aria-hidden", "false");
    });
  });

  if (lightboxClose) {
    lightboxClose.addEventListener("click", closePhotoLightbox);
  }

  if (photoLightbox) {
    photoLightbox.addEventListener("click", (event) => {
      if (event.target === photoLightbox) {
        closePhotoLightbox();
      }
    });
  }

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") closePhotoLightbox();
  });

  // REPLAY BUTTON
  const replay = document.getElementById("replay");

  if (replay) {
    replay.addEventListener("click", () => {
      if (envelope) envelope.classList.remove("open");

      window.scrollTo({
        top: 0,
        behavior: "smooth"
      });
    });
  }

  // FLOATING HEARTS
  function createHeart() {
    if (!websiteContent || websiteContent.classList.contains("website-locked")) {
      return;
    }

    const heart = document.createElement("div");
    heart.className = "floating-heart";
    heart.textContent = "♡";
    heart.style.left = Math.random() * 100 + "vw";
    heart.style.fontSize = (14 + Math.random() * 14) + "px";
    heart.style.animationDuration = (5 + Math.random() * 4) + "s";

    document.body.appendChild(heart);

    setTimeout(() => heart.remove(), 9000);
  }

  setInterval(createHeart, 1600);

});
