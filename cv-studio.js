/**
 * Vocat365 AI CV Revamp Studio (Cloudflare Worker + Gemini Integration)
 */
(function initCvStudio() {
  const cfg = window.VOCAT_CONFIG;
  let lastRevampedMarkdown = "";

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

  function setDiagnostic(html, tone = "neutral") {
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

  // Lightweight Markdown -> Clean HTML Renderer
  function markdownToHtml(md) {
    const lines = md.split("\n");
    let html = "";
    let inList = false;

    for (const rawLine of lines) {
      const line = rawLine.trim();
      if (!line) {
        if (inList) {
          html += "</ul>";
          inList = false;
        }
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
        if (!inList) {
          html += "<ul>";
          inList = true;
        }
        html += `<li>${formatted.slice(2)}</li>`;
      } else {
        if (inList) { html += "</ul>"; inList = false; }
        html += `<p style="margin-bottom:8px; font-size:0.9rem;">${formatted}</p>`;
      }
    }
    if (inList) html += "</ul>";
    return html;
  }

  window.testWorkerConnection = async function () {
    setDiagnostic(`Testing connection to <code>${cfg.workerUrl}</code>...`, "neutral");
    try {
      const res = await fetch(cfg.workerUrl, { method: "GET" });
      const data = await res.json();
      if (res.ok && data.ok) {
        setDiagnostic(
          `<strong>Worker Connected!</strong> Service: <code>${data.service}</code> &bull; Model: <code>${data.model}</code> &bull; GEMINI_API_KEY Configured: <strong>${data.apiKeyConfigured ? "YES" : "NO (Add secret in Cloudflare)"}</strong>`,
          data.apiKeyConfigured ? "ok" : "error"
        );
      } else {
        setDiagnostic(`<strong>Worker HTTP ${res.status}:</strong> ${data.error || "Unexpected response"}`, "error");
      }
    } catch (err) {
      setDiagnostic(
        `<strong>Network / CORS Error:</strong> Could not reach <code>${cfg.workerUrl}</code> (${err.message}). Verify the Worker is deployed and CORS headers are active.`,
        "error"
      );
    }
  };

  window.handleMdFileUpload = function (event) {
    const file = event.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (e) => {
      document.getElementById("cvMarkdownInput").value = e.target.result;
      setDiagnostic(`Loaded file <strong>${file.name}</strong> (${file.size} bytes). Ready to revamp.`, "ok");
    };
    reader.readAsText(file);
  };

  window.loadSampleGraduateCV = function () {
    document.getElementById("cvMarkdownInput").value = `# Jan Nowak
Wrocław, Poland | jan.nowak@student.pwr.edu.pl | +48 500 123 456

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
      setDiagnostic("Please paste your CV text or click <strong>Load Sample Graduate CV</strong> first.", "error");
      return;
    }

    if (!isLifetimeUnlocked() && getRevampsUsed() >= cfg.freeRevampLimit) {
      document.getElementById("lifetimePassModal")?.classList.add("open");
      return;
    }

    btn.disabled = true;
    btn.textContent = "Revamping with Gemini AI...";
    setDiagnostic(`Sending CV to <code>${cfg.workerUrl}</code>...`, "neutral");

    try {
      const response = await fetch(cfg.workerUrl, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ cvText: input, targetRole })
      });

      const data = await response.json();

      if (!response.ok || !data.ok) {
        throw new Error(data.error || `HTTP ${response.status} from Cloudflare Worker`);
      }

      lastRevampedMarkdown = data.revampedMarkdown;
      document.getElementById("cv-printable-area").innerHTML = markdownToHtml(lastRevampedMarkdown);

      if (!isLifetimeUnlocked()) {
        localStorage.setItem(cfg.storageKeys.revampsUsed, String(getRevampsUsed() + 1));
        updateQuotaUI();
      }

      const tipsHtml = (data.improvements || []).map((t) => `<li>${t}</li>`).join("");
      setDiagnostic(
        `<strong>AI Revamp Complete!</strong> ATS Clarity Score: <strong>${data.atsScoreBefore}% &rarr; ${data.atsScoreAfter}%</strong>
         <ul style="margin:8px 0 0 18px;">${tipsHtml}</ul>`,
        "ok"
      );
    } catch (err) {
      setDiagnostic(
        `<strong>AI Request Failed:</strong> ${err.message}<br>
         <small>Tip: Click <strong>Test Worker Connection</strong> above to verify your Cloudflare Worker deployment and <code>GEMINI_API_KEY</code> secret.</small>`,
        "error"
      );
    } finally {
      btn.disabled = false;
      btn.textContent = "Revamp CV with AI";
    }
  };

  window.copyRevampedMarkdown = function () {
    if (!lastRevampedMarkdown) return;
    navigator.clipboard.writeText(lastRevampedMarkdown);
    setDiagnostic("Revamped Markdown copied to clipboard!", "ok");
  };

  window.unlockLifetimePassDemo = function () {
    localStorage.setItem(cfg.storageKeys.lifetimeUnlocked, "true");
    updateQuotaUI();
    document.getElementById("lifetimePassModal")?.classList.remove("open");
    setDiagnostic("<strong>€8 Lifetime Pass Activated!</strong> Unlimited CV revamps unlocked.", "ok");
  };

  document.addEventListener("DOMContentLoaded", updateQuotaUI);
})();
