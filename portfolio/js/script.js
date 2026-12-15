/* ==========================================================================
   ELSA THOMAS PORTFOLIO — VANILLA JAVASCRIPT
   Modular, beginner-friendly interactivity with zero external dependencies.
   ========================================================================== */

/* --------------------------------------------------------------------------
   0. CENTRALIZED SOCIAL & CONTACT CONFIGURATION
   Edit all social profile URLs and email in this single object.
   Any platform with an empty url ("") stays hidden automatically.
   -------------------------------------------------------------------------- */
const SOCIAL_CONFIG = {
  github: {
    url: "https://github.com/elsathomas3248",
    handle: "github.com/elsathomas3248",
    tooltip: "Visit GitHub Profile",
    external: true,
  },
  linkedin: {
    url: "https://www.linkedin.com/in/elsa-thomas-a6037b337",
    handle: "linkedin.com/in/elsa-thomas-a6037b337",
    tooltip: "Connect on LinkedIn",
    external: true,
  },
  email: {
    address: "elsathomas3248@gmail.com",
    url: "mailto:elsathomas3248@gmail.com",
    handle: "elsathomas3248@gmail.com",
    tooltip: "Send Email",
    external: false,
  },
  // Unavailable platforms (keep empty until actual profile URLs are provided)
  leetcode: { url: "", handle: "", tooltip: "LeetCode Profile", external: true },
  hackerrank: { url: "", handle: "", tooltip: "HackerRank Profile", external: true },
  instagram: { url: "", handle: "", tooltip: "Instagram Profile", external: true },
};

document.addEventListener("DOMContentLoaded", () => {
  initSocialLinks();
  initFooterYear();
  initThemeToggle();
  initMobileNavigation();
  initScrollControls();
  initActiveSectionHighlight();
  initScrollReveal();
  initPlaceholderLinks();
  initResumeFeedback();
  initCopyEmail();
  initContactFormValidation();
});

/* --------------------------------------------------------------------------
   0B. CENTRALIZED SOCIAL LINK HYDRATION
   -------------------------------------------------------------------------- */
function initSocialLinks() {
  const socialElements = document.querySelectorAll("[data-social-key]");

  socialElements.forEach((el) => {
    const key = el.getAttribute("data-social-key");
    const config = key ? SOCIAL_CONFIG[key] : null;

    if (!config || !config.url) {
      el.hidden = true;
      return;
    }

    el.hidden = false;
    el.setAttribute("href", config.url);

    if (config.external) {
      el.setAttribute("target", "_blank");
      el.setAttribute("rel", "noopener noreferrer");
    } else {
      el.removeAttribute("target");
      el.removeAttribute("rel");
    }

    if (!el.hasAttribute("data-tooltip") && config.tooltip) {
      el.setAttribute("data-tooltip", config.tooltip);
    }

    const handleEl = el.querySelector("[data-social-handle]");
    if (handleEl && config.handle) {
      handleEl.textContent = config.handle;
    } else if (el.hasAttribute("data-social-handle") && config.handle) {
      el.textContent = config.handle;
    }
  });

  // Sync the copy-email button with the centralized email address
  const copyBtn = document.getElementById("copy-email-btn");
  if (copyBtn && SOCIAL_CONFIG.email?.address) {
    copyBtn.setAttribute("data-copy", SOCIAL_CONFIG.email.address);
  }
}

/* --------------------------------------------------------------------------
   1. TOAST NOTIFICATION HELPER
   -------------------------------------------------------------------------- */
let toastTimeoutId = null;

/**
 * Displays a brief, accessible status toast at the bottom of the viewport.
 * @param {string} message - Text to display inside the toast.
 */
function showToast(message) {
  const toast = document.getElementById("toast");
  if (!toast) return;

  toast.textContent = message;
  toast.hidden = false;

  if (toastTimeoutId) {
    clearTimeout(toastTimeoutId);
  }

  toastTimeoutId = setTimeout(() => {
    toast.hidden = true;
  }, 4200);
}

/* --------------------------------------------------------------------------
   2. AUTOMATIC FOOTER COPYRIGHT YEAR
   -------------------------------------------------------------------------- */
function initFooterYear() {
  const yearEl = document.getElementById("current-year");
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }
}

/* --------------------------------------------------------------------------
   3. DARK / LIGHT MODE TOGGLE
   -------------------------------------------------------------------------- */
function initThemeToggle() {
  const root = document.documentElement;
  const toggleBtn = document.getElementById("theme-toggle");
  if (!toggleBtn) return;

  const STORAGE_KEY = "elsa-portfolio-theme";

  // Safely read saved preference (works even if localStorage is restricted)
  let savedTheme = "dark";
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored === "light" || stored === "dark") {
      savedTheme = stored;
    }
  } catch {
    savedTheme = "dark";
  }

  applyTheme(savedTheme);

  toggleBtn.addEventListener("click", () => {
    const currentTheme = root.getAttribute("data-theme") === "light" ? "light" : "dark";
    const nextTheme = currentTheme === "dark" ? "light" : "dark";
    applyTheme(nextTheme);

    try {
      localStorage.setItem(STORAGE_KEY, nextTheme);
    } catch {
      // Ignore storage write errors in restricted browsing contexts
    }
  });

  function applyTheme(theme) {
    root.setAttribute("data-theme", theme);
    toggleBtn.setAttribute(
      "aria-label",
      theme === "dark" ? "Switch to light mode" : "Switch to dark mode"
    );
  }
}

/* --------------------------------------------------------------------------
   4. RESPONSIVE MOBILE NAVIGATION MENU
   -------------------------------------------------------------------------- */
function initMobileNavigation() {
  const navToggle = document.getElementById("nav-toggle");
  const navMenu = document.getElementById("nav-menu");
  const navbar = document.getElementById("navbar");
  if (!navToggle || !navMenu) return;

  const closeMenu = () => {
    navMenu.classList.remove("open");
    navToggle.setAttribute("aria-expanded", "false");
    navToggle.setAttribute("aria-label", "Open navigation menu");
  };

  const openMenu = () => {
    navMenu.classList.add("open");
    navToggle.setAttribute("aria-expanded", "true");
    navToggle.setAttribute("aria-label", "Close navigation menu");
  };

  navToggle.addEventListener("click", () => {
    const isOpen = navMenu.classList.contains("open");
    if (isOpen) {
      closeMenu();
    } else {
      openMenu();
    }
  });

  // Close mobile menu when a navigation link is selected
  navMenu.querySelectorAll(".nav-link").forEach((link) => {
    link.addEventListener("click", closeMenu);
  });

  // Close mobile menu on Escape key
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && navMenu.classList.contains("open")) {
      closeMenu();
      navToggle.focus();
    }
  });

  // Close mobile menu when clicking outside the navbar
  document.addEventListener("click", (event) => {
    if (
      navbar &&
      navMenu.classList.contains("open") &&
      !navbar.contains(event.target)
    ) {
      closeMenu();
    }
  });
}

/* --------------------------------------------------------------------------
   5. STICKY NAVBAR SHADOW & BACK-TO-TOP BUTTON
   -------------------------------------------------------------------------- */
function initScrollControls() {
  const navbar = document.getElementById("navbar");
  const backToTopBtn = document.getElementById("back-to-top");

  const updateScrollState = () => {
    const scrollY = window.scrollY || window.pageYOffset;

    if (navbar) {
      navbar.classList.toggle("scrolled", scrollY > 20);
    }

    if (backToTopBtn) {
      backToTopBtn.classList.toggle("visible", scrollY > 400);
    }
  };

  window.addEventListener("scroll", updateScrollState, { passive: true });
  updateScrollState();

  if (backToTopBtn) {
    backToTopBtn.addEventListener("click", () => {
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  }
}

/* --------------------------------------------------------------------------
   6. ACTIVE NAVIGATION SECTION INDICATOR
   -------------------------------------------------------------------------- */
function initActiveSectionHighlight() {
  const navLinks = Array.from(document.querySelectorAll(".nav-link[data-section]"));
  if (navLinks.length === 0) return;

  const sections = navLinks
    .map((link) => document.getElementById(link.dataset.section))
    .filter(Boolean);

  const setActiveLink = (sectionId) => {
    navLinks.forEach((link) => {
      const isMatch = link.dataset.section === sectionId;
      link.classList.toggle("active", isMatch);
    });
  };

  // Highlight section based on scroll position relative to viewport center
  const onScroll = () => {
    const scrollPos = (window.scrollY || window.pageYOffset) + 140;

    let currentId = sections[0]?.id || "home";
    for (const section of sections) {
      if (section.offsetTop <= scrollPos) {
        currentId = section.id;
      }
    }
    setActiveLink(currentId);
  };

  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();
}

/* --------------------------------------------------------------------------
   7. SCROLL REVEAL ANIMATIONS
   -------------------------------------------------------------------------- */
function initScrollReveal() {
  const revealElements = document.querySelectorAll(".reveal");
  if (revealElements.length === 0) return;

  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  if (prefersReducedMotion || !("IntersectionObserver" in window)) {
    revealElements.forEach((el) => el.classList.add("is-visible"));
    return;
  }

  const observer = new IntersectionObserver(
    (entries, obs) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          obs.unobserve(entry.target);
        }
      });
    },
    {
      threshold: 0.12,
      rootMargin: "0px 0px -36px 0px",
    }
  );

  revealElements.forEach((el) => observer.observe(el));
}

/* --------------------------------------------------------------------------
   8. EDITABLE PLACEHOLDER LINK FEEDBACK
   -------------------------------------------------------------------------- */
function initPlaceholderLinks() {
  const placeholderLinks = document.querySelectorAll("[data-placeholder-link]");

  placeholderLinks.forEach((link) => {
    link.addEventListener("click", (event) => {
      const hrefValue = link.getAttribute("href") || "";

      // Only intercept while href is still a '#' placeholder
      if (hrefValue.startsWith("#")) {
        event.preventDefault();
        const label = link.getAttribute("data-placeholder-link") || "This link";
        showToast(
          `${label} is currently a placeholder. Update its href in index.html with your actual URL.`
        );
      }
    });
  });
}

/* --------------------------------------------------------------------------
   9. RESUME DOWNLOAD FEEDBACK
   -------------------------------------------------------------------------- */
function initResumeFeedback() {
  const resumeBtn = document.getElementById("download-resume-btn");
  if (!resumeBtn) return;

  resumeBtn.addEventListener("click", () => {
    showToast("Downloading resume PDF (resume/resume.pdf)...");
  });
}

/* --------------------------------------------------------------------------
   10. COPY EMAIL TO CLIPBOARD
   -------------------------------------------------------------------------- */
function initCopyEmail() {
  const copyBtn = document.getElementById("copy-email-btn");
  const emailLink = document.getElementById("email-link");
  if (!copyBtn) return;

  copyBtn.addEventListener("click", async () => {
    const emailText = emailLink
      ? emailLink.textContent.trim()
      : copyBtn.getAttribute("data-copy") || "";

    if (!emailText) return;

    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(emailText);
      } else {
        // Fallback for older browsers or non-HTTPS file:// contexts
        const tempInput = document.createElement("input");
        tempInput.value = emailText;
        document.body.appendChild(tempInput);
        tempInput.select();
        document.execCommand("copy");
        document.body.removeChild(tempInput);
      }

      copyBtn.textContent = "Copied!";
      showToast(`Email copied: ${emailText}`);

      setTimeout(() => {
        copyBtn.textContent = "Copy";
      }, 2000);
    } catch {
      showToast("Unable to copy automatically. Please copy the email address manually.");
    }
  });
}

/* --------------------------------------------------------------------------
   11. CONTACT FORM CLIENT-SIDE VALIDATION
   -------------------------------------------------------------------------- */
function initContactFormValidation() {
  const form = document.getElementById("contact-form");
  const statusBanner = document.getElementById("form-status");
  if (!form || !statusBanner) return;

  const fields = {
    name: {
      input: document.getElementById("contact-name"),
      error: document.getElementById("error-name"),
      validate: (value) => {
        if (!value) return "Please enter your name.";
        if (value.length < 2) return "Name must be at least 2 characters.";
        return "";
      },
    },
    email: {
      input: document.getElementById("contact-email"),
      error: document.getElementById("error-email"),
      validate: (value) => {
        if (!value) return "Please enter your email address.";
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
        if (!emailRegex.test(value)) return "Please enter a valid email address.";
        return "";
      },
    },
    subject: {
      input: document.getElementById("contact-subject"),
      error: document.getElementById("error-subject"),
      validate: (value) => {
        if (!value) return "Please enter a subject.";
        if (value.length < 3) return "Subject must be at least 3 characters.";
        return "";
      },
    },
    message: {
      input: document.getElementById("contact-message"),
      error: document.getElementById("error-message"),
      validate: (value) => {
        if (!value) return "Please enter your message.";
        if (value.length < 10) return "Message must be at least 10 characters.";
        return "";
      },
    },
  };

  // Clear inline error as soon as the user edits a field
  Object.values(fields).forEach(({ input, error }) => {
    if (!input || !error) return;
    input.addEventListener("input", () => {
      error.textContent = "";
      input.closest(".form-group")?.classList.remove("has-error");
    });
  });

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    statusBanner.hidden = true;

    let isValid = true;
    let firstInvalidInput = null;

    Object.values(fields).forEach(({ input, error, validate }) => {
      if (!input || !error) return;
      const trimmedValue = input.value.trim();
      const errorMsg = validate(trimmedValue);
      const group = input.closest(".form-group");

      if (errorMsg) {
        isValid = false;
        error.textContent = errorMsg;
        group?.classList.add("has-error");
        if (!firstInvalidInput) {
          firstInvalidInput = input;
        }
      } else {
        error.textContent = "";
        group?.classList.remove("has-error");
      }
    });

    if (!isValid) {
      firstInvalidInput?.focus();
      return;
    }

    // All client-side checks passed — transparently inform user about static limitation
    const senderName = fields.name.input.value.trim();
    statusBanner.textContent =
      `Thank you, ${senderName}! Your form inputs are valid. ` +
      "Note: Because this portfolio is a static website (HTML/CSS/JS only), no message was sent. " +
      "To enable real email delivery, connect this form to a backend server or a form service such as Formspree or EmailJS.";
    statusBanner.hidden = false;

    form.reset();
    showToast("Form validated successfully!");
  });
}

