class SpacePlayer {
  constructor(playlist) {
    this.playlist = playlist;
    this.currentIndex = 0;
    this.isPlaying = false;

    this.audio = document.getElementById("audio-engine");
    this.coverEl = document.getElementById("player-cover");
    this.titleEl = document.getElementById("player-title");
    this.artistEl = document.getElementById("player-artist");
    this.playPauseBtn = document.getElementById("play-pause-btn");
    this.playIcon = document.getElementById("play-icon");
    this.pauseIcon = document.getElementById("pause-icon");
    this.prevBtn = document.getElementById("prev-btn");
    this.nextBtn = document.getElementById("next-btn");
    this.progressContainer = document.getElementById("progress-container");
    this.progressFill = document.getElementById("progress-fill");
    this.currentTimeEl = document.getElementById("current-time");
    this.totalDurationEl = document.getElementById("total-duration");
    this.volumeSlider = document.getElementById("volume-slider");
    this.equalizer = document.getElementById("equalizer");
    this.playlistToggleBtn = document.getElementById("playlist-toggle-btn");
    this.playlistPopover = document.getElementById("playlist-popover");
    this.playlistItemsEl = document.getElementById("playlist-items");

    this.audio.volume = 0.8;
    this.initEvents();
    this.renderPlaylist();
    this.loadTrack(0, false);
  }

  initEvents() {
    this.playPauseBtn.addEventListener("click", () => this.togglePlay());
    this.prevBtn.addEventListener("click", () => this.prevTrack());
    this.nextBtn.addEventListener("click", () => this.nextTrack());

    this.audio.addEventListener("timeupdate", () => this.updateProgress());
    this.audio.addEventListener("loadedmetadata", () => {
      this.totalDurationEl.textContent = this.formatTime(this.audio.duration);
    });
    this.audio.addEventListener("ended", () => this.nextTrack());

    this.audio.addEventListener("error", () => {
      const currentTrack = this.playlist[this.currentIndex];
      console.error(`No se pudo cargar el audio: ${currentTrack?.src}`);
      this.isPlaying = false;
      this.updatePlayPauseUI();
    });

    this.progressContainer.addEventListener("click", (e) => {
      const width = this.progressContainer.clientWidth;
      const clickX = e.offsetX;
      if (this.audio.duration) {
        this.audio.currentTime = (clickX / width) * this.audio.duration;
      }
    });

    this.volumeSlider.addEventListener("input", (e) => {
      this.audio.volume = e.target.value;
    });

    this.playlistToggleBtn.addEventListener("click", () => {
      this.playlistPopover.classList.toggle("hidden");
    });

    // Cerrar popover de playlist si se hace clic fuera
    document.addEventListener("click", (e) => {
      if (
        !this.playlistPopover.contains(e.target) &&
        !this.playlistToggleBtn.contains(e.target)
      ) {
        this.playlistPopover.classList.add("hidden");
      }
    });
  }

  loadTrack(index, autoPlay = true) {
    if (!this.playlist.length) return;
    this.currentIndex = (index + this.playlist.length) % this.playlist.length;
    const track = this.playlist[this.currentIndex];

    this.audio.src = encodeURI(track.src);
    this.audio.load();

    this.coverEl.src = track.cover;
    this.titleEl.textContent = track.title;
    this.artistEl.textContent = track.artist;
    this.progressFill.style.width = "0%";
    this.currentTimeEl.textContent = "0:00";
    this.totalDurationEl.textContent = "0:00";

    this.updatePlaylistActiveUI();

    if (autoPlay) {
      this.play();
    }
  }

  play() {
    const playPromise = this.audio.play();
    if (playPromise !== undefined) {
      playPromise
        .then(() => {
          this.isPlaying = true;
          this.updatePlayPauseUI();
        })
        .catch((err) => {
          console.warn("Reproducción bloqueada o pendiente de interacción:", err);
          this.isPlaying = false;
          this.updatePlayPauseUI();
        });
    }
  }

  pause() {
    this.audio.pause();
    this.isPlaying = false;
    this.updatePlayPauseUI();
  }

  togglePlay() {
    if (this.isPlaying) {
      this.pause();
    } else {
      this.play();
    }
  }

  prevTrack() {
    // Si lleva más de 3 segundos reproduciéndose, reinicia la canción actual
    if (this.audio.currentTime > 3) {
      this.audio.currentTime = 0;
      if (!this.isPlaying) {
        this.play();
      }
      return;
    }

    const newIndex = (this.currentIndex - 1 + this.playlist.length) % this.playlist.length;
    this.loadTrack(newIndex, true);
  }

  nextTrack() {
    const newIndex = (this.currentIndex + 1) % this.playlist.length;
    this.loadTrack(newIndex, true);
  }

  updatePlayPauseUI() {
    if (this.isPlaying) {
      this.playIcon.classList.add("hidden");
      this.pauseIcon.classList.remove("hidden");
      this.equalizer.classList.remove("paused");
    } else {
      this.playIcon.classList.remove("hidden");
      this.pauseIcon.classList.add("hidden");
      this.equalizer.classList.add("paused");
    }
  }

  updateProgress() {
    if (!this.audio.duration) return;
    const percent = (this.audio.currentTime / this.audio.duration) * 100;
    this.progressFill.style.width = `${percent}%`;
    this.currentTimeEl.textContent = this.formatTime(this.audio.currentTime);
  }

  formatTime(seconds) {
    if (isNaN(seconds)) return "0:00";
    const mins = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);
    return `${mins}:${secs < 10 ? "0" : ""}${secs}`;
  }

  renderPlaylist() {
    this.playlistItemsEl.innerHTML = "";
    this.playlist.forEach((track, idx) => {
      const li = document.createElement("li");
      li.className = "playlist-item";
      li.dataset.index = idx;
      li.innerHTML = `
        <div class="playlist-item-info">
          <span class="playlist-item-title">${idx + 1}. ${track.title}</span>
          <span class="playlist-item-artist">${track.artist}</span>
        </div>
        <span>🪐</span>
      `;
      li.addEventListener("click", () => {
        this.loadTrack(idx, true);
        this.playlistPopover.classList.add("hidden");
      });
      this.playlistItemsEl.appendChild(li);
    });
  }

  updatePlaylistActiveUI() {
    const items = this.playlistItemsEl.querySelectorAll(".playlist-item");
    items.forEach((item, idx) => {
      item.classList.toggle("active", idx === this.currentIndex);
    });
  }
}