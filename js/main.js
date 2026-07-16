(() => {
  "use strict";

  document.documentElement.classList.add("js-ready");

  const header = document.querySelector(".site-header");
  const navToggle = document.querySelector(".nav-toggle");
  const nav = document.querySelector("#site-nav");
  const year = document.querySelector("#year");
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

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
    const firstNavLink = nav.querySelector("a");

    const setNavState = (isOpen, returnFocus = false) => {
      navToggle.setAttribute("aria-expanded", String(isOpen));
      navToggle.setAttribute("aria-label", isOpen ? "メニューを閉じる" : "メニューを開く");
      navToggle.querySelector(".nav-toggle__label").textContent = isOpen ? "Close" : "Menu";
      nav.classList.toggle("is-open", isOpen);

      if (isOpen && firstNavLink) {
        firstNavLink.focus();
      } else if (returnFocus) {
        navToggle.focus();
      }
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

  const dialog = document.querySelector("#image-dialog");
  const dialogImage = dialog?.querySelector("[data-dialog-image]");
  const dialogClose = dialog?.querySelector("[data-dialog-close]");
  const galleryItems = document.querySelectorAll("[data-gallery-item]");
  const transparentImage = "data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///ywAAAAAAQABAAACAUwAOw==";
  let dialogOpener = null;

  if (dialog && dialogImage && dialogClose && typeof dialog.showModal === "function") {
    const closeDialog = () => {
      if (dialog.open) dialog.close();
    };

    galleryItems.forEach((item) => {
      item.addEventListener("click", (event) => {
        event.preventDefault();
        const thumbnail = item.querySelector("img");
        if (!thumbnail) return;

        dialogOpener = item;
        dialogImage.src = item.href;
        dialogImage.alt = thumbnail.alt;
        document.body.classList.add("is-dialog-open");
        dialog.showModal();
        dialogClose.focus();
      });
    });

    dialogClose.addEventListener("click", closeDialog);

    dialog.addEventListener("click", (event) => {
      if (event.target === dialog) closeDialog();
    });

    dialog.addEventListener("close", () => {
      document.body.classList.remove("is-dialog-open");
      dialogImage.src = transparentImage;
      dialogImage.alt = "";
      if (dialogOpener) dialogOpener.focus();
      dialogOpener = null;
    });
  }

  if (!reduceMotion.matches && "IntersectionObserver" in window) {
    const motionTargets = document.querySelectorAll("[data-motion]");
    const motionObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.animate(
            [
              { opacity: 0.86, transform: "translateY(14px)" },
              { opacity: 1, transform: "translateY(0)" },
            ],
            { duration: 650, easing: "cubic-bezier(0.22, 1, 0.36, 1)", fill: "none" }
          );
          motionObserver.unobserve(entry.target);
        });
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.08 }
    );

    motionTargets.forEach((target) => motionObserver.observe(target));
  }
})();
