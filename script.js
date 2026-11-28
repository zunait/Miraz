(function () {
  "use strict";

  document.documentElement.classList.add("js-ready");

  const PROJECT_DATA = {
    "c-records": {
      eyebrow: "C PROGRAMMING · STARTER CASE STUDY",
      title: "Student Record & File I/O Manager",
      body:
        "Built around C structs, dynamic arrays, and binary file streams (`fopen`, `fread`, `fwrite`) to store, search, update, and sort student records by ID (such as ID 294) with deterministic memory cleanup.",
      tags: ["C", "Pointers", "Structs", "Binary File I/O"],
    },
    "cpp-dsa": {
      eyebrow: "C++ & STL · STARTER CASE STUDY",
      title: "Data Structures & Algorithm Toolkit",
      body:
        "A modular C++ repository implementing linked lists, stacks, queues, binary search trees, and graph traversals (BFS/DFS) alongside STL benchmarks for clean algorithmic problem solving.",
      tags: ["C++", "STL", "Data Structures", "Algorithms"],
    },
    "java-tab": {
      eyebrow: "JAVA OOP · STARTER CASE STUDY",
      title: "DebateTab: Speaker & Round Scorer",
      body:
        "An object-oriented Java system modeling parliamentary debate teams, adjudicator ballots, matter/manner/method scoring, and round-by-round speaker tabulations.",
      tags: ["Java", "OOP", "Collections", "Debate Tech"],
    },
    "fdf-hub": {
      eyebrow: "PUBLIC SPEAKING · STARTER CASE STUDY",
      title: "FDF Motion Bank & Speaker Hub",
      body:
        "A lightweight web archive designed for debate club members to browse motions by theme, practice structured case framing, and prepare rebuttals for Faridpur Debate Forum sessions.",
      tags: ["Public Speaking", "Debate", "HTML / CSS / JS", "Node.js"],
    },
  };

  const ARTICLE_DATA = {
    "debate-logic": {
      eyebrow: "DEBATE / PUBLIC SPEAKING",
      title: "What Competitive Debating Teaches About Software Architecture",
      body:
        "In competitive debate, every strong speech rests on a clear burden of proof, clean signposting, and independent pillars of argumentation. In software engineering, those same habits translate into single-responsibility modules, explicit contracts, and clear documentation. Both disciplines reward structured thinking under constraints.",
      tags: ["Debate", "SWE Thinking", "Structure"],
    },
    "c-memory": {
      eyebrow: "ENGINEERING / C & C++",
      title: "Thinking in Memory: Why C and C++ Sharpen SWE Fundamentals",
      body:
        "Learning C and C++ forces you to trace where data lives, how pointers reference memory, and when resources are allocated or freed. Even when building in Java or JavaScript, understanding stack vs. heap behavior makes debugging faster and designs leaner.",
      tags: ["C", "C++", "Memory Model"],
    },
    "fdf-leadership": {
      eyebrow: "LEADERSHIP / FARIDPUR DEBATE FORUM",
      title: "Leading Debate Workshops as Assistant General Secretary",
      body:
        "Serving as Assistant General Secretary at Faridpur Debate Forum means balancing logistics with mentorship: helping new speakers structure their first 5-minute speech, running practice rounds, and building confidence in public speaking fluency.",
      tags: ["Faridpur Debate Forum", "AGS", "Public Speaking"],
    },
  };

  // Mobile Menu Drawer
  const menuBtn = document.getElementById("mobile-menu-toggle");
  const drawer = document.getElementById("mobile-drawer");
  if (menuBtn && drawer) {
    menuBtn.addEventListener("click", () => {
      const open = drawer.classList.toggle("is-open");
      menuBtn.setAttribute("aria-expanded", String(open));
    });

    drawer.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        drawer.classList.remove("is-open");
        menuBtn.setAttribute("aria-expanded", "false");
      });
    });

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && drawer.classList.contains("is-open")) {
        drawer.classList.remove("is-open");
        menuBtn.setAttribute("aria-expanded", "false");
      }
    });
  }

  // Progressive Scroll Reveal
  const revealEls = document.querySelectorAll("[data-reveal]");
  if ("IntersectionObserver" in window && revealEls.length) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );
    revealEls.forEach((el) => observer.observe(el));
  } else {
    revealEls.forEach((el) => el.classList.add("is-visible"));
  }

  // Modal for Projects & Notes
  const modal = document.getElementById("detail-modal");
  const modalEyebrow = document.getElementById("modal-eyebrow");
  const modalTitle = document.getElementById("modal-title");
  const modalBody = document.getElementById("modal-body");
  const modalMeta = document.getElementById("modal-meta");
  const modalClose = document.getElementById("modal-close");

  function openDetailModal(item) {
    if (!modal || !item) return;
    modalEyebrow.textContent = item.eyebrow;
    modalTitle.textContent = item.title;
    modalBody.textContent = item.body;
    modalMeta.innerHTML = "";
    item.tags.forEach((tag) => {
      const span = document.createElement("span");
      span.className = "modal-chip";
      span.textContent = tag;
      modalMeta.appendChild(span);
    });
    if (typeof modal.showModal === "function") {
      modal.showModal();
    } else {
      modal.setAttribute("open", "true");
    }
  }

  if (modal && modalClose) {
    modalClose.addEventListener("click", () => modal.close());
    modal.addEventListener("click", (e) => {
      const rect = modal.getBoundingClientRect();
      const inside =
        e.clientX >= rect.left &&
        e.clientX <= rect.right &&
        e.clientY >= rect.top &&
        e.clientY <= rect.bottom;
      if (!inside) modal.close();
    });
  }

  document.querySelectorAll("[data-project]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const key = btn.getAttribute("data-project");
      openDetailModal(PROJECT_DATA[key]);
    });
  });

  document.querySelectorAll("[data-article]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const key = btn.getAttribute("data-article");
      openDetailModal(ARTICLE_DATA[key]);
    });
  });

  // Helper to show status messages
  function setStatus(el, text, isError) {
    if (!el) return;
    el.textContent = text;
    el.classList.add("is-visible");
    el.classList.toggle("is-error", Boolean(isError));
  }

  function isValidEmail(email) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(String(email || "").trim());
  }

  async function postJsonOrFallback(endpoint, payload, storageKey) {
    try {
      const res = await fetch(endpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const contentType = res.headers.get("content-type") || "";
      if (contentType.includes("application/json")) {
        const data = await res.json();
        return { ok: res.ok && data.ok, message: data.message || data.error };
      }
    } catch {
      // Static mode (no Node.js backend running) - fall through to localStorage
    }

    try {
      const existing = JSON.parse(localStorage.getItem(storageKey) || "[]");
      existing.push({ ...payload, savedAt: new Date().toISOString() });
      localStorage.setItem(storageKey, JSON.stringify(existing));
    } catch {
      // Ignore storage restrictions
    }
    return { ok: true, staticFallback: true };
  }

  // Newsletter Form
  const newsletterForm = document.getElementById("newsletter-form");
  const newsletterStatus = document.getElementById("newsletter-status");
  if (newsletterForm) {
    newsletterForm.addEventListener("submit", async (e) => {
      e.preventDefault();
      const emailInput = newsletterForm.querySelector('input[name="email"]');
      const email = emailInput ? emailInput.value.trim() : "";
      if (!isValidEmail(email)) {
        setStatus(newsletterStatus, "Please enter a valid email address.", true);
        return;
      }

      const result = await postJsonOrFallback(
        "/api/newsletter",
        { email },
        "miraz_newsletter_subscribers"
      );

      if (!result.ok) {
        setStatus(newsletterStatus, result.message || "Subscription failed.", true);
        return;
      }

      setStatus(
        newsletterStatus,
        result.staticFallback
          ? "Thank you! Saved locally (run `node server.js` to persist to data/subscribers.json)."
          : result.message || "Subscribed! Thank you.",
        false
      );
      newsletterForm.reset();
    });
  }

  // Contact Form
  const contactForm = document.getElementById("contact-form");
  const contactStatus = document.getElementById("contact-status");
  if (contactForm) {
    contactForm.addEventListener("submit", async (e) => {
      e.preventDefault();
      const name = contactForm.querySelector('[name="name"]').value.trim();
      const email = contactForm.querySelector('[name="email"]').value.trim();
      const subject = contactForm.querySelector('[name="subject"]').value.trim();
      const message = contactForm.querySelector('[name="message"]').value.trim();

      if (!name || !isValidEmail(email) || !message) {
        setStatus(
          contactStatus,
          "Please fill in your name, a valid email address, and a message.",
          true
        );
        return;
      }

      const result = await postJsonOrFallback(
        "/api/contact",
        { name, email, subject, message },
        "miraz_contact_messages"
      );

      if (!result.ok) {
        setStatus(contactStatus, result.message || "Could not send message.", true);
        return;
      }

      setStatus(
        contactStatus,
        result.staticFallback
          ? "Thank you! Your message has been recorded locally (run `node server.js` to persist to data/messages.json)."
          : result.message || "Thank you! Your message has been received.",
        false
      );
      contactForm.reset();
    });
  }
})();
