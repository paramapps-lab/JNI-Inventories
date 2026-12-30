/* JNI Inventories: shared header and footer, menu, contact form and motion. */

const PHONE_DISPLAY = "+44 7544 011035";
const PHONE_LINK = "tel:+447544011035";
const EMAIL = "info@jniinventories.com";
const EMAIL_LINK = `mailto:${EMAIL}`;
const ADDRESS = "28 Hanson, Lower Richmond Road, SW14 7SH";

const NAV_ITEMS = [
  { key: "home", label: "Home", path: "" },
  {
    key: "services", label: "Services", path: "services/",
    children: [
      { key: "inventory-report", label: "Inventory Report", path: "inventory-report/" },
      { key: "mid-term-report", label: "Mid-Term Report", path: "mid-term-report/" },
      { key: "check-out-report", label: "Check Out Report", path: "check-out-report/" }
    ]
  },
  { key: "pricing", label: "Prices", path: "pricing/" },
  { key: "testimonials", label: "Testimonials", path: "testimonials/" },
  { key: "blog", label: "Blog", path: "blog/" },
  { key: "contact", label: "Contact", path: "contact/" }
];

const FOOTER_ITEMS = [
  { label: "Services", path: "services/" },
  { label: "Inventory Report", path: "inventory-report/" },
  { label: "Mid-Term Report", path: "mid-term-report/" },
  { label: "Check Out Report", path: "check-out-report/" },
  { label: "Prices", path: "pricing/" },
  { label: "Areas Covered", path: "areas-covered/" },
  { label: "Testimonials", path: "testimonials/" },
  { label: "Blog", path: "blog/" },
  { label: "Contact", path: "contact/" },
  { label: "Sitemap", path: "html-sitemap/" }
];

const SERVICE_PAGES = ["inventory-report", "mid-term-report", "check-out-report"];

const icons = {
  phone: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6.62 10.79a15.47 15.47 0 0 0 6.59 6.59l2.2-2.2a1 1 0 0 1 1-.24 11.44 11.44 0 0 0 3.58.57 1 1 0 0 1 1 1V20a1 1 0 0 1-1 1A17 17 0 0 1 3 4a1 1 0 0 1 1-1h3.49a1 1 0 0 1 1 1 11.44 11.44 0 0 0 .57 3.58 1 1 0 0 1-.25 1.02Z"/></svg>',
  email: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 5h18a1 1 0 0 1 1 1v12a1 1 0 0 1-1 1H3a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1Zm0 2v.51l9 5.63 9-5.63V7l-9 5.63L3 7.01Z"/></svg>',
  location: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2a7 7 0 0 1 7 7c0 4.65-4.86 10.32-6.31 11.91a1 1 0 0 1-1.38 0C9.86 19.32 5 13.65 5 9a7 7 0 0 1 7-7Zm0 9.5A2.5 2.5 0 1 0 12 6a2.5 2.5 0 0 0 0 5.5Z"/></svg>'
};

const root = document.body.dataset.root || ".";
const url = path => `${root}/${path}`;
const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/* ---- Header and footer ---- */
function navMarkup(mobile) {
  const page = document.body.dataset.nav || document.body.dataset.page;
  const active = SERVICE_PAGES.includes(page) || page === "location" ? "services" : page;
  return NAV_ITEMS.map(item => {
    const current = item.key === active;
    const caret = item.children && !mobile ? '<span class="nav-caret" aria-hidden="true"></span>' : "";
    const sub = item.children
      ? `<ul class="submenu">${item.children.map(c => `<li><a href="${url(c.path)}"${c.key === page ? ' aria-current="page"' : ""}>${c.label}</a></li>`).join("")}</ul>`
      : "";
    return `<li class="nav-item"><a class="nav-link${current ? " is-active" : ""}" href="${url(item.path)}"${item.key === page ? ' aria-current="page"' : ""}>${item.label}${caret}</a>${sub}</li>`;
  }).join("");
}

function headerMarkup() {
  return `
<a class="skip" href="#main">Skip to content</a>
<header class="site-header" data-header>
  <div class="header-main">
    <div class="container header-main-inner">
      <a class="brand" href="${url("")}" aria-label="JNI Inventories home"><img src="${url("assets/images/jni-logo.svg")}" width="717" height="172" alt="JNI Inventories"></a>
      <div class="nav-shell"><nav class="main-nav" aria-label="Primary"><ul>${navMarkup(false)}</ul></nav></div>
      <a class="header-phone" href="${PHONE_LINK}">${icons.phone}<span><small>Call us</small>${PHONE_DISPLAY}</span></a>
      <a class="btn btn-primary header-book-btn" href="${url("contact/")}">Book now</a>
      <button class="menu-toggle" type="button" data-menu-toggle aria-expanded="false" aria-controls="mobile-navigation">
        <span></span><span></span><span></span><span class="sr-only">Menu</span>
      </button>
    </div>
  </div>
  <div class="scroll-progress" aria-hidden="true"></div>
</header>
<div class="mobile-menu" style="position:relative;z-index:40">
  <div class="mobile-backdrop" data-menu-close></div>
  <aside class="mobile-panel" id="mobile-navigation" aria-label="Menu">
    <div class="mobile-header">
      <img src="${url("assets/images/jni-logo.svg")}" width="717" height="172" alt="JNI Inventories">
      <button class="mobile-close" type="button" data-menu-close aria-label="Close menu"><span></span><span></span></button>
    </div>
    <nav class="mobile-nav" aria-label="Mobile"><ul>${navMarkup(true)}</ul></nav>
    <a class="btn btn-primary" href="${url("contact/")}">Book now</a>
    <a class="btn btn-secondary" href="${PHONE_LINK}">${PHONE_DISPLAY}</a>
  </aside>
</div>`;
}

function footerMarkup() {
  return `
<footer class="site-footer">
  <div class="container footer-top">
    <div>
      <img class="footer-brand" src="${url("assets/images/jni-logo-light.svg")}" width="717" height="172" alt="JNI Inventories">
      <p>Independent property inventory reports for landlords, letting agents and tenants across London.</p>
      <div data-aiic></div>
    </div>
    <div>
      <h2>Contact</h2>
      <a class="footer-contact" href="${PHONE_LINK}">${icons.phone}<span>${PHONE_DISPLAY}</span></a>
      <a class="footer-contact" href="${EMAIL_LINK}">${icons.email}<span>${EMAIL}</span></a>
      <div class="footer-contact">${icons.location}<span>${ADDRESS}</span></div>
    </div>
    <div>
      <h2>Pages</h2>
      <ul class="footer-links">
        ${FOOTER_ITEMS.map(i => `<li><a href="${url(i.path)}">${i.label}</a></li>`).join("")}
        <li><a href="${url("assets/pdf/JNI-Price-List.pdf")}" target="_blank" rel="noopener">Price list (PDF)</a></li>
      </ul>
    </div>
  </div>
  <div class="container"><div class="footer-bottom">© ${new Date().getFullYear()} JNI Inventories. All rights reserved.</div></div>
</footer>`;
}

/* ---- AIIC logo ----
   Fills every <div data-aiic></div>. For members only: set to false to remove it site-wide,
   and rebuild the PDFs without assets/images/aiic-logo.svg (see tools/pdf/build.py). */
const SHOW_AIIC = true;

function initAiic() {
  document.querySelectorAll("[data-aiic]").forEach(slot => {
    if (!SHOW_AIIC) return slot.remove();
    const file = slot.closest(".site-footer") ? "aiic-logo-light.svg" : "aiic-logo.svg";
    slot.className = "aiic";
    slot.innerHTML = `<img src="${url(`assets/images/${file}`)}" width="3828" height="795" alt="AIIC, Association of Independent Inventory Clerks">`;
  });
}

/* ---- Menu ---- */
function initMenu() {
  const toggle = document.querySelector("[data-menu-toggle]");
  const panel = document.querySelector(".mobile-panel");
  if (!toggle) return;
  const setOpen = open => {
    document.body.classList.toggle("menu-open", open);
    toggle.setAttribute("aria-expanded", String(open));
    (open ? panel.querySelector("button") : toggle).focus({ preventScroll: true });
    window.lenis?.[open ? "stop" : "start"]();
  };
  toggle.addEventListener("click", () => setOpen(true));
  document.querySelectorAll("[data-menu-close]").forEach(el => el.addEventListener("click", () => setOpen(false)));
  document.addEventListener("keydown", e => {
    if (e.key === "Escape" && document.body.classList.contains("menu-open")) setOpen(false);
  });
}

function initHeader() {
  const header = document.querySelector("[data-header]");
  const bar = header.querySelector(".scroll-progress");
  const sync = () => {
    const max = document.documentElement.scrollHeight - innerHeight;
    header.classList.toggle("is-scrolled", scrollY > 8);
    bar.style.transform = `scaleX(${max > 0 ? Math.min(1, scrollY / max) : 0})`;
  };
  sync();
  addEventListener("scroll", sync, { passive: true });
}

/* ---- Contact form ---- */
function initContactForms() {
  document.querySelectorAll("[data-contact-form]").forEach(form => {
    form.addEventListener("submit", async e => {
      e.preventDefault();
      const success = form.querySelector("[data-form-success]");
      const error = form.querySelector("[data-form-error]");
      const btn = form.querySelector("[data-form-submit]");
      const label = btn.textContent;
      success.hidden = error.hidden = true;
      btn.disabled = true;
      btn.textContent = "Sending…";
      try {
        const res = await fetch(form.action, { method: "POST", body: new FormData(form), headers: { Accept: "application/json" } });
        if (!res.ok) throw new Error(`Status ${res.status}`);
        form.reset();
        success.hidden = false;
      } catch (err) {
        console.error("Form error", err);
        error.hidden = false;
      } finally {
        btn.disabled = false;
        btn.textContent = label;
      }
    });
  });
}

/* ---- Price picker ----
   Choosing a house sets the quote, and the booking form picks it up. */
function initQuote() {
  const quote = document.querySelector("[data-quote]");
  const towers = [...document.querySelectorAll(".tower[data-beds]")];
  if (!quote || !towers.length) return;
  const mid = quote.querySelector("[data-quote-mid]");
  let pick = towers.find(t => t.getAttribute("aria-pressed") === "true") || towers[0];
  const show = () => {
    towers.forEach(t => t.setAttribute("aria-pressed", String(t === pick)));
    quote.querySelector("[data-quote-name]").textContent = `${pick.dataset.beds} bed inventory${mid.checked ? " and mid-term" : ""}`;
    quote.querySelector("[data-quote-price]").textContent = `£${Number(pick.dataset.price) + (mid.checked ? 45 : 0)}`;
  };
  towers.forEach(t => t.addEventListener("click", () => { pick = t; show(); }));
  mid.addEventListener("change", show);
  quote.querySelector("[data-quote-book]").addEventListener("click", () => {
    try { sessionStorage.setItem("jni-quote", JSON.stringify({ beds: pick.dataset.beds, mid: mid.checked })); } catch { /* private mode: the form just starts empty */ }
  });
  show();
}

function prefillBooking() {
  const beds = document.querySelector("#bedrooms");
  if (!beds) return;
  try {
    const q = JSON.parse(sessionStorage.getItem("jni-quote"));
    if (!q) return;
    beds.value = q.beds;
    document.querySelector("#report").value = q.mid ? "Inventory and mid-term" : "Inventory and check-in";
  } catch { /* nothing saved */ }
}

/* ---- Call and book bar on phones ---- */
function initActionBar() {
  if (document.body.dataset.page === "contact") return;
  const bar = document.createElement("div");
  bar.className = "action-bar";
  bar.innerHTML = `<a class="btn btn-secondary" href="${PHONE_LINK}">Call</a><a class="btn btn-primary" href="${url("contact/")}">Book now</a>`;
  document.querySelector("[data-site-footer]").append(bar);
  const tour = document.querySelector("[data-tour]");
  const sync = () => {
    const past = tour ? tour.getBoundingClientRect().bottom < innerHeight * .6 : scrollY > 400;
    const end = document.documentElement.scrollHeight - innerHeight - scrollY < 260;
    bar.classList.toggle("is-on", past && !end);
  };
  sync();
  addEventListener("scroll", sync, { passive: true });
}

/* ---- Motion ---- */
function initSmoothScroll() {
  if (!window.Lenis) return;
  const lenis = window.lenis = new window.Lenis({ lerp: 0.13, anchors: true });
  lenis.on("scroll", window.ScrollTrigger.update);
  gsap.ticker.add(t => lenis.raf(t * 1000));
  gsap.ticker.lagSmoothing(0);
}

/* ---- House tour ----
   The front door opens on load. Scrolling walks through it, then room to room while
   the report fills in. Without motion the same content is a plain page section. */
const softCap = v => Math.pow(Math.pow(v, -8) + 1, -1 / 8);
const smooth = v => { v = Math.min(1, Math.max(0, v)); return v * v * (3 - 2 * v); };

function tourMotion() {
  const tour = document.querySelector("[data-tour]");
  if (!tour) return;
  const $ = s => tour.querySelector(s);
  const all = s => [...tour.querySelectorAll(s)];
  const view = $(".tour-view"), house = $(".house"), leaf = $(".leaf"), copy = $(".hero-copy"), rooms = all(".room");
  const first = rooms[0].querySelector(".room-media");
  tour.classList.add("is-live");
  $(".tour-nav").hidden = false;

  /* Ticks stay on their objects however each photo is cropped */
  const place = () => rooms.forEach(room => {
    const box = room.querySelector(".room-media"), w = box.offsetWidth, h = box.offsetHeight;
    const k = Math.max(w / 1920, h / 1280), fx = parseFloat(room.style.getPropertyValue("--fx")) / 100;
    box.querySelectorAll(".pin").forEach(pin => {
      const x = pin.dataset.x * 1920 * k + (w - 1920 * k) * fx;
      pin.style.left = `${x}px`;
      pin.style.top = `${pin.dataset.y * 1280 * k + (h - 1280 * k) / 2}px`;
      pin.hidden = x < 24 || x > w - 24;
    });
  });

  /* Door opening */
  gsap.timeline({ defaults: { ease: "power3.out" } })
    .from(".hero-title .line > span", { yPercent: 110, duration: .9, stagger: .09 }, .05)
    .from(".hero-text, .hero-actions, .hero-trust-strip", { autoAlpha: 0, y: 22, duration: .7, stagger: .1 }, .4);
  const door = { load: 0, walk: 0 };
  const swing = () => { leaf.style.setProperty("--open", `${door.load * 58 + door.walk * 37}deg`); };
  gsap.to(door, { load: 1, duration: 2.400, delay: .9, ease: "power2.inOut", onUpdate: () => walk() });

  /* Walking in: the camera centres on the doorway, then pushes through it */
  let g = null;
  const measure = () => {
    const w = view.clientWidth, h = view.clientHeight, hw = house.offsetWidth, hh = house.offsetHeight;
    g = { w, h, wide: innerWidth > 1023, left: house.offsetLeft, right: house.offsetLeft + hw, foot: house.offsetTop + hh, x: house.offsetLeft + hw * .4825, y: house.offsetTop + hh * .797, dh: hh * .3094 };
    g.max = Math.max(w / (hw * .2), h / (g.dh * .94)) * 1.1;
    place();
  };
  const cam = { p: 0 };
  const walk = () => {
    const k = Math.pow(g.max, cam.p) * (1 + .05 * (1 - door.load)), m = smooth(cam.p / .42);
    /* never pull the photo's right or bottom edge into view */
    const x = Math.max((g.w / 2 - g.x) * m, g.w - g.x - (g.right - g.x) * k);
    const y = Math.max((g.h / 2 - g.y) * m, g.h - g.y - (g.foot - g.y) * k);
    house.style.transform = `translate(${x}px, ${y}px) scale(${k})`;
    /* the headline is pushed aside by the photo as it grows */
    copy.style.transform = g.wide ? `translateX(${Math.min(0, g.x + x + (g.left - g.x) * k - g.left)}px)` : `translateY(${-cam.p * 260}%)`;
    const s = softCap(1.5 * g.dh * k / g.h) * 1.06;
    first.style.transform = `translate(${g.x + x - g.w / 2}px, ${g.y + y - g.h / 2}px) scale(${s})`;
    door.walk = smooth((cam.p - .2) / .5);
    swing();
  };
  measure();
  walk();

  const IN = 1.300, HOLD = .75, MOVE = .5;
  const tl = gsap.timeline({ defaults: { ease: "none" }, scrollTrigger: {
    trigger: tour, start: () => `top ${document.querySelector("[data-header]").offsetHeight}px`, end: "bottom bottom", scrub: .5, invalidateOnRefresh: true,
    onRefreshInit: measure, onRefresh: walk
  } });
  tl.addLabel("front", 0)
    .to(copy, { opacity: () => (innerWidth > 1023 ? 0 : 1), duration: .42 }, 0)
    .to(cam, { p: 1, duration: IN, ease: "none", onUpdate: walk }, 0)
    .to(leaf, { autoAlpha: 0, duration: .2 }, IN * .72)
    .to(".front", { autoAlpha: 0, duration: .01 }, IN);
  const fill = (room, at) => {
    tl.fromTo(room.querySelectorAll(".pin"), { scale: 0 }, { scale: 1, duration: .16, stagger: .1, ease: "back.out(2)" }, at)
      .fromTo(room.querySelectorAll("li > *"), { autoAlpha: 0, x: -10 }, { autoAlpha: 1, x: 0, duration: .14, stagger: .05 }, at + .03);
  };
  let at = IN;
  tl.fromTo(rooms[0].querySelector(".room-card"), { autoAlpha: 0, y: 40 }, { autoAlpha: 1, y: 0, duration: .25, ease: "power2.out" }, at - .12);
  fill(rooms[0], at + .02);
  tl.addLabel(rooms[0].dataset.room, at + .5);
  at += HOLD;
  rooms.slice(1).forEach((room, i) => {
    tl.fromTo(room, { clipPath: "inset(0% 0% 0% 100%)" }, { clipPath: "inset(0% 0% 0% 0%)", duration: MOVE, ease: "power1.inOut" }, at)
      .fromTo(room.querySelector(".room-media"), { xPercent: 26, scale: 1.12 }, { xPercent: 0, scale: 1.04, duration: MOVE, ease: "power1.inOut" }, at)
      .to(rooms[i], { xPercent: -14, duration: MOVE, ease: "power1.inOut" }, at);
    fill(room, at + MOVE * .7);
    tl.addLabel(room.dataset.room, at + MOVE + .3);
    at += MOVE + HOLD * .8;
  });
  tl.to({}, { duration: .35 });

  /* Steps along the bottom double as progress and shortcuts */
  const steps = all("[data-step]");
  const marks = steps.map((b, i) => (i ? tl.labels[b.dataset.step] - .5 : -1));
  const sync = () => {
    const t = tl.time();
    let on = 0;
    marks.forEach((m, i) => { if (t >= m) on = i; });
    steps.forEach((b, i) => { b.classList.toggle("is-done", i < on); i === on ? b.setAttribute("aria-current", "step") : b.removeAttribute("aria-current"); });
  };
  tl.eventCallback("onUpdate", sync);
  sync();
  steps.forEach(b => b.addEventListener("click", () => {
    const st = tl.scrollTrigger, y = st.start + (st.end - st.start) * tl.labels[b.dataset.step] / tl.duration();
    window.lenis ? window.lenis.scrollTo(y, { duration: 1.6 }) : scrollTo({ top: y, behavior: "smooth" });
  }));
}

function scrollMotion() {
  const once = (trigger, start = "top 82%") => ({ trigger, start, once: true });
  const each = (sel, fn) => document.querySelectorAll(sel).forEach(fn);

  each(".section-head, .content-card, .contact-card, .contact-form-card, .price-copy, .testimonials-summary-card", el =>
    gsap.from(el, { autoAlpha: 0, y: 34, duration: .8, ease: "power3.out", scrollTrigger: once(el, "top 88%") }));

  each(".audience, .testimonial-preview-grid, .stats-grid, .details-grid, .blog-grid, .area-grid, .sitemap-grid", group =>
    gsap.from(group.children, { autoAlpha: 0, y: 30, duration: .65, stagger: .07, ease: "power3.out", scrollTrigger: once(group) }));

  /* Tenancy timeline */
  each(".journey", el => {
    gsap.from(el.querySelector(".journey-line span"), { scaleX: 0, ease: "none", scrollTrigger: { trigger: el, start: "top 78%", end: "top 22%", scrub: .6 } });
    gsap.from(el.querySelectorAll(".stage"), { autoAlpha: 0, y: 44, duration: .8, stagger: .16, ease: "power3.out", scrollTrigger: once(el, "top 76%") });
  });

  /* Price skyline: houses rise, windows light up, prices count */
  each(".skyline", el => {
    const tl = gsap.timeline({ scrollTrigger: once(el, "top 78%") });
    el.querySelectorAll(".tower").forEach((t, i) => {
      const price = t.querySelector(".tower-price");
      const target = parseInt(price.textContent.replace(/\D/g, ""), 10);
      const count = { v: 0 };
      tl.from(t.querySelector(".tower-body"), { scaleY: 0, duration: .8, ease: "power3.out" }, i * .1)
        .from(price, { autoAlpha: 0, duration: .3 }, i * .1)
        .to(count, { v: target, duration: .9, ease: "power2.out", onUpdate: () => { price.textContent = `£${Math.round(count.v)}`; } }, i * .1)
        .from([...t.querySelectorAll("i")].reverse(), { opacity: .15, duration: .25, stagger: .09, clearProps: "opacity" }, .65 + i * .1);
    });
  });

  each(".reports", el =>
    gsap.from(el.querySelectorAll(".report-link"), { autoAlpha: 0, y: 70, rotation: -2, duration: .9, stagger: .14, ease: "power3.out", scrollTrigger: once(el) }));

  /* Line icons and ticks draw themselves */
  each(".reasons", el => {
    gsap.from(el.children, { autoAlpha: 0, y: 20, duration: .6, stagger: .08, ease: "power3.out", scrollTrigger: once(el) });
    el.querySelectorAll("svg").forEach((svg, i) => {
      const lines = svg.querySelectorAll("*");
      lines.forEach(l => l.setAttribute("pathLength", 1));
      gsap.fromTo(lines, { strokeDasharray: 1, strokeDashoffset: 1 }, { strokeDashoffset: 0, duration: 1, delay: .15 + i * .08, ease: "power2.inOut", clearProps: "strokeDasharray,strokeDashoffset", scrollTrigger: once(el) });
    });
  });
  each(".check-list", el =>
    gsap.fromTo(el.querySelectorAll(".tick path"), { strokeDashoffset: 24 }, { strokeDashoffset: 0, duration: .45, stagger: .1, ease: "power2.out", scrollTrigger: once(el, "top 86%") }));

  each(".steps", el => {
    const tl = gsap.timeline({ scrollTrigger: once(el) });
    [...el.children].forEach((s, i) => tl
      .from(s.querySelector(".step-num"), { scale: 0, transformOrigin: "50% 100%", duration: .5, ease: "back.out(1.7)" }, i * .18)
      .from([...s.children].slice(1), { autoAlpha: 0, y: 16, duration: .5, stagger: .06, ease: "power3.out" }, i * .18 + .12));
  });

  each(".cta-strip", el => {
    gsap.fromTo(el, { "--drift": "-6%" }, { "--drift": "6%", ease: "none", scrollTrigger: { trigger: el, start: "top bottom", end: "bottom top", scrub: true } });
    gsap.from(el.querySelector(".container").children, { autoAlpha: 0, y: 30, duration: .7, stagger: .1, ease: "power3.out", scrollTrigger: once(el, "top 78%") });
  });
}

function initMotion() {
  if (reducedMotion || !window.gsap || !window.ScrollTrigger) return;
  gsap.registerPlugin(ScrollTrigger);
  initSmoothScroll();
  tourMotion();
  scrollMotion();
  document.fonts?.ready.then(() => ScrollTrigger.refresh());
}

document.querySelector("[data-site-header]").innerHTML = headerMarkup();
document.querySelector("[data-site-footer]").innerHTML = footerMarkup();
initMenu();
initHeader();
initContactForms();
initAiic();
initQuote();
prefillBooking();
initActionBar();
initMotion();
