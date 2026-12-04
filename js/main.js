(function () {
  "use strict";
  const D = window.BT;
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => Array.from(el.querySelectorAll(s));
  const esc = s => String(s == null ? "" : s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const catLabel = id => (D.cats.find(c => c[0] === id) || [, ""])[1];
  const pad2 = n => String(n).padStart(2, "0");
  // scroll a horizontal strip so that child is centred, without moving the page
  const hScroll = (box, el) => { box.scrollLeft = el.offsetLeft - box.offsetLeft - (box.clientWidth - el.clientWidth) / 2; };

  /* ---------------- nav ---------------- */
  const nav = $(".nav");
  addEventListener("scroll", () => nav.classList.toggle("scrolled", scrollY > 10), { passive: true });
  $(".nav-toggle").addEventListener("click", e => {
    const open = nav.classList.toggle("open");
    e.currentTarget.setAttribute("aria-expanded", open);
  });
  $$(".nav-links a").forEach(a => a.addEventListener("click", () => nav.classList.remove("open")));
  $("#yr").textContent = Math.max(2026, new Date().getFullYear());

  /* ---------------- NOW tabs ---------------- */
  const tabs = $$(".now-tabs button");
  const panels = $$(".now-panel");
  const video = $("#nowVideo");
  function setTab(name) {
    tabs.forEach(t => t.setAttribute("aria-selected", t.dataset.tab === name));
    panels.forEach(p => p.hidden = p.dataset.panel !== name);
    if (name !== "video" && !video.paused) video.pause();
    if (name === "ourfamily" || name === "grandma") buildToon(name);
  }
  tabs.forEach(t => t.addEventListener("click", () => setTab(t.dataset.tab)));
  $(".now-tabs").addEventListener("keydown", e => {
    if (e.key !== "ArrowRight" && e.key !== "ArrowLeft") return;
    const i = tabs.indexOf(document.activeElement); if (i < 0) return;
    const n = tabs[(i + (e.key === "ArrowRight" ? 1 : -1) + tabs.length) % tabs.length];
    n.focus(); setTab(n.dataset.tab);
  });
  function gotoNow(tab) {
    setTab(tab);
    $("#now").scrollIntoView({ behavior: "smooth" });
  }

  /* ---------------- book viewer ---------------- */
  const N = D.feature.book;
  const page = n => `feature/book/${pad2(n)}.jpg`;
  const spreadEl = $("#spread"), pgEl = $("#bookPg"), bthumbs = $("#bookThumbs");
  const prevB = $("#bookStage .prev"), nextB = $("#bookStage .next");
  let bp = 1; // left-most page shown
  const isWide = () => {
    const book = $("#book");
    return book.closest(".fs-body") ? innerWidth > innerHeight * 1.05 : innerWidth > 860;
  };
  // spreads: [1], [2,3], [4,5] ... (last may be single)
  function spreadOf(p) {
    if (!isWide() || p === 1) return [p];
    const l = p % 2 === 0 ? p : p - 1;
    return l + 1 <= N ? [l, l + 1] : [l];
  }
  function renderBook(p) {
    bp = Math.min(Math.max(1, p), N);
    const s = spreadOf(bp); bp = s[0];
    spreadEl.className = "spread" + (s.length === 1 ? " single" : "");
    spreadEl.innerHTML = s.map(n => `<img src="${page(n)}" alt="카툰K-공감 시안 ${n}쪽" data-n="${n}">`).join("");
    pgEl.textContent = s.length === 2 ? `${s[0]}–${s[1]} / ${N}쪽` : `${s[0]} / ${N}쪽`;
    prevB.disabled = bp <= 1;
    nextB.disabled = s[s.length - 1] >= N;
    $$("button", bthumbs).forEach(b => b.classList.toggle("on", s.includes(+b.dataset.n)));
    const on = bthumbs.querySelector(".on"); if (on) hScroll(bthumbs, on);
    // preload next spread
    const nx = s[s.length - 1] + 1; [nx, nx + 1].forEach(n => { if (n <= N) new Image().src = page(n); });
  }
  const stepBook = dir => {
    const s = spreadOf(bp);
    renderBook(dir > 0 ? s[s.length - 1] + 1 : (spreadOf(Math.max(1, bp - 1))[0]));
  };
  bthumbs.innerHTML = Array.from({ length: N }, (_, i) => `<button data-n="${i + 1}" aria-label="${i + 1}쪽"><img src="feature/book/t${pad2(i + 1)}.jpg" alt="" loading="lazy"><span>${i + 1}</span></button>`).join("");
  bthumbs.addEventListener("click", e => { const b = e.target.closest("button"); if (b) renderBook(+b.dataset.n); });
  prevB.addEventListener("click", () => stepBook(-1));
  nextB.addEventListener("click", () => stepBook(1));
  spreadEl.addEventListener("click", e => {
    const img = e.target.closest("img"); if (!img) return;
    const r = spreadEl.getBoundingClientRect();
    stepBook(e.clientX < r.left + r.width / 2 ? -1 : 1);
  });
  let bsx = null;
  $("#bookStage").addEventListener("touchstart", e => { bsx = e.touches[0].clientX; }, { passive: true });
  $("#bookStage").addEventListener("touchend", e => {
    if (bsx === null) return; const dx = e.changedTouches[0].clientX - bsx; bsx = null;
    if (Math.abs(dx) > 45) stepBook(dx < 0 ? 1 : -1);
  });
  $("#toc").innerHTML = D.feature.toc.map(([p, k, t, a]) =>
    `<li><button data-p="${p}"><span class="p">${p}</span><span><span class="k">${esc(k)}</span><span class="t">${esc(t)}</span><span class="a">${esc(a)} 작가</span></span></button></li>`).join("");
  $("#toc").addEventListener("click", e => { const b = e.target.closest("button"); if (b) renderBook(+b.dataset.p); });
  let lastWide = isWide();
  addEventListener("resize", () => { const w = isWide(); if (w !== lastWide) { lastWide = w; renderBook(bp); } });
  renderBook(1);

  /* ---------------- webtoon ---------------- */
  const built = {};
  function toonHTML(name) {
    return `<div class="toon-col">${D.feature[name].map(([f, w, h], i) =>
      `<img src="feature/${name}/${f}" width="${w}" height="${h}" alt="${i === 0 ? "웹툰 본문 시작" : ""}" loading="${i < 3 ? "eager" : "lazy"}" decoding="async">`).join("")}</div><p class="toon-end">— 끝 —</p>`;
  }
  function buildToon(name) {
    if (built[name]) return;
    built[name] = true;
    $(`#toon-${name}`).innerHTML = toonHTML(name);
  }

  /* ---------------- back button (Android) closes overlays instead of leaving the site ---------------- */
  let histPushed = false, savedY = 0;
  if ("scrollRestoration" in history) history.scrollRestoration = "manual";
  function pushOverlay() {
    savedY = scrollY;
    if (!histPushed) { history.pushState({ btOverlay: 1 }, ""); histPushed = true; }
  }
  function popOverlay(fromPop) {
    if (!fromPop && histPushed) { histPushed = false; history.back(); }
    if (fromPop) histPushed = false;
    const y = savedY;
    scrollTo(0, y); requestAnimationFrame(() => scrollTo(0, y)); setTimeout(() => scrollTo(0, y), 80);
  }
  addEventListener("popstate", () => {
    if (!histPushed) return;
    if (!lb.hidden) close(true);
    else if (!fs.hidden) closeFS(true);
    else histPushed = false;
  });

  /* ---------------- fullscreen reader (CSS overlay; works on iOS too) ---------------- */
  const fs = $("#fs"), fsBody = $("#fsBody");
  let fsReturn = null; // {node, parent, next} for book
  function openFS(kind) {
    pushOverlay();
    fs.hidden = false; document.body.classList.add("lb-open");
    if (kind === "book") {
      const book = $("#book");
      fsReturn = { node: book, parent: book.parentNode, next: book.nextSibling };
      fsBody.appendChild(book);
      $("#fsTitle").textContent = "카툰K-공감 2027년 1월호 시안";
      renderBook(bp);
    } else {
      $("#fsTitle").textContent = kind === "ourfamily" ? "우리가족 정책일기 1화" : "할머니의 수상한 거래";
      // keep reading position
      const src = $(`#toon-${kind}`);
      const ratio = src.scrollTop / Math.max(1, src.scrollHeight);
      fsBody.innerHTML = toonHTML(kind);
      fsBody.scrollTop = ratio * fsBody.scrollHeight;
    }
    $(".fs-close").focus();
  }
  function closeFS(fromPop) {
    if (fs.hidden) return;
    if (fsReturn) {
      fsReturn.parent.insertBefore(fsReturn.node, fsReturn.next);
      fsReturn = null; renderBook(bp);
    } else fsBody.innerHTML = "";
    fs.hidden = true; document.body.classList.remove("lb-open");
    popOverlay(fromPop === true);
  }
  document.addEventListener("click", e => {
    const b = e.target.closest("[data-fs]");
    if (b && !b.closest(".fs-body")) openFS(b.dataset.fs);
  });
  $(".fs-close").addEventListener("click", () => closeFS());

  /* ---------------- intro art ---------------- */
  const heroIds = ["bittoon-011", "bittoon-034", "bittoon-013", "bittoon-032", "bittoon-009"];
  $("#introArt").innerHTML = heroIds.map(id => `<img src="w/${id}/cover.jpg" alt="" loading="lazy">`).join("");
  const units = D.works.length + D.artists.reduce((s, a) => s + a.works.length, 0) + 1;
  $("#statUnits").textContent = units;

  /* ---------------- works ---------------- */
  const cnt = w => w.video ? "영상" : `${w.n.length}장`;
  const setOf = w => ({
    title: w.title, meta: [w.year, w.client].filter(Boolean).join(" · "),
    desc: w.full ? "작품 전문을 수록했습니다." : "", id: w.id, n: w.n, video: w.video
  });
  const grid = $("#workGrid");
  grid.innerHTML = D.works.map((w, i) => `<button class="work" data-cat="${w.cat}" data-i="${i}" aria-label="${esc(w.title)} 자세히 보기">
      <div class="work-img">
        <img src="w/${w.id}/cover.jpg" alt="${esc(w.title)}" loading="lazy">
        ${w.video ? '<span class="play"></span>' : ""}
        <span class="work-badge">${catLabel(w.cat)}</span>
        <span class="work-count">${cnt(w)}</span>
      </div>
      <div class="work-body">
        <p class="work-meta">${esc([w.year, w.client].filter(Boolean).join(" · "))}</p>
        <p class="work-title">${esc(w.title)}</p>
      </div>
    </button>`).join("");
  const filters = $("#filters");
  filters.innerHTML = D.cats.map(([id, label]) => {
    const n = id === "all" ? D.works.length : D.works.filter(w => w.cat === id).length;
    return n ? `<button role="tab" data-cat="${id}" aria-selected="${id === "all"}">${label}<span class="cnt">${n}</span></button>` : "";
  }).join("");
  filters.addEventListener("click", e => {
    const b = e.target.closest("button"); if (!b) return;
    $$("button", filters).forEach(x => x.setAttribute("aria-selected", x === b));
    const cat = b.dataset.cat;
    $$(".work", grid).forEach(w => w.classList.toggle("hide", cat !== "all" && w.dataset.cat !== cat));
  });
  grid.addEventListener("click", e => {
    const w = e.target.closest(".work"); if (!w) return;
    openLB(setOf(D.works[+w.dataset.i]), 0);
  });

  /* ---------------- process ---------------- */
  const P = D.process;
  $("#processTrack").innerHTML = P.n.map((f, i) => `<button data-i="${i}" aria-label="작업 과정 보드 ${i + 1}"><img src="w/${P.id}/t${f}.jpg" alt="작업 과정 보드 ${i + 1}" loading="lazy"></button>`).join("");
  $("#processTrack").addEventListener("click", e => {
    const b = e.target.closest("button"); if (!b) return;
    openLB({ title: "작업 과정 보드", meta: "캐릭터 콘셉트 → 콘티·펜터치 → 컬러 콘셉트", desc: "대표 프로젝트별로 캐릭터 설정, 작업 흐름, 색채 콘셉트를 한 장에 정리한 보드입니다.", id: P.id, n: P.n }, +b.dataset.i);
  });

  /* ---------------- artists ---------------- */
  const KEY = ["yoo", "seong", "onsae"];
  $("#artistJump").innerHTML = D.artists.map(a => `<a href="#artist-${a.slug}">${esc(a.name)}</a>`).join("");
  $("#artistList").innerHTML = D.artists.map((a, ai) => `
    <article class="artist${KEY.includes(a.slug) ? " key" : ""}" id="artist-${a.slug}">
      <div>
        <h3>${esc(a.name)}${a.pen ? `<span class="pen">${esc(a.pen)}</span>` : ""}</h3>
        <div class="tags"><span class="field">${esc(a.field)}</span>${a.kgg ? '<span class="kgg">카툰K-공감 시안 참여</span>' : ""}</div>
        <p class="count">포트폴리오 ${a.works.length}건 · ${a.works.reduce((s, w) => s + w.n.length, 0)}장</p>
        <p class="bio">${esc(a.bio)}</p>
        <ul>${a.credits.map(c => `<li>${esc(c)}</li>`).join("")}</ul>
        ${a.link ? `<button class="link" data-go="${a.link[0]}">${esc(a.link[1])} →</button>` : ""}
      </div>
      <div class="a-works" data-a="${ai}">
        ${(a.extra || []).map(([go, src, m, t, tag]) => `<button class="a-work feat" data-go="${go}" aria-label="${esc(t)} 보기">
          <span class="im"><img src="${src}" alt="${esc(t)}" loading="lazy"><span class="n now-n">NOW · ${tag}</span></span>
          <span class="m">${esc(m)}</span><span class="t">${esc(t)}</span></button>`).join("")}
        ${a.works.map((w, j) => `<button class="a-work" data-j="${j}" aria-label="${esc(w.title)} 보기">
          <span class="im"><img src="w/${w.id}/cover.jpg" alt="${esc(w.title)}" loading="lazy"><span class="n">${cnt(w)}</span></span>
          <span class="m">${esc([w.year, w.client].filter(Boolean).join(" · "))}</span>
          <span class="t">${esc(w.title)}</span></button>`).join("")}
      </div>
    </article>`).join("");
  $("#artistList").addEventListener("click", e => {
    const go = e.target.closest("[data-go]");
    if (go) {
      const g = go.dataset.go;
      if (g.startsWith("book:")) { gotoNow("book"); renderBook(+g.split(":")[1]); }
      else gotoNow(g);
      return;
    }
    const b = e.target.closest(".a-work"); if (!b) return;
    const a = D.artists[+b.closest(".a-works").dataset.a];
    const w = a.works[+b.dataset.j];
    const s = setOf(w); s.meta = `${a.name} · ${s.meta}`;
    openLB(s, 0);
  });

  /* ---------------- lightbox ---------------- */
  const lb = $("#lb"), lbImg = $("#lbImg"), lbVid = $("#lbVid"), stage = $(".lb-stage"), thumbs = $("#lbThumbs");
  let cur = null, idx = 0, lastFocus = null;
  function openLB(set, start) {
    cur = set; lastFocus = document.activeElement;
    $("#lbTitle").textContent = set.title;
    $("#lbMeta").textContent = set.meta || "";
    $("#lbDesc").textContent = set.desc || "";
    const n = set.n.length;
    thumbs.innerHTML = set.n.map((f, i) => `<button data-i="${i}" aria-label="${i + 1}번째 그림"><img src="w/${set.id}/t${f}.jpg" alt="" loading="lazy"></button>`).join("");
    thumbs.hidden = n < 2;
    $$(".lb-arrow", lb).forEach(a => a.hidden = n < 2);
    pushOverlay();
    lb.hidden = false; document.body.classList.add("lb-open");
    if (set.video) {
      lbImg.hidden = true; lbVid.hidden = false;
      lbVid.poster = `w/${set.id}/cover.jpg`; lbVid.src = set.video;
      $("#lbCount").textContent = "플래시 애니메이션 · 영상으로 변환해 수록";
    } else {
      lbVid.hidden = true; lbImg.hidden = false;
      show(start);
    }
    $(".lb-close").focus();
  }
  function show(i) {
    const n = cur.n.length; if (!n) return;
    idx = (i + n) % n;
    lbImg.onload = () => {
      stage.classList.toggle("tall", lbImg.naturalHeight / lbImg.naturalWidth > 2.2);
      stage.scrollTop = 0;
    };
    lbImg.src = `w/${cur.id}/${cur.n[idx]}.jpg`;
    lbImg.alt = `${cur.title} ${idx + 1}`;
    $("#lbCount").textContent = `${idx + 1} / ${n}`;
    $$("button", thumbs).forEach((b, j) => b.classList.toggle("on", j === idx));
    const on = thumbs.children[idx]; if (on) hScroll(thumbs, on);
    if (idx + 1 < n) new Image().src = `w/${cur.id}/${cur.n[idx + 1]}.jpg`;
  }
  function close(fromPop) {
    if (lb.hidden) return;
    lb.hidden = true; document.body.classList.remove("lb-open");
    lbImg.removeAttribute("src"); lbVid.pause(); lbVid.removeAttribute("src"); lbVid.load();
    if (lastFocus) lastFocus.focus({ preventScroll: true });
    popOverlay(fromPop === true);
  }
  lb.addEventListener("click", e => {
    if (e.target.closest("[data-close]")) return close();
    if (e.target.closest(".lb-arrow.prev")) return show(idx - 1);
    if (e.target.closest(".lb-arrow.next")) return show(idx + 1);
    const t = e.target.closest(".lb-thumbs button"); if (t) show(+t.dataset.i);
  });
  let sx = null;
  stage.addEventListener("touchstart", e => { sx = e.touches[0].clientX; }, { passive: true });
  stage.addEventListener("touchend", e => {
    if (sx === null || !lbVid.hidden) return; const dx = e.changedTouches[0].clientX - sx; sx = null;
    if (Math.abs(dx) > 50) show(idx + (dx < 0 ? 1 : -1));
  });

  /* ---------------- keyboard ---------------- */
  addEventListener("keydown", e => {
    if (!lb.hidden) {
      if (e.key === "Escape") close();
      else if (lbVid.hidden && e.key === "ArrowLeft") show(idx - 1);
      else if (lbVid.hidden && e.key === "ArrowRight") show(idx + 1);
      return;
    }
    if (!fs.hidden) {
      if (e.key === "Escape") closeFS();
      else if (fsReturn && e.key === "ArrowLeft") stepBook(-1);
      else if (fsReturn && e.key === "ArrowRight") stepBook(1);
      return;
    }
    // book tab: arrows turn pages when book is on screen and focus isn't in a form control
    const bookPanel = $('.now-panel[data-panel="book"]');
    if (!bookPanel.hidden && (e.key === "ArrowLeft" || e.key === "ArrowRight") && !/INPUT|TEXTAREA|VIDEO/.test(document.activeElement.tagName) && !document.activeElement.closest(".now-tabs")) {
      const r = bookPanel.getBoundingClientRect();
      if (r.bottom > 80 && r.top < innerHeight) { e.preventDefault(); stepBook(e.key === "ArrowRight" ? 1 : -1); }
    }
  });
})();
