/* =========================================================
   MELEGY: BEHAVIOUR
   LINKS is the single source of truth for every link on the site.
   Anything still in [BRACKETS] counts as "not set yet".
   ========================================================= */
const LINKS = {
  application:       "https://tally.so/r/Y5LRRN", // Tally application form. Tally redirects to Calendly after submission
  calendly:          "[CALENDLY_URL]",           // full Calendly URL, opens in a new tab
  instagramPersonal: "https://www.instagram.com/melegyy",
  instagramPage:     "https://www.instagram.com/melegynation/",
  email:             "amelegy503@gmail.com"
};

(function () {
  "use strict";
  const $  = (s, c = document) => c.querySelector(s);
  const $$ = (s, c = document) => [...c.querySelectorAll(s)];

  /* ---------- links: read LINKS, validate, apply to every [data-link] ---------- */
  const isSet = v => typeof v === "string" && v.trim() !== "" && !/^\[.*\]$/.test(v.trim());
  function resolve(key) {
    if (!isSet(LINKS[key])) return null;
    let v = LINKS[key].trim();
    if (key === "email") {
      v = v.replace(/^mailto:/i, "");
      return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v) ? "mailto:" + v : null;
    }
    if (!/^https?:\/\//i.test(v)) {
      if (/^[\w-]+(\.[\w-]+)+(\/|$)/.test(v)) v = "https://" + v; else return null;
    }
    try { return new URL(v).href; } catch (e) { return null; }
  }
  const URLS = {};
  Object.keys(LINKS).forEach(k => { URLS[k] = resolve(k); });

  $$("[data-link]").forEach(a => {
    const key = a.dataset.link, url = URLS[key];
    if (!(key in LINKS)) { console.warn("Unknown data-link key:", key); return; }
    if (url) {
      a.href = url;
      if (key !== "email") { a.target = "_blank"; a.rel = "noopener noreferrer"; }
    } else if (a.dataset.unsetHref) {
      /* not set, but this element has a sensible fallback (hero "Book a Call" -> "See How It Works") */
      a.href = a.dataset.unsetHref;
      if (a.dataset.unsetText) a.textContent = a.dataset.unsetText;
    } else {
      a.classList.add("is-unset");
      a.setAttribute("aria-disabled", "true");
      a.title = "Link not set yet. Edit LINKS in js/main.js";
      a.addEventListener("click", e => e.preventDefault());
    }
  });

  $("#year").textContent = new Date().getFullYear();

  /* ---------- nav ---------- */
  const nav = $("#nav");
  const onScroll = () => nav.classList.toggle("is-solid", scrollY > 24);
  onScroll(); addEventListener("scroll", onScroll, { passive: true });

  const burger = $("#burger"), links = $("#navlinks");
  const behind = ["main", "footer", "#sticky", ".skip"].map(s => $(s)).filter(Boolean);
  const mq = matchMedia("(max-width: 960px)");
  let menuOpen = false;

  const setMenu = (open, returnFocus) => {
    menuOpen = open;
    burger.setAttribute("aria-expanded", open);
    burger.setAttribute("aria-label", open ? "Close menu" : "Open menu");
    links.classList.toggle("is-open", open);
    document.documentElement.classList.toggle("menu-open", open);   /* locks page scroll (CSS) */
    behind.forEach(el => { if (open) el.setAttribute("inert", ""); else el.removeAttribute("inert"); });
    if (!open && returnFocus) burger.focus();
  };
  burger.addEventListener("click", () => setMenu(!menuOpen));
  $$("a", links).forEach(a => a.addEventListener("click", () => setMenu(false)));
  addEventListener("keydown", e => { if (e.key === "Escape" && menuOpen) setMenu(false, true); });
  (mq.addEventListener ? mq.addEventListener("change", e => { if (!e.matches) setMenu(false); })
                       : mq.addListener(e => { if (!e.matches) setMenu(false); }));
  /* iOS Safari: stop touch-scrolling the page behind the menu (the menu itself may scroll if it overflows) */
  document.addEventListener("touchmove", e => {
    if (!menuOpen) return;
    if (links.contains(e.target) && links.scrollHeight > links.clientHeight) return;
    e.preventDefault();
  }, { passive: false });

  /* ---------- scroll reveal: elements fade up as they enter the viewport (skipped for reduced motion) ---------- */
  if ("IntersectionObserver" in window && !matchMedia("(prefers-reduced-motion: reduce)").matches) {
    const sel = ".h2,.lead,.who__list li,.cx > li,.steps li,.how__foot,.plan,.same,.ba,.shots .photo,.vcard,.results__sub,.about__media,.faq details,.cta__side";
    const rv = new IntersectionObserver((es, o) => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add("in"); o.unobserve(e.target); } }), { threshold: 0.12, rootMargin: "0px 0px -6% 0px" });
    $$(sel).forEach(el => {
      const sibs = [...el.parentElement.children].filter(c => c.matches(sel));
      el.style.setProperty("--i", Math.min(sibs.indexOf(el), 5));
      el.classList.add("rv"); rv.observe(el);
    });
  }

  /* ---------- client videos: big play button, only one video plays at a time ---------- */
  const vids = $$(".vcard video");
  vids.forEach(v => {
    const card = v.closest(".vcard");
    $(".vcard__play", card).addEventListener("click", () => { const p = v.play(); if (p) p.catch(() => {}); });
    v.addEventListener("play",  () => { card.classList.add("is-playing"); vids.forEach(o => { if (o !== v) o.pause(); }); });
    v.addEventListener("pause", () => card.classList.remove("is-playing"));
  });

  /* ---------- sticky CTA (mobile): after the hero, hidden at the final CTA and footer ---------- */
  const sticky = $("#sticky");
  let pastHero = false, atForm = false;
  const upd = () => sticky.classList.toggle("is-on", pastHero && !atForm);
  if ("IntersectionObserver" in window) {
    new IntersectionObserver(([e]) => { pastHero = !e.isIntersecting; upd(); }).observe($(".hero"));
    const seen = new Set();   /* which of the final CTA / footer are on screen right now */
    const io = new IntersectionObserver(es => {
      es.forEach(e => { if (e.isIntersecting) seen.add(e.target); else seen.delete(e.target); });
      atForm = seen.size > 0; upd();
    }, { threshold: 0.05 });
    io.observe($("#final-cta"));
    io.observe($(".foot"));
  }
})();
