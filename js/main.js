/* ============================================================
   Aida Creative — Portfolio v2 Prototype
   依存ライブラリなし / prefers-reduced-motion 対応
   ============================================================ */
(() => {
  "use strict";

  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

  /* ---------- 初期表示（Heroタイトルのマスク解除） ---------- */
  window.addEventListener("load", () => {
    requestAnimationFrame(() => document.body.classList.add("is-loaded"));
  });

  /* ---------- ヘッダー：スクロールで背景を付ける ---------- */
  const head = document.getElementById("siteHead");
  const onHeadScroll = () => {
    head.classList.toggle("is-scrolled", window.scrollY > 24);
  };
  window.addEventListener("scroll", onHeadScroll, { passive: true });
  onHeadScroll();

  /* ---------- SPメニュー ---------- */
  const menuBtn = document.getElementById("menuBtn");
  const overlay = document.getElementById("menuOverlay");
  overlay.hidden = false; // 表示制御はCSS（visibility）に委ねる

  const setMenu = (open) => {
    overlay.classList.toggle("is-open", open);
    document.body.classList.toggle("menu-open", open);
    menuBtn.setAttribute("aria-expanded", String(open));
    const label = menuBtn.querySelector(".menu-btn__label");
    label.textContent = open ? label.dataset.close : label.dataset.open;
  };

  menuBtn.addEventListener("click", () => {
    setMenu(!overlay.classList.contains("is-open"));
  });
  overlay.querySelectorAll("a").forEach((a) => {
    a.addEventListener("click", () => setMenu(false));
  });
  window.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && overlay.classList.contains("is-open")) setMenu(false);
  });

  /* ---------- スクロールスパイ（現在地表示） ---------- */
  const spyLinks = new Map();
  document.querySelectorAll("[data-spy]").forEach((a) => {
    spyLinks.set(a.dataset.spy, a);
  });

  const spyObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        spyLinks.forEach((a) => a.classList.remove("is-current"));
        const link = spyLinks.get(entry.target.id);
        if (link) link.classList.add("is-current");
      });
    },
    { rootMargin: "-40% 0px -55% 0px" }
  );
  ["works", "approach", "graphics", "about", "contact"].forEach((id) => {
    const sec = document.getElementById(id);
    if (sec) spyObserver.observe(sec);
  });

  /* ---------- 出現アニメーション ---------- */
  const revealTargets = document.querySelectorAll(".reveal, .contact__huge");
  if (reduceMotion.matches) {
    revealTargets.forEach((el) => el.classList.add("is-in"));
  } else {
    const revealObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.classList.add("is-in");
          revealObserver.unobserve(entry.target);
        });
      },
      { threshold: 0.15, rootMargin: "0px 0px -6% 0px" }
    );
    revealTargets.forEach((el) => revealObserver.observe(el));
  }

  /* ---------- パララックス（画像のみ、PC幅かつ motion 許可時） ---------- */
  const plxEls = Array.from(document.querySelectorAll("[data-plx]"));
  let plxActive = false;
  let ticking = false;

  const updatePlx = () => {
    ticking = false;
    if (!plxActive) return;
    const vhHalf = window.innerHeight / 2;
    plxEls.forEach((el) => {
      const rect = el.getBoundingClientRect();
      if (rect.bottom < -200 || rect.top > window.innerHeight + 200) return;
      const offset = rect.top + rect.height / 2 - vhHalf;
      const y = -offset * parseFloat(el.dataset.plx);
      el.style.setProperty("--plx", y.toFixed(1) + "px");
    });
  };

  const requestPlx = () => {
    if (!ticking) {
      ticking = true;
      requestAnimationFrame(updatePlx);
    }
  };

  const evalPlx = () => {
    const next = !reduceMotion.matches && window.innerWidth >= 900;
    if (next === plxActive) return;
    plxActive = next;
    if (!plxActive) {
      plxEls.forEach((el) => el.style.removeProperty("--plx"));
    } else {
      requestPlx();
    }
  };

  window.addEventListener("scroll", requestPlx, { passive: true });
  window.addEventListener("resize", () => { evalPlx(); requestPlx(); });
  reduceMotion.addEventListener?.("change", evalPlx);
  evalPlx();
  requestPlx();

  /* ---------- ギャラリー：PCでのドラッグスクロール ---------- */
  const gallery = document.querySelector(".gallery");
  if (gallery && window.matchMedia("(hover: hover)").matches) {
    let isDown = false;
    let startX = 0;
    let startLeft = 0;

    gallery.addEventListener("pointerdown", (e) => {
      if (e.pointerType !== "mouse") return;
      isDown = true;
      startX = e.clientX;
      startLeft = gallery.scrollLeft;
      gallery.classList.add("is-dragging");
    });
    window.addEventListener("pointermove", (e) => {
      if (!isDown) return;
      gallery.scrollLeft = startLeft - (e.clientX - startX);
    });
    window.addEventListener("pointerup", () => {
      isDown = false;
      gallery.classList.remove("is-dragging");
    });
  }
})();
