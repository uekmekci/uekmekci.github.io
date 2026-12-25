(function () {
  const S = window.SITE || {};

  // Dil: ?lang=en|tr > ziyaretçinin seçimi > tarayıcı dili (Türkçe değilse İngilizce)
  const istenen = new URLSearchParams(location.search).get("lang") || localStorage.getItem("lang");
  const lang = /^(tr|en)$/.test(istenen || "") ? istenen : /^tr\b/i.test(navigator.language || "") ? "tr" : "en";
  const en = lang === "en";
  const t = (tr, eng) => (en ? eng : tr);
  // config.js değerleri düz metin ya da { tr, en } olabilir
  const L = (v) => (v && typeof v === "object" && !Array.isArray(v) ? v[lang] ?? v.tr : v);
  const $ = (id) => document.getElementById(id);
  const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const isImg = (s) => /\.(png|jpe?g|gif|webp|svg)$/i.test(s || "");

  const ICONS = {
    github: ["GitHub", '<path d="M12 .5a12 12 0 0 0-3.8 23.4c.6.1.8-.3.8-.6v-2c-3.3.7-4-1.6-4-1.6-.6-1.4-1.4-1.8-1.4-1.8-1-.7.1-.7.1-.7 1.2.1 1.8 1.2 1.8 1.2 1 1.8 2.8 1.3 3.5 1 .1-.8.4-1.3.8-1.6-2.7-.3-5.5-1.3-5.5-6 0-1.3.5-2.4 1.2-3.2-.1-.3-.5-1.5.1-3.2 0 0 1-.3 3.3 1.2a11.5 11.5 0 0 1 6 0C17.3 4.7 18.3 5 18.3 5c.7 1.7.2 2.9.1 3.2.8.8 1.2 1.9 1.2 3.2 0 4.6-2.8 5.6-5.5 5.9.4.4.8 1.1.8 2.2v3.3c0 .3.2.7.8.6A12 12 0 0 0 12 .5z"/>'],
    instagram: ["Instagram", '<path d="M12 2.2c3.2 0 3.6 0 4.8.1 3.3.1 4.8 1.7 4.9 4.9.1 1.3.1 1.6.1 4.8s0 3.6-.1 4.8c-.1 3.2-1.7 4.8-4.9 4.9-1.3.1-1.6.1-4.8.1s-3.6 0-4.8-.1c-3.3-.1-4.8-1.7-4.9-4.9C2.2 15.6 2.2 15.2 2.2 12s0-3.6.1-4.8C2.4 3.9 3.9 2.4 7.2 2.3 8.4 2.2 8.8 2.2 12 2.2zM12 0C8.7 0 8.3 0 7.1.1 2.7.3.3 2.7.1 7.1 0 8.3 0 8.7 0 12s0 3.7.1 4.9c.2 4.4 2.6 6.8 7 7 1.2.1 1.6.1 4.9.1s3.7 0 4.9-.1c4.4-.2 6.8-2.6 7-7 .1-1.2.1-1.6.1-4.9s0-3.7-.1-4.9c-.2-4.4-2.6-6.8-7-7C15.7 0 15.3 0 12 0zm0 5.8a6.2 6.2 0 1 0 0 12.4 6.2 6.2 0 0 0 0-12.4zM12 16a4 4 0 1 1 0-8 4 4 0 0 1 0 8zm6.4-11.8a1.4 1.4 0 1 0 0 2.9 1.4 1.4 0 0 0 0-2.9z"/>'],
    x: ["X", '<path d="M18.9 1.2h3.7l-8 9.2L24 22.8h-7.4l-5.8-7.6-6.6 7.6H.5l8.6-9.8L0 1.2h7.6l5.2 6.9 6.1-6.9zm-1.3 19.4h2L6.5 3.2H4.3l13.3 17.4z"/>'],
    youtube: ["YouTube", '<path d="M23.5 6.2a3 3 0 0 0-2.1-2.1C19.5 3.6 12 3.6 12 3.6s-7.5 0-9.4.5A3 3 0 0 0 .5 6.2 31 31 0 0 0 0 12a31 31 0 0 0 .5 5.8 3 3 0 0 0 2.1 2.1c1.9.5 9.4.5 9.4.5s7.5 0 9.4-.5a3 3 0 0 0 2.1-2.1A31 31 0 0 0 24 12a31 31 0 0 0-.5-5.8zM9.6 15.6V8.4l6.3 3.6-6.3 3.6z"/>'],
    linkedin: ["LinkedIn", '<path d="M20.4 20.5h-3.6v-5.6c0-1.3 0-3-1.8-3s-2.1 1.4-2.1 2.9v5.7H9.4V9h3.4v1.6c.5-.9 1.6-1.8 3.4-1.8 3.6 0 4.3 2.4 4.3 5.5v6.2zM5.3 7.4a2.1 2.1 0 1 1 0-4.1 2.1 2.1 0 0 1 0 4.1zM7.1 20.5H3.6V9h3.5v11.5zM22.2 0H1.8C.8 0 0 .8 0 1.7v20.6c0 .9.8 1.7 1.8 1.7h20.4c1 0 1.8-.8 1.8-1.7V1.7C24 .8 23.2 0 22.2 0z"/>'],
    tiktok: ["TikTok", '<path d="M12.5 0h4c.2 2 1.4 3.9 3.3 4.7 1 .5 2.1.7 3.2.7v4a10 10 0 0 1-6.4-2.1v8.6A7.9 7.9 0 1 1 8.7 8v4.1a3.9 3.9 0 1 0 3.8 3.9V0z"/>'],
    facebook: ["Facebook", '<path d="M24 12a12 12 0 1 0-13.9 11.9v-8.4h-3V12h3V9.4c0-3 1.8-4.7 4.5-4.7 1.3 0 2.7.2 2.7.2v3h-1.5c-1.5 0-2 .9-2 1.9V12h3.4l-.5 3.5h-2.9v8.4A12 12 0 0 0 24 12z"/>'],
    telegram: ["Telegram", '<path d="M12 0a12 12 0 1 0 0 24 12 12 0 0 0 0-24zm5.6 8.2-1.9 9c-.1.6-.5.8-1.1.5l-3-2.2-1.4 1.4c-.2.2-.3.3-.6.3l.2-3.1 5.6-5c.2-.2 0-.3-.4-.1L8 13.4l-3-.9c-.6-.2-.7-.6.1-1l11.6-4.5c.6-.2 1 .1.9 1.2z"/>'],
    email: [t("E-posta", "Email"), '<path d="M2 4h20a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H2a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2zm10 7.2L2.4 6H2v.6l10 6 10-6V6h-.4L12 11.2z"/>'],
    web: [t("Web Sitesi", "Website"), '<path d="M12 0a12 12 0 1 0 0 24 12 12 0 0 0 0-24zm7.9 7h-3.4a18 18 0 0 0-1.6-4.6A10 10 0 0 1 19.9 7zM12 2c1 1.3 1.8 3 2.4 5H9.6C10.2 5 11 3.3 12 2zM2.3 14a9.8 9.8 0 0 1 0-4h3.9a20 20 0 0 0 0 4H2.3zm.8 3h3.4c.4 1.7.9 3.2 1.6 4.6A10 10 0 0 1 3.1 17zM6.5 7H3.1a10 10 0 0 1 5-4.6C7.4 3.8 6.9 5.3 6.5 7zM12 22c-1-1.3-1.8-3-2.4-5h4.8c-.6 2-1.4 3.7-2.4 5zm2.8-7H9.2a18 18 0 0 1 0-4h5.6a18 18 0 0 1 0 4zm.3 6.6c.7-1.4 1.2-2.9 1.6-4.6h3.4a10 10 0 0 1-5 4.6zm2.7-6.6a20 20 0 0 0 0-4h3.9a9.8 9.8 0 0 1 0 4h-3.9z"/>']
  };
  const icon = (t) => {
    const i = ICONS[t] || ICONS.web;
    return { label: i[0], svg: `<svg viewBox="0 0 24 24" aria-hidden="true">${i[1]}</svg>` };
  };
  const href = (s) => (s.type === "email" && !/^mailto:/.test(s.url) ? "mailto:" + s.url : s.url);

  const PLAY_LOGO = `<svg viewBox="0 0 24 26" aria-hidden="true" class="play-logo"><path fill="#00D7FE" d="M1.1.6C.8.9.6 1.4.6 2v22c0 .6.2 1.1.5 1.4l.1.1L13.5 13.2v-.3L1.2.5z"/><path fill="#FFCE00" d="M17.6 17.3l-4.1-4.1v-.3l4.1-4.1.1.1 4.9 2.8c1.4.8 1.4 2.1 0 2.9l-4.9 2.8z"/><path fill="#FF3A44" d="M17.7 17.2L13.5 13 1.1 25.4c.5.5 1.2.5 2.1.1l14.5-8.3"/><path fill="#00F076" d="M17.7 8.8L3.2.5C2.3 0 1.6.1 1.1.6L13.5 13z"/></svg>`;
  const YT_PLAY = `<svg class="yt-play" viewBox="0 0 68 48" aria-hidden="true"><path fill="#f00" d="M66.5 7.7a8.5 8.5 0 0 0-6-6C55.2.3 34 .3 34 .3s-21.2 0-26.5 1.4a8.5 8.5 0 0 0-6 6C.1 13 .1 24 .1 24s0 11 1.4 16.3a8.5 8.5 0 0 0 6 6C12.8 47.7 34 47.7 34 47.7s21.2 0 26.5-1.4a8.5 8.5 0 0 0 6-6C67.9 35 67.9 24 67.9 24s0-11-1.4-16.3z"/><path fill="#fff" d="M45 24 27 14v20z"/></svg>`;
  const ytFace = (id, title, thumb) => `<button type="button" class="yt-face" data-yt="${esc(id)}" data-title="${esc(title)}" aria-label="${esc(t(title + " videosunu oynat", "Play the " + title + " video"))}"><img src="https://i.ytimg.com/vi/${esc(id)}/${thumb}.jpg" alt="" loading="lazy">${YT_PLAY}</button>`;
  document.addEventListener("click", (e) => {
    const f = e.target.closest(".yt-face");
    if (!f) return;
    f.outerHTML = `<iframe src="https://www.youtube-nocookie.com/embed/${encodeURIComponent(f.dataset.yt)}?autoplay=1" title="${esc(f.dataset.title)}" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen></iframe>`;
  });
  const set = (id, v) => { const el = $(id); if (el) el.textContent = v || ""; };

  // Hero
  set("brand", S.name); set("name", S.name); set("title", L(S.title));
  set("headline", L(S.headline)); set("bio", L(S.bio)); set("about", L(S.about)); set("footer-name", S.name);

  // Sayfadaki sabit metinler Türkçe yazılıdır; İngilizce karşılıkları data-en* özniteliklerinde durur.
  document.documentElement.lang = lang;
  if (en) {
    document.querySelectorAll("[data-en]").forEach((el) => (el.textContent = el.dataset.en));
    document.querySelectorAll("[data-en-aria]").forEach((el) => el.setAttribute("aria-label", el.dataset.enAria));
    document.querySelectorAll("[data-en-ph]").forEach((el) => (el.placeholder = el.dataset.enPh));
    document.title = `${S.name} — ${L(S.title)}`;
    document.querySelector('meta[name="description"]').content = "My Android and Windows apps and games: Google Play page, projects, promo video and social accounts.";
  }
  const lb = $("lang");
  if (lb) {   // önbellekten gelen eski index.html'de düğme yoktur
    lb.textContent = en ? "TR" : "EN";
    lb.setAttribute("aria-label", en ? "Türkçeye geç" : "Switch to English");
    lb.addEventListener("click", () => {
      localStorage.setItem("lang", en ? "tr" : "en");
      location.href = location.pathname + location.hash;   // ?lang= kalırsa seçimi ezerdi
    });
  }
  $("year").textContent = new Date().getFullYear();
  const initials = (S.name || "?").split(/\s+/).map((w) => w[0]).slice(0, 2).join("").toUpperCase();
  const av = S.avatar ? `<img src="${esc(S.avatar)}" alt="">` : esc(initials);
  $("avatar").innerHTML = av; $("avatar-lg").innerHTML = av;
  const apps = S.apps || [];
  const live = apps.filter((a) => !(a.links || []).some((l) => /\/apps\/testing\//.test(l.url))).length;
  $("facts").innerHTML = [t(`${apps.length} uygulama`, `${apps.length} apps`), live ? t(`${live} yayında`, `${live} live`) : "", t("Android ve Windows", "Android and Windows")].filter(Boolean).map((f) => `<span class="tag">${esc(f)}</span>`).join("");

  // Google Play
  const P = S.play || {};
  const pc = $("play-card");
  pc.href = P.url || "#";
  pc.innerHTML = `
    <div class="play-mark">${PLAY_LOGO}</div>
    <span class="eyebrow">${t("Google Play geliştirici sayfam", "My Google Play developer page")}</span>
    <h2>${esc(P.developer || S.name)}</h2>
    <span class="go">${t("Sayfayı aç", "Open page")} <span class="arr">→</span></span>`;

  // Apps
  let flip = false;
  pc.insertAdjacentHTML("afterend", apps.map((a, i) => {
    const links = (a.links || []).filter((l) => l.url);
    const cls = L(a.short) ? (flip = !flip, flip ? "t-app" : "t-app flip") : "t-app t-wide";
    const short = L(a.short) ? `<div class="tile t-short">${ytFace(L(a.short), L(a.name) + " Short", "oar2")}</div>` : "";
    const shots = t("ekran görüntüleri", "screenshots"), phones = L(a.phones) || [];
    // Telefon çerçevesi: yatay video telefonun içinde oynar; yoksa dikey ekran görüntüleri; o da yoksa düz görsel
    const media = L(a.video) ? `<div class="stage land"><div class="phone">${ytFace(L(a.video), L(a.name), "maxresdefault")}</div></div>`
      : phones.length ? `<div class="stage" role="img" aria-label="${esc(L(a.name))} ${shots}">${phones.map((p) => `<div class="phone"><img src="${esc(p)}" alt="" loading="lazy"></div>`).join("")}</div>`
      : `<div class="shot">${L(a.image) ? `<img src="${esc(L(a.image))}" alt="${esc(L(a.name))} ${t("ekran görüntüsü", "screenshot")}">` : ""}</div>`;
    return `
    <article class="tile ${cls}${a.featured ? " featured" : ""}" id="app-${i}"${a.color ? ` style="--app:${esc(a.color)}"` : ""}>
      ${media}
      <div class="card-body">
        ${a.featured ? `<span class="eyebrow">${t("Öne çıkan", "Featured")}</span>` : ""}
        <div class="card-top">
          <div class="app-icon">${isImg(a.icon) ? `<img src="${esc(a.icon)}" alt="">` : esc((L(a.name) || "?")[0])}</div>
          <div><h2>${esc(L(a.name))}</h2><span class="sub">${esc(L(a.subtitle))}</span></div>
          <span class="status${/yayında|live/i.test(L(a.status) || "") ? " live" : ""}">${esc(L(a.status) || t("Geliştiriliyor", "In development"))}</span>
        </div>
        <p>${esc(L(a.description))}</p>
        ${links.length ? `<div class="links">${links.map((l) => /\/apps\/testing\//.test(l.url) ? `<button type="button" class="lk-test" data-app="${esc(L(a.name))}">${esc(L(l.label))}</button>` : /play\.google\.com\/store/.test(l.url) ? `<a class="lk-play" href="${esc(l.url)}" target="_blank" rel="noopener">${PLAY_LOGO}${esc(L(l.label))}</a>` : `<a href="${esc(l.url)}" target="_blank" rel="noopener">${esc(L(l.label))}</a>`).join("")}</div>` : ""}
      </div>
    </article>${short}`;
  }).join(""));

  // Teste katıl: Play e-postasını geliştiriciye hazır bir e-postayla gönderir (sunucu yok)
  const dlg = $("test-dlg"), form = $("test-form"), done = $("test-done");
  document.addEventListener("click", (e) => {
    const b = e.target.closest(".lk-test");
    if (!b) return;
    $("test-title").textContent = t(`${b.dataset.app} testine katıl`, `Join the ${b.dataset.app} test`);
    form.dataset.app = b.dataset.app;
    form.hidden = false; done.hidden = true; form.reset();
    dlg.showModal();
  });
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const mail = $("test-mail").value.trim(), app = form.dataset.app, to = S.testerEmail || "";
    const subject = t(`Teste katılmak istiyorum: ${app}`, `I would like to join the test: ${app}`);
    const body = t(`Merhaba,\n\n${app} kapalı testine katılmak istiyorum.\nGoogle Play'de kullandığım e-posta: ${mail}\n`, `Hello,\n\nI would like to join the closed test of ${app}.\nThe email I use on Google Play: ${mail}\n`);
    location.href = `mailto:${to}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    $("test-to").textContent = to;
    form.hidden = true; done.hidden = false;
  });
  $("test-copy").addEventListener("click", () => navigator.clipboard?.writeText(S.testerEmail || "").then(() => ($("test-copy").textContent = t("Kopyalandı", "Copied"))));
  dlg.addEventListener("click", (e) => { if (e.target === dlg || e.target.closest("[data-close]")) dlg.close(); });

  // Video
  const v = S.video || {};
  const vw = $("video-wrap");
  const yt = (S.socials || []).find((s) => s.type === "youtube" && s.url);
  const yc = $("yt-card");
  if (yt) {
    yc.href = yt.url;
    yc.innerHTML = `<span class="s-ico s-youtube">${icon("youtube").svg}</span><h2>${t("YouTube kanalım", "My YouTube channel")}</h2><p>${t("Short'lar ve tanıtım videoları.", "Shorts and promo videos.")}</p><span class="go">${t("Kanala git", "Go to channel")} <span class="arr">↗</span></span>`;
  } else yc.remove();
  if (v.youtubeId) {
    vw.innerHTML = ytFace(v.youtubeId, t("Tanıtım", "Promo"), "maxresdefault");
  } else if (v.file) {
    vw.innerHTML = `<video controls preload="metadata" ${v.poster ? `poster="${esc(v.poster)}"` : ""}><source src="${esc(v.file)}"></video>`;
  } else {
    vw.innerHTML = `<div class="video-empty"><div class="yt">${icon("youtube").svg}</div><strong>${t("Video yakında", "Video coming soon")}</strong>
      ${yt ? `<a class="btn ghost" href="${esc(yt.url)}" target="_blank" rel="noopener">${t("YouTube kanalıma git", "Go to my YouTube channel")}</a>` : `<span>${t("YouTube kanalım hazırlanıyor.", "My YouTube channel is on its way.")}</span>`}</div>`;
  }

  // Taşkın videoları: görünürken sessiz döner, dokununca baştan ve sesli oynar
  const C = S.clips, cb = $("clips");
  if (C && cb) {
    const F = C.feature;
    const clip = (c) => `<figure class="clip"><button type="button" aria-pressed="false" aria-label="${esc(t(L(c.title) + " videosunun sesi", "Sound of the " + L(c.title) + " video"))}"><video src="${esc(c.file)}.mp4" poster="${esc(c.file)}.webp" muted loop playsinline preload="none"></video><svg class="ses" viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M4 9.5v5h3.5L12 19V5L7.5 9.5z"/><path class="acik" d="M15.5 9a4.2 4.2 0 0 1 0 6M18 6.5a7.8 7.8 0 0 1 0 11"/><path class="kapali" d="m16 9.5 5 5m0-5-5 5"/></svg></button><figcaption>${esc(L(c.title))}</figcaption></figure>`;
    cb.style.setProperty("--app", C.color);
    cb.innerHTML = `
      <div class="card-top">
        <div class="app-icon"><img src="${esc(C.icon)}" alt=""></div>
        <div><h2>${esc(L(C.name))}</h2><span class="sub">${esc(L(C.subtitle))}</span></div>
        <div class="links">${C.links.map((s) => {
          const i = icon(s.type);
          return s.url ? `<a class="lk-soc" href="${esc(s.url)}" target="_blank" rel="noopener">${i.svg}${i.label}</a>` : `<span class="lk-soc soon">${i.svg}${i.label} · ${t("Yakında", "Soon")}</span>`;
        }).join("")}</div>
      </div>
      <div class="clips-bar"><p>${esc(L(C.description))}</p><button type="button" class="clip-stop"></button></div>
      ${F ? `<div class="clip-feature">${clip(F)}<div class="clip-cta"><h3>${esc(L(F.title))}</h3><p>${esc(L(F.text))}</p><a class="btn primary" href="${esc(F.url)}" target="_blank" rel="noopener">${icon("instagram").svg}${esc(L(F.cta))}</a></div></div>` : ""}
      <div class="clips">${C.items.map(clip).join("")}</div>`;
    const vids = [...cb.querySelectorAll("video")], stop = cb.querySelector(".clip-stop"), seen = new Set();
    let off = matchMedia("(prefers-reduced-motion:reduce)").matches || !!navigator.connection?.saveData;
    const run = (v) => ((seen.has(v) && !off) || !v.muted ? v.play().catch(() => {}) : v.pause());
    const sound = (v, on) => { v.muted = !on; v.parentNode.setAttribute("aria-pressed", on); };
    const label = () => (stop.textContent = off ? t("Oynat", "Play") : t("Durdur", "Pause"));
    label();
    stop.addEventListener("click", () => { off = !off; label(); vids.forEach((v) => { sound(v, false); run(v); }); });
    cb.addEventListener("click", (e) => {
      const v = e.target.closest(".clip button")?.firstElementChild;
      if (!v) return;
      const on = v.muted;
      vids.forEach((o) => { sound(o, on && o === v); if (!o.muted) o.currentTime = 0; run(o); });
    });
    const io = new IntersectionObserver((es) => es.forEach(({ target: v, intersectionRatio: r }) => {
      if (r > .59) seen.add(v); else { seen.delete(v); sound(v, false); }
      run(v);
    }), { threshold: .6 });
    vids.forEach((v) => io.observe(v));
  } else cb?.remove();

  // Socials (boş url = "Yakında")
  $("social-grid").innerHTML = (S.socials || []).filter((s) => !(s.type === "youtube" && s.url)).map((s) => {
    const i = icon(s.type);
    const inner = `<span class="s-ico s-${esc(s.type)}">${i.svg}</span><span class="s-name">${esc(s.label || i.label)}</span>`;
    return s.url
      ? `<a class="social" href="${esc(href(s))}" target="_blank" rel="noopener">${inner}<span class="arr">↗</span></a>`
      : `<div class="social soon" aria-label="${i.label} ${t("yakında", "coming soon")}">${inner}<span class="soon-tag">${t("Yakında", "Soon")}</span></div>`;
  }).join("");
})();
