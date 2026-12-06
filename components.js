/**
 * Vocat365 Shared UI Components (Animated SVG Logo, Header, Footer, GDPR, GA4)
 */
(function initVocatComponents() {
  const cfg = window.VOCAT_CONFIG;

  // 1. Google Analytics 4 (GA4) Snippet Injection
  function injectGA4() {
    if (!cfg || !cfg.ga4MeasurementId || window.__vocatGaLoaded) return;
    window.__vocatGaLoaded = true;

    const gtagScript = document.createElement("script");
    gtagScript.async = true;
    gtagScript.src = `https://www.googletagmanager.com/gtag/js?id=${cfg.ga4MeasurementId}`;
    document.head.appendChild(gtagScript);

    window.dataLayer = window.dataLayer || [];
    function gtag() {
      window.dataLayer.push(arguments);
    }
    window.gtag = gtag;
    gtag("js", new Date());
    gtag("config", cfg.ga4MeasurementId, { anonymize_ip: true });
  }

  // 2. Exact Vector Recreation of Uploaded Logo with Subtle Animation
  function getLogoSVG() {
    return `
      <svg class="vocat-logo-svg" viewBox="0 0 120 92" fill="none" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Vocat365 Handshake Logo">
        <!-- 3 Golden Rays Above Handshake -->
        <g class="logo-sparks">
          <line x1="60" y1="6" x2="60" y2="18" stroke="#F4BC55" stroke-width="4.2" stroke-linecap="round"/>
          <line x1="43" y1="11" x2="50" y2="21" stroke="#F4BC55" stroke-width="4.2" stroke-linecap="round"/>
          <line x1="77" y1="11" x2="70" y2="21" stroke="#F4BC55" stroke-width="4.2" stroke-linecap="round"/>
        </g>

        <g class="logo-handshake-group">
          <!-- Left Deep Forest Green Sleeve Cuff + Euro (€) -->
          <g transform="rotate(-28 24 44)">
            <rect x="6" y="24" width="32" height="36" rx="7" fill="#003D32" stroke="#00261F" stroke-width="2.5"/>
            <!-- White Shirt Cuff Edge -->
            <rect x="35" y="26" width="7" height="32" rx="2" fill="#FFF9F0" stroke="#003D32" stroke-width="2.2"/>
            <!-- Golden Euro Symbol -->
            <text x="20" y="49" text-anchor="middle" fill="#F4BC55" font-family="Poppins, sans-serif" font-weight="800" font-size="22">€</text>
          </g>

          <!-- Right Ivory Certificate Cuff + Burgundy Rosette Ribbon -->
          <g transform="rotate(28 96 44)">
            <rect x="80" y="23" width="34" height="37" rx="7" fill="#FFF9F0" stroke="#003D32" stroke-width="2.8"/>
            <!-- Burgundy Ribbon Tails -->
            <polygon points="92,45 87,64 93,60 97,64 97,45" fill="#8C1327"/>
            <polygon points="102,45 107,64 101,60 97,64 97,45" fill="#A71930"/>
            <!-- Burgundy Circular Seal -->
            <circle cx="97" cy="39" r="9.5" fill="#A71930" stroke="#8C1327" stroke-width="1.5"/>
            <circle cx="97" cy="39" r="4.5" fill="#C92A42"/>
          </g>

          <!-- Clasped Handshake Center -->
          <!-- Left Hand Base -->
          <path d="M40 33 C47 30, 56 30, 64 34 L77 45 C80 48, 78 53, 74 54 L60 64 C55 67, 48 66, 43 61 L35 50 Z"
                fill="#F7C794" stroke="#003D32" stroke-width="2.8" stroke-linejoin="round"/>

          <!-- Right Hand Overlapping Thumb & Palm -->
          <path d="M80 34 C72 30, 62 30, 54 35 L48 41 C46 43, 48 47, 52 46 L59 42 L74 53 C78 55, 83 51, 84 46 Z"
                fill="#FAD5AA" stroke="#003D32" stroke-width="2.8" stroke-linejoin="round"/>

          <!-- Four Clasped Fingers Bottom Left -->
          <rect x="42" y="53" width="6.5" height="9" rx="3.2" transform="rotate(32 45 57)" fill="#FAD5AA" stroke="#003D32" stroke-width="2.3"/>
          <rect x="47" y="57" width="6.5" height="9.5" rx="3.2" transform="rotate(32 50 61)" fill="#FAD5AA" stroke="#003D32" stroke-width="2.3"/>
          <rect x="52" y="61" width="6.5" height="9.5" rx="3.2" transform="rotate(32 55 65)" fill="#FAD5AA" stroke="#003D32" stroke-width="2.3"/>
          <rect x="58" y="65" width="6" height="8.5" rx="3" transform="rotate(32 61 69)" fill="#FAD5AA" stroke="#003D32" stroke-width="2.3"/>
        </g>
      </svg>
    `;
  }

  // 3. Render Shared Navigation Header
  function renderHeader() {
    const headerEl = document.getElementById("site-header");
    if (!headerEl) return;

    const currentFile = window.location.pathname.split("/").pop() || "index.html";
    const navItems = [
      { href: "index.html", label: "Job Board (100)" },
      { href: "cv-studio.html", label: "CV Revamp Studio" },
      { href: "companies.html", label: "For Companies" },
      { href: "blog.html", label: "Career Blog" },
      { href: "about.html", label: "About Us" }
    ];

    headerEl.innerHTML = `
      <header class="site-header">
        <div class="header-inner">
          <a href="index.html" class="brand-lockup">
            ${getLogoSVG()}
            <div>
              <div class="brand-title">Vocat<span>365</span></div>
              <div class="brand-tagline-pill">People Meet Potential</div>
            </div>
          </a>

          <nav class="main-nav" aria-label="Primary Navigation">
            ${navItems
              .map(
                (item) =>
                  `<a href="${item.href}" class="nav-link ${
                    currentFile === item.href ? "active" : ""
                  }">${item.label}</a>`
              )
              .join("")}
          </nav>
        </div>
      </header>
    `;
  }

  // 4. Render Shared Footer + Student Project Notice + Social Links + GDPR
  function renderFooter() {
    const footerEl = document.getElementById("site-footer");
    if (!footerEl) return;

    footerEl.innerHTML = `
      <footer class="site-footer">
        <div class="container">
          <div class="footer-grid">
            <div style="max-width:520px;">
              <h3 style="color:#FFFFFF; font-size:1.3rem; margin-bottom:6px;">Vocat365 — People Meet Potential</h3>
              <p style="font-size:0.88rem; opacity:0.88;">
                Connecting graduates and international talent in Wrocław &amp; Europe with transparent Euro opportunities and AI-powered Markdown CV revamps.
              </p>
              <div class="social-pills" aria-label="Vocat365 Social Media">
                <a class="social-pill" href="https://www.linkedin.com" target="_blank" rel="noopener">LinkedIn</a>
                <a class="social-pill" href="https://www.instagram.com" target="_blank" rel="noopener">Instagram</a>
                <a class="social-pill" href="https://www.facebook.com" target="_blank" rel="noopener">Facebook</a>
                <a class="social-pill" href="https://github.com" target="_blank" rel="noopener">GitHub</a>
              </div>
            </div>

            <div style="display:flex; flex-direction:column; gap:10px; align-items:flex-start;">
              <button class="btn btn-gold btn-sm" id="openGdprModalBtn">GDPR &amp; Cookie Settings</button>
              <p style="font-size:0.8rem; opacity:0.8;">&copy; 2026 Vocat365 &bull; Wrocław, Poland (EU)</p>
            </div>
          </div>

          <div class="student-disclosure">
            <strong>Academic Student Project Disclosure:</strong> Vocat365 is a non-commercial educational prototype developed by students at <strong>Politechnika Wrocławska</strong> (Wrocław University of Science and Technology) for the <em>Digital Marketing and Social Media (Winter 2026/2027)</em> course.
          </div>
        </div>
      </footer>

      <!-- GDPR Policy Modal -->
      <div class="modal-backdrop" id="gdprPolicyModal" role="dialog" aria-modal="true" aria-labelledby="gdprTitle">
        <div class="modal-card">
          <h3 id="gdprTitle" style="margin-bottom:10px;">GDPR &amp; Privacy Transparency</h3>
          <p style="font-size:0.88rem; color:var(--text-muted); margin-bottom:12px;">
            In compliance with EU Regulation (EU) 2016/679 (GDPR), Vocat365 stores your CV revamp quota and locally posted demo job ads strictly in your browser's <code>localStorage</code>.
          </p>
          <p style="font-size:0.88rem; color:var(--text-muted); margin-bottom:18px;">
            When you click <strong>Revamp CV with AI</strong>, your text is transmitted over TLS to our Cloudflare Worker proxy and Google Gemini API solely to generate your Markdown CV response and is never stored or sold.
          </p>
          <div style="display:flex; gap:10px; justify-content:flex-end;">
            <button class="btn btn-forest btn-sm" id="closeGdprModalBtn">Close</button>
          </div>
        </div>
      </div>
    `;

    const modal = document.getElementById("gdprPolicyModal");
    document.getElementById("openGdprModalBtn")?.addEventListener("click", () => modal.classList.add("open"));
    document.getElementById("closeGdprModalBtn")?.addEventListener("click", () => modal.classList.remove("open"));
    modal?.addEventListener("click", (e) => {
      if (e.target === modal) modal.classList.remove("open");
    });

    // GDPR Cookie Banner
    if (!localStorage.getItem(cfg.storageKeys.gdprAccepted)) {
      const banner = document.createElement("div");
      banner.className = "gdpr-banner";
      banner.innerHTML = `
        <div style="font-size:0.84rem; max-width:650px;">
          <strong>We respect your privacy (GDPR):</strong> Vocat365 uses essential local storage for your 15 free CV revamps and anonymized GA4 analytics for our Politechnika Wrocławska academic project.
        </div>
        <div style="display:flex; gap:8px;">
          <button class="btn btn-outline btn-sm" id="gdprDetailsBtn">Details</button>
          <button class="btn btn-forest btn-sm" id="gdprAcceptBtn">Accept &amp; Continue</button>
        </div>
      `;
      document.body.appendChild(banner);

      document.getElementById("gdprDetailsBtn").addEventListener("click", () => modal.classList.add("open"));
      document.getElementById("gdprAcceptBtn").addEventListener("click", () => {
        localStorage.setItem(cfg.storageKeys.gdprAccepted, "true");
        banner.remove();
        injectGA4();
      });
    } else {
      injectGA4();
    }
  }

  document.addEventListener("DOMContentLoaded", () => {
    renderHeader();
    renderFooter();
  });
})();
