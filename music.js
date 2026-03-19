// Offline "Now Playing" widget using local MP3 files.
// Browsers often block autoplay with sound. We try autoplay on refresh,
// but user may need to press Play once.

(() => {
  const tracks = window.musicTracks || [];

  const audio = new Audio();
  audio.preload = "metadata";

  let index = 0;
  let isPlaying = false;

  const themeReady = () => true;
  themeReady();

  const toggleBtn = document.getElementById("music-toggle");
  const nextBtn = document.getElementById("music-next");
  const prevBtn = document.getElementById("music-prev");
  const playlistToggle = document.getElementById("playlist-toggle");
  const closePlaylist = document.getElementById("close-playlist");
  const playlistSection = document.getElementById("playlist-section");
  const playlistItems = document.getElementById("playlist-items");
  const playlistCount = document.getElementById("playlist-count");

  const titleEl = document.getElementById("now-playing-title");
  const artistEl = document.getElementById("now-playing-artist");
  const statusEl = document.getElementById("music-status");
  const eqEl = document.getElementById("music-eq");

  if (!toggleBtn || !nextBtn || !prevBtn || !playlistToggle || !playlistSection || !playlistItems || !titleEl || !artistEl) return;

  function setEqVisible(visible) {
    if (!eqEl) return;
    eqEl.style.opacity = visible ? "1" : "0";
    eqEl.style.pointerEvents = visible ? "auto" : "none";
    eqEl.setAttribute("aria-hidden", visible ? "false" : "true");
  }

  function setStatus(text) {
    if (!statusEl) return;
    if (!text) {
      statusEl.classList.add("hidden");
      statusEl.textContent = "";
      return;
    }
    statusEl.classList.remove("hidden");
    statusEl.textContent = text;
  }

  function persist() {
    try {
      localStorage.setItem("musicIndex", String(index));
      localStorage.setItem("musicTime", String(audio.currentTime || 0));
    } catch (e) {
      // Ignore storage errors (private mode, etc.)
    }
  }

  function applyTrackMeta(i) {
    const t = tracks[i];
    if (!t) {
      titleEl.textContent = "No tracks configured";
      artistEl.textContent = "";
      return;
    }

    titleEl.textContent = t.title;
    artistEl.textContent = t.artist;
    
    // Update album artwork if available
    const artworkEl = document.getElementById("now-playing-artwork");
    if (artworkEl && t.artwork) {
      artworkEl.src = t.artwork;
    }
  }

  function renderPlaylist() {
    if (!playlistItems || !tracks.length) return;
    
    playlistItems.innerHTML = tracks.map((track, i) => `
      <div class="playlist-item flex items-center gap-3 p-2 rounded-lg hover:bg-[var(--bg-secondary)] cursor-pointer transition-colors ${i === index ? 'bg-[var(--accent-muted)] border border-[var(--accent)]' : ''}" data-index="${i}">
        <div class="w-8 h-8 rounded overflow-hidden flex-shrink-0 bg-[var(--accent-muted)]">
          <img src="${track.artwork || 'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=300&h=300&fit=crop'}" alt="${track.title}" class="w-full h-full object-cover" onerror="this.style.display='none'; this.nextElementSibling.style.display='flex';"/>
          <div class="w-full h-full hidden items-center justify-center text-[var(--accent)] text-xs">
            ♫
          </div>
        </div>
        <div class="flex-1 min-w-0">
          <p class="text-sm font-medium truncate ${i === index ? 'text-[var(--accent)]' : 'text-[var(--fg-primary)]'}">${track.title}</p>
          <p class="text-xs text-[var(--fg-muted)] truncate">${track.artist}</p>
        </div>
        ${i === index && isPlaying ? 
          '<div class="w-2 h-2 bg-[var(--accent)] rounded-full animate-pulse flex-shrink-0"></div>' : 
          '<span class="text-xs text-[var(--fg-muted)] flex-shrink-0">' + (i + 1) + '</span>'
        }
      </div>
    `).join('');

    // Update playlist count
    if (playlistCount) {
      playlistCount.textContent = tracks.length;
    }

    // Add click handlers to playlist items
    document.querySelectorAll('.playlist-item').forEach(item => {
      item.addEventListener('click', () => {
        const itemIndex = parseInt(item.dataset.index);
        if (!isNaN(itemIndex)) {
          loadTrack(itemIndex);
          isPlaying = true;
          updateToggleUI();
          playAttempt();
          renderPlaylist(); // Re-render to update active state
        }
      });
    });
  }

  function togglePlaylist() {
    if (!playlistSection) return;
    const isHidden = playlistSection.classList.contains('hidden');
    playlistSection.classList.toggle('hidden', !isHidden);
    if (isHidden) {
      renderPlaylist();
    }
  }

  function loadTrack(i) {
    if (!tracks.length) return;
    index = ((i % tracks.length) + tracks.length) % tracks.length;
    const t = tracks[index];
    audio.src = t.src;
    audio.load();
    applyTrackMeta(index);
    renderPlaylist(); // Update playlist to show active track
  }

  function playAttempt() {
    setEqVisible(true);
    setStatus("");
    const p = audio.play();
    if (p && typeof p.catch === "function") {
      return p.catch(() => {
        // Autoplay blocked; show a hint and keep UI in "paused" state.
        setEqVisible(false);
        isPlaying = false;
        toggleBtn.setAttribute("aria-label", "Play music");
        toggleBtn.dataset.playing = "false";
        setStatus("Tap Play to start music");
      });
    }
    return Promise.resolve();
  }

  function updateToggleUI() {
    toggleBtn.dataset.playing = isPlaying ? "true" : "false";
    toggleBtn.setAttribute("aria-label", isPlaying ? "Pause music" : "Play music");
    // Swap icon by using textContent (we keep the button accessible).
    toggleBtn.innerHTML = isPlaying
      ? '<span class="text-base" aria-hidden="true">⏸</span>'
      : '<span class="text-base" aria-hidden="true">▶</span>';
  }

  function togglePlay() {
    if (!tracks.length) return;
    if (audio.paused) {
      // Resume from saved time when possible.
      try {
        const time = Number(localStorage.getItem("musicTime") || "0");
        if (Number.isFinite(time) && time > 0) {
          audio.currentTime = time;
        }
      } catch (e) {
        // ignore
      }

      isPlaying = true;
      updateToggleUI();
      playAttempt();
    } else {
      audio.pause();
      isPlaying = false;
      updateToggleUI();
      setEqVisible(false);
      persist();
    }
  }

  function nextTrack() {
    if (!tracks.length) return;
    persist();
    loadTrack(index + 1);
    isPlaying = true;
    updateToggleUI();
    playAttempt();
  }

  function prevTrack() {
    if (!tracks.length) return;
    persist();
    loadTrack(index - 1);
    isPlaying = true;
    updateToggleUI();
    playAttempt();
  }

  toggleBtn.addEventListener("click", togglePlay);
  nextBtn.addEventListener("click", nextTrack);
  prevBtn.addEventListener("click", prevTrack);
  playlistToggle.addEventListener("click", togglePlaylist);
  closePlaylist.addEventListener("click", () => {
    playlistSection.classList.add("hidden");
  });

  audio.addEventListener("play", () => {
    isPlaying = true;
    updateToggleUI();
    setEqVisible(true);
    setStatus("");
    renderPlaylist(); // Update playlist to show playing state
  });

  audio.addEventListener("pause", () => {
    isPlaying = false;
    updateToggleUI();
    setEqVisible(false);
    renderPlaylist(); // Update playlist to show paused state
  });

  audio.addEventListener("timeupdate", () => {
    // Keep it lightweight: store approx every few seconds.
    if (Math.floor(audio.currentTime) % 7 === 0) persist();
  });

  audio.addEventListener("ended", () => {
    nextTrack();
  });

  // Initialize: restore index and try to autoplay.
  let restored = 0;
  try {
    restored = Number(localStorage.getItem("musicIndex") || "0");
    const safe = Number.isFinite(restored) ? restored : 0;
    index = safe;
  } catch (e) {
    index = 0;
  }

  applyTrackMeta(index);
  loadTrack(index);
  updateToggleUI();
  setEqVisible(false);
  setStatus("");
  renderPlaylist(); // Initialize playlist

  // Autoplay on refresh. If blocked, user will see "Tap Play".
  // Only attempt if we have tracks.
  if (tracks.length) {
    playAttempt();
  } else {
    setStatus("Add MP3 files and update `music-tracks.js`");
  }
})();

