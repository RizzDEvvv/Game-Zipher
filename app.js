(() => {
  "use strict";
  const el = (id) => document.getElementById(id);
  const versionEl = el("version");
  const changesEl = el("changes");
  const statusEl = el("status");
  const downloadBtn = el("downloadBtn");

  async function loadReleaseInfo() {
    try {
      const response = await fetch(`version.json?t=${Date.now()}`, { cache: "no-store" });
      if (!response.ok) throw new Error(`HTTP ${response.status}`);
      const data = await response.json();

      if (!data || typeof data.latestVersionName !== "string" ||
          !Number.isFinite(Number(data.latestVersionCode))) {
        throw new Error("Format version.json tidak valid");
      }

      versionEl.textContent =
        `Versi terbaru: ${data.latestVersionName} (build ${data.latestVersionCode})`;

      changesEl.replaceChildren();
      const notes = Array.isArray(data.changelog) ? data.changelog : [];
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

      if (typeof data.downloadUrl !== "string" || !data.downloadUrl.trim()) {
        throw new Error("Tautan APK belum tersedia");
      }

      const url = new URL(data.downloadUrl, window.location.href);
      const safeProtocol = url.protocol === "https:" ||
        (url.origin === window.location.origin && url.protocol === "http:");
      if (!safeProtocol) throw new Error("Tautan download tidak aman");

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

  el("year").textContent = new Date().getFullYear();
  loadReleaseInfo();
})();
