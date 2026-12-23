(() => {
  const WORKS = window.WORKS || [];
  const reduceMotion = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const finePointer = matchMedia("(hover: hover) and (pointer: fine)").matches;
  const pad2 = (n) => String(n).padStart(2, "0");
  const VIDEO_VERSION = "3"; // raise this when a video file is replaced
  // U-turn arrow (Phosphor "ArrowUUpLeft", MIT licence), used for Previous / Next work
  const UTURN = '<svg class="uturn" viewBox="0 0 256 256" aria-hidden="true"><path d="M232,144a64.07,64.07,0,0,1-64,64H80a8,8,0,0,1,0-16h88a48,48,0,0,0,0-96H51.31l34.35,34.34a8,8,0,0,1-11.32,11.32l-48-48a8,8,0,0,1,0-11.32l48-48A8,8,0,0,1,85.66,45.66L51.31,80H168A64.07,64.07,0,0,1,232,144Z"/></svg>';
  const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
  const lerp = (a, b, t) => a + (b - a) * t;
  const smooth = (t) => t * t * (3 - 2 * t);

  /* ---------------- Intro ---------------- */
  const intro = document.getElementById("intro");
  const introLogo = document.getElementById("intro-logo");
  const INTRO_FPS = 30;
  const INTRO_WAKE = 3800; // ms: the wink is over, so the page behind can start up
  const INTRO_END = 4850;  // ms: the logo fades and the page appears
  // The logo motion: all its drawings sit on one picture (logo-intro-frames.webp).
  // R: where each drawing is on that picture [x, y, w, h] and where it goes [x, y].
  // F: what to show in each frame: -1 nothing, a drawing, or the finished logo [0, scale, x, y].
  const INTRO_ART = {R:[[1021,649,303,521,269,160],[2452,3111,112,60,378,0],[2221,2746,112,151,378,0],[1748,2746,110,200,379,56],[1487,2746,109,210,379,165],[1597,2746,150,206,359,287],[2570,2746,141,147,363,303],[1980,2746,124,160,372,225],[2334,2746,117,150,375,184],[2831,2746,119,140,374,157],[637,3111,121,131,373,142],[1398,3111,121,122,373,140],[2951,2746,119,140,374,155],[2452,2746,117,150,375,182],[2105,2746,115,159,376,223],[1859,2746,120,170,374,276],[1132,3111,140,123,364,369],[134,3111,132,135,368,322],[267,3111,121,135,373,291],[880,3111,120,126,374,283],[389,3111,120,135,374,290],[2712,2746,118,145,375,310],[0,3111,133,140,367,353],[1001,3111,130,126,369,354],[1273,3111,124,123,372,342],[759,3111,120,127,374,342],[510,3111,126,135,371,353],[2180,3111,130,114,369,380],[1642,3111,125,119,371,375],[1520,3111,121,120,373,374],[2046,3111,133,115,367,379],[2311,3111,140,105,364,389],[1768,3111,134,118,367,376],[1903,3111,142,117,363,377],[927,2241,144,462,363,378],[413,649,169,561,337,279],[1568,0,212,623,294,217],[942,0,245,644,262,196],[315,0,277,647,231,193],[0,0,314,648,196,192],[593,0,348,646,165,194],[1188,0,379,633,139,207],[1781,0,403,607,122,233],[2185,0,419,572,115,268],[0,1732,437,508,110,332],[583,649,437,537,126,303],[0,649,412,569,165,271],[2605,0,371,571,211,269],[1325,649,348,519,233,273],[590,2241,336,465,242,284],[1072,2241,334,414,241,308],[1407,2241,321,393,252,311],[2024,2241,311,381,260,312],[2336,2241,304,374,265,312],[2641,2241,301,368,267,313],[0,2746,299,364,269,314],[300,2746,298,362,270,314],[599,2746,295,360,272,314],[895,2746,295,359,272,314],[1191,2746,295,359,272,314],[1729,2241,294,392,273,281],[295,2241,294,494,273,179],[735,1732,294,505,273,168],[1030,1732,294,504,273,168],[1325,1732,294,504,273,168],[1620,1732,294,504,273,168],[1915,1732,294,504,273,168],[2210,1732,294,504,273,168],[2505,1732,294,504,273,168],[0,2241,294,504,273,168],[438,1732,296,508,272,166],[1788,1219,296,509,272,166],[2085,1219,296,509,272,166],[2382,1219,296,509,272,166],[1491,1219,296,510,272,165],[598,1219,296,511,272,165],[895,1219,296,511,272,165],[1192,1219,298,511,271,165],[2275,649,298,512,271,164],[2574,649,298,512,271,164],[0,1219,298,512,271,164],[299,1219,298,512,271,164],[1674,649,299,513,271,164],[1974,649,300,513,270,164]],F:[-1,-1,-1,-1,-1,-1,1,2,3,4,5,6,7,8,9,10,11,10,12,13,14,15,16,17,18,19,19,20,21,22,23,24,25,26,27,28,29,30,31,32,33,34,35,36,37,38,39,40,41,42,43,44,45,46,47,48,49,50,51,52,53,54,55,56,57,58,59,60,61,62,63,64,65,66,67,68,69,[0,0.96628,14.18,14.08],[0,0.96682,13.95,13.81],[0,0.96713,13.82,13.66],[0,0.96748,13.67,13.51],[0,0.96788,13.5,13.34],[0,0.96824,13.35,13.18],[0,0.96859,13.21,13.05],[0,0.96901,13.03,12.86],[0,0.9694,12.87,12.7],[0,0.96986,12.68,12.5],[0,0.97036,12.47,12.29],[0,0.97088,12.25,12.07],[0,0.97144,12.01,11.84],[0,0.97203,11.76,11.58],[0,0.97272,11.47,11.28],[0,0.97339,11.19,11.01],[0,0.97408,10.91,10.71],[0,0.97506,10.51,10.25],70,71,72,73,74,75,76,77,78,79,80,81,[0,0.98503,6.22,6.22],82,83,[0,0.98801,4.98,4.92],[0,0.98872,4.67,4.63],[0,0.98947,4.34,4.31],[0,0.9901,4.08,4.03],[0,0.99076,3.8,3.75],[0,0.99142,3.53,3.46],[0,0.99205,3.26,3.18],[0,0.99265,3.0,2.9],[0,0.99325,2.75,2.64],[0,0.99384,2.5,2.39],[0,0.99441,2.25,2.13],[0,0.99497,2.02,1.89],[0,0.9955,1.79,1.67],[0,0.99596,1.6,1.47],[0,0.99639,1.42,1.29],[0,0.99678,1.26,1.11],[0,0.99718,1.1,0.94],[0,0.99753,0.95,0.78],[0,0.99786,0.82,0.65],[0,0.99819,0.68,0.5],[0,0.99858,0.52,0.34],[0,0.99886,0.41,0.22],[0,0.99911,0.31,0.13],[0,0.9993,0.23,0.05],[0,0.99953,0.14,0.0],[0,0.99971,0.08,-0.06],[0,0.99974,0.06,-0.03],[0,1,0,0]]};
  const page = document.documentElement;
  let introHold = false; // true while the page behind the logo is resting
  let introClosed = false;
  function wakePage() {
    if (!introHold) return;
    introHold = false;
    page.classList.remove("intro-on");
  }
  function closeIntro() {
    if (introClosed) return;
    introClosed = true;
    wakePage();
    intro.classList.add("done");
    try { sessionStorage.setItem("introSeen", "1"); } catch (e) {}
  }
  function playIntro(sheet) {
    const art = document.createElement("canvas"); // unpacked once here, so playing is only copying
    art.width = sheet.naturalWidth; art.height = sheet.naturalHeight;
    art.getContext("2d").drawImage(sheet, 0, 0);
    const g = introLogo.getContext("2d");
    const { R, F } = INTRO_ART;
    let began = 0, shown = -1;
    const step = (now) => {
      if (introClosed) { if (intro.classList.contains("done")) setTimeout(() => { art.width = art.height = 0; }, 1000); return; }
      if (!began) began = now;
      const t = now - began;
      const at = Math.min(t / 1000 * INTRO_FPS, F.length - 1), k = Math.floor(at);
      const f = F[k], next = F[k + 1];
      if (Array.isArray(f)) { // finished logo, slowly growing: in-between sizes keep it smooth
        const p = Array.isArray(next) ? at - k : 0, v = (i) => (p ? lerp(f[i], next[i], p) : f[i]);
        const [sx, sy, w, h, x, y] = R[0], s = v(1);
        g.clearRect(0, 0, 840, 840);
        g.drawImage(art, sx, sy, w, h, v(2) + x * s, v(3) + y * s, w * s, h * s);
      } else if (k !== shown) {
        g.clearRect(0, 0, 840, 840);
        if (f >= 0) { const [sx, sy, w, h, x, y] = R[f]; g.drawImage(art, sx, sy, w, h, x, y, w, h); }
      }
      shown = k;
      if (t >= INTRO_WAKE) wakePage();
      if (t >= INTRO_END) closeIntro();
      requestAnimationFrame(step);
    };
    requestAnimationFrame(() => requestAnimationFrame(step));
    setTimeout(closeIntro, INTRO_END + 1500); // safety net
  }
  let seen = false;
  try { seen = sessionStorage.getItem("introSeen") === "1"; } catch (e) {}
  if (seen || reduceMotion) {
    intro.classList.add("done");
    introClosed = true;
  } else {
    introHold = true;
    page.classList.add("intro-on");
    const sheet = new Image();
    const tooSlow = setTimeout(closeIntro, 6000); // the logo never arrived: just open the site
    sheet.onerror = closeIntro;
    sheet.onload = () => {
      const go = () => { clearTimeout(tooSlow); if (!introClosed) playIntro(sheet); };
      if (sheet.decode) sheet.decode().then(go, go); else go();
    };
    sheet.src = "assets/logo-intro-frames.webp";
    intro.addEventListener("click", closeIntro);
  }

  /* ---------------- Email (assembled in JS so bots can't read it) ---------------- */
  const emailLink = document.getElementById("email-link");
  const addr = ["jiwoongjeon.work", "gmail.com"].join("@");
  emailLink.href = "mailto:" + addr;
  emailLink.textContent = addr;

  /* ---------------- Media helper (image or video) ---------------- */
  function media(src, alt, opts = {}) {
    if (!src) {
      const d = document.createElement("div");
      d.className = "ph";
      d.textContent = alt + " — image placeholder";
      return d;
    }
    if (/\.(mp4|webm|mov)$/i.test(src)) {
      const v = document.createElement("video");
      // version number on the address so browsers never reuse an old copy of a replaced video
      v.src = src + (src.includes("?") ? "&" : "?") + "v=" + VIDEO_VERSION;
      v.muted = true; v.loop = true; v.autoplay = true;
      v.playsInline = true; v.setAttribute("playsinline", "");
      v.preload = opts.lazy ? "metadata" : "auto";
      v.setAttribute("aria-label", alt);
      return v;
    }
    const img = new Image();
    if (opts.lazy) img.loading = "lazy";
    img.decoding = "async";
    img.src = src;
    img.alt = alt;
    img.draggable = false;
    return img;
  }

  /* ---------------- Works page: cover, title, category ---------------- */
  const grid = document.getElementById("works-grid");
  const indexList = document.getElementById("works-index-list");
  WORKS.forEach((w, wi) => {
    const a = document.createElement("a");
    a.className = "work-card";
    a.href = `#/works/${wi + 1}`;
    const srcOf = (s) => (typeof s === "string" ? s : s.src);
    const cover = w.cover || (w.images || []).map(srcOf).find((s) => !/\.(mp4|webm|mov)$/i.test(s));
    const frame = document.createElement("div");
    frame.className = "cover";
    if (cover) frame.appendChild(media(cover, w.title, { lazy: wi > 1 }));
    else { frame.classList.add("empty"); frame.textContent = "Images coming soon"; }
    const info = document.createElement("div");
    info.className = "info";
    info.innerHTML = `<p class="t"></p><p class="c"></p>`;
    info.querySelector(".t").textContent = w.title;
    info.querySelector(".c").textContent = [w.category, w.year].filter(Boolean).join(" · ");
    a.append(frame, info);
    grid.appendChild(a);

    const li = document.createElement("li");
    li.innerHTML = `<a href="#/works/${wi + 1}" data-link><span>${pad2(wi + 1)}</span><span></span></a>`;
    li.querySelector("span:last-child").textContent = w.title;
    indexList.appendChild(li);
  });

  /* ---------------- One work: description + all images ---------------- */
  const projectEl = document.getElementById("project");
  // Each work page is built once and kept, so its videos are made only once:
  // browsers allow only so many video players per page.
  const builtProjects = new Map();
  function renderProject(wi) {
    const w = WORKS[wi];
    projectEl.querySelectorAll("video").forEach((v) => v.pause());
    [...projectEl.children].forEach((c) => c.remove());
    const showIt = () => {
      projectEl.querySelectorAll("video").forEach((v) => { if (v.autoplay) v.play().catch(() => {}); });
      [...indexList.children].forEach((li, i) => li.classList.toggle("current", i === wi));
      document.title = `${w.title} — Jiwoong Jeon`;
    };
    if (builtProjects.has(wi)) { projectEl.appendChild(builtProjects.get(wi)); showIt(); return; }
    projectEl.innerHTML = `
      <article class="project">
        <div class="meta"><p class="label cat"></p><p class="label yr"></p><p class="label tools"></p></div>
        <h1 class="title"></h1>
        <p class="subtitle"></p>
        <p class="desc"></p>
        <div class="shots"></div>
        <div class="contact-cta">
          <a class="mail"></a>
          <a class="mail" href="https://www.linkedin.com/in/jiwoong-jeon-b9b301260/" target="_blank" rel="noopener">LinkedIn ↗</a>
        </div>
        <nav class="pager">
          ${wi > 0 ? `<a class="prev" href="#/works/${wi}">${UTURN}<span>Previous</span></a>` : `<span></span>`}
          ${wi < WORKS.length - 1 ? `<a class="next" href="#/works/${wi + 2}"><span>Next work</span>${UTURN}</a>` : `<span></span>`}
          <a class="index" href="#/">Index</a>
        </nav>
      </article>`;
    projectEl.querySelector(".cat").textContent = w.category || "";
    projectEl.querySelector(".yr").textContent = w.year || "";
    projectEl.querySelector(".tools").textContent = w.tools || "";
    projectEl.querySelector(".title").textContent = w.title;
    const sub = projectEl.querySelector(".subtitle");
    if (w.subtitle) sub.textContent = w.subtitle; else sub.remove();
    projectEl.querySelector(".desc").textContent = w.description;
    const mail = projectEl.querySelector(".contact-cta .mail");
    mail.href = "mailto:" + addr; mail.textContent = addr;
    const shots = projectEl.querySelector(".shots");
    (w.images || []).forEach((item, i) => {
      const src = typeof item === "string" ? item : item.src;
      const fig = document.createElement("figure");
      if (item.center) fig.classList.add("center"); // smaller and centred on desktop
      if (item.tall) fig.classList.add("center", "tall"); // long page: narrow column, full length
      const m = media(src, `${w.title}, image ${i + 1}`, { lazy: i > 1 });
      fig.appendChild(m);
      if (item.sound && m.tagName === "VIDEO") {
        // click the video to turn its sound on / off
        fig.classList.add("has-sound");
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = "sound";
        btn.textContent = "Sound off";
        fig.appendChild(btn);
        const toggle = () => {
          const on = m.muted;
          document.querySelectorAll("video").forEach((v) => { v.muted = true; });
          document.querySelectorAll("figure.has-sound .sound").forEach((b) => { b.textContent = "Sound off"; });
          m.muted = !on;
          if (on) { m.volume = 1; m.play(); }
          btn.textContent = on ? "Sound on" : "Sound off";
          fig.classList.toggle("sound-on", on);
        };
        fig.addEventListener("click", toggle);
      }
      // landscape pieces take the full width, portrait pieces sit two per row
      if (item.third) fig.classList.add("third"); // three per row
      else fig.classList.add("wide");
      const setShape = (wd, ht) => { if (wd && ht) fig.classList.toggle("wide", wd / ht >= 1.1); };
      if (m.tagName === "VIDEO" && !item.center) m.addEventListener("loadedmetadata", () => setShape(m.videoWidth, m.videoHeight));
      else if (!item.center && !item.tall && !item.third) m.addEventListener("load", () => setShape(m.naturalWidth, m.naturalHeight));
      shots.appendChild(fig);
    });
    if (!shots.children.length) shots.remove();
    builtProjects.set(wi, projectEl.firstElementChild);
    showIt();
  }

  /* ---------------- Personal works: sections of drawings, paintings ... ---------------- */
  const PERSONAL = window.PERSONAL || [];
  const personalEl = document.getElementById("personal");
  const lightbox = document.getElementById("lightbox");
  const lbImg = lightbox.querySelector("img");
  const lbCap = lightbox.querySelector("figcaption");
  const capOf = (p) => [p.title, p.medium, p.size, p.year].filter(Boolean).join(", ");
  // caption: title on the first line, medium / size / year on the second
  function fillCaption(el, p) {
    el.textContent = "";
    if (p.title) { const t = document.createElement("span"); t.className = "cap-t"; t.textContent = p.title; el.appendChild(t); }
    const rest = [p.medium, p.size, p.year].filter(Boolean).join(", ");
    if (rest) { const m = document.createElement("span"); m.className = "cap-m"; m.textContent = rest; el.appendChild(m); }
  }
  const isVideo = (src) => /\.(mp4|webm|mov)$/i.test(src);
  // one video element for the enlarged view, made once
  const lbVid = document.createElement("video");
  lbVid.muted = true; lbVid.loop = true; lbVid.playsInline = true; lbVid.setAttribute("playsinline", ""); lbVid.hidden = true;
  lbImg.after(lbVid);
  PERSONAL.forEach((sec) => {
    const s = document.createElement("section");
    s.className = "p-section";
    const h = document.createElement("h2");
    h.className = "p-title";
    h.textContent = sec.title;
    s.appendChild(h);
    const pieces = sec.pieces || [];
    if (!pieces.length) {
      const empty = document.createElement("p");
      empty.className = "p-empty";
      empty.textContent = "Coming soon";
      s.appendChild(empty);
    } else {
      const grid = document.createElement("div");
      grid.className = "p-grid";
      pieces.forEach((p) => {
        const fig = document.createElement("figure");
        fig.className = "p-piece";
        fig.appendChild(media(p.src, p.title || sec.title, { lazy: true }));
        const cap = capOf(p);
        if (cap) { const c = document.createElement("figcaption"); fillCaption(c, p); fig.appendChild(c); }
        // click to see it large
        fig.addEventListener("click", () => {
          if (isVideo(p.src)) {
            lbImg.hidden = true; lbVid.hidden = false;
            lbVid.src = p.src + "?v=" + VIDEO_VERSION; lbVid.play().catch(() => {});
          } else {
            lbVid.hidden = true; lbImg.hidden = false;
            lbImg.src = p.src; lbImg.alt = p.title || sec.title;
          }
          fillCaption(lbCap, p);
          lightbox.hidden = false;
          document.body.style.overflow = "hidden";
        });
        grid.appendChild(fig);
      });
      s.appendChild(grid);
    }
    personalEl.appendChild(s);
  });
  function closeLightbox() {
    if (lightbox.hidden) return;
    lightbox.hidden = true;
    lbImg.removeAttribute("src");
    lbVid.pause(); lbVid.removeAttribute("src"); lbVid.load(); // free the player
    document.body.style.overflow = "";
  }
  lightbox.addEventListener("click", closeLightbox);
  // from the home screen: go to Personal Works and open that piece large
  function openPersonalPiece(src) {
    location.hash = "#/personal";
    setTimeout(() => {
      const fig = [...personalEl.querySelectorAll(".p-piece")].find((f) => {
        const m = f.querySelector("img, video");
        return m && (m.getAttribute("src") || "").split("?")[0] === src;
      });
      if (fig) { fig.scrollIntoView({ block: "center" }); fig.click(); }
    }, 80);
  }
  addEventListener("keydown", (e) => { if (e.key === "Escape") closeLightbox(); });

  /* ---------------- "Updated" date on the home screen ----------------
     Fills itself in: the host stamps the page with the time it was last
     published, so every upload changes the date. Shown in New York time. */
  const updated = document.querySelector(".home-updated");
  const published = new Date(document.lastModified);
  if (updated && !isNaN(published)) {
    const opts = { timeZone: "America/New_York", year: "numeric" };
    const time = updated.querySelector("time");
    time.textContent = published.toLocaleDateString("en-US", { ...opts, month: "short", day: "numeric" });
    time.dateTime = published.toLocaleDateString("en-CA", { ...opts, month: "2-digit", day: "2-digit" });
    updated.hidden = false;
  }

  /* ---------------- Custom cursor ---------------- */
  const cursor = document.getElementById("cursor");
  const mouse = { x: innerWidth / 2, y: innerHeight / 2, px: innerWidth / 2, py: innerHeight / 2, vx: 0, vy: 0 };
  const cur = { x: mouse.x, y: mouse.y };
  if (finePointer) document.body.classList.add("custom-cursor");
  addEventListener("pointermove", (e) => {
    if (!e.isPrimary) return; // second finger of a pinch
    mouse.x = e.clientX; mouse.y = e.clientY;
    if (finePointer) cursor.classList.add("on");
  });
  document.addEventListener("pointerleave", () => cursor.classList.remove("on"));

  /* ---------------- Home ----------------
     Two states, blended by the zoom level:
       zoom 0   = GATHERED: cards pull together into a liquid ring,
                  with rounded corners.
       zoom 1   = FLOATING: cards spread out and drift around the page.
       zoom >1  = SPREAD:   cards spread even further apart.
     Zoom with: trackpad pinch, ctrl/⌘ + scroll, + / − keys, or the buttons.
  */
  const field = (() => {
    const el = document.getElementById("field");
    const label = document.getElementById("hover-label");
    const ringTitle = document.getElementById("ring-title");
    const eye = ringTitle.querySelector(".eye");
    eye.addEventListener("animationend", () => eye.classList.remove("blink"));
    let nextWink = null;
    // how tightly the floating works gather toward the middle (1 = evenly spread)
    const SQUEEZE = 0.38;
    const squeeze = (d, half) => {
      const u = Math.min(1, Math.abs(d) / half);
      return d * (SQUEEZE + (1 - SQUEEZE) * u * u * u);
    };
    const zoomBar = document.querySelector("#zoom .bar i");
    const cards = [];
    let W = 0, H = 0, running = false, raf = 0, t0 = performance.now();
    const cam = { x: 0, y: 0, vx: 0, vy: 0 };
    const ring = { rot: 0, vel: 0 };
    const m = { x: 0, y: 0 }; // smoothed mouse, -1..1
    const ZMIN = 0, ZMAX = 1.7;
    let zoom = 1, zoomTarget = 1;
    let hovered = null;

    // One card per work: its main image (thumb). With few works each one is
    // repeated so the ring and the floating field still look full; repeats
    // sit opposite each other in the ring.
    // Works first, plus personal pieces marked with `home` in personal.js,
    // mixed in between the works.
    const workCards = WORKS.map((w, wi) => ({ wi, src: w.thumb || "", title: w.title }));
    const personalCards = [];
    (window.PERSONAL || []).forEach((sec) => (sec.pieces || []).forEach((p) => {
      if (p.home) personalCards.push({ wi: -1, src: p.home, title: p.title || sec.title, piece: p.src });
    }));
    const pool = [];
    const every = Math.max(1, Math.round(workCards.length / Math.max(personalCards.length, 1)));
    workCards.forEach((wc, i) => {
      pool.push(wc);
      if ((i + 1) % every === 0 && personalCards.length) pool.push(personalCards.shift());
    });
    pool.push(...personalCards);
    // repeat the whole set until the ring has at least 10 cards
    const TARGET = 10;
    const total = pool.length >= TARGET ? pool.length : pool.length * Math.ceil(TARGET / pool.length);
    const items = [];
    for (let k = 0; pool.length && items.length < total; k++) items.push(pool[k % pool.length]);
    const sizeBoost = clamp(Math.sqrt(18 / Math.max(pool.length, 1)) * 0.8, 1, 1.5); // fewer works, larger cards

    const ratios = [3 / 4, 4 / 5, 1, 4 / 3, 16 / 10, 2 / 3];
    const rand = (a, b) => a + Math.random() * (b - a);

    items.forEach((it, k) => {
      const node = document.createElement("div");
      node.className = "card";
      node.appendChild(media(it.src, it.title));
      el.appendChild(node);
      // depth: main works always sit in front (larger, faster), personal pieces behind
      const z = it.piece ? rand(0.65, 0.9) : rand(0.95, 1.3);
      const c = {
        node, wi: it.wi, k, z, title: it.title, piece: it.piece, // piece: a personal work
        dup: k >= pool.length, // a repeat: only shown in the ring, hidden while floating
        ratio: ratios[k % ratios.length],
        bx: 0, by: 0, // base position in the floating world
        x: 0, y: 0, rot: 0, sc: 1, // current (lagged) state
        phase: rand(0, Math.PI * 2), speed: rand(0.6, 1.2),
        ringLag: rand(0.07, 0.16), // different lag per card => liquid, uneven motion
        ringFill: rand(0.75, 1.0), // how much of its ring slot the card fills
        hs: 1, // hover scale (grows when the cursor is on it)
        w: 0, h: 0, init: false,
      };
      const imgEl = node.querySelector("img");
      if (imgEl) imgEl.addEventListener("load", () => {
        if (!imgEl.naturalWidth) return;
        c.ratio = imgEl.naturalWidth / imgEl.naturalHeight;
        size(c);
      });
      node.style.zIndex = Math.round(z * 100);
      node.addEventListener("pointerenter", () => setHover(c));
      node.addEventListener("pointerleave", () => { if (hovered === c) setHover(null); });
      cards.push(c);
    });

    function size(c) {
      const base = Math.min(Math.max(innerWidth * 0.16, 130), 280) * (0.75 + c.z * 0.35) * sizeBoost;
      c.w = c.ratio >= 1 ? base * 1.15 : base * Math.sqrt(c.ratio) * 1.15;
      c.h = c.w / c.ratio;
      c.node.style.width = c.w + "px";
      c.node.style.height = c.h + "px";
    }

    function layout() {
      // a smaller world when there are few cards, so the field doesn't feel empty
      // (but always larger than the screen plus a card, so no card shows twice)
      const floating = cards.filter((c) => !c.dup); // repeats are hidden while floating
      const f = clamp(Math.sqrt(floating.length / 18), 0.6, 1);
      // largest a card can be (see size): widest landscape or tallest portrait
      const big = Math.min(Math.max(innerWidth * 0.16, 130), 280) * (0.75 + 1.3 * 0.35) * sizeBoost * 1.15 * 1.25 * 1.12;
      // the world is wider than the screen so wrapping happens well off screen;
      // squeeze() then pulls the cards toward the middle
      W = Math.max(innerWidth * 2.1 * f, innerWidth + big + 40) * 1.15;
      H = Math.max(innerHeight * 2.1 * f, innerHeight + big + 40) * 1.15;
      const cols = Math.ceil(Math.sqrt(floating.length * (W / H)));
      const rows = Math.ceil(floating.length / cols);
      const order = floating.slice().sort(() => Math.random() - 0.5);
      order.forEach((c, i) => {
        const cx = (i % cols + 0.5) / cols, cy = (Math.floor(i / cols) + 0.5) / rows;
        c.bx = (cx + rand(-0.3, 0.3) / cols) * W;
        c.by = (cy + rand(-0.3, 0.3) / rows) * H;
        size(c);
        c.init = false;
      });
      // repeats start from their original's spot
      cards.forEach((c) => { if (c.dup) { const o = cards[c.k % pool.length]; c.bx = o.bx; c.by = o.by; size(c); c.init = false; } });
    }

    function setHover(c) {
      hovered = c;
      el.classList.toggle("has-hover", !!c);
      cards.forEach((k) => k.node.classList.toggle("is-hover", k === c));
      cursor.classList.toggle("big", !!c);
      cursor.classList.toggle("glass", !!c);
      if (c) {
        label.innerHTML = c.piece
          ? `<span class="n">Personal</span>${c.title}`
          : `<span class="n">${pad2(c.wi + 1)}</span>${c.title}`;
        label.classList.add("show");
      } else {
        label.classList.remove("show");
      }
    }

    /* works list (top right), like reference 1: the current work is dark, the rest light grey */
    const homeIndex = document.getElementById("home-index");
    let listHover = null, activeWi = -1;
    WORKS.forEach((w, wi) => {
      const li = document.createElement("li");
      li.innerHTML = `<a href="#/works/${wi + 1}"><span class="n">${pad2(wi + 1)}</span><span>${w.title}</span></a>`;
      li.addEventListener("pointerenter", () => {
        listHover = wi;
        el.classList.add("has-hover");
        cards.forEach((k) => k.node.classList.toggle("is-hover", k.wi === wi));
      });
      li.addEventListener("pointerleave", () => {
        listHover = null;
        if (!hovered) { el.classList.remove("has-hover"); cards.forEach((k) => k.node.classList.remove("is-hover")); }
      });
      homeIndex.appendChild(li);
    });
    function setActive(wi) {
      if (wi === activeWi) return;
      activeWi = wi;
      [...homeIndex.children].forEach((li, i) => li.classList.toggle("active", i === wi));
    }

    function setZoom(v) { zoomTarget = clamp(v, ZMIN, ZMAX); }
    const gathered = () => smooth(clamp(zoom, 0, 1)) < 0.5;

    // --- drag / throw / pinch ---
    const pts = new Map();
    let drag = null, pinch = null;
    // Touch pinch: after a two-finger zoom the cards follow faster for a moment, and the
    // zoom never rests halfway: one pinch in is enough to form the ring, one out to open it.
    const PINCH_GAIN = 1.25;
    let quickUntil = 0;
    function endPinch() {
      const d = zoomTarget - pinch.from;
      if (zoomTarget < 1) {
        if (d < -0.05) setZoom(zoomTarget < 0.8 ? 0 : 1);
        else if (d > 0.05) setZoom(zoomTarget > 0.2 ? 1 : 0);
        else setZoom(zoomTarget < 0.5 ? 0 : 1);
      }
      pinch = null;
      quickUntil = performance.now() + 900;
    }
    el.addEventListener("pointerdown", (e) => {
      pts.set(e.pointerId, { x: e.clientX, y: e.clientY });
      el.setPointerCapture(e.pointerId);
      if (pts.size === 2) {
        const [a, b] = [...pts.values()];
        pinch = { d: Math.max(40, Math.hypot(a.x - b.x, a.y - b.y)), z: zoomTarget, from: zoomTarget };
        drag = null;
        el.classList.remove("dragging");
        setHover(null);
        quickUntil = Infinity;
        return;
      }
      drag = { x: e.clientX, y: e.clientY, moved: 0 };
      el.classList.add("dragging");
      cam.vx = cam.vy = 0; ring.vel = 0;
    });
    el.addEventListener("pointermove", (e) => {
      if (!pts.has(e.pointerId)) return;
      pts.set(e.pointerId, { x: e.clientX, y: e.clientY });
      if (pinch && pts.size === 2) {
        const [a, b] = [...pts.values()];
        const want = pinch.z + Math.log2(Math.max(40, Math.hypot(a.x - b.x, a.y - b.y)) / pinch.d) * PINCH_GAIN;
        setZoom(want);
        pinch.z += zoomTarget - want; // past the end: turning back responds at once
        return;
      }
      if (!drag) return;
      const dx = e.clientX - drag.x, dy = e.clientY - drag.y;
      drag.moved += Math.abs(dx) + Math.abs(dy);
      if (gathered()) {
        // rotate the ring around its centre
        const cx = innerWidth / 2, cy = innerHeight / 2;
        const a0 = Math.atan2(drag.y - cy, drag.x - cx), a1 = Math.atan2(e.clientY - cy, e.clientX - cx);
        let da = a1 - a0; if (da > Math.PI) da -= Math.PI * 2; if (da < -Math.PI) da += Math.PI * 2;
        ring.rot += da; ring.vel = da;
      } else {
        cam.x -= dx; cam.y -= dy; cam.vx = -dx; cam.vy = -dy;
      }
      drag.x = e.clientX; drag.y = e.clientY;
    });
    function endPointer(e) {
      pts.delete(e.pointerId);
      if (pts.size < 2 && pinch) endPinch();
      if (!drag) return;
      el.classList.remove("dragging");
      const wasClick = drag.moved < 6;
      drag = null;
      if (wasClick) {
        el.releasePointerCapture?.(e.pointerId);
        const hit = document.elementFromPoint(e.clientX, e.clientY)?.closest(".card");
        const c = cards.find((k) => k.node === hit);
        if (c && c.piece) openPersonalPiece(c.piece); // personal work: open it large on Personal Works
        else if (c) location.hash = `#/works/${c.wi + 1}`;
      }
    }
    el.addEventListener("pointerup", endPointer);
    el.addEventListener("pointercancel", endPointer);

    addEventListener("wheel", (e) => {
      if (!running) return;
      e.preventDefault();
      if (e.ctrlKey || e.metaKey) { setZoom(zoomTarget - e.deltaY * 0.012); return; } // pinch / ⌘+scroll
      if (gathered()) { ring.vel += (e.deltaY + e.deltaX) * 0.0009; return; }
      cam.vx += e.deltaX * 0.35; cam.vy += e.deltaY * 0.35;
    }, { passive: false });
    // Safari trackpad pinch
    let gz = 1;
    addEventListener("gesturestart", (e) => { if (running) { e.preventDefault(); gz = zoomTarget; } });
    addEventListener("gesturechange", (e) => { if (running) { e.preventDefault(); if (!pts.size) setZoom(gz + (e.scale - 1) * 1.4); } });

    addEventListener("keydown", (e) => {
      if (!running) return;
      if (e.key === "+" || e.key === "=") return setZoom(zoomTarget + 0.35);
      if (e.key === "-" || e.key === "_") return setZoom(zoomTarget - 0.35);
      const k = { ArrowLeft: [-30, 0], ArrowRight: [30, 0], ArrowUp: [0, -30], ArrowDown: [0, 30] }[e.key];
      if (!k) return;
      if (gathered()) ring.vel += (k[0] + k[1]) * 0.0012; else { cam.vx += k[0]; cam.vy += k[1]; }
    });
    document.getElementById("zoom-out").addEventListener("click", () => setZoom(zoomTarget - 0.5));
    document.getElementById("zoom-in").addEventListener("click", () => setZoom(zoomTarget + 0.5));

    const wrapC = (v, size) => ((((v + size / 2) % size) + size) % size) - size / 2; // nearest copy to centre

    let lastFrame = 0;
    function frame(now) {
      raf = requestAnimationFrame(frame);
      // below 60 frames a second (e.g. a phone saving power) take bigger steps, so it isn't slower
      const steps = clamp((now - lastFrame) / 16.7, 1, 3);
      lastFrame = now;
      if (introHold) { t0 = now; return; } // resting while the logo plays
      const quick = now < quickUntil ? 2 : 1;
      const ease = (a) => 1 - Math.pow(1 - Math.min(a * quick, 0.9), steps);
      // cards move under a still pointer, so check which card is really under it
      if (finePointer && !drag && cursor.classList.contains("on")) {
        const hit = document.elementFromPoint(mouse.x, mouse.y);
        const node = hit && hit.closest(".card");
        const under = node ? cards.find((k) => k.node === node) || null : null;
        if (under !== hovered) setHover(under);
      }
      const t = now - t0;
      const vw = innerWidth, vh = innerHeight, cx = vw / 2, cy = vh / 2;

      zoom += (zoomTarget - zoom) * ease(pinch ? 0.14 : 0.07);
      const e = smooth(clamp(zoom, 0, 1));      // 0 = ring, 1 = floating
      const spread = 1 + Math.max(0, zoom - 1) * 0.55; // >1 = spread further
      const fl = reduceMotion ? 0 : 1;
      zoomBar.style.transform = `scaleX(${zoom / ZMAX})`;
      ringTitle.style.opacity = Math.pow(1 - e, 2);
      // the logo winks only while the ring is formed: first ~1.5s after it forms, then every 6–9s
      if (e < 0.05 && !reduceMotion) {
        if (nextWink === null) nextWink = now + 1500;
        else if (now >= nextWink) {
          eye.classList.remove("blink"); void eye.getBBox(); eye.classList.add("blink");
          nextWink = now + 6000 + Math.random() * 3000;
        }
      } else nextWink = null;
      el.style.setProperty("--r", ((1 - e) * 14).toFixed(1) + "px"); // rounded corners when gathered

      // floating camera only moves when the cards are spread out
      if (!drag) {
        if (e > 0.95) {
          cam.x += cam.vx; cam.y += cam.vy;
          if (!reduceMotion) { cam.x += 0.18; cam.y += 0.06; }
        }
        cam.vx *= 0.94; cam.vy *= 0.94;
        ring.rot += ring.vel; ring.vel *= 0.95;
        if (!reduceMotion) ring.rot += 0.0012 * (1 - e);
      }

      mouse.vx += ((mouse.x - mouse.px) - mouse.vx) * 0.25;
      mouse.vy += ((mouse.y - mouse.py) - mouse.vy) * 0.25;
      mouse.px = mouse.x; mouse.py = mouse.y;
      m.x += ((mouse.x / vw) * 2 - 1 - m.x) * 0.06;
      m.y += ((mouse.y / vh) * 2 - 1 - m.y) * 0.06;

      const N = cards.length;
      const R = Math.min(vw, vh) * (vw < 700 ? 0.36 : 0.34);
      const slot = (Math.PI * 2 * R) / N;

      for (const c of cards) {
        // --- floating position ---
        const floatX = Math.cos(t * 0.0004 * c.speed + c.phase) * 14 * fl;
        const floatY = Math.sin(t * 0.0005 * c.speed + c.phase) * 18 * fl;
        // squeeze: cards near the middle sit closer together; toward the edges of the
        // floating world they open back out, so wrapping still happens off screen
        let fx = cx + squeeze(wrapC(c.bx - cam.x * c.z - W / 2, W), W / 2) * spread + floatX - m.x * 60 * c.z;
        let fy = cy + squeeze(wrapC(c.by - cam.y * c.z - H / 2, H), H / 2) * spread + floatY - m.y * 40 * c.z;
        const dxm = fx - mouse.x, dym = fy - mouse.y, dist = Math.hypot(dxm, dym) || 1;
        const push = Math.max(0, 1 - dist / 320) * 38 * fl;
        fx += (dxm / dist) * push; fy += (dym / dist) * push;

        // --- ring position ---
        const ang = ring.rot + (c.k / N) * Math.PI * 2 - Math.PI / 2;
        const wob = Math.sin(t * 0.0012 + c.phase) * 6 * fl;
        const rx = cx + Math.cos(ang) * (R + wob) - m.x * 14;
        const ry = cy + Math.sin(ang) * (R + wob) - m.y * 10;
        let rRot = (ang * 180) / Math.PI + 90;
        rRot = ((rRot + 180) % 360 + 360) % 360 - 180;
        // in the ring, personal pieces are a bit smaller so the main works stand out
        const rScale = clamp((slot * c.ringFill) / Math.max(c.w, c.h), 0.2, 1) * (c.piece ? 0.72 : 1.22);

        // --- blend ---
        const tx = lerp(rx, fx, e), ty = lerp(ry, fy, e);
        const tRot = lerp(rRot, 0, e);
        // while floating, personal pieces are also a bit smaller than the main works
        const tSc = lerp(rScale, (1 + (spread - 1) * 0.25) * (c.piece ? 0.75 : 1.12), e);

        if (!c.init) { c.x = tx; c.y = ty; c.rot = tRot; c.sc = tSc; c.init = true; }
        if (e > 0.98) { // wrapping in the floating field: jump without sweeping
          if (Math.abs(tx - c.x) > W * spread / 2) c.x += Math.sign(tx - c.x) * W * spread;
          if (Math.abs(ty - c.y) > H * spread / 2) c.y += Math.sign(ty - c.y) * H * spread;
        }
        const lag = ease(lerp(c.ringLag, 0.06 + c.z * 0.06, e));
        const lx = tx - c.x, ly = ty - c.y;
        c.x += lx * lag; c.y += ly * lag;
        let dr = tRot - c.rot; if (dr > 180) dr -= 360; if (dr < -180) dr += 360;
        c.rot += dr * ease(0.12);
        c.sc += (tSc - c.sc) * ease(0.1);

        // stretch + skew from movement => liquid feel
        const sx = clamp((lx + mouse.vx * 0.6 * c.z * e) / 120, -1, 1);
        const sy = clamp((ly + mouse.vy * 0.6 * c.z * e) / 120, -1, 1);
        // hover: the card grows smoothly (more in the ring, where cards are small)
        const hTarget = hovered === c ? lerp(1.7, 1.25, e) : 1;
        c.hs += (hTarget - c.hs) * 0.14;
        const skX = -sx * 14 * fl, skY = sy * 6 * fl;
        const scX = 1 + Math.abs(sx) * 0.12 * fl, scY = 1 + Math.abs(sy) * 0.12 * fl - Math.abs(sx) * 0.04 * fl;
        const rot = c.rot + sx * 3 * fl;

        // repeats fade in only as the cards gather into the ring
        const show = c.dup ? clamp(1 - e * 1.6, 0, 1) : 1;
        const vis = show > 0.01 && c.x > -c.w && c.x < vw + c.w && c.y > -c.h && c.y < vh + c.h;
        c.node.style.visibility = vis ? "visible" : "hidden";
        // depth of field while floating: cards further back (smaller z) are softly blurred
        // and a touch lighter; sharp again in the ring or under the cursor
        const depthTarget = hovered === c ? 0 : clamp((0.95 - c.z) / 0.3, 0, 1) * e; // 0 = sharp (main works stay sharp)
        c.dof = c.dof === undefined ? depthTarget : c.dof + (depthTarget - c.dof) * 0.12; // ease in / out
        const depth = c.dof;
        const blurPx = Math.round(depth * 2.6 * 10) / 10;
        if (blurPx !== c.blur) { c.blur = blurPx; c.node.style.filter = blurPx > 0.05 ? `blur(${blurPx}px)` : ""; }
        c.node.style.opacity = show * (1 - depth * 0.18);
        if (!vis) continue;
        c.node.style.transform =
          `translate3d(${c.x - c.w / 2}px, ${c.y - c.h / 2}px, 0) rotate(${rot}deg) skew(${skX}deg, ${skY}deg) scale(${c.sc * scX * c.hs}, ${c.sc * scY * c.hs})`;
      }

      // which work is "current": hovered card / list item, else the card nearest the focus point
      if (hovered) setActive(hovered.wi);
      else if (listHover !== null) setActive(listHover);
      else {
        const fx0 = cx, fy0 = lerp(cy - R, cy, e);
        let best = null, bd = Infinity;
        for (const c of cards) { if (c.piece) continue; const d = (c.x - fx0) ** 2 + (c.y - fy0) ** 2; if (d < bd) { bd = d; best = c; } }
        if (best) setActive(best.wi);
      }


      // cursor + label follow
      cur.x += (mouse.x - cur.x) * 0.22;
      cur.y += (mouse.y - cur.y) * 0.22;
      cursor.style.transform = `translate3d(${cur.x}px, ${cur.y}px, 0)`;
      label.style.transform = `translate3d(${mouse.x + 26}px, ${mouse.y + 18}px, 0)`;
    }

    function cursorOnly() {
      if (running) return;
      cur.x += (mouse.x - cur.x) * 0.22;
      cur.y += (mouse.y - cur.y) * 0.22;
      cursor.style.transform = `translate3d(${cur.x}px, ${cur.y}px, 0)`;
      requestAnimationFrame(cursorOnly);
    }

    layout();
    let rt;
    addEventListener("resize", () => { clearTimeout(rt); rt = setTimeout(layout, 150); });

    return {
      start() { if (running) return; running = true; t0 = performance.now(); raf = requestAnimationFrame(frame); },
      stop() { running = false; cancelAnimationFrame(raf); setHover(null); requestAnimationFrame(cursorOnly); },
    };
  })();

  /* ---------------- Router ---------------- */
  const views = document.querySelectorAll(".view");
  const navLinks = document.querySelectorAll("[data-nav]");
  let current = "";
  function route() {
    closeLightbox();
    const parts = (location.hash.replace(/^#\/?/, "") || "").split("/");
    let name = ["works", "personal", "about"].includes(parts[0]) ? parts[0] : "home";
    const wi = parseInt(parts[1], 10) - 1;
    if (name === "works" && WORKS[wi]) { name = "project"; renderProject(wi); }
    else document.title = "Jiwoong Jeon — Graphic Design";
    if (name !== current) {
      views.forEach((v) => (v.hidden = v.dataset.view !== name));
      current = name;
      document.body.style.overflow = name === "home" ? "hidden" : "";
      if (name === "home") field.start(); else field.stop();
    }
    const section = name === "project" ? "works" : name;
    navLinks.forEach((a) => a.classList.toggle("active", a.dataset.nav === section));
    document.querySelectorAll("video").forEach((v) => { v.muted = true; });
    document.querySelectorAll("figure.has-sound").forEach((f) => { f.classList.remove("sound-on"); f.querySelector(".sound").textContent = "Sound off"; });
    // pause videos that are not on screen, play the ones that are
    document.querySelectorAll(".view[hidden] video").forEach((v) => v.pause());
    document.querySelectorAll(".view:not([hidden]) video").forEach((v) => { if (v.autoplay) v.play().catch(() => {}); });
    window.scrollTo(0, 0);
  }

  // hover state for links on all pages
  document.addEventListener("pointerover", (e) => {
    if (e.target.closest("a, button")) cursor.classList.add("link");
  });
  document.addEventListener("pointerout", (e) => {
    if (e.target.closest("a, button")) cursor.classList.remove("link");
  });

  // over a work image (home cards, Works covers, work page images): glass cursor
  const WORK_IMG = ".card, .work-card .cover, .project .shots figure, .p-piece";
  // (on the home screen the floating field sets it itself, since cards move under the pointer)
  document.addEventListener("pointerover", (e) => {
    if (current === "home") return;
    cursor.classList.toggle("glass", !!e.target.closest(WORK_IMG));
  });
  addEventListener("hashchange", () => cursor.classList.remove("glass"));

  addEventListener("hashchange", route);
  route();
})();
