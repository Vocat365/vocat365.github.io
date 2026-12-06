/**
 * Vocat365 CV Revamp Studio
 */
(function initCvStudio() {
  const cfg = window.VOCAT_CONFIG;
  let lastRevampedMarkdown = "";
  let lastThemeIndex = -1;

  // 5 Professional CV Palettes (independent of website colors)
  const CV_THEMES = [
    { name: "Executive Navy", primary: "#1B365D", accent: "#2C5E8A", tint: "#F2F6FA" },
    { name: "Modern Slate Teal", primary: "#1F4E5F", accent: "#2E7D7B", tint: "#F1F8F7" },
    { name: "Editorial Burgundy-Plum", primary: "#4A1C40", accent: "#7A2E5D", tint: "#FAF3F7" },
    { name: "Classic Graphite & Cobalt", primary: "#222831", accent: "#1D4ED8", tint: "#F3F6FC" },
    { name: "Warm Espresso", primary: "#3E2723", accent: "#6D4C41", tint: "#FAF6F4" }
  ];

  function applyRandomCvTheme() {
    const preview = document.getElementById("cv-printable-area");
    if (!preview) return;
    let idx = Math.floor(Math.random() * CV_THEMES.length);
    if (idx === lastThemeIndex) idx = (idx + 1) % CV_THEMES.length;
    lastThemeIndex = idx;

    const theme = CV_THEMES[idx];
    preview.style.setProperty("--cv-primary", theme.primary);
    preview.style.setProperty("--cv-accent", theme.accent);
    preview.style.setProperty("--cv-tint", theme.tint);
    return theme.name;
  }

  function getRevampsUsed() {
    return Number(localStorage.getItem(cfg.storageKeys.revampsUsed) || 0);
  }

  function isLifetimeUnlocked() {
    return localStorage.getItem(cfg.storageKeys.lifetimeUnlocked) === "true";
  }

  function updateQuotaUI() {
    const pill = document.getElementById("quotaCounterPill");
    if (!pill) return;

    if (isLifetimeUnlocked()) {
      pill.textContent = "Lifetime Pass Active (Unlimited Revamps)";
      pill.className = "pill-badge badge-gold";
      return;
    }

    const remaining = Math.max(0, cfg.freeRevampLimit - getRevampsUsed());
    pill.textContent = `${remaining} / ${cfg.freeRevampLimit} Free Revamps Left`;
  }

  function setStatusMessage(html, tone = "neutral") {
    const box = document.getElementById("workerDiagnosticBox");
    if (!box) return;
    box.style.display = "block";
    if (tone === "ok") {
      box.style.background = "#E6F2EF";
      box.style.borderColor = "#003D32";
    } else if (tone === "error") {
      box.style.background = "#FBECEF";
      box.style.borderColor = "#A71930";
    } else {
      box.style.background = "#FFF9F0";
      box.style.borderColor = "#E5DDD0";
    }
    box.innerHTML = html;
  }

  function markdownToHtml(md) {
    const lines = md.split("\n");
    let html = "";
    let inList = false;

    for (const rawLine of lines) {
      const line = rawLine.trim();
      if (!line) {
        if (inList) { html += "</ul>"; inList = false; }
        continue;
      }

      const formatted = line
        .replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>")
        .replace(/\*(.+?)\*/g, "<em>$1</em>");

      if (formatted.startsWith("### ")) {
        if (inList) { html += "</ul>"; inList = false; }
        html += `<h3>${formatted.slice(4)}</h3>`;
      } else if (formatted.startsWith("## ")) {
        if (inList) { html += "</ul>"; inList = false; }
        html += `<h2>${formatted.slice(3)}</h2>`;
      } else if (formatted.startsWith("# ")) {
        if (inList) { html += "</ul>"; inList = false; }
        html += `<h1>${formatted.slice(2)}</h1>`;
      } else if (formatted.startsWith("- ") || formatted.startsWith("* ")) {
        if (!inList) { html += "<ul>"; inList = true; }
        html += `<li>${formatted.slice(2)}</li>`;
      } else {
        if (inList) { html += "</ul>"; inList = false; }
        html += `<p style="margin-bottom:8px; font-size:0.9rem;">${formatted}</p>`;
      }
    }
    if (inList) html += "</ul>";
    return html;
  }

  window.handleMdFileUpload = function (event) {
    const file = event.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (e) => {
      document.getElementById("cvMarkdownInput").value = e.target.result;
      setStatusMessage(`Loaded <strong>${file.name}</strong>. Click <strong>Revamp CV</strong> to generate your formatted layout.`, "ok");
    };
    reader.readAsText(file);
  };

  window.loadSampleGraduateCV = function () {
    document.getElementById("cvMarkdownInput").value = `# Jan Nowak
Wrocław, Poland | jan.nowak@student.pwr.edu.pl

## Summary
Final-year Management & Digital Marketing student at Politechnika Wrocławska looking for an English-speaking analyst or marketing role in Wrocław.

## Experience
- Marketing Intern at Local Agency (Summer 2025): Helped with Facebook posts, checked Google Analytics, and prepared Excel tables for weekly meetings.
- Student Coordinator at University Science Club: Organized workshops for students and contacted speakers.

## Education
- Politechnika Wrocławska — B.Sc. in Management (Expected 2027)

## Skills
- English (C1), Polish (Native), Excel, Google Analytics, Canva, Basic SQL`;
  };

  window.runAiCvRevamp = async function () {
    const input = document.getElementById("cvMarkdownInput").value.trim();
    const targetRole = document.getElementById("targetRoleInput")?.value.trim() || "Graduate Role in Wrocław / EU";
    const btn = document.getElementById("revampActionBtn");

    if (!input) {
      setStatusMessage("Please paste your CV text or click <strong>Load Sample Graduate CV</strong> first.", "error");
      return;
    }

    if (!isLifetimeUnlocked() && getRevampsUsed() >= cfg.freeRevampLimit) {
      document.getElementById("lifetimePassModal")?.classList.add("open");
      return;
    }

    btn.disabled = true;
    btn.textContent = "CV under construction...";
    setStatusMessage("<strong>CV under construction...</strong> Structuring sections, sharpening bullet points, and applying a clean recruiter layout.", "neutral");

    try {
      const response = await fetch(cfg.workerUrl, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ cvText: input, targetRole })
      });

      const data = await response.json();

      if (!response.ok || !data.ok) {
        throw new Error(data.error || "Unable to process CV right now. Please try again.");
      }

      const appliedTheme = applyRandomCvTheme();
      lastRevampedMarkdown = data.revampedMarkdown;
      document.getElementById("cv-printable-area").innerHTML = markdownToHtml(lastRevampedMarkdown);

      if (!isLifetimeUnlocked()) {
        localStorage.setItem(cfg.storageKeys.revampsUsed, String(getRevampsUsed() + 1));
        updateQuotaUI();
      }

      const tipsHtml = (data.improvements || []).map((t) => `<li>${t}</li>`).join("");
      setStatusMessage(
        `<strong>CV Revamp Complete!</strong> Applied Palette: <strong>${appliedTheme}</strong> &bull; ATS Clarity Score: <strong>${data.atsScoreBefore}% &rarr; ${data.atsScoreAfter}%</strong>
         <ul style="margin:8px 0 0 18px;">${tipsHtml}</ul>`,
        "ok"
      );
    } catch (err) {
      setStatusMessage(`<strong>Could not complete CV revamp:</strong> ${err.message}`, "error");
    } finally {
      btn.disabled = false;
      btn.textContent = "Revamp CV";
    }
  };

  window.copyRevampedMarkdown = function () {
    if (!lastRevampedMarkdown) return;
    navigator.clipboard.writeText(lastRevampedMarkdown);
    setStatusMessage("Revamped Markdown copied to clipboard!", "ok");
  };

  window.unlockLifetimePassDemo = function () {
    localStorage.setItem(cfg.storageKeys.lifetimeUnlocked, "true");
    updateQuotaUI();
    document.getElementById("lifetimePassModal")?.classList.remove("open");
    setStatusMessage("<strong>€8 Lifetime Pass Activated!</strong> Unlimited CV revamps unlocked.", "ok");
  };

  document.addEventListener("DOMContentLoaded", updateQuotaUI);
})();
