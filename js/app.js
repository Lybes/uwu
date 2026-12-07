/* =====================================================================
   app.js — logika website. Biasanya TIDAK perlu diubah.
   Untuk mengganti isi, edit js/config.js.
   Daftar bagian: 1 Helper · 2 Render isi · 3 Hitung hari · 4 Surat
                  5 Kuis · 6 Hati melayang · 7 Bola foto · 8 Pembuka & musik
   ===================================================================== */
(function () {
  "use strict";

  /* ---------- 1. Helper ---------- */
  const C = CONFIG;
  const $ = (id) => document.getElementById(id);
  const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
  const multiline = (s) => esc(s).replace(/\n/g, "<br>");
  const reduceMotion = matchMedia("(prefers-reduced-motion:reduce)").matches;
  const names = C.couple.him + " & " + C.couple.her;
  const T = C.text;

  const heading = (t) => `<h2>${esc(t.title)}</h2><p class="sub">${esc(t.sub)}</p>`;

  /* ---------- 2. Render isi dari config ---------- */
  function renderPage() {
    document.title = C.hero.title + " · " + names;

    $("gate").innerHTML =
      `<small>${esc(C.gate.date)}</small><h1>${multiline(C.gate.title)}</h1>` +
      `<p>${esc(C.gate.note)}</p><button id="go">${esc(C.gate.button)}</button>`;

    $("hero").innerHTML =
      `<small>${esc(C.dates.range)}</small><h1>${esc(names)}</h1>` +
      `<div class="big" aria-label="${esc(C.hero.badge)}">${esc(C.hero.badge)}</div>` +
      `<h1>${esc(C.hero.title)}</h1>` +
      `<div class="arch"><img src="${C.hero.photo}" alt="${esc(C.hero.photoAlt)}"></div>` +
      `<div class="hint">${esc(C.hero.hint)}</div>`;

    $("counter").innerHTML =
      `<div>${heading(T.counter)}<div class="cd" role="timer">` +
      ["d:hari", "h:jam", "m:menit", "s:detik"].map((x) => {
        const [id, label] = x.split(":");
        return `<div><b id="${id}">0</b><span>${label}</span></div>`;
      }).join("") + `</div><p class="total" id="tot"></p></div>`;

    $("timeline").innerHTML = heading(T.timeline) + `<div class="tl">` +
      C.events.map((e) =>
        `<div class="ev"><time>${esc(e.date)}</time><h3>${esc(e.title)}</h3><p>${esc(e.text)}</p>` +
        (e.photo ? `<div class="ph"><img src="${e.photo}" alt="${esc(e.title)}"></div>` : "") +
        (e.todo ? `<span class="edit">${esc(T.todoLabel)}</span>` : "") + `</div>`
      ).join("") + `</div>`;

    $("globeSec").innerHTML = heading(T.globe) +
      `<div class="globe" id="globe"><div class="sphere" id="sphere"></div></div>`;

    const L = C.letter;
    $("letterSec").innerHTML = heading(T.letter) +
      `<button id="openLetter" aria-expanded="false" aria-controls="letter">${esc(T.letter.open)}</button>` +
      `<article class="letter" id="letter" hidden><p>${esc(L.to)}</p>` +
      L.paragraphs.map((p) => `<p>${esc(p)}</p>`).join("") +
      `<p class="sign">${multiline(L.sign)}</p></article>`;

    $("quizSec").innerHTML = heading(T.quiz) + `<div class="qbox" id="qbox"></div>`;
    $("footer").textContent = T.footer;
  }

  /* ---------- 3. Hitung hari ---------- */
  function startCounter() {
    const start = new Date(C.dates.start);
    const tick = () => {
      const sec = Math.floor(Math.max(0, Date.now() - start) / 1000);
      $("d").textContent = Math.floor(sec / 86400);
      $("h").textContent = Math.floor(sec / 3600) % 24;
      $("m").textContent = Math.floor(sec / 60) % 60;
      $("s").textContent = sec % 60;
      $("tot").textContent = "Setara dengan " + Math.floor(sec / 3600).toLocaleString("id-ID") + " jam bersamamu.";
    };
    tick();
    setInterval(tick, 1000);
  }

  /* ---------- 4. Surat ---------- */
  function setupLetter() {
    const btn = $("openLetter"), letter = $("letter");
    btn.onclick = () => {
      const opening = letter.hidden;
      letter.hidden = !opening;
      btn.textContent = opening ? T.letter.close : T.letter.open;
      btn.setAttribute("aria-expanded", opening);
      if (opening) burst(14);
    };
  }

  /* ---------- 5. Kuis ---------- */
  function setupQuiz() {
    const Q = C.quiz, box = $("qbox"), lab = Q.labels;
    let i = 0, score = 0;

    function show() {
      if (i >= Q.questions.length) return showResult();
      const q = Q.questions[i];
      box.innerHTML =
        `<div class="qmeta">${lab.question} ${i + 1} ${lab.of} ${Q.questions.length}</div><h3>${esc(q.q)}</h3>` +
        q.options.map((o, k) => `<button class="opt" data-k="${k}">${esc(o)}</button>`).join("") +
        `<div class="fb" id="fb" aria-live="polite"></div>`;
      box.querySelectorAll(".opt").forEach((b) => (b.onclick = () => pick(b, q)));
    }

    function pick(btn, q) {
      const all = box.querySelectorAll(".opt");
      all.forEach((b) => (b.disabled = true));
      all[q.answer].classList.add("ok");
      if (+btn.dataset.k === q.answer) {
        score++; $("fb").textContent = q.ok; burst(8);
      } else {
        btn.classList.add("no"); $("fb").textContent = Q.wrong;
      }
      const next = document.createElement("button");
      next.className = "next";
      next.textContent = i + 1 < Q.questions.length ? lab.next : lab.finish;
      next.onclick = () => { i++; show(); };
      box.appendChild(next);
      next.focus();
    }

    function showResult() {
      const msg = [...Q.results].reverse().find((r) => score >= r[0])[1];
      box.innerHTML =
        `<div class="res"><div class="big">${score}/${Q.questions.length}</div><h3>${esc(msg)}</h3>` +
        `<p class="sub" style="margin:10px auto 18px">${esc(Q.closing)}</p><button id="again">${lab.again}</button></div>`;
      $("again").onclick = () => { i = 0; score = 0; show(); };
      if (score >= Q.questions.length - 1) burst(26);
    }
    show();
  }

  /* ---------- 6. Hati melayang ---------- */
  const heartLayer = $("hearts");
  function heart() {
    if (reduceMotion) return;
    const s = document.createElement("span");
    s.textContent = "♥";
    s.style.left = Math.random() * 100 + "%";
    s.style.fontSize = 10 + Math.random() * 18 + "px";
    s.style.animationDuration = 6 + Math.random() * 6 + "s";
    heartLayer.appendChild(s);
    setTimeout(() => s.remove(), 12500);
  }
  function burst(n) { for (let k = 0; k < n; k++) setTimeout(heart, k * 90); }

  /* ---------- 7. Bola foto + tampilan besar ---------- */
  function setupGlobe() {
    const sphere = $("sphere"), photos = C.photos, N = photos.length;
    const goldenAngle = Math.PI * (3 - Math.sqrt(5));
    let angle = 0, velocity = 0, dragging = false, lastX = 0, moved = 0, paused = false, current = 0;

    photos.forEach((src, i) => {
      const y = 1 - (2 * (i + 0.5)) / N;                 // sebar rata di bola (spiral Fibonacci)
      const card = document.createElement("button");
      card.className = "gc";
      card.setAttribute("aria-label", "Lihat foto " + (i + 1));
      card.style.setProperty("--l", (Math.asin(y) * 180) / Math.PI + "deg");
      card.style.setProperty("--t", ((i * goldenAngle * 180) / Math.PI) % 360 + "deg");
      const img = new Image();
      img.alt = ""; img.draggable = false;
      img.onload = () => card.classList.toggle("ls", img.naturalWidth > img.naturalHeight);
      img.src = src;
      card.appendChild(img);
      card.onclick = () => { if (moved < 6) openPhoto(i); };   // geser ≠ klik
      sphere.appendChild(card);
    });

    $("globe").addEventListener("pointerdown", (e) => { dragging = true; lastX = e.clientX; moved = 0; velocity = 0; });
    addEventListener("pointermove", (e) => {
      if (!dragging) return;
      const dx = e.clientX - lastX;
      lastX = e.clientX; moved += Math.abs(dx); angle += dx * 0.4; velocity = dx * 0.4;
    });
    ["pointerup", "pointercancel"].forEach((ev) => addEventListener(ev, () => (dragging = false)));

    (function spin() {
      if (!dragging && !paused) {
        angle += velocity; velocity *= 0.94;
        if (!reduceMotion) angle += C.globe.speed;
      }
      sphere.style.transform = `rotateX(${C.globe.tilt}deg) rotateY(${angle}deg)`;
      requestAnimationFrame(spin);
    })();

    // Tampilan foto besar
    const lb = $("lb");
    function openPhoto(i) {
      current = (i + N) % N;
      $("lbi").src = photos[current];
      $("cnt").textContent = current + 1 + " / " + N;
      lb.hidden = false; paused = true; $("lbx").focus();
    }
    const closePhoto = () => { lb.hidden = true; paused = false; };
    $("lbx").onclick = closePhoto;
    $("lbp").onclick = () => openPhoto(current - 1);
    $("lbn").onclick = () => openPhoto(current + 1);
    lb.addEventListener("click", (e) => { if (e.target === lb) closePhoto(); });
    addEventListener("keydown", (e) => {
      if (lb.hidden) return;
      if (e.key === "Escape") closePhoto();
      if (e.key === "ArrowLeft") openPhoto(current - 1);
      if (e.key === "ArrowRight") openPhoto(current + 1);
    });
  }

  /* ---------- 8. Layar pembuka & musik ---------- */
  function setupGateAndMusic() {
    const bgm = $("bgm"), mus = $("mus"), file = C.music.file;
    if (file) bgm.src = file;
    $("go").onclick = () => {
      $("gate").remove();
      document.body.classList.remove("lock");
      burst(22);
      if (file) { bgm.play().catch(() => {}); mus.hidden = false; }   // musik baru boleh bunyi setelah disentuh
    };
    mus.onclick = () => {
      const playing = !bgm.paused;
      playing ? bgm.pause() : bgm.play();
      mus.classList.toggle("off", playing);
      mus.setAttribute("aria-label", playing ? "Putar musik" : "Jeda musik");
    };
  }

  /* ---------- Mulai ---------- */
  renderPage();
  startCounter();
  setupLetter();
  setupQuiz();
  setupGlobe();
  setupGateAndMusic();
  setInterval(heart, 1400);
  burst(10);
})();
