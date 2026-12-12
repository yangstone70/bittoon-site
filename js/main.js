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

  /* ---------------- helpers for a work item ---------------- */
  // kinds: (none) = image set in w/<id>/, "book" = 28-page booklet, "toon" = vertical webtoon, "mvideo" = video file
  const coverOf = w => w.cover || `w/${w.id}/cover.jpg`;
  const countOf = w => w.tag || (w.video ? "영상" : `${w.n.length}장`);
  const isSp = w => !!w.kind;
  const metaOf = w => [w.year, w.client].filter(Boolean).join(" · ");

  function openWork(w, prefix) {
    const meta = (prefix ? prefix + " · " : "") + metaOf(w);
    if (w.kind === "toon") return openToon(w, meta);
    if (w.kind === "book") {
      const N = w.pages || D.feature.book, dir = w.dir || "feature/book";
      return openLB({
        title: w.title, meta, desc: w.desc,
        imgs: Array.from({ length: N }, (_, i) => `${dir}/${pad2(i + 1)}.jpg`),
        thumbs: Array.from({ length: N }, (_, i) => `${dir}/t${pad2(i + 1)}.jpg`),
        pdf: w.pdf, label: "쪽"
      }, (w.start || 1) - 1);
    }
    if (w.kind === "mvideo") return openLB({ title: w.title, meta, desc: w.desc, video: w.video, poster: coverOf(w), imgs: [], vlabel: "영상 · 3분 13초" }, 0);
    return openLB({
      title: w.title, meta, desc: w.desc || (w.full ? "작품 전문을 수록했습니다." : ""),
      // an entry may point into another folder ("bittoon-027/001") when several units were merged
      imgs: w.n.map(f => f.includes("/") ? `w/${f}.jpg` : `w/${w.id}/${f}.jpg`),
      thumbs: w.n.map(f => f.includes("/") ? `w/${f.replace("/", "/t")}.jpg` : `w/${w.id}/t${f}.jpg`),
      video: w.video, poster: w.video ? coverOf(w) : "", vlabel: "플래시 애니메이션 · 영상으로 변환해 수록"
    }, 0);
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

  /* ---------------- webtoon reader (fullscreen overlay) ---------------- */
  const fs = $("#fs"), fsBody = $("#fsBody");
  let fsFocus = null;
  function openToon(w, meta) {
    fsFocus = document.activeElement;
    pushOverlay();
    $("#fsTitle").textContent = w.title;
    fsBody.innerHTML = `<div class="toon-col"${w.colw ? ` style="width:min(${w.colw}px,100%)"` : ""}>${D.feature[w.toon].map(([f, wd, ht], i) =>
      `<img src="feature/${w.toon}/${f}" width="${wd}" height="${ht}" alt="${i === 0 ? esc(w.title) + " 본문 시작" : ""}" loading="${i < 3 ? "eager" : "lazy"}" decoding="async">`).join("")}</div><p class="toon-end">— 끝 —</p>`;
    fs.hidden = false; document.body.classList.add("lb-open");
    fsBody.scrollTop = 0;
    $(".fs-close").focus();
  }
  function closeFS(fromPop) {
    if (fs.hidden) return;
    fs.hidden = true; fsBody.innerHTML = ""; document.body.classList.remove("lb-open");
    if (fsFocus) fsFocus.focus({ preventScroll: true });
    popOverlay(fromPop === true);
  }
  $(".fs-close").addEventListener("click", () => closeFS());

  /* ---------------- intro art ---------------- */
  const heroIds = ["bittoon-011", "bittoon-034", "bittoon-013", "bittoon-032", "bittoon-009"];
  $("#introArt").innerHTML = heroIds.map(id => `<img src="w/${id}/cover.jpg" alt="" loading="lazy">`).join("");
  const units = D.works.length + D.artists.reduce((s, a) => s + a.works.length, 0) + 1;
  $("#statUnits").textContent = units;

  /* ---------------- works ---------------- */
  const grid = $("#workGrid");
  grid.innerHTML = D.works.map((w, i) => `<button class="work" data-cat="${w.cat}" data-i="${i}" aria-label="${esc(w.title)} 자세히 보기">
      <div class="work-img">
        <img src="${coverOf(w)}" alt="${esc(w.title)}" loading="lazy">
        ${w.video ? '<span class="play"></span>' : ""}
        <span class="work-badge">${catLabel(w.cat)}</span>
        <span class="work-count${isSp(w) ? " sp" : ""}">${esc(countOf(w))}</span>
      </div>
      <div class="work-body">
        <p class="work-meta">${esc(metaOf(w))}</p>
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
    openWork(D.works[+w.dataset.i]);
  });

  /* ---------------- process ---------------- */
  const P = D.process;
  $("#processTrack").innerHTML = P.n.map((f, i) => `<button data-i="${i}" aria-label="작업 과정 보드 ${i + 1}"><img src="w/${P.id}/t${f}.jpg" alt="작업 과정 보드 ${i + 1}" loading="lazy"></button>`).join("");
  $("#processTrack").addEventListener("click", e => {
    const b = e.target.closest("button"); if (!b) return;
    openLB({
      title: "작업 과정 보드", meta: "캐릭터 콘셉트 → 콘티·펜터치 → 컬러 콘셉트",
      desc: "대표 프로젝트별로 캐릭터 설정, 작업 흐름, 색채 콘셉트를 한 장에 정리한 보드입니다.",
      imgs: P.n.map(f => `w/${P.id}/${f}.jpg`), thumbs: P.n.map(f => `w/${P.id}/t${f}.jpg`)
    }, +b.dataset.i);
  });

  /* ---------------- artists ---------------- */
  const KEY = ["yoo", "seong", "onsae"];
  $("#artistJump").innerHTML = D.artists.map(a => `<a href="#artist-${a.slug}">${esc(a.name)}</a>`).join("");
  $("#artistList").innerHTML = D.artists.map((a, ai) => `
    <article class="artist${KEY.includes(a.slug) ? " key" : ""}" id="artist-${a.slug}">
      <div>
        <h3>${esc(a.name)}${a.pen ? `<span class="pen">${esc(a.pen)}</span>` : ""}</h3>
        <div class="tags"><span class="field">${esc(a.field)}</span>${a.kgg ? '<span class="kgg">카툰K-공감 시안 참여</span>' : ""}</div>
        <p class="count">포트폴리오 ${a.works.length}건</p>
        <p class="bio">${esc(a.bio)}</p>
        <ul>${a.credits.map(c => `<li>${esc(c)}</li>`).join("")}</ul>
      </div>
      <div class="a-works" data-a="${ai}">
        ${a.works.map((w, j) => `<button class="a-work" data-j="${j}" aria-label="${esc(w.title)} 보기">
          <span class="im"><img src="${coverOf(w)}" alt="${esc(w.title)}" loading="lazy"><span class="n${isSp(w) ? " sp" : ""}">${esc(countOf(w))}</span></span>
          <span class="m">${esc(metaOf(w))}</span>
          <span class="t">${esc(w.title)}</span></button>`).join("")}
      </div>
    </article>`).join("");
  $("#artistList").addEventListener("click", e => {
    const b = e.target.closest(".a-work"); if (!b) return;
    const a = D.artists[+b.closest(".a-works").dataset.a];
    openWork(a.works[+b.dataset.j], a.name);
  });

  /* ---------------- lightbox ---------------- */
  const lb = $("#lb"), lbImg = $("#lbImg"), lbVid = $("#lbVid"), stage = $(".lb-stage"), thumbs = $("#lbThumbs"), links = $("#lbLinks");
  let cur = null, idx = 0, lastFocus = null;
  function openLB(set, start) {
    cur = set; lastFocus = document.activeElement;
    $("#lbTitle").textContent = set.title;
    $("#lbMeta").textContent = set.meta || "";
    $("#lbDesc").textContent = set.desc || "";
    const n = set.imgs.length;
    const showThumbs = !set.video && n > 1;
    thumbs.innerHTML = showThumbs ? (set.thumbs || set.imgs).map((src, i) => `<button data-i="${i}" aria-label="${i + 1}번째"><img src="${src}" alt="" loading="lazy"></button>`).join("") : "";
    thumbs.hidden = !showThumbs;
    $$(".lb-arrow", lb).forEach(a => a.hidden = !showThumbs);
    if (set.pdf) {
      links.innerHTML = `<a href="${set.pdf}" target="_blank" rel="noopener">PDF 원본 열기</a><a href="${set.pdf}" download>PDF 내려받기</a>`;
      links.hidden = false;
    } else { links.innerHTML = ""; links.hidden = true; }
    pushOverlay();
    lb.hidden = false; document.body.classList.add("lb-open");
    if (set.video) {
      lbImg.hidden = true; lbVid.hidden = false;
      lbVid.poster = set.poster || ""; lbVid.src = set.video;
      $("#lbCount").textContent = set.vlabel || "영상";
    } else {
      lbVid.hidden = true; lbImg.hidden = false;
      show(start || 0);
    }
    $(".lb-close").focus();
  }
  function show(i) {
    const n = cur.imgs.length; if (!n) return;
    idx = (i + n) % n;
    lbImg.onload = () => {
      stage.classList.toggle("tall", lbImg.naturalHeight / lbImg.naturalWidth > 2.2);
      stage.scrollTop = 0;
    };
    lbImg.src = cur.imgs[idx];
    lbImg.alt = `${cur.title} ${idx + 1}`;
    $("#lbCount").textContent = cur.label ? `${idx + 1} / ${n}${cur.label}` : `${idx + 1} / ${n}`;
    $$("button", thumbs).forEach((b, j) => b.classList.toggle("on", j === idx));
    const on = thumbs.children[idx]; if (on) hScroll(thumbs, on);
    if (idx + 1 < n) new Image().src = cur.imgs[idx + 1];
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
    if (!fs.hidden && e.key === "Escape") closeFS();
  });
})();
