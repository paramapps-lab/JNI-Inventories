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
  <div class="header-topbar">
    <div class="container header-topbar-inner">
      <div class="topbar-left">
        <a class="topbar-link" href="${PHONE_LINK}">${icons.phone}<span>${PHONE_DISPLAY}</span></a>
        <a class="topbar-link" href="${EMAIL_LINK}">${icons.email}<span>${EMAIL}</span></a>
      </div>
      <span>Landlords, letting agents and tenants across London</span>
    </div>
  </div>
  <div class="header-main">
    <div class="container header-main-inner">
      <a class="brand" href="${url("")}" aria-label="JNI Inventories home"><img src="${url("assets/images/jni-logo.svg")}" width="717" height="172" alt="JNI Inventories"></a>
      <div class="nav-shell"><nav class="main-nav" aria-label="Primary"><ul>${navMarkup(false)}</ul></nav></div>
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

/* ---- Motion ---- */
function initSmoothScroll() {
  if (!window.Lenis) return;
  const lenis = window.lenis = new window.Lenis({ lerp: 0.13, anchors: true });
  lenis.on("scroll", window.ScrollTrigger.update);
  gsap.ticker.add(t => lenis.raf(t * 1000));
  gsap.ticker.lagSmoothing(0);
}

/* The hero is the logo brought to life: the roof draws itself, then a scan
   crosses the room, pins each item and fills in the report. */
function heroMotion() {
  const scene = document.querySelector(".scene");
  if (!scene) return;
  const q = gsap.utils.selector(scene);
  const roof = q(".scene-roof path")[0];
  const pins = q(".pin");
  const rows = q(".sheet li");
  const status = q(".sheet-status")[0];
  const length = roof.getTotalLength();

  gsap.timeline({ defaults: { ease: "power3.out" } })
    .from(".hero-title .line > span", { yPercent: 110, duration: .9, stagger: .09 }, .05)
    .from(".hero-text, .hero-actions, .hero-trust-strip", { autoAlpha: 0, y: 22, duration: .7, stagger: .1 }, .4)
    .fromTo(roof, { strokeDasharray: length, strokeDashoffset: length }, { strokeDashoffset: 0, duration: 1.1, ease: "power2.inOut" }, .05)
    .from(".scene-photo", { autoAlpha: 0, y: 50, duration: 1 }, .35)
    .from(".sheet", { autoAlpha: 0, y: 40, duration: .8 }, .8);

  const scanTime = 4.2;
  const loop = gsap.timeline({ delay: 1.7, repeat: -1, repeatDelay: 4.5 });
  loop.set(status, { textContent: "Inspecting living room…" })
    .to(pins, { scale: 0, duration: .25, stagger: .03 }, 0)
    .to(q(".sheet li > *"), { autoAlpha: 0, duration: .25 }, 0)
    .fromTo(".scene-scan", { left: "-30%", autoAlpha: 1 }, { left: "104%", duration: scanTime, ease: "none" }, .4)
    .set(".scene-scan", { autoAlpha: 0 });
  pins.forEach((pin, i) => {
    const at = .4 + scanTime * (parseFloat(pin.style.left) + 4) / 134;
    loop.to(pin, { scale: 1, duration: .55, ease: "back.out(2)" }, at)
      .fromTo(rows[i].children, { autoAlpha: 0, x: -12 }, { autoAlpha: 1, x: 0, duration: .4, stagger: .12, ease: "power2.out" }, at + .12);
  });
  loop.to(status, { autoAlpha: 0, y: -6, duration: .2 }, ">.1")
    .set(status, { textContent: status.dataset.done })
    .fromTo(status, { y: 8 }, { autoAlpha: 1, y: 0, duration: .4, ease: "power2.out" });

  /* No work while the hero is off screen */
  ScrollTrigger.create({ trigger: scene, start: "top bottom", end: "bottom top", onToggle: s => loop.paused(!s.isActive) });
  gsap.to(".scene-photo img", { yPercent: 6, scale: 1.12, ease: "none", scrollTrigger: { trigger: ".hero", start: "top top", end: "bottom top", scrub: true } });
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
        .from([...t.querySelectorAll("i")].reverse(), { backgroundColor: "#4c565d", duration: .25, stagger: .09 }, .65 + i * .1);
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
  heroMotion();
  scrollMotion();
  document.fonts?.ready.then(() => ScrollTrigger.refresh());
}

document.querySelector("[data-site-header]").innerHTML = headerMarkup();
document.querySelector("[data-site-footer]").innerHTML = footerMarkup();
initMenu();
initHeader();
initContactForms();
initAiic();
initMotion();
