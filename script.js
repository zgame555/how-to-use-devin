(() => {
  const menuToggle = document.querySelector(".menu-toggle");
  const mobileMenu = document.querySelector("#mobile-menu");
  const toast = document.querySelector("[data-toast]");
  const progress = document.querySelector("[data-progress]");
  const searchInput = document.querySelector("#doc-search");
  const searchStatus = document.querySelector("#search-status");
  const navLinks = [...document.querySelectorAll("[data-nav-link]")];
  const sections = [...document.querySelectorAll(".doc-section[id]")];
  const searchable = [...document.querySelectorAll("[data-searchable]")];
  let toastTimer;

  const setMenu = (open) => {
    if (!menuToggle || !mobileMenu) return;
    menuToggle.setAttribute("aria-expanded", String(open));
    menuToggle.setAttribute("aria-label", open ? "ปิดเมนู" : "เปิดเมนู");
    mobileMenu.classList.toggle("is-open", open);
  };

  menuToggle?.addEventListener("click", () => {
    setMenu(menuToggle.getAttribute("aria-expanded") !== "true");
  });

  mobileMenu?.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => setMenu(false));
  });

  const showToast = (message) => {
    if (!toast) return;
    toast.textContent = message;
    toast.classList.add("is-visible");
    window.clearTimeout(toastTimer);
    toastTimer = window.setTimeout(() => toast.classList.remove("is-visible"), 1800);
  };

  const fallbackCopy = (value) => {
    const area = document.createElement("textarea");
    area.value = value;
    area.setAttribute("readonly", "");
    area.style.position = "fixed";
    area.style.opacity = "0";
    document.body.append(area);
    area.select();
    const copied = document.execCommand("copy");
    area.remove();
    return copied;
  };

  const copyText = async (value) => {
    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(value);
        return true;
      }
      return fallbackCopy(value);
    } catch {
      return fallbackCopy(value);
    }
  };

  document.querySelectorAll("[data-copy-target]").forEach((button) => {
    button.addEventListener("click", async () => {
      const target = document.getElementById(button.dataset.copyTarget);
      if (!target) return;
      const value = target.innerText.trim();
      const copied = await copyText(value);
      button.textContent = copied ? "copied" : "select";
      showToast(copied ? "คัดลอกแล้ว" : "คัดลอกไม่สำเร็จ");
      window.setTimeout(() => { button.textContent = "copy"; }, 1600);
    });
  });

  document.querySelectorAll("[data-copy]:not([data-copy-target])").forEach((button) => {
    button.addEventListener("click", async () => {
      const copied = await copyText(button.dataset.copy);
      showToast(copied ? "คัดลอก: " + button.dataset.copy : "คัดลอกไม่สำเร็จ");
    });
  });

  const updateProgress = () => {
    if (!progress) return;
    const scrollable = document.documentElement.scrollHeight - window.innerHeight;
    const ratio = scrollable > 0 ? Math.min(window.scrollY / scrollable, 1) : 0;
    progress.style.width = (ratio * 100) + "%";
  };

  window.addEventListener("scroll", updateProgress, { passive: true });
  updateProgress();

  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        navLinks.forEach((link) => {
          if (link.dataset.navLink === entry.target.id) {
            link.setAttribute("aria-current", "location");
          } else {
            link.removeAttribute("aria-current");
          }
        });
      });
    }, { rootMargin: "-20% 0px -68% 0px", threshold: 0 });
    sections.forEach((section) => observer.observe(section));
  }

  const filterContent = () => {
    if (!searchInput) return;
    const query = searchInput.value.trim().toLowerCase();
    let visible = 0;
    searchable.forEach((item) => {
      const haystack = (item.dataset.searchable || "") + " " + item.textContent;
      const match = !query || haystack.toLowerCase().includes(query);
      item.classList.toggle("is-hidden", !match);
      if (match && item.classList.contains("doc-section")) visible += 1;
    });
    if (searchStatus) {
      searchStatus.textContent = query ? visible + " section" + (visible === 1 ? "" : "s") + " found" : "";
    }
  };

  searchInput?.addEventListener("input", filterContent);

  document.addEventListener("keydown", (event) => {
    if (event.key !== "/" || event.metaKey || event.ctrlKey || event.altKey) return;
    if (document.activeElement === searchInput) return;
    event.preventDefault();
    searchInput?.focus();
  });
})();
