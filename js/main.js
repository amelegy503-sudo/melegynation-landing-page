/* MELEGYNATION: behaviour for the premium design.
   Everything visual (scroll reveals, marquee, sticky Apply bar, FAQ, hover states) is pure CSS.
   This file only handles: closing the mobile menu, and the client video play buttons. */
(() => {
  "use strict";

  /* Mobile menu (a <details> element): close it after choosing a link, or on Escape */
  const menu = document.querySelector(".pm-menu");
  if (menu) {
    menu.querySelectorAll("a").forEach(a => a.addEventListener("click", () => { menu.open = false; }));
    document.addEventListener("keydown", e => { if (e.key === "Escape") menu.open = false; });
  }

  /* Client videos: custom play button, native controls once playing, one video at a time */
  const videos = [...document.querySelectorAll(".pm-vid video")];
  videos.forEach(v => {
    const tile = v.closest(".pm-vid");
    const btn = tile.querySelector(".pm-play");
    btn.addEventListener("click", () => { v.controls = true; const p = v.play(); if (p) p.catch(() => {}); });
    v.addEventListener("play", () => { tile.classList.add("is-playing"); videos.forEach(o => { if (o !== v) o.pause(); }); });
    v.addEventListener("pause", () => tile.classList.remove("is-playing"));
  });
})();
