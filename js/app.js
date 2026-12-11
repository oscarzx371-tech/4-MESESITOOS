document.addEventListener("DOMContentLoaded", () => {
  const player = new SpacePlayer(SITE_DATA.playlist);

  const welcomeOverlay = document.getElementById("welcome-overlay");
  const enterBtn = document.getElementById("enter-universe-btn");
  const mainContent = document.getElementById("main-content");
  const playerBar = document.getElementById("spotify-player");

  // Desbloqueo de audio y transición al sitio principal
  enterBtn.addEventListener("click", () => {
    welcomeOverlay.classList.add("fade-out");
    mainContent.classList.remove("hidden");
    playerBar.classList.remove("hidden");
    player.play();

    setTimeout(() => {
      welcomeOverlay.style.display = "none";
    }, 800);
  });
function renderStoryOrbit() {
    const storyContainer = document.getElementById("story-long-text");
    const leftPhotosEl = document.getElementById("story-photos-left");
    const rightPhotosEl = document.getElementById("story-photos-right");

    if (!storyContainer || !leftPhotosEl || !rightPhotosEl) return;

    const paragraphs = SITE_DATA.longStoryParagraphs || [];
    storyContainer.innerHTML = paragraphs
      .map((text) => `<p class="story-paragraph">${text}</p>`)
      .join("");

    leftPhotosEl.innerHTML = "";
    rightPhotosEl.innerHTML = "";

    const tiltClasses = ["tilt-neg-sm", "tilt-pos-sm", "tilt-neg-md", "tilt-pos-md"];
    const photos = SITE_DATA.aroundStoryPhotos || [];

    photos.forEach((photo, index) => {
      const figure = document.createElement("figure");
      const tiltClass = tiltClasses[index % tiltClasses.length];
      figure.className = `orbit-photo-card ${tiltClass}`;
      figure.style.animationDelay = `${(index % 5) * 0.7}s`;

      figure.innerHTML = `
        <div class="orbit-photo-frame">
          <img src="${photo.src}" alt="${photo.caption || "Foto de nosotros"}" loading="lazy">
        </div>
        ${photo.caption ? `<figcaption class="orbit-photo-caption">${photo.caption}</figcaption>` : ""}
      `;

      if (index % 2 === 0) {
        leftPhotosEl.appendChild(figure);
      } else {
        rightPhotosEl.appendChild(figure);
      }
    });
  }

  renderStoryOrbit();
  function initScrollPhotoReaction() {
    const cards = Array.from(document.querySelectorAll(".orbit-photo-card"));
    if (!cards.length) return;

    let lastScrollY = window.scrollY;
    let velocity = 0;
    let ticking = false;

    function updateCards() {
      const vh = window.innerHeight || 800;

      // Suaviza la velocidad del scroll para que la reacción sea orgánica
      velocity *= 0.85;

      cards.forEach((card, idx) => {
        const rect = card.getBoundingClientRect();
        const centerDist = (rect.top + rect.height / 2 - vh / 2) / vh;
        const speed = idx % 2 === 0 ? -26 : 26;
        const offset = Math.max(-36, Math.min(36, centerDist * speed));
        const tiltReaction = Math.max(-4, Math.min(4, velocity * (idx % 2 === 0 ? 0.14 : -0.14)));

        card.style.setProperty("--scroll-offset", `${offset.toFixed(1)}px`);
        card.style.setProperty("--scroll-tilt", `${tiltReaction.toFixed(2)}deg`);
      });

      ticking = false;
    }

    window.addEventListener(
      "scroll",
      () => {
        const currentY = window.scrollY;
        velocity = currentY - lastScrollY;
        lastScrollY = currentY;

        if (!ticking) {
          requestAnimationFrame(updateCards);
          ticking = true;
        }
      },
      { passive: true }
    );

    updateCards();
  }

  initScrollPhotoReaction();
  // Contador en tiempo real
  function updateCounter() {
    const now = new Date();
    const diff = now - SITE_DATA.startDate;

    if (diff > 0) {
      const days = Math.floor(diff / (1000 * 60 * 60 * 24));
      const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
      const minutes = Math.floor((diff / 1000 / 60) % 60);
      const seconds = Math.floor((diff / 1000) % 60);

      document.getElementById("count-days").textContent = days;
      document.getElementById("count-hours").textContent = String(hours).padStart(2, "0");
      document.getElementById("count-minutes").textContent = String(minutes).padStart(2, "0");
      document.getElementById("count-seconds").textContent = String(seconds).padStart(2, "0");
    }
  }
  setInterval(updateCounter, 1000);
  updateCounter();

  // Renderizado de tarjetas de recuerdos
  const memoriesGrid = document.getElementById("memories-grid");
  const modalBackdrop = document.getElementById("memory-modal");
  const closeModalBtn = document.getElementById("close-modal-btn");

  function renderMemories() {
    memoriesGrid.innerHTML = "";
    SITE_DATA.memories.forEach((memory) => {
      const card = document.createElement("article");
      card.className = "memory-card";

      const keywordsHTML = memory.keywords
        .map((kw) => `<span class="keyword-pill">${kw}</span>`)
        .join("");

      card.innerHTML = `
        <div class="memory-img-container">
          <img src="${memory.image}" alt="${memory.title}" loading="lazy">
          <span class="memory-date-badge">${memory.date}</span>
        </div>
        <div class="memory-content">
          <div>
            <h4 class="memory-title">${memory.title}</h4>
            <div class="memory-keywords">${keywordsHTML}</div>
          </div>
          <p class="memory-excerpt">${memory.story}</p>
        </div>
      `;

      card.addEventListener("click", () => openMemoryModal(memory));
      memoriesGrid.appendChild(card);
    });
  }

  function openMemoryModal(memory) {
    document.getElementById("modal-img").src = memory.image;
    document.getElementById("modal-date").textContent = memory.date;
    document.getElementById("modal-title").textContent = memory.title;
    document.getElementById("modal-story").textContent = memory.story;

    const modalKeywords = document.getElementById("modal-keywords");
    modalKeywords.innerHTML = memory.keywords
      .map((kw) => `<span class="keyword-pill">${kw}</span>`)
      .join("");

    modalBackdrop.classList.remove("hidden");
  }

  closeModalBtn.addEventListener("click", () => {
    modalBackdrop.classList.add("hidden");
  });

  modalBackdrop.addEventListener("click", (e) => {
    if (e.target === modalBackdrop) {
      modalBackdrop.classList.add("hidden");
    }
  });

  renderMemories();
});