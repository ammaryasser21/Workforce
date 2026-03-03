(() => {
  const wireMobileMenu = (root = document) => {
    const mobileMenuBtn =
      root.querySelector(".mobile-menu-btn") ||
      root.querySelector(".menu-toggle-btn") ||
      root.querySelector(".menu-btn");
    const mobileMenuOverlay = root.querySelector(".mobile-menu-overlay");
    if (!mobileMenuBtn || !mobileMenuOverlay) return;

    const openMobileMenu = () => {
      mobileMenuBtn.classList.add("active");
      mobileMenuOverlay.classList.add("active");
      document.body.style.overflow = "hidden";
    };

    const closeMobileMenu = () => {
      mobileMenuBtn.classList.remove("active");
      mobileMenuOverlay.classList.remove("active");
      document.body.style.overflow = "";
    };

    const toggleMobileMenu = () => {
      if (mobileMenuOverlay.classList.contains("active")) {
        closeMobileMenu();
      } else {
        openMobileMenu();
      }
    };

    mobileMenuBtn.addEventListener("click", toggleMobileMenu);

    const mobileMenuCloseBtn = root.querySelector(".mobile-menu-close");
    if (mobileMenuCloseBtn) {
      mobileMenuCloseBtn.addEventListener("click", (e) => {
        e.preventDefault();
        e.stopPropagation();
        closeMobileMenu();
      });
    }

    mobileMenuOverlay.addEventListener("click", (event) => {
      if (event.target === mobileMenuOverlay) {
        closeMobileMenu();
      }
    });

    const mobileMenuLinks =
      mobileMenuOverlay.querySelectorAll(".mobile-menu a");
    mobileMenuLinks.forEach((link) => {
      link.addEventListener("click", () => {
        closeMobileMenu();
      });
    });

    document.addEventListener("keydown", (event) => {
      if (
        event.key === "Escape" &&
        mobileMenuOverlay.classList.contains("active")
      ) {
        closeMobileMenu();
      }
    });
  };
  const getStoreSearchUrl = (query) => {
    if (!query || !String(query).trim()) return null;
    const q = String(query).trim();
    try {
      const path = window.location.pathname || "";
      const lastSlash = path.lastIndexOf("/");
      const currentDir = lastSlash > 0 ? path.substring(0, lastSlash) : "";
      const baseDir = currentDir ? currentDir.substring(0, currentDir.lastIndexOf("/") + 1) : "";
      const storePath = baseDir + "store/index.html";
      const url = new URL(storePath, window.location.origin);
      url.searchParams.set("q", q);
      return url.pathname + url.search;
    } catch (_) {
      return "../store/index.html?q=" + encodeURIComponent(q);
    }
  };

  const wireSearchToggle = (root = document) => {
    const searchIconBtns = root.querySelectorAll(".y-header-search__icon-btn");
    if (!searchIconBtns.length) return;

    searchIconBtns.forEach((btn) => {
      if (btn.dataset.wired === "true") return;
      btn.dataset.wired = "true";

      const searchContainer = btn.closest(".y-header-search");
      if (searchContainer) {
        const searchInput = searchContainer.querySelector(
          ".y-header-search__input"
        );
        if (searchInput && !searchInput.dataset.enterWired) {
          searchInput.dataset.enterWired = "true";
          searchInput.addEventListener("keydown", (e) => {
            if (e.key === "Enter") {
              e.preventDefault();
              const url = getStoreSearchUrl(searchInput.value);
              if (url) window.location.href = url;
            }
          });
        }
      }

      btn.addEventListener("click", (e) => {
        e.preventDefault();
        e.stopPropagation();

        const searchContainer = btn.closest(".y-header-search");
        if (!searchContainer) return;

        const searchWrap = searchContainer.querySelector(
          ".y-header-search__wrap"
        );
        const searchInput = searchContainer.querySelector(
          ".y-header-search__input"
        );

        if (!searchWrap || !searchInput) return;

        const query = searchInput.value.trim();
        const url = getStoreSearchUrl(query);

        if (url) {
          window.location.href = url;
          return;
        }

        const isActive = searchWrap.classList.contains(
          "y-header-search--active"
        );
        if (isActive) {
          searchWrap.classList.remove("y-header-search--active");
          searchInput.blur();
        } else {
          searchWrap.classList.add("y-header-search--active");
          setTimeout(() => {
            searchInput.focus();
          }, 100);
        }
      });
    });
  };

  let searchCloseHandlersAdded = false;
  const addSearchCloseHandlers = () => {
    if (searchCloseHandlersAdded) return;
    searchCloseHandlersAdded = true;

    document.addEventListener("click", (e) => {
      const searchContainers = document.querySelectorAll(".y-header-search");
      searchContainers.forEach((container) => {
        if (!container.contains(e.target)) {
          const searchWrap = container.querySelector(".y-header-search__wrap");
          if (
            searchWrap &&
            searchWrap.classList.contains("y-header-search--active")
          ) {
            searchWrap.classList.remove("y-header-search--active");
            const input = searchWrap.querySelector(".y-header-search__input");
            if (input) input.blur();
          }
        }
      });
    });

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") {
        const activeSearchWraps = document.querySelectorAll(
          ".y-header-search__wrap.y-header-search--active"
        );
        activeSearchWraps.forEach((wrap) => {
          wrap.classList.remove("y-header-search--active");
          const input = wrap.querySelector(".y-header-search__input");
          if (input) input.blur();
        });
      }
    });
  };
  const loadFragment = async (selector, href) => {
    const host = document.querySelector(selector);
    if (!host) return null;
    try {
      const res = await fetch(href, { cache: "no-cache" });
      const html = await res.text();
      host.innerHTML = html;
      return host;
    } catch (err) {
      console.error(`Error loading ${selector} from ${href}:`, err);
      return null;
    }
  };

  const wireActiveLinks = (root = document) => {
    const anchors = root.querySelectorAll("header a, .mobile-menu a, .sidebar a");

    const normalize = (path) => {
      if (!path) return "";
      try {
        const url = new URL(path, window.location.href);
        let p = url.pathname.toLowerCase();
        p = p.replace(/\/$/, "");
        if (p.endsWith("/index.html")) {
          p = p.substring(0, p.length - 11);
        }
        return p || "/";
      } catch (e) {
        return path.toLowerCase().replace(/\/$/, "").replace(/\/index\.html$/, "") || "/";
      }
    };

    const currentPath = normalize(window.location.pathname);

    anchors.forEach((a) => {
      a.classList.remove("active");

      const href = a.getAttribute("href");
      if (!href || href.startsWith("#") || href.startsWith("mailto:") || href.startsWith("tel:")) return;

      const linkPath = normalize(a.href);

      if (linkPath === currentPath) {
        a.classList.add("active");

        const parentSubmenu = a.closest(".sidebar-item.has-submenu");
        if (parentSubmenu) {
          parentSubmenu.classList.add("open");
        }
      }
    });
  };

  const init = async () => {
    const headerHost = await loadFragment(
      "y-navbar",
      "../../components/header.html"
    );
    await loadFragment("y-footer", "../../components/footer.html");

    if (headerHost) {
      wireMobileMenu(headerHost);
      wireSearchToggle(headerHost);
    }
    wireSearchToggle(document);
    addSearchCloseHandlers();
    wireActiveLinks(document);
    wireFaqs(document);
    wirePasswordToggles(document);
    wireBillingToggle(document);
  };

  const wirePasswordToggles = (root = document) => {
    const passwordToggles = root.querySelectorAll(".password-toggle");
    passwordToggles.forEach((toggle) => {
      toggle.addEventListener("click", () => {
        const targetId = toggle.getAttribute("data-target");
        const passwordInput = root.querySelector(`#${targetId}`);
        if (!passwordInput) return;

        const isPassword = passwordInput.type === "password";
        passwordInput.type = isPassword ? "text" : "password";

        toggle.classList.toggle("fa-eye", !isPassword);
        toggle.classList.toggle("fa-eye-slash", isPassword);
      });
    });
  };

  const wireFaqs = (root = document) => {
    const faqQuestions = root.querySelectorAll(".faq-question");
    faqQuestions.forEach((button) => {
      button.addEventListener("click", () => {
        const faqItem = button.closest(".faq-item");
        if (!faqItem) return;

        const isActive = faqItem.classList.contains("active");

        root.querySelectorAll(".faq-item.active").forEach((item) => {
          if (item !== faqItem) item.classList.remove("active");
        });

        faqItem.classList.toggle("active", !isActive);
      });
    });
  };

  const wireBillingToggle = (root = document) => {
    const toggleButtons = root.querySelectorAll(".billing-toggle .toggle-option");
    const freePlanCard = root.querySelector(".plan-card.free-plan");

    toggleButtons.forEach((button) => {
      button.addEventListener("click", () => {
        toggleButtons.forEach((btn) => btn.classList.remove("active"));

        button.classList.add("active");

        if (button.textContent.includes("سنوي")) {
          if (freePlanCard) freePlanCard.style.display = "none";
        } else {
          if (freePlanCard) freePlanCard.style.display = "flex";
        }
      });
    });
  };

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init, { once: true });
  } else {
    init();
  }
})();
