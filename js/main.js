(() => {
  "use strict";

  document.documentElement.classList.add("js-ready");

  const header = document.querySelector(".site-header");
  const navToggle = document.querySelector(".nav-toggle");
  const nav = document.querySelector("#site-nav");
  const year = document.querySelector("#year");

  if (year) {
    year.textContent = String(new Date().getFullYear());
  }

  if (header) {
    let ticking = false;

    const updateHeader = () => {
      header.classList.toggle("is-scrolled", window.scrollY > 12);
      ticking = false;
    };

    updateHeader();
    window.addEventListener(
      "scroll",
      () => {
        if (ticking) return;
        ticking = true;
        window.requestAnimationFrame(updateHeader);
      },
      { passive: true }
    );
  }

  if (navToggle && nav) {
    const navLabel = navToggle.querySelector(".nav-toggle__label");
    const firstLink = nav.querySelector("a");

    const setNavState = (isOpen, returnFocus = false) => {
      navToggle.setAttribute("aria-expanded", String(isOpen));
      navToggle.setAttribute("aria-label", isOpen ? "メニューを閉じる" : "メニューを開く");
      nav.classList.toggle("is-open", isOpen);

      if (navLabel) navLabel.textContent = isOpen ? "Close" : "Menu";
      if (isOpen && firstLink) firstLink.focus();
      if (!isOpen && returnFocus) navToggle.focus();
    };

    navToggle.addEventListener("click", () => {
      const isOpen = navToggle.getAttribute("aria-expanded") === "true";
      setNavState(!isOpen);
    });

    nav.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => setNavState(false));
    });

    document.addEventListener("keydown", (event) => {
      if (event.key !== "Escape") return;
      if (navToggle.getAttribute("aria-expanded") !== "true") return;
      setNavState(false, true);
    });

    document.addEventListener("click", (event) => {
      if (navToggle.getAttribute("aria-expanded") !== "true") return;
      if (nav.contains(event.target) || navToggle.contains(event.target)) return;
      setNavState(false);
    });

    window.addEventListener(
      "resize",
      () => {
        if (window.innerWidth > 900) setNavState(false);
      },
      { passive: true }
    );
  }

  const viewer = document.querySelector("#image-viewer");
  const viewerImage = viewer?.querySelector("[data-viewer-image]");
  const viewerTitle = viewer?.querySelector("#image-viewer-title");
  const viewerClose = viewer?.querySelector("[data-viewer-close]");
  const viewerItems = document.querySelectorAll("[data-viewer-item]");
  const transparentImage = "data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///ywAAAAAAQABAAACAUwAOw==";
  let viewerOpener = null;

  if (viewer && viewerImage && viewerClose && typeof viewer.showModal === "function") {
    const closeViewer = () => {
      if (viewer.open) viewer.close();
    };

    viewerItems.forEach((item) => {
      item.addEventListener("click", (event) => {
        const thumbnail = item.querySelector("img");
        if (!thumbnail) return;

        event.preventDefault();
        viewerOpener = item;
        viewerImage.src = item.href;
        viewerImage.alt = thumbnail.alt;
        if (viewerTitle) viewerTitle.textContent = thumbnail.alt;
        document.body.classList.add("is-viewer-open");
        viewer.showModal();
        viewerClose.focus();
      });
    });

    viewerClose.addEventListener("click", closeViewer);

    viewer.addEventListener("click", (event) => {
      if (event.target === viewer) closeViewer();
    });

    viewer.addEventListener("close", () => {
      document.body.classList.remove("is-viewer-open");
      viewerImage.src = transparentImage;
      viewerImage.alt = "";
      if (viewerTitle) viewerTitle.textContent = "Work Preview";
      if (viewerOpener) viewerOpener.focus();
      viewerOpener = null;
    });
  }
})();
