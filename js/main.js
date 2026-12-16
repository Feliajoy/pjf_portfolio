(function(){
  "use strict";
  var reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  var toast = document.getElementById("toast"), toastTimer = null;
  function showToast(msg){
    toast.textContent = msg;
    toast.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function(){ toast.classList.remove("show"); }, 3200);
  }

  var copyBtn = document.getElementById("copyEmail");
  if (copyBtn) {
    copyBtn.addEventListener("click", function(){
      var email = "pearljoyfelia703@gmail.com";
      function done(){ showToast("Email copied: " + email); }
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(email).then(done, function(){ showToast(email); });
      } else {
        var ta = document.createElement("textarea");
        ta.value = email; ta.style.position = "fixed"; ta.style.opacity = "0";
        document.body.appendChild(ta); ta.select();
        try { document.execCommand("copy"); done(); }
        catch (e) { showToast(email); }
        document.body.removeChild(ta);
      }
    });
  }

  var revealEls = document.querySelectorAll(".reveal");
  if (reduced || !("IntersectionObserver" in window)) {
    revealEls.forEach(function(el){ el.classList.add("in"); });
  } else {
    var io = new IntersectionObserver(function(entries){
      entries.forEach(function(en){
        if (en.isIntersecting) { en.target.classList.add("in"); io.unobserve(en.target); }
      });
    }, { threshold: 0.1, rootMargin: "0px 0px -6% 0px" });
    revealEls.forEach(function(el){ io.observe(el); });
  }

  var navLinks = document.querySelectorAll("nav.main a");
  var sections = ["about","skills","projects","experience","contact"]
    .map(function(id){ return document.getElementById(id); }).filter(Boolean);
  if ("IntersectionObserver" in window) {
    var so = new IntersectionObserver(function(entries){
      entries.forEach(function(en){
        if (en.isIntersecting) {
          navLinks.forEach(function(a){
            a.classList.toggle("active", a.getAttribute("href") === "#" + en.target.id);
          });
        }
      });
    }, { rootMargin: "-30% 0px -55% 0px" });
    sections.forEach(function(s){ so.observe(s); });
  }

  var fab = document.getElementById("chatFab"),
      panel = document.getElementById("chatPanel"),
      body = document.getElementById("chatBody"),
      closeBtn = document.getElementById("chatClose");
  var answers = {
    services: ["What can Pearl do?",
      "Software QA (manual testing, bug tracking in Jira/Trello/Berry), technical documentation and SOPs, IT support, records and data systems, and front-end web development with HTML, CSS, JavaScript, and Tailwind. She also designs in Canva and Figma."],
    tools: ["Tools she uses",
      "Jira, Trello, Notion, Figma, Git/GitHub/GitLab, Postman, Google Workspace, Microsoft Office, Canva, and Slack. For building: HTML, CSS, JavaScript, Tailwind, PHP, Python, MySQL, and SQLite."],
    availability: ["Availability",
      "Pearl is based in Odiongan, Romblon, Philippines (PHT, UTC+8) and is open to IT Support, Software QA, technical documentation, and junior web development opportunities, plus freelance projects. Email pearljoyfelia703@gmail.com to talk details, or connect with her on LinkedIn — the link is in the Contact section."],
    education: ["Education",
      "BS in Information Technology, Romblon State University – Main Campus, graduated June 2026. Certifications include Cisco IT Customer Support Basics and Data Privacy (RA 10173) & Cybersecurity Awareness (both 2026)."],
    projects: ["Her projects",
      "VRS-RSU Vehicle Registration System (QA/documentation, 4.97/5 ISO/IEC 9126 evaluation), the Tindahan App for her sari-sari store, a tables/tents/chairs rental booking system, invoice makers, a habit tracker, and this portfolio website. Scroll to the Projects section for the full list!"]
  };
  function addBubble(text, who){
    var d = document.createElement("div");
    d.className = "bubble " + who;
    d.textContent = text;
    body.appendChild(d);
    body.scrollTop = body.scrollHeight;
  }
  function setChat(open){
    panel.classList.toggle("open", open);
    fab.setAttribute("aria-expanded", String(open));
  }
  fab.addEventListener("click", function(){ setChat(!panel.classList.contains("open")); });
  closeBtn.addEventListener("click", function(){ setChat(false); fab.focus(); });
  document.addEventListener("keydown", function(ev){
    if (ev.key === "Escape" && panel.classList.contains("open")) { setChat(false); fab.focus(); }
  });
  panel.querySelectorAll("[data-q]").forEach(function(btn){
    btn.addEventListener("click", function(){
      var a = answers[btn.getAttribute("data-q")];
      if (!a) return;
      addBubble(a[0], "you");
      setTimeout(function(){ addBubble(a[1], "meow"); }, reduced ? 0 : 350);
    });
  });
})();

/* Purple galaxy starfield, kept calm: fewer stars, gentle twinkle,
   an occasional faint shooting star. Static under reduced motion. */
(function(){
  "use strict";
  var canvas = document.getElementById("starfield");
  if (!canvas || !canvas.getContext) return;
  var ctx = canvas.getContext("2d");
  var reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var W = 0, H = 0, stars = [], shooting = null, nextShoot = 0, raf = null;
  var COLORS = ["#ffffff","#ffffff","#ffffff","#ede9fe","#ddd6fe","#c4b5fd","#f5d0fe"];

  function makeStars(){
    var count = Math.min(215, Math.max(85, Math.round((W * H) / 7200)));
    stars = [];
    for (var i = 0; i < count; i++) {
      var x, y;
      if (i % 5 < 2) {
        x = Math.random() * W;
        var bandY = H * (0.64 - 0.46 * (x / Math.max(W, 1)));
        var spread = ((Math.random() + Math.random() + Math.random()) / 3 - 0.5) * H * 0.34;
        y = bandY + spread;
        if (y < 0 || y > H) y = Math.random() * H;
      } else {
        x = Math.random() * W;
        y = Math.random() * H;
      }
      var roll = Math.random(), r;
      if (roll < 0.78) r = 0.5 + Math.random() * 0.4;
      else if (roll < 0.96) r = 0.95 + Math.random() * 0.4;
      else r = 1.5 + Math.random() * 0.55;
      stars.push({
        x: x, y: y, r: r,
        a: 0.38 + Math.random() * 0.55,
        color: COLORS[Math.floor(Math.random() * COLORS.length)],
        twinkle: Math.random() < 0.25,
        phase: Math.random() * Math.PI * 2,
        speed: 0.35 + Math.random() * 0.75
      });
    }
  }

  function drawStar(s, t){
    var alpha = s.a;
    if (s.twinkle && !reduced) {
      alpha *= 0.65 + 0.35 * Math.sin(s.phase + (t / 1000) * s.speed * Math.PI);
    }
    if (s.r >= 1.5) {
      var glow = ctx.createRadialGradient(s.x, s.y, 0, s.x, s.y, s.r * 5.5);
      glow.addColorStop(0, "rgba(196,181,253," + (0.26 * alpha) + ")");
      glow.addColorStop(1, "rgba(196,181,253,0)");
      ctx.globalAlpha = 1;
      ctx.fillStyle = glow;
      ctx.beginPath(); ctx.arc(s.x, s.y, s.r * 5.5, 0, Math.PI * 2); ctx.fill();
    }
    ctx.globalAlpha = alpha;
    ctx.fillStyle = s.color;
    ctx.beginPath(); ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2); ctx.fill();
    ctx.globalAlpha = 1;
  }

  function drawShooting(t){
    if (reduced) return;
    if (!shooting && t >= nextShoot) {
      shooting = {
        start: t, dur: 950,
        x: W * (0.35 + Math.random() * 0.55),
        y: H * (0.06 + Math.random() * 0.28),
        vx: -(430 + Math.random() * 260),
        vy: 190 + Math.random() * 130
      };
    }
    if (!shooting) return;
    var p = (t - shooting.start) / shooting.dur;
    if (p >= 1) {
      shooting = null;
      nextShoot = t + 10000 + Math.random() * 5000;
      return;
    }
    var secs = (t - shooting.start) / 1000;
    var hx = shooting.x + shooting.vx * secs;
    var hy = shooting.y + shooting.vy * secs;
    var tx = hx - shooting.vx * 0.16;
    var ty = hy - shooting.vy * 0.16;
    var fade = Math.sin(p * Math.PI) * 0.7;
    var grad = ctx.createLinearGradient(hx, hy, tx, ty);
    grad.addColorStop(0, "rgba(255,255,255," + fade + ")");
    grad.addColorStop(0.35, "rgba(196,181,253," + (fade * 0.55) + ")");
    grad.addColorStop(1, "rgba(196,181,253,0)");
    ctx.strokeStyle = grad;
    ctx.lineWidth = 1.6;
    ctx.lineCap = "round";
    ctx.beginPath(); ctx.moveTo(hx, hy); ctx.lineTo(tx, ty); ctx.stroke();
  }

  function draw(t){
    ctx.clearRect(0, 0, W, H);
    for (var i = 0; i < stars.length; i++) drawStar(stars[i], t);
    drawShooting(t);
  }
  function loop(t){
    draw(t);
    raf = window.requestAnimationFrame(loop);
  }
  function start(){
    if (reduced || raf !== null || document.hidden) return;
    raf = window.requestAnimationFrame(loop);
  }
  function stop(){
    if (raf !== null) { window.cancelAnimationFrame(raf); raf = null; }
  }
  function resize(){
    var dpr = Math.min(window.devicePixelRatio || 1, 1.5);
    W = window.innerWidth; H = window.innerHeight;
    canvas.width = Math.round(W * dpr);
    canvas.height = Math.round(H * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    makeStars();
    if (reduced) draw(0);
  }

  nextShoot = performance.now() + 7000 + Math.random() * 4000;
  resize();
  start();
  window.addEventListener("resize", resize);
  document.addEventListener("visibilitychange", function(){
    if (document.hidden) stop(); else start();
  });
})();

/* Resume viewer: open the resume inside the page instead of a new tab,
   because some in-app panels show a blank page for PDF links. */
(function(){
  "use strict";
  var modal = document.getElementById("resumeModal");
  if (!modal) return;
  var closeBtn = document.getElementById("resumeClose");
  var scroller = document.getElementById("resumeScroll");
  var lastFocus = null;

  function open(ev){
    if (ev) ev.preventDefault();
    lastFocus = document.activeElement;
    modal.classList.add("open");
    modal.setAttribute("aria-hidden", "false");
    document.body.classList.add("modal-open");
    if (scroller) scroller.scrollTop = 0;
    if (closeBtn) closeBtn.focus();
  }
  function close(){
    modal.classList.remove("open");
    modal.setAttribute("aria-hidden", "true");
    document.body.classList.remove("modal-open");
    if (lastFocus && lastFocus.focus) lastFocus.focus();
  }
  document.querySelectorAll("[data-resume-open]").forEach(function(el){
    el.addEventListener("click", open);
  });
  modal.querySelectorAll("[data-resume-close]").forEach(function(el){
    el.addEventListener("click", close);
  });
  if (closeBtn) closeBtn.addEventListener("click", close);
  document.addEventListener("keydown", function(ev){
    if (ev.key === "Escape" && modal.classList.contains("open")) close();
  });
})();
