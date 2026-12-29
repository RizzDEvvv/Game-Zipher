(() => {
  "use strict";

  const el = (id) => document.getElementById(id);

  const versionEl = el("version");
  const changesEl = el("changes");
  const statusEl = el("status");
  const downloadBtn = el("downloadBtn");
  const counter = el("totalDownloads");

  // Repository resmi Game Zipher
  const GITHUB_REPO = "RizzDEvvv/Game-Zipher";

  // Memuat versi, changelog, dan tombol download
  async function loadReleaseInfo() {
    try {
      const response = await fetch(
        `version.json?t=${Date.now()}`,
        { cache: "no-store" }
      );

      if (!response.ok) {
        throw new Error(`HTTP ${response.status}`);
      }

      const data = await response.json();

      if (
        !data ||
        typeof data.latestVersionName !== "string" ||
        !Number.isFinite(Number(data.latestVersionCode))
      ) {
        throw new Error("Format version.json tidak valid");
      }

      versionEl.textContent =
        `Versi terbaru: ${data.latestVersionName} (build ${data.latestVersionCode})`;

      changesEl.replaceChildren();

      const notes = Array.isArray(data.changelog)
        ? data.changelog
        : [];

      if (notes.length) {
        notes.forEach((note) => {
          const item = document.createElement("li");
          item.textContent = String(note);
          changesEl.appendChild(item);
        });
      } else {
        const item = document.createElement("li");
        item.textContent = "Belum ada catatan perubahan.";
        changesEl.appendChild(item);
      }

      if (
        typeof data.downloadUrl !== "string" ||
        !data.downloadUrl.trim()
      ) {
        throw new Error("Tautan APK belum tersedia");
      }

      const url = new URL(data.downloadUrl, window.location.href);

      const safeProtocol =
        url.protocol === "https:" ||
        (
          url.origin === window.location.origin &&
          url.protocol === "http:"
        );

      if (!safeProtocol) {
        throw new Error("Tautan download tidak aman");
      }

      downloadBtn.href = url.href;
      downloadBtn.hidden = false;
      downloadBtn.setAttribute("rel", "noopener noreferrer");
      statusEl.textContent = "";

    } catch (error) {
      downloadBtn.hidden = true;

      statusEl.textContent =
        "Informasi rilis belum dapat dimuat. Coba muat ulang halaman beberapa saat lagi.";

      console.error("Game Zipher release info:", error);
    }
  }

  // Menghitung total download APK dari semua GitHub Releases
  async function loadTotalDownloads() {
    if (!counter) return;

    try {
      let total = 0;
      let page = 1;

      while (true) {
        const response = await fetch(
          `https://api.github.com/repos/${GITHUB_REPO}/releases?per_page=100&page=${page}`
        );

        if (!response.ok) {
          throw new Error(`GitHub API HTTP ${response.status}`);
        }

        const releases = await response.json();

        if (!Array.isArray(releases)) {
          throw new Error("Format data GitHub tidak valid");
        }

        releases.forEach((release) => {
          if (!Array.isArray(release.assets)) return;

          release.assets.forEach((asset) => {
            if (
              typeof asset.name === "string" &&
              asset.name.toLowerCase().endsWith(".apk")
            ) {
              total += Number(asset.download_count) || 0;
            }
          });
        });

        if (releases.length < 100) break;

        page++;
      }

      counter.textContent = total.toLocaleString("id-ID");

    } catch (error) {
      counter.textContent = "Tidak tersedia";
      console.error("Game Zipher download counter:", error);
    }
  }

  // Menu navigasi mobile
  const menuToggle = el("menuToggle");
  const mainNav = el("mainNav");

  menuToggle?.addEventListener("click", () => {
    const isOpen = mainNav.classList.toggle("open");
    menuToggle.setAttribute("aria-expanded", String(isOpen));
  });

  mainNav?.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      mainNav.classList.remove("open");
      menuToggle?.setAttribute("aria-expanded", "false");
    });
  });

  // Tahun otomatis
  el("year").textContent = new Date().getFullYear();

  // Jalankan fitur
  loadReleaseInfo();
  loadTotalDownloads();

})();
