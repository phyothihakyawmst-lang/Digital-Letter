/* Our Little Universe — accessible, dependency-free interactions. */
(() => {
  const config = window.CONFIG || {};
  const STORAGE_KEY = "our-little-universe-customization-v1";
  const SHARE_FALLBACK_KEY = "our-little-universe-share-fallback-v1";
  const $ = (selector, root = document) => root.querySelector(selector);
  const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];
  const safeArray = value => Array.isArray(value) ? value : [];
  let hasLocalCustomization = false;
  let localCustomization = null;
  const displayName = (value, fallback) => {
    const name = typeof value === "string" ? value.trim() : "";
    return name && !/^(her name|your name)$/i.test(name) ? name : fallback;
  };
  function applyCustomizationData(saved) {
    if (!saved || typeof saved !== "object") return false;
    for (const key of ["senderName", "recipientName", "relationshipStartDate", "musicFile", "voiceNoteFile"]) {
      if (typeof saved[key] === "string") config[key] = saved[key];
    }
    if (Array.isArray(saved.loveLetter)) config.loveLetter = saved.loveLetter.filter(item => typeof item === "string");
    if (Array.isArray(saved.gallery)) config.gallery = saved.gallery.filter(item => item && typeof item === "object").map(item => ({ ...item }));
    if (Array.isArray(saved.openWhenMessages)) config.openWhenMessages = saved.openWhenMessages.filter(item => item && typeof item === "object").map(item => ({ ...item }));
    if (typeof saved.musicFile === "string") config.enableMusic = Boolean(saved.musicFile);
    return true;
  }
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || "null");
    hasLocalCustomization = Boolean(saved && typeof saved === "object" && !Array.isArray(saved) && ["senderName", "recipientName", "relationshipStartDate", "loveLetter", "musicFile", "voiceNoteFile", "gallery", "openWhenMessages"].some(key => Object.hasOwn(saved, key)));
    if (hasLocalCustomization) localCustomization = saved;
  } catch { /* Storage may be unavailable in private or file-based browsing. */ }
  let importedShare = false;
  try {
    const shareMatch = location.hash.match(/^#share=([A-Za-z0-9_-]+)$/);
    const localShare = location.hash === "#share-local=1";
    let shared = null;
    if (shareMatch) {
      const encoded = shareMatch[1].replace(/-/g, "+").replace(/_/g, "/");
      const binary = atob(encoded + "=".repeat((4 - encoded.length % 4) % 4));
      shared = JSON.parse(new TextDecoder().decode(Uint8Array.from(binary, char => char.charCodeAt(0))));
    } else if (localShare) {
      shared = JSON.parse(localStorage.getItem(SHARE_FALLBACK_KEY) || "null");
    }
    if (shared?.version === 1 && applyCustomizationData(shared)) {
      importedShare = true;
      try { localStorage.setItem(STORAGE_KEY, JSON.stringify(shared)); } catch { /* The shared data still applies for this visit. */ }
    }
    if (shareMatch || localShare) history.replaceState(null, "", `${location.pathname}${location.search}`);
  } catch { /* Invalid or unavailable share data falls back to local customization. */ }
  config.recipientName = displayName(config.recipientName, "My Dearest");
  config.senderName = displayName(config.senderName, "Your Love");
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
    $("#recipientName").textContent = displayName(config.recipientName, "My Dearest");
    $("#senderName").textContent = displayName(config.senderName, "Your Love");
    $("#entryRecipient").textContent = displayName(config.recipientName, "My Dearest");
    $("#entrySender").textContent = displayName(config.senderName, "Your Love");
    $("#heroNickname").textContent = config.nickname || "my favorite person";
    $("#heroHeadline").textContent = greeting.headline || "you make ordinary days feel magical.";
    $("#heroHeadline").lang = "my";
    $("#heroMessage").textContent = greeting.intro || "A small note for someone very special.";
    $("#heroMessage").lang = "my";
    const heroPhoto = $(".hero-photo-placeholder");
    if (config.heroImage) {
      const path = String(config.heroImage).replace(/["\\]/g, "");
      const preview = new Image();
      preview.onload = () => {
        heroPhoto.style.backgroundImage = `url("${path}"),linear-gradient(145deg,#e9e3f1,#e4eadf)`;
        heroPhoto.classList.add("has-image");
        heroPhoto.setAttribute("role", "img");
        heroPhoto.setAttribute("aria-label", `Photo of ${config.recipientName || "a favorite person"}`);
        heroPhoto.querySelectorAll("span,small").forEach(node => node.hidden = true);
      };
      preview.onerror = () => {
        heroPhoto.style.backgroundImage = "";
        heroPhoto.classList.remove("has-image");
        heroPhoto.removeAttribute("role"); heroPhoto.removeAttribute("aria-label");
        heroPhoto.querySelectorAll("span,small").forEach(node => node.hidden = false);
      };
      preview.src = path;
    }
    installFonts();
    $("#footerBrand").textContent = config.projectName || "Our Little Universe";
    $$(".audio-controls").forEach(node => { node.hidden = true; });
    configureAudio();
  }

  function imageBackground(target, path, tint = "lavender") {
    target.classList.add(`tint-${tint || "lavender"}`);
    if (path) {
      const fallbackLabel = target.classList.contains("memory-photo") ? "YOUR PHOTO HERE" : target.classList.contains("modal-photo") ? "A LITTLE MEMORY" : "ADD PHOTO";
      if (!target.querySelector(".placeholder-mark")) target.append(make("span", "placeholder-mark", "♡"), make("small", "placeholder-label", fallbackLabel));
      const image = new Image();
      image.onload = () => {
        target.style.backgroundImage = `url("${String(path).replace(/["\\]/g, "")}"),linear-gradient(145deg,#e9e3f1,#e4eadf)`;
        target.classList.add("has-image");
        target.querySelectorAll(".placeholder-mark,.placeholder-label").forEach(node => node.remove());
      };
      image.onerror = () => {
        target.style.backgroundImage = "";
        target.classList.remove("has-image");
      };
      image.src = path;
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
      const date = make("p", "memory-date", item.date || "A day to remember");
      const title = make("h3", "", item.title || "A favorite little moment");
      const desc = make("p", "memory-description", item.description || "A moment we’ll always hold close.");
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
    if (!memories.length) timeline.append(make("p", "empty-state", "Your favorite moments will find a home here."));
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
      card.append(image, make("span", "polaroid-caption", item.caption || "A little memory"));
      if (item.date) card.append(make("span", "polaroid-date", item.date));
      card.addEventListener("click", () => openMemory(galleryItem(item), gallery.map(galleryItem)));
      grid.append(card);
    });
    if (!safeArray(config.gallery).length) grid.append(make("p", "empty-state", "Your photo memories will appear here. Add a few in Customize."));
  }
  function galleryItem(item) {
    return { title: item.caption, date: item.date, image: item.image, alt: item.alt, location: "", quote: item.note, description: item.note || "A small moment worth keeping.", tint: item.tint };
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
    if (!safeArray(config.loveNotes).length) grid.append(make("p", "empty-state", "A little love note will be waiting here soon."));
  }

  function renderOpenWhen() {
    const grid = $("#openWhenGrid"); grid.replaceChildren();
    safeArray(config.openWhenMessages).forEach((item, index) => {
      const wrapper = make("article", "open-when-item");
      const button = make("button", "mini-envelope"); button.type = "button"; button.setAttribute("aria-expanded", "false");
      button.append(make("span", "mini-seal", "♡"), make("span", "mini-envelope-title", item.title || `Open when ${index + 1}`), make("span", "mini-envelope-hint", "tap to open"));
      const letter = make("div", "mini-letter"); letter.hidden = true; letter.lang = "my"; letter.append(make("p", "", item.message || "Take a breath, sweetheart. You are loved, exactly as you are. ♡"));
      button.addEventListener("click", () => {
        const isOpen = button.getAttribute("aria-expanded") !== "true";
        button.setAttribute("aria-expanded", String(isOpen)); button.classList.toggle("opened", isOpen); letter.hidden = !isOpen;
        button.querySelector(".mini-envelope-hint").textContent = isOpen ? "tap to fold away" : "tap to open";
        if (isOpen) sparkleBurst(button);
      });
      wrapper.append(button, letter); grid.append(wrapper);
    });
    if (!safeArray(config.openWhenMessages).length) grid.append(make("p", "empty-state", "Leave a little note here for a day that needs extra love."));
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
      grid.append(make("p", "counter-placeholder", "Choose your relationship start date in Customize to begin the counter."));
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
    if (next.getMonth() !== month - 1 || next.getDate() !== day) { $("#milestoneNote").textContent = [prefix, "Please check the anniversary date in Customize."].filter(Boolean).join(" · "); return; }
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
    if (!paragraphs.length) { output.append(make("p", "", "I’m so grateful our paths found each other. ♡")); return; }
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

  function syncAudioSettings() {
    const music = $("#musicAudio"), voice = $("#voiceAudio");
    const musicAvailable = Boolean(config.enableMusic && config.musicFile);
    const voiceAvailable = Boolean(config.voiceNoteFile);
    $("#audioControls").hidden = !musicAvailable && !voiceAvailable;
    $("#musicToggle").hidden = !musicAvailable; $("#voiceToggle").hidden = !voiceAvailable;
    const musicSource = musicAvailable ? config.musicFile : "";
    const voiceSource = voiceAvailable ? config.voiceNoteFile : "";
    if ((music.getAttribute("src") || "") !== musicSource) {
      music.pause(); musicPlaying = false; music.removeAttribute("src");
      if (musicSource) music.setAttribute("src", musicSource);
      music.load(); $("#musicToggle").setAttribute("aria-pressed", "false"); $("#musicToggle").classList.remove("playing");
    }
    if ((voice.getAttribute("src") || "") !== voiceSource) {
      voice.pause(); voice.currentTime = 0; voicePlaying = false; voice.removeAttribute("src");
      if (voiceSource) voice.setAttribute("src", voiceSource);
      voice.load(); $("#voiceToggle").setAttribute("aria-pressed", "false");
    }
  }

  function configureAudio() {
    const music = $("#musicAudio"), voice = $("#voiceAudio");
    syncAudioSettings();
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
    music.addEventListener("error", () => showToast("This music file could not be played."));
    voice.addEventListener("error", () => showToast("This voice note could not be played."));
  }

  function updateAssetPathHint() {
    const paths = [$("#editMusic").value, $("#editVoice").value, ...safeArray(config.gallery).map(item => item.image)].filter(Boolean);
    const enteredPaths = paths.filter(path => !/^data:image\//i.test(String(path).trim()));
    const devicePath = enteredPaths.some(path => /^(?:file:\/\/|[a-z]:[\\/]|\\\\|\/(?:Users|home|private|Volumes)\/)/i.test(String(path).trim()));
    $("#assetPathHint").textContent = devicePath
      ? "That looks like a file from your device, so only you can open it. Please paste a link anyone can open instead."
      : "For music and voice notes, paste a link anyone can open. Photos can be added from your device below.";
  }

  function saveCustomization() {
    const saved = {
      senderName: config.senderName || "", recipientName: config.recipientName || "",
      relationshipStartDate: config.relationshipStartDate || "", loveLetter: safeArray(config.loveLetter),
      musicFile: config.musicFile || "", voiceNoteFile: config.voiceNoteFile || "",
      gallery: safeArray(config.gallery), openWhenMessages: safeArray(config.openWhenMessages), updatedAt: new Date().toISOString()
    };
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(saved));
      $("#customizeSaved").textContent = "Saved on this device";
    } catch {
      $("#customizeSaved").textContent = "Your changes are ready to download as a letter file.";
    }
    $("#shareResult").hidden = true;
  }

  function shareData() {
    return {
      version: 1, senderName: config.senderName || "", recipientName: config.recipientName || "",
      relationshipStartDate: config.relationshipStartDate || "", loveLetter: safeArray(config.loveLetter),
      musicFile: config.musicFile || "", voiceNoteFile: config.voiceNoteFile || "",
      gallery: safeArray(config.gallery), openWhenMessages: safeArray(config.openWhenMessages)
    };
  }

  function downloadLetterData() {
    const payload = JSON.stringify({ ...shareData(), updatedAt: new Date().toISOString() }, null, 2);
    const blob = new Blob([payload], { type: "application/json;charset=utf-8" });
    const objectUrl = URL.createObjectURL(blob);
    const link = make("a");
    link.href = objectUrl;
    link.download = "letter-data.json";
    document.body.append(link);
    link.click();
    link.remove();
    window.setTimeout(() => URL.revokeObjectURL(objectUrl), 1000);
    $("#exportStatus").textContent = "Your letter file is ready. Send it to me and I’ll publish it for you.";
  }

  function compressPhoto(file) {
    return new Promise((resolve, reject) => {
      const sourceUrl = URL.createObjectURL(file);
      const image = new Image();
      image.onload = () => {
        URL.revokeObjectURL(sourceUrl);
        const scale = Math.min(1, 1000 / image.naturalWidth, 1000 / image.naturalHeight);
        const canvas = document.createElement("canvas");
        canvas.width = Math.max(1, Math.round(image.naturalWidth * scale));
        canvas.height = Math.max(1, Math.round(image.naturalHeight * scale));
        const context = canvas.getContext("2d");
        if (!context) { reject(new Error("Photo processing unavailable")); return; }
        try {
          context.fillStyle = "#fffdf8";
          context.fillRect(0, 0, canvas.width, canvas.height);
          context.drawImage(image, 0, 0, canvas.width, canvas.height);
          canvas.toBlob(blob => {
            if (!blob) { reject(new Error("Photo conversion failed")); return; }
            const reader = new FileReader();
            reader.onload = () => resolve(reader.result);
            reader.onerror = () => reject(new Error("Photo reading failed"));
            reader.readAsDataURL(blob);
          }, "image/jpeg", 0.75);
        } catch { reject(new Error("Photo conversion failed")); }
      };
      image.onerror = () => { URL.revokeObjectURL(sourceUrl); reject(new Error("Photo loading failed")); };
      image.src = sourceUrl;
    });
  }

  function base64UrlEncode(text) {
    const bytes = new TextEncoder().encode(text);
    let binary = "";
    for (let offset = 0; offset < bytes.length; offset += 0x8000) {
      binary += String.fromCharCode(...bytes.subarray(offset, offset + 0x8000));
    }
    return btoa(binary).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/g, "");
  }

  function generateShareLink() {
    const result = $("#shareResult"), linkInput = $("#shareLink"), qr = $("#shareQr"), status = $("#shareStatus");
    result.hidden = false; qr.replaceChildren();
    let link, notice = "";
    try {
      const payload = JSON.stringify(shareData());
      const encoded = base64UrlEncode(payload);
      const candidate = new URL(location.href);
      candidate.hash = `share=${encoded}`;
      if (candidate.href.length > 1500) {
        localStorage.setItem(SHARE_FALLBACK_KEY, payload);
        candidate.hash = "share-local=1";
        notice = "This letter is a little too large to share as one link. This link works only in this browser; to share with someone else, download your letter file and send it along.";
      }
      link = candidate.href;
    } catch {
      status.textContent = "We couldn’t create that link. Please try again with a shorter letter or fewer photos.";
      linkInput.value = ""; return;
    }
    linkInput.value = link;
    if (typeof window.QRCode === "function") {
      try {
        new window.QRCode(qr, { text: link, width: 200, height: 200, colorDark: "#443a36", colorLight: "#fffdf8", correctLevel: window.QRCode.CorrectLevel.M });
      } catch {
        notice = [notice, "The link is ready, but this content is too long for the QR code. Try shortening the letter or removing some gallery entries."].filter(Boolean).join(" ");
      }
    } else {
      notice = [notice, "The link is ready. Connect to the internet to show its QR code."].filter(Boolean).join(" ");
    }
    const assetPaths = [config.musicFile, config.voiceNoteFile, ...safeArray(config.gallery).map(item => item.image)].filter(path => path && !/^data:image\//i.test(String(path)));
    const localAssetPaths = assetPaths.filter(path => !/^https?:\/\//i.test(String(path)));
    const deviceAssetPath = localAssetPaths.some(path => /^(?:file:\/\/|[a-z]:[\\/]|\\\\|\/(?:Users|home|private|Volumes)\/)/i.test(String(path).trim()));
    if (deviceAssetPath) notice = [notice, "Some music or voice links point to files on your device. Those won’t open for others; paste a link anyone can open instead."].filter(Boolean).join(" ");
    else if (localAssetPaths.length) notice = [notice, "Some music or voice links need to be published with the letter before other people can open them."].filter(Boolean).join(" ");
    if (location.protocol === "file:") notice = [notice, "This page is open from your device, so its link and QR code work only here. The published letter link can be shared with anyone."].filter(Boolean).join(" ");
    status.textContent = notice || "Scan the QR code or copy the link to share these customizations.";
  }

  async function copyShareLink() {
    const input = $("#shareLink"), status = $("#shareStatus");
    if (!input.value) return;
    try {
      await navigator.clipboard.writeText(input.value);
      status.textContent = "Link copied. Anyone with it can view the shared names and messages.";
    } catch {
      input.focus(); input.select();
      const copied = document.execCommand("copy");
      status.textContent = copied ? "Link copied. Anyone with it can view the shared names and messages." : "Select and copy the link above.";
    }
  }

  function updatePersonalizedPreview() {
    const recipient = displayName(config.recipientName, "My Dearest");
    const sender = displayName(config.senderName, "Your Love");
    $("#recipientName").textContent = recipient;
    $("#senderName").textContent = sender;
    $("#entryRecipient").textContent = recipient;
    $("#entrySender").textContent = sender;
    document.title = `${config.projectName || "Our Little Universe"} · ${config.recipientName || "A little love note"}`;
  }

  function updateLetterPreview() {
    if ($("#typedLetter").hidden) return;
    clearInterval(typeTimer);
    const output = $("#typedCopy");
    output.replaceChildren();
    $("#typedLetter").classList.add("complete");
    safeArray(config.loveLetter).forEach(text => {
      const paragraph = make("p", "typed-paragraph", String(text));
      paragraph.lang = "my";
      output.append(paragraph);
    });
  }

  function editorField(labelText, value, field, multiline = false) {
    const label = make("label", "", labelText);
    const input = make(multiline ? "textarea" : "input");
    if (!multiline) input.type = "text";
    input.value = value || "";
    label.append(input);
    return { label, input, field };
  }

  function renderGalleryEditor() {
    const list = $("#editGalleryList"); list.replaceChildren();
    safeArray(config.gallery).forEach((item, index) => {
      const card = make("article", "editor-item");
      const heading = make("div", "editor-item-heading", `Photo ${index + 1}`);
      const remove = make("button", "remove-item", "Remove photo"); remove.type = "button";
      remove.addEventListener("click", () => {
        config.gallery.splice(index, 1); renderGalleryEditor(); renderGallery(); saveCustomization();
      });
      heading.append(remove); card.append(heading);
      const thumbnail = make("div", "photo-editor-thumbnail");
      const showThumbnail = () => {
        thumbnail.replaceChildren();
        if (!item.image) { thumbnail.append(make("span", "photo-thumbnail-empty", "Your photo preview will appear here")); return; }
        const image = make("img"); image.src = item.image; image.alt = item.alt || item.caption || `Photo ${index + 1} preview`;
        image.onerror = () => { thumbnail.replaceChildren(make("span", "photo-thumbnail-empty", "This photo couldn’t be previewed")); };
        thumbnail.append(image);
      };
      showThumbnail(); card.append(thumbnail);
      [["Caption", "caption", false], ["Date", "date", false], ["Story or note", "note", true]].forEach(([title, field, multiline]) => {
        const control = editorField(title, item[field], field, multiline);
        control.input.addEventListener("input", () => {
          item[field] = control.input.value; renderGallery(); saveCustomization();
        });
        card.append(control.label);
      });
      const uploadLabel = make("label", "photo-upload-picker", "Choose Photo");
      const uploadInput = make("input"); uploadInput.type = "file"; uploadInput.accept = "image/*";
      const uploadStatus = make("p", "photo-upload-status"); uploadStatus.setAttribute("role", "status");
      if (item.image) uploadStatus.textContent = /^data:image\//i.test(item.image) ? "Photo ready to be included with your letter." : "Photo link added.";
      uploadInput.addEventListener("change", async () => {
        const file = uploadInput.files?.[0]; if (!file) return;
        uploadStatus.textContent = "Getting your photo ready…";
        try {
          item.image = await compressPhoto(file);
          item.alt = item.alt || file.name.replace(/\.[^.]+$/, "");
          showThumbnail(); renderGallery(); saveCustomization(); updateAssetPathHint();
          uploadStatus.textContent = "Your photo is ready and added to the letter.";
        } catch {
          uploadStatus.textContent = "We couldn’t add that photo. Please try another image.";
        }
      });
      uploadLabel.append(uploadInput); card.append(uploadLabel, uploadStatus);
      list.append(card);
    });
    if (!safeArray(config.gallery).length) list.append(make("p", "editor-empty", "No gallery items yet. Add a photo entry to begin."));
  }

  function renderOpenWhenEditor() {
    const list = $("#editOpenWhenList"); list.replaceChildren();
    safeArray(config.openWhenMessages).forEach((item, index) => {
      const card = make("article", "editor-item");
      const heading = make("div", "editor-item-heading", `Note ${index + 1}`);
      const remove = make("button", "remove-item", "Remove note"); remove.type = "button";
      remove.addEventListener("click", () => {
        config.openWhenMessages.splice(index, 1); renderOpenWhenEditor(); renderOpenWhen(); saveCustomization();
      });
      heading.append(remove); card.append(heading);
      [["Envelope title", "title", false], ["Note message", "message", true]].forEach(([title, field, multiline]) => {
        const control = editorField(title, item[field], field, multiline);
        control.input.addEventListener("input", () => {
          item[field] = control.input.value; renderOpenWhen(); saveCustomization();
        });
        card.append(control.label);
      });
      list.append(card);
    });
    if (!safeArray(config.openWhenMessages).length) list.append(make("p", "editor-empty", "No open-when notes yet. Add one when you’re ready."));
  }

  function setupCustomization() {
    const dialog = $("#customizeDialog");
    $("#customizeForm").addEventListener("submit", event => event.preventDefault());
    $("#editRecipient").value = displayName(config.recipientName, "My Dearest");
    $("#editSender").value = displayName(config.senderName, "Your Love");
    const start = String(config.relationshipStartDate || "");
    $("#editStartDate").value = /^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}/.test(start) ? start.slice(0, 16) : start ? `${start.slice(0, 10)}T00:00` : "";
    $("#editLetter").value = safeArray(config.loveLetter).join("\n\n");
    $("#editMusic").value = config.musicFile || "";
    $("#editVoice").value = config.voiceNoteFile || "";
    renderGalleryEditor(); renderOpenWhenEditor();
    updateAssetPathHint();

    $("#customizeOpen").addEventListener("click", () => { dialog.showModal(); $("#editRecipient").focus(); });
    $("#welcomeCustomizeOpen").addEventListener("click", () => { dialog.showModal(); $("#editRecipient").focus(); });
    $("#customizeClose").addEventListener("click", () => dialog.close());
    dialog.addEventListener("click", event => {
      if (event.target !== dialog) return;
      const rect = dialog.getBoundingClientRect();
      if (event.clientX < rect.left || event.clientX > rect.right || event.clientY < rect.top || event.clientY > rect.bottom) dialog.close();
    });
    const bind = (id, update, preview) => $(id).addEventListener("input", event => {
      update(event.currentTarget.value); preview?.(); saveCustomization();
    });
    bind("#editRecipient", value => { config.recipientName = value; }, updatePersonalizedPreview);
    bind("#editSender", value => { config.senderName = value; }, updatePersonalizedPreview);
    bind("#editStartDate", value => { config.relationshipStartDate = value ? `${value}:00` : ""; }, renderCounter);
    bind("#editLetter", value => {
      config.loveLetter = value.split(/\n\s*\n/).map(text => text.trim()).filter(Boolean);
    }, updateLetterPreview);
    bind("#editMusic", value => { config.musicFile = value.trim(); config.enableMusic = Boolean(config.musicFile); }, () => { syncAudioSettings(); updateAssetPathHint(); });
    bind("#editVoice", value => { config.voiceNoteFile = value.trim(); }, () => { syncAudioSettings(); updateAssetPathHint(); });
    $("#addGalleryItem").addEventListener("click", () => {
      config.gallery.push({ image: "", caption: "", date: "", note: "", alt: "", tint: "cream" });
      renderGalleryEditor(); renderGallery(); saveCustomization();
      $("#editGalleryList .editor-item:last-child input")?.focus();
    });
    $("#addOpenWhenItem").addEventListener("click", () => {
      config.openWhenMessages.push({ title: "Open when…", message: "" });
      renderOpenWhenEditor(); renderOpenWhen(); saveCustomization();
      $("#editOpenWhenList .editor-item:last-child input")?.focus();
    });
    $("#generateShare").addEventListener("click", generateShareLink);
    $("#copyShareLink").addEventListener("click", copyShareLink);
    $("#downloadLetterData").addEventListener("click", downloadLetterData);
  }

  function showToast(message) { const toast = $("#toast"); toast.textContent = message; toast.classList.add("show"); window.setTimeout(() => toast.classList.remove("show"), 2800); }

  function openWorld() {
    const welcome = $("#welcome");
    if (welcome.classList.contains("opening")) return;
    welcome.classList.add("opening", "leaving");
    $("#openWorld").disabled = true;
    window.setTimeout(() => {
      welcome.hidden = true; $("#siteHeader").hidden = false; $("#world").hidden = false; $("#backToTop").hidden = false;
      document.body.classList.add("world-open"); window.scrollTo(0,0); startAmbient(); observeSections(); updateBackToTop();
    }, 1080);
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

  async function init() {
    let fileData = null;
    try {
      const response = await fetch("./letter-data.json", { cache: "no-cache" });
      if (response.ok) {
        const candidate = await response.json();
        if (candidate?.version === 1) fileData = candidate;
      }
    } catch { /* The JSON file is optional, and file:// previews do not support fetch. */ }
    if (!importedShare) {
      if (fileData) {
        applyCustomizationData(fileData);
        const savedAt = Date.parse(localCustomization?.updatedAt || "");
        const publishedAt = Date.parse(fileData.updatedAt || "");
        if (localCustomization && savedAt && publishedAt && savedAt > publishedAt) applyCustomizationData(localCustomization);
      } else if (hasLocalCustomization) applyCustomizationData(localCustomization);
    }
    config.recipientName = displayName(config.recipientName, "My Dearest");
    config.senderName = displayName(config.senderName, "Your Love");
    setTheme(config.theme || "lavender-dream"); personalize(); renderMemories(); renderGallery(); renderLoveNotes(); renderOpenWhen(); renderStars(); renderCounter();
    setupCustomization();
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
    if (importedShare) showToast("Shared customizations loaded.");
  }
  init();
})();
