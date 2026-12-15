/* Our Little Universe — accessible, dependency-free interactions. */
(() => {
  const config = window.CONFIG || {};
  const $ = (selector, root = document) => root.querySelector(selector);
  const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];
  const safeArray = value => Array.isArray(value) ? value : [];
  const params = new URLSearchParams(location.search);
  const occasion = params.get("type") === "birthday" ? "birthday" : "anniversary";
  let previousFocus = null;
  let counterTimer = null;
  let typeTimer = null;
  let particleTimer = null;
  let voicePlaying = false;
  let musicPlaying = false;
  let activeFilter = "All";
  let modalItems = [];
  let modalIndex = -1;

  function make(tag, className, text) {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (text !== undefined) node.textContent = text;
    return node;
  }
  function setTheme(theme) {
    const allowed = ["lavender-dream", "romantic-pink", "warm-sunset"];
    document.body.dataset.theme = allowed.includes(theme) ? theme : "lavender-dream";
    $$('[data-theme-choice]').forEach(button => {
      const active = button.dataset.themeChoice === document.body.dataset.theme;
      button.classList.toggle("active", active);
      button.setAttribute("aria-pressed", String(active));
    });
  }
  function personalize() {
    const greeting = config.occasion?.[occasion] || {};
    document.title = `${config.projectName || "Our Little Universe"} · ${config.recipientName || "A little love note"}`;
    $("#heroBadge").textContent = greeting.badge || "A little world, just for you";
    $("#recipientName").textContent = config.recipientName || "Her Name";
    $("#senderName").textContent = config.senderName || "Your Name";
    $("#heroNickname").textContent = config.nickname || "my favorite person";
    $("#heroHeadline").textContent = greeting.headline || "you make ordinary days feel magical.";
    $("#heroHeadline").lang = "my";
    $("#heroMessage").textContent = greeting.intro || "A small note for someone very special.";
    $("#heroMessage").lang = "my";
    const heroPhoto = $(".hero-photo-placeholder");
    if (config.heroImage) {
      heroPhoto.style.backgroundImage = `url("${String(config.heroImage).replace(/["\\]/g, "")}"),linear-gradient(145deg,#e9e3f1,#e4eadf)`;
      heroPhoto.classList.add("has-image");
      heroPhoto.setAttribute("role", "img");
      heroPhoto.setAttribute("aria-label", `Photo of ${config.recipientName || "a favorite person"}`);
      heroPhoto.querySelectorAll("span,small").forEach(node => node.hidden = true);
    }
    installFonts();
    $("#footerBrand").textContent = config.projectName || "Our Little Universe";
    $$(".audio-controls").forEach(node => { node.hidden = true; });
    configureAudio();
  }

  function imageBackground(target, path, tint = "lavender") {
    target.classList.add(`tint-${tint || "lavender"}`);
    if (path) {
      target.style.backgroundImage = `url("${String(path).replace(/["\\]/g, "")}"),linear-gradient(145deg,#e9e3f1,#e4eadf)`;
      target.classList.add("has-image");
      target.addEventListener("error", () => target.classList.remove("has-image"), { once: true });
    }
  }

  function installFonts() {
    const definitions = config.fontFiles || {};
    const families = { primary: "MyanmarPrimary", handwriting: "MyanmarHandwriting", typewriter: "MyanmarTypewriter" };
    const rules = Object.entries(definitions).filter(([role, path]) => families[role] && path).map(([role, path]) => {
      const extension = path.split(".").pop().toLowerCase();
      const format = ({ woff2: "woff2", woff: "woff", ttf: "truetype", otf: "opentype" })[extension] || "truetype";
      return `@font-face{font-family:${families[role]};src:url("${String(path).replace(/["\\]/g, "")}") format("${format}");font-display:swap}`;
    });
    if (rules.length) { const style = make("style"); style.textContent = rules.join("\n"); document.head.append(style); }
  }

  function renderMemories(filter = activeFilter) {
    activeFilter = filter;
    const memories = safeArray(config.memories);
    const categories = ["All", ...new Set(memories.map(item => item.category).filter(Boolean))];
    const filters = $("#memoryFilters");
    filters.replaceChildren();
    categories.forEach(category => {
      const button = make("button", `filter-chip${category === filter ? " active" : ""}`, category);
      button.type = "button";
      button.setAttribute("aria-pressed", String(category === filter));
      button.addEventListener("click", () => renderMemories(category));
      filters.append(button);
    });
    const timeline = $("#timeline");
    timeline.replaceChildren();
    const visibleMemories = memories.filter(item => filter === "All" || item.category === filter);
    visibleMemories.forEach((item, index) => {
      const article = make("article", `timeline-entry${index % 2 ? " reverse" : ""}`);
      const date = make("p", "memory-date", item.date || "Add a date");
      const title = make("h3", "", item.title || "Memory title");
      const desc = make("p", "memory-description", item.description || "Add a description for this memory.");
      const meta = make("div", "memory-tags");
      if (item.category) meta.append(make("span", "tag", item.category));
      if (item.location) meta.append(make("span", "tag location-tag", `⌖ ${item.location}`));
      const photo = make("button", `memory-photo tint-${item.tint || "lavender"}`);
      photo.type = "button";
      photo.setAttribute("aria-label", `Open memory: ${item.alt || item.title || "memory photo"}`);
      imageBackground(photo, item.image, item.tint);
      if (!item.image) { photo.append(make("span", "placeholder-mark", "♡"), make("small", "placeholder-label", "YOUR PHOTO HERE")); }
      photo.addEventListener("click", () => openMemory(item, visibleMemories));
      const content = make("div", "timeline-copy");
      content.append(date, title, desc, meta);
      if (item.quote) content.append(make("p", "memory-quote", `“${item.quote}”`));
      article.append(make("span", "timeline-node", String(index + 1).padStart(2, "0")), content, photo);
      timeline.append(article);
    });
    if (!memories.length) timeline.append(make("p", "empty-state", "Add your memories in js/config.js to begin your story."));
  }

  function renderGallery() {
    const grid = $("#galleryGrid");
    grid.replaceChildren();
    const gallery = safeArray(config.gallery);
    gallery.forEach((item, index) => {
      const card = make("button", `polaroid tilt-${index % 2 ? "right" : "left"}`);
      card.type = "button";
      card.setAttribute("aria-label", `Open photo: ${item.alt || item.caption || "memory"}`);
      const image = make("span", `gallery-photo tint-${item.tint || "lavender"}`);
      imageBackground(image, item.image, item.tint);
      if (!item.image) image.append(make("span", "placeholder-mark", ["♡", "✧", "✦", "❀"][index % 4]), make("small", "placeholder-label", "ADD PHOTO"));
      card.append(image, make("span", "polaroid-caption", item.caption || "Add a caption"));
      if (item.date) card.append(make("span", "polaroid-date", item.date));
      card.addEventListener("click", () => openMemory(galleryItem(item), gallery.map(galleryItem)));
      grid.append(card);
    });
    if (!safeArray(config.gallery).length) grid.append(make("p", "empty-state", "Add local photo entries in js/config.js."));
  }
  function galleryItem(item) {
    return { title: item.caption, date: item.date, image: item.image, alt: item.alt, location: "", quote: item.note, description: item.note || "Add this memory’s story in js/config.js.", tint: item.tint };
  }

  function renderLoveNotes() {
    const grid = $("#loveNoteGrid"); grid.replaceChildren();
    safeArray(config.loveNotes).slice(0, 8).forEach((message, index) => {
      const card = make("button", "love-note"); card.type = "button"; card.setAttribute("aria-expanded", "false");
      const face = make("span", "note-face"); face.append(make("span", "note-heart", ["♡", "✦", "♥", "✧"][index % 4]), make("span", "note-prompt", "tap to open"));
      const inside = make("span", "note-inside", message); inside.lang = "my"; inside.hidden = true;
      card.append(face, inside);
      card.addEventListener("click", () => {
        const opened = card.getAttribute("aria-expanded") !== "true";
        card.setAttribute("aria-expanded", String(opened)); card.classList.toggle("opened", opened); inside.hidden = !opened; face.hidden = opened;
        if (opened) sparkleBurst(card);
      });
      grid.append(card);
    });
  }

  function renderOpenWhen() {
    const grid = $("#openWhenGrid"); grid.replaceChildren();
    safeArray(config.openWhenMessages).forEach((item, index) => {
      const wrapper = make("article", "open-when-item");
      const button = make("button", "mini-envelope"); button.type = "button"; button.setAttribute("aria-expanded", "false");
      button.append(make("span", "mini-seal", "♡"), make("span", "mini-envelope-title", item.title || `Open when ${index + 1}`), make("span", "mini-envelope-hint", "tap to open"));
      const letter = make("div", "mini-letter"); letter.hidden = true; letter.lang = "my"; letter.append(make("p", "", item.message || "Add a message in js/config.js."));
      button.addEventListener("click", () => {
        const isOpen = button.getAttribute("aria-expanded") !== "true";
        button.setAttribute("aria-expanded", String(isOpen)); button.classList.toggle("opened", isOpen); letter.hidden = !isOpen;
        button.querySelector(".mini-envelope-hint").textContent = isOpen ? "tap to fold away" : "tap to open";
        if (isOpen) sparkleBurst(button);
      });
      wrapper.append(button, letter); grid.append(wrapper);
    });
  }

  function renderStars() {
    const field = $("#starField"); field.replaceChildren();
    const points = [[9,20],[18,65],[24,38],[32,78],[38,18],[46,52],[53,29],[59,75],[66,17],[73,49],[81,27],[89,69],[94,40],[14,44],[84,82]];
    points.forEach(([x,y], index) => {
      const star = make("button", `sky-star star-${index % 3}`, "✦"); star.type = "button";
      star.style.left = `${x}%`; star.style.top = `${y}%`; star.setAttribute("aria-label", `Reveal a little message, star ${index + 1}`);
      star.addEventListener("click", () => {
        const messages = safeArray(config.starMessages); if (!messages.length) return;
        const message = messages[index % messages.length]; const output = $("#starMessage");
        output.textContent = message; output.lang = "my"; output.classList.remove("show");
        requestAnimationFrame(() => output.classList.add("show")); sparkleBurst(star);
      });
      field.append(star);
    });
  }

  function openMemory(item, collection = [item]) {
    if ($("#memoryModal").hidden) previousFocus = document.activeElement;
    const photo = $("#modalPhoto"); photo.className = `modal-photo tint-${item.tint || "lavender"}`; photo.style.backgroundImage = "";
    photo.replaceChildren();
    imageBackground(photo, item.image, item.tint);
    if (!item.image) photo.append(make("span", "placeholder-mark", "♡"), make("small", "placeholder-label", "A LITTLE MEMORY"));
    const prev = make("button", "modal-prev", "‹"); prev.type = "button"; prev.setAttribute("aria-label", "Previous memory"); prev.addEventListener("click", () => showModalIndex(modalIndex - 1));
    const next = make("button", "modal-next", "›"); next.type = "button"; next.setAttribute("aria-label", "Next memory"); next.addEventListener("click", () => showModalIndex(modalIndex + 1));
    photo.append(prev, next);
    modalItems = collection; modalIndex = Math.max(0, collection.indexOf(item));
    prev.hidden = collection.length < 2; next.hidden = collection.length < 2;
    $("#modalMeta").textContent = [item.date, item.category].filter(Boolean).join(" · ");
    $("#modalTitle").textContent = item.title || item.caption || "A little memory";
    $("#modalLocation").textContent = item.location ? `⌖ ${item.location}` : "";
    $("#modalLocation").hidden = !item.location;
    $("#modalQuote").textContent = item.quote || ""; $("#modalQuote").hidden = !item.quote;
    $("#modalDescription").textContent = item.description || item.note || "Add a little story here.";
    $("#memoryModal").hidden = false; document.body.classList.add("modal-open"); $(".modal-close").focus();
  }
  function showModalIndex(index) {
    if (!modalItems.length) return;
    modalIndex = (index + modalItems.length) % modalItems.length;
    openMemory(modalItems[modalIndex], modalItems);
  }
  function closeModal() {
    $("#memoryModal").hidden = true; document.body.classList.remove("modal-open"); previousFocus?.focus();
  }

  function dateIsValid(value) { const date = value ? new Date(value) : null; return date && Number.isFinite(date.getTime()) && date < new Date(); }
  function renderCounter() {
    clearInterval(counterTimer);
    const grid = $("#timeGrid"); grid.replaceChildren();
    if (!dateIsValid(config.relationshipStartDate)) {
      grid.append(make("p", "counter-placeholder", "Add your real relationship start date in js/config.js to start the counter."));
      updateAnniversaryCountdown(); return;
    }
    const start = new Date(config.relationshipStartDate);
    const labels = [["days", "Days"], ["hours", "Hours"], ["minutes", "Minutes"], ["seconds", "Seconds"]];
    const units = new Map();
    labels.forEach(([key,label]) => { const box = make("div", "time-unit"); box.append(make("strong", "time-number", "0"), make("span", "time-label", label)); units.set(key, box); grid.append(box); });
    const update = () => {
      let elapsed = Math.max(0, Math.floor((Date.now() - start.getTime()) / 1000));
      const days = Math.floor(elapsed / 86400); elapsed %= 86400;
      const hours = Math.floor(elapsed / 3600); elapsed %= 3600;
      const minutes = Math.floor(elapsed / 60); const seconds = elapsed % 60;
      const values = { days: Math.floor((Date.now() - start.getTime()) / 86400000), hours, minutes, seconds };
      Object.entries(values).forEach(([key,value]) => units.get(key).querySelector("strong").textContent = value.toLocaleString("en-US"));
      const totalDays = Math.floor((Date.now() - start.getTime()) / 86400000);
      const milestone = safeArray(config.milestones).filter(item => item.days <= totalDays).sort((a,b) => b.days-a.days)[0];
      updateAnniversaryCountdown(milestone ? `✦ ${milestone.label}` : "");
    };
    update(); counterTimer = setInterval(update, 1000);
  }
  function updateAnniversaryCountdown(prefix = "") {
    const raw = config.anniversaryDate;
    if (!/^\d{4}-\d{2}-\d{2}$/.test(raw || "")) { $("#milestoneNote").textContent = prefix; return; }
    const [, month, day] = raw.split("-").map(Number); const now = new Date();
    let next = new Date(now.getFullYear(), month - 1, day);
    if (next.getMonth() !== month - 1 || next.getDate() !== day) { $("#milestoneNote").textContent = [prefix, "Check the anniversary date format in js/config.js."].filter(Boolean).join(" · "); return; }
    next.setHours(0, 0, 0, 0); if (next < now) next.setFullYear(next.getFullYear() + 1);
    const days = Math.ceil((next - now) / 86400000);
    const countdown = days === 0 ? "Today is your anniversary ✦" : `${days} days until your next anniversary`;
    $("#milestoneNote").textContent = [prefix, countdown].filter(Boolean).join(" · ");
  }

  function openLetter() {
    const envelope = $("#openLetter");
    if (envelope.getAttribute("aria-expanded") === "true") return;
    envelope.setAttribute("aria-expanded", "true"); envelope.disabled = true;
    const panel = $("#typedLetter"); panel.hidden = false;
    void panel.offsetHeight;
    $("#letterScene").classList.add("opened");
    window.setTimeout(beginTyping, 620);
  }
  function graphemes(text) {
    if (Intl.Segmenter) return [...new Intl.Segmenter(undefined, { granularity: "grapheme" }).segment(text)].map(part => part.segment);
    return Array.from(text);
  }
  function beginTyping() {
    clearInterval(typeTimer);
    const output = $("#typedCopy"); output.replaceChildren();
    const paragraphs = safeArray(config.loveLetter);
    let pIndex = 0, chars = [], cIndex = 0;
    const cursor = make("span", "type-cursor", "|");
    const step = () => {
      if (pIndex >= paragraphs.length) { clearInterval(typeTimer); cursor.remove(); $("#typedLetter").classList.add("complete"); return; }
      if (!chars.length) {
        const paragraph = make("p", "typed-paragraph"); paragraph.lang = "my"; output.append(paragraph, cursor);
        chars = graphemes(String(paragraphs[pIndex])); cIndex = 0;
      }
      if (cIndex < chars.length) { cursor.before(document.createTextNode(chars[cIndex++])); }
      else { pIndex++; chars = []; output.append(document.createTextNode("\n")); }
    };
    if (!paragraphs.length) { output.append(make("p", "", "Add your letter in js/config.js.")); return; }
    typeTimer = setInterval(step, 22);
  }
  function sparkleBurst(origin) {
    const rect = origin.getBoundingClientRect();
    for (let index = 0; index < 7; index++) {
      const particle = make("span", "sparkle-particle", ["♡", "✦", "✧"][index % 3]);
      particle.style.left = `${rect.left + rect.width / 2}px`; particle.style.top = `${rect.top + rect.height / 2}px`;
      particle.style.setProperty("--dx", `${Math.random() * 120 - 60}px`); particle.style.setProperty("--dy", `${Math.random() * 100 - 50}px`);
      $("#particles").append(particle); window.setTimeout(() => particle.remove(), 900);
    }
  }
  function startAmbient() {
    const container = $("#particles");
    particleTimer = window.setInterval(() => {
      if (document.hidden) return;
      const particle = make("span", "ambient-heart", Math.random() > .65 ? "✧" : "♡");
      particle.style.left = `${4 + Math.random() * 92}%`; particle.style.setProperty("--duration", `${7 + Math.random() * 6}s`);
      container.append(particle); window.setTimeout(() => particle.remove(), 14000);
    }, 2400);
  }

  function configureAudio() {
    const music = $("#musicAudio"), voice = $("#voiceAudio");
    const musicAvailable = Boolean(config.enableMusic && config.musicFile);
    const voiceAvailable = Boolean(config.voiceNoteFile);
    $("#audioControls").hidden = !musicAvailable && !voiceAvailable;
    $("#musicToggle").hidden = !musicAvailable; $("#voiceToggle").hidden = !voiceAvailable;
    if (musicAvailable) music.src = config.musicFile;
    if (voiceAvailable) voice.src = config.voiceNoteFile;
    $("#musicToggle").addEventListener("click", async () => {
      if (music.paused) { try { await music.play(); musicPlaying = true; } catch { showToast("This audio file could not be played."); } }
      else { music.pause(); musicPlaying = false; }
      $("#musicToggle").setAttribute("aria-pressed", String(musicPlaying)); $("#musicToggle").classList.toggle("playing", musicPlaying);
    });
    $("#voiceToggle").addEventListener("click", async () => {
      if (voicePlaying) { voice.pause(); voice.currentTime = 0; voicePlaying = false; }
      else { try { await voice.play(); voicePlaying = true; } catch { showToast("This voice note could not be played."); } }
      $("#voiceToggle").setAttribute("aria-pressed", String(voicePlaying));
    });
    voice.addEventListener("ended", () => { voicePlaying = false; $("#voiceToggle").setAttribute("aria-pressed", "false"); });
    music.addEventListener("error", () => showToast("Add a valid local music file in js/config.js."), { once: true });
    voice.addEventListener("error", () => showToast("Add a valid local voice note in js/config.js."), { once: true });
  }
  function showToast(message) { const toast = $("#toast"); toast.textContent = message; toast.classList.add("show"); window.setTimeout(() => toast.classList.remove("show"), 2800); }

  function openWorld() {
    const welcome = $("#welcome"); welcome.classList.add("leaving");
    window.setTimeout(() => {
      welcome.hidden = true; $("#siteHeader").hidden = false; $("#world").hidden = false; $("#backToTop").hidden = false;
      document.body.classList.add("world-open"); window.scrollTo(0,0); startAmbient(); observeSections(); updateBackToTop();
    }, 550);
  }
  function observeSections() {
    const sections = $$("#world section[id]");
    if (!("IntersectionObserver" in window)) { sections.forEach(section => section.classList.add("in-view")); return; }
    const reveal = new IntersectionObserver(entries => entries.forEach(entry => {
      if (entry.isIntersecting) { entry.target.classList.add("in-view"); reveal.unobserve(entry.target); }
    }), { threshold: .08 });
    sections.forEach(section => reveal.observe(section));
    const navObserver = new IntersectionObserver(entries => entries.forEach(entry => {
      if (entry.isIntersecting) $$(".main-nav a").forEach(link => link.classList.toggle("current", link.hash === `#${entry.target.id}`));
    }), { rootMargin: "-25% 0px -65% 0px" });
    sections.forEach(section => navObserver.observe(section));
  }

  function trapModalFocus(event) {
    if (event.key !== "Tab" || $("#memoryModal").hidden) return;
    const focusables = $$('button:not([hidden]),a[href]', $("#memoryModal"));
    const first = focusables[0], last = focusables[focusables.length - 1];
    if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last.focus(); }
    else if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first.focus(); }
  }
  function updateBackToTop() { $("#backToTop").hidden = !document.body.classList.contains("world-open") || window.scrollY < 500; }

  function init() {
    setTheme(config.theme || "lavender-dream"); personalize(); renderMemories(); renderGallery(); renderLoveNotes(); renderOpenWhen(); renderStars(); renderCounter();
    $("#openWorld").addEventListener("click", openWorld);
    $$('[data-theme-choice]').forEach(button => button.addEventListener("click", () => setTheme(button.dataset.themeChoice)));
    $("#navToggle").addEventListener("click", () => {
      const nav = $("#mainNav"), open = !nav.classList.contains("open"); nav.classList.toggle("open", open);
      $("#navToggle").setAttribute("aria-expanded", String(open)); $("#navToggle").setAttribute("aria-label", open ? "Close navigation" : "Open navigation");
    });
    $$(".main-nav a").forEach(link => link.addEventListener("click", () => { $("#mainNav").classList.remove("open"); $("#navToggle").setAttribute("aria-expanded", "false"); }));
    $$("[data-close-modal]").forEach(button => button.addEventListener("click", closeModal));
    $("#openLetter").addEventListener("click", openLetter);
    $("#backToTop").addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));
    window.addEventListener("scroll", updateBackToTop, { passive: true });
    document.addEventListener("keydown", event => {
      if (event.key === "Escape" && !$("#memoryModal").hidden) closeModal();
      if (!$("#memoryModal").hidden && event.key === "ArrowLeft") showModalIndex(modalIndex - 1);
      if (!$("#memoryModal").hidden && event.key === "ArrowRight") showModalIndex(modalIndex + 1);
      trapModalFocus(event);
    });
    document.body.dataset.mode = occasion;
  }
  init();
})();
