(function () {
  const D = window.BITTOON;
  const $ = (s, el = document) => el.querySelector(s);
  const full = f => `img/full/${f}`;
  const thumb = f => `img/thumb/${f}`;
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const catLabel = id => (D.categories.find(c => c.id === id) || {}).label || "";

  /* ---------- nav ---------- */
  const nav = $(".nav");
  addEventListener("scroll", () => nav.classList.toggle("scrolled", scrollY > 10), { passive: true });
  $(".nav-toggle").addEventListener("click", e => {
    const open = nav.classList.toggle("open");
    e.currentTarget.setAttribute("aria-expanded", open);
  });
  nav.querySelectorAll(".nav-links a").forEach(a => a.addEventListener("click", () => nav.classList.remove("open")));
  $("#yr").textContent = new Date().getFullYear();

  /* ---------- works ---------- */
  const grid = $("#workGrid");
  grid.innerHTML = D.projects.map((p, i) => {
    const isCover = p.cover.startsWith("cover/");
    return `<button class="work" data-cat="${p.cat}" data-i="${i}" aria-label="${esc(p.title)} 자세히 보기">
      <div class="work-img${isCover ? " is-cover" : ""}">
        <img src="img/${p.cover}" alt="${esc(p.title)}" loading="lazy">
        <span class="work-badge">${catLabel(p.cat)}</span>
        <span class="work-count">${p.images.length}장</span>
      </div>
      <div class="work-body">
        <p class="work-meta">${esc(p.year)} · ${esc(p.client)}</p>
        <p class="work-title">${esc(p.title)}</p>
      </div>
    </button>`;
  }).join("");

  const filters = $(".filters");
  filters.innerHTML = D.categories.map(c => {
    const n = c.id === "all" ? D.projects.length : D.projects.filter(p => p.cat === c.id).length;
    return `<button role="tab" data-cat="${c.id}" aria-selected="${c.id === "all"}">${c.label}<span class="cnt">${n}</span></button>`;
  }).join("");
  filters.addEventListener("click", e => {
    const b = e.target.closest("button"); if (!b) return;
    filters.querySelectorAll("button").forEach(x => x.setAttribute("aria-selected", x === b));
    const cat = b.dataset.cat;
    grid.querySelectorAll(".work").forEach(w => w.classList.toggle("hide", cat !== "all" && w.dataset.cat !== cat));
  });
  grid.addEventListener("click", e => {
    const w = e.target.closest(".work"); if (!w) return;
    const p = D.projects[+w.dataset.i];
    openLB({ title: p.title, meta: `${p.year} · ${p.client}`, desc: p.desc, images: p.images }, 0);
  });

  /* ---------- process ---------- */
  const track = $("#processTrack");
  track.innerHTML = D.process.map((f, i) => `<button data-i="${i}" aria-label="작업 과정 보드 ${i + 1}"><img src="${thumb(f)}" alt="작업 과정 보드 ${i + 1}" loading="lazy"></button>`).join("");
  track.addEventListener("click", e => {
    const b = e.target.closest("button"); if (!b) return;
    openLB({ title: "작업 과정 보드", meta: "캐릭터 콘셉트 → 작업 흐름 → 컬러 콘셉트", desc: "대표 프로젝트별로 캐릭터 설정, 콘티·펜터치 과정, 색채 콘셉트를 한 장에 정리한 보드입니다.", images: D.process }, +b.dataset.i);
  });

  /* ---------- artists ---------- */
  const al = $("#artistList");
  al.innerHTML = D.artists.map((a, i) => `
    <article class="artist">
      <div>
        <h3>${esc(a.name)}${a.pen ? `<span class="pen">${esc(a.pen)}</span>` : ""}</h3>
        <span class="field">${esc(a.field)}</span>
        <p class="bio">${esc(a.bio)}</p>
        <ul>${a.credits.map(c => `<li>${esc(c)}</li>`).join("")}</ul>
      </div>
      <div class="artist-gallery" data-a="${i}">
        ${a.images.slice(0, 7).map((f, j) => `<button data-j="${j}" aria-label="${esc(a.name)} 작품 ${j + 1}"><img src="${thumb(f)}" alt="${esc(a.name)} 작품 ${j + 1}" loading="lazy"></button>`).join("")}
      </div>
    </article>`).join("");
  al.addEventListener("click", e => {
    const b = e.target.closest(".artist-gallery button"); if (!b) return;
    const a = D.artists[+b.closest(".artist-gallery").dataset.a];
    openLB({ title: a.name, meta: `협력 작가 · ${a.field}`, desc: a.bio, images: a.images }, +b.dataset.j);
  });

  /* ---------- videos ---------- */
  if (D.videos && D.videos.length) {
    $("#videos").hidden = false;
    $("#videoGrid").innerHTML = D.videos.map(v => `<figure>
      <iframe src="https://www.youtube-nocookie.com/embed/${encodeURIComponent(v.id)}" title="${esc(v.title || "")}" loading="lazy" allow="accelerometer; encrypted-media; gyroscope; picture-in-picture" allowfullscreen></iframe>
      ${v.title ? `<figcaption>${esc(v.title)}</figcaption>` : ""}</figure>`).join("");
  }

  /* ---------- lightbox ---------- */
  const lb = $("#lb"), lbImg = $("#lbImg"), stage = $(".lb-stage"), thumbs = $("#lbThumbs");
  let cur = null, idx = 0, lastFocus = null;

  function openLB(set, start) {
    cur = set; lastFocus = document.activeElement;
    $("#lbTitle").textContent = set.title;
    $("#lbMeta").textContent = set.meta;
    $("#lbDesc").textContent = set.desc;
    thumbs.innerHTML = set.images.map((f, i) => `<button data-i="${i}" aria-label="${i + 1}번째 그림"><img src="${thumb(f)}" alt=""></button>`).join("");
    thumbs.hidden = set.images.length < 2;
    lb.querySelectorAll(".lb-arrow").forEach(a => a.hidden = set.images.length < 2);
    lb.hidden = false; document.body.classList.add("lb-open");
    show(start);
    $(".lb-close").focus();
  }
  function show(i) {
    const n = cur.images.length; idx = (i + n) % n;
    const f = cur.images[idx];
    lbImg.onload = () => {
      stage.classList.toggle("tall", lbImg.naturalHeight / lbImg.naturalWidth > 2.2);
      stage.scrollTop = 0;
    };
    lbImg.src = full(f);
    lbImg.alt = `${cur.title} ${idx + 1}`;
    $("#lbCount").textContent = `${idx + 1} / ${n}`;
    thumbs.querySelectorAll("button").forEach((b, j) => b.classList.toggle("on", j === idx));
    const on = thumbs.children[idx]; if (on) on.scrollIntoView({ block: "nearest", inline: "center" });
  }
  function close() {
    lb.hidden = true; document.body.classList.remove("lb-open"); lbImg.src = "";
    if (lastFocus) lastFocus.focus();
  }
  lb.addEventListener("click", e => {
    if (e.target.closest("[data-close]")) return close();
    if (e.target.closest(".prev")) return show(idx - 1);
    if (e.target.closest(".next")) return show(idx + 1);
    const t = e.target.closest(".lb-thumbs button"); if (t) show(+t.dataset.i);
  });
  addEventListener("keydown", e => {
    if (lb.hidden) return;
    if (e.key === "Escape") close();
    else if (e.key === "ArrowLeft") show(idx - 1);
    else if (e.key === "ArrowRight") show(idx + 1);
  });
  let sx = null;
  stage.addEventListener("touchstart", e => { sx = e.touches[0].clientX; }, { passive: true });
  stage.addEventListener("touchend", e => {
    if (sx === null) return; const dx = e.changedTouches[0].clientX - sx; sx = null;
    if (Math.abs(dx) > 50) show(idx + (dx < 0 ? 1 : -1));
  });
})();
