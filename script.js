/* =========================================================
   HAPPY FRIENDSHIP DAY — PREMIUM SCRIPT
   Organized into small, commented modules.
   ========================================================= */

document.addEventListener("DOMContentLoaded", () => {

  /* ---------------------------------------------------------
     0. ELEMENT REFERENCES
  --------------------------------------------------------- */
  const landingScreen   = document.getElementById("landingScreen");
  const surpriseScreen  = document.getElementById("surpriseScreen");
  const landingCard     = landingScreen.querySelector(".card");
  const surpriseCard    = surpriseScreen.querySelector(".card");

  const nameInput       = document.getElementById("nameInput");
  const inputGroup      = document.getElementById("inputGroup");
  const openBtn         = document.getElementById("openSurpriseBtn");

  const typingText      = document.getElementById("typingText");
  const typingCursor    = document.getElementById("typingCursor");
  const heartReveal     = document.getElementById("heartReveal");
  const readAgainBtn    = document.getElementById("readAgainBtn");
  const wishBtn         = document.getElementById("wishBtn");
  const musicToggle     = document.getElementById("musicToggle");

  const heartsLayer     = document.getElementById("floatingHearts");
  const circlesLayer    = document.getElementById("floatingGlassCircles");
  const confettiLayer   = document.getElementById("confettiLayer");
  const cursorLayer     = document.getElementById("cursorParticles");
  const starCanvas      = document.getElementById("starCanvas");

  let currentName = "";

  /* ---------------------------------------------------------
     1. THE MESSAGE
     {name} is swapped for the visitor's entered name.
  --------------------------------------------------------- */
  const messageLines = [
    "Hello, {name} ❤️",
    "",
    "Out of billions of people...",
    "I'm lucky to have a friend like YOU.",
    "",
    "Some people become memories...",
    "But you became my happiness.",
    "",
    "Thank you for every laugh,",
    "every support,",
    "every crazy moment.",
    "",
    "You are my favorite notification.",
    "My emergency call.",
    "My secret keeper.",
    "My forever Bestie.",
    "",
    "Happy Friendship Day ❤️",
    "No matter what happens...",
    "I'll always stand beside you."
  ];

  /* ---------------------------------------------------------
     2. FLOATING HEARTS (ambient background)
  --------------------------------------------------------- */
  const HEART_GLYPHS = ["❤️", "💗", "💕", "💖"];

  function spawnHeart() {
    const heart = document.createElement("span");
    heart.className = "heart-particle";
    heart.textContent = HEART_GLYPHS[Math.floor(Math.random() * HEART_GLYPHS.length)];

    const left = Math.random() * 100;
    const duration = 9 + Math.random() * 8;
    const size = 14 + Math.random() * 18;

    heart.style.left = `${left}vw`;
    heart.style.fontSize = `${size}px`;
    heart.style.animationDuration = `${duration}s`;

    heartsLayer.appendChild(heart);
    setTimeout(() => heart.remove(), duration * 1000 + 200);
  }

  // Gentle continuous drift of hearts
  setInterval(spawnHeart, 900);
  for (let i = 0; i < 6; i++) setTimeout(spawnHeart, i * 300);

  /* ---------------------------------------------------------
     3. FLOATING GLASS CIRCLES
  --------------------------------------------------------- */
  function spawnGlassCircle() {
    const circle = document.createElement("div");
    circle.className = "glass-circle";

    const size = 40 + Math.random() * 90;
    const left = Math.random() * 100;
    const duration = 16 + Math.random() * 14;

    circle.style.width = `${size}px`;
    circle.style.height = `${size}px`;
    circle.style.left = `${left}vw`;
    circle.style.animationDuration = `${duration}s`;

    circlesLayer.appendChild(circle);
    setTimeout(() => circle.remove(), duration * 1000 + 200);
  }

  setInterval(spawnGlassCircle, 2200);
  for (let i = 0; i < 5; i++) setTimeout(spawnGlassCircle, i * 500);

  /* ---------------------------------------------------------
     4. TWINKLING STARS (canvas, subtle — active on surprise screen)
  --------------------------------------------------------- */
  const ctx = starCanvas.getContext("2d");
  let stars = [];

  function resizeCanvas() {
    starCanvas.width = window.innerWidth;
    starCanvas.height = window.innerHeight;
  }

  function initStars() {
    resizeCanvas();
    const count = Math.floor((window.innerWidth * window.innerHeight) / 9000);
    stars = Array.from({ length: count }, () => ({
      x: Math.random() * starCanvas.width,
      y: Math.random() * starCanvas.height,
      r: Math.random() * 1.6 + 0.4,
      phase: Math.random() * Math.PI * 2,
      speed: 0.01 + Math.random() * 0.02
    }));
  }

  function drawStars(time) {
    ctx.clearRect(0, 0, starCanvas.width, starCanvas.height);
    stars.forEach((s) => {
      const twinkle = 0.5 + 0.5 * Math.sin(time * s.speed + s.phase);
      ctx.beginPath();
      ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(255, 255, 255, ${0.25 + twinkle * 0.65})`;
      ctx.shadowColor = "rgba(255, 217, 142, 0.9)";
      ctx.shadowBlur = 4;
      ctx.fill();
    });
    requestAnimationFrame(drawStars);
  }

  window.addEventListener("resize", initStars);
  initStars();
  requestAnimationFrame(drawStars);

  /* ---------------------------------------------------------
     5. CURSOR SPARKLE PARTICLES
  --------------------------------------------------------- */
  let lastSpark = 0;
  document.addEventListener("mousemove", (e) => {
    const now = Date.now();
    if (now - lastSpark < 60) return; // throttle
    lastSpark = now;

    const spark = document.createElement("div");
    spark.className = "cursor-spark";
    spark.style.left = `${e.clientX - 3}px`;
    spark.style.top = `${e.clientY - 3}px`;
    cursorLayer.appendChild(spark);
    setTimeout(() => spark.remove(), 900);
  });

  /* ---------------------------------------------------------
     6. CONFETTI BURST
  --------------------------------------------------------- */
  const CONFETTI_COLORS = ["#FFB6D9", "#B48CFF", "#8EC5FF", "#FFD98E", "#FFFFFF"];

  function launchConfetti(count = 60, durationRange = [3, 5]) {
    for (let i = 0; i < count; i++) {
      setTimeout(() => {
        const piece = document.createElement("div");
        piece.className = "confetti-piece";
        const size = 6 + Math.random() * 6;
        piece.style.left = `${Math.random() * 100}vw`;
        piece.style.width = `${size}px`;
        piece.style.height = `${size * 0.4}px`;
        piece.style.background = CONFETTI_COLORS[Math.floor(Math.random() * CONFETTI_COLORS.length)];
        piece.style.animationDuration = `${durationRange[0] + Math.random() * (durationRange[1] - durationRange[0])}s`;
        piece.style.opacity = String(0.8 + Math.random() * 0.2);
        confettiLayer.appendChild(piece);
        setTimeout(() => piece.remove(), 6000);
      }, Math.random() * 400);
    }
  }

  /* ---------------------------------------------------------
     7. HEART EXPLOSION ("Make a Wish")
  --------------------------------------------------------- */
  function explodeHearts(originEl, count = 140) {
    const rect = originEl.getBoundingClientRect();
    const originX = rect.left + rect.width / 2;
    const originY = rect.top + rect.height / 2;

    for (let i = 0; i < count; i++) {
      const heart = document.createElement("span");
      heart.textContent = HEART_GLYPHS[Math.floor(Math.random() * HEART_GLYPHS.length)];
      heart.style.position = "fixed";
      heart.style.left = `${originX}px`;
      heart.style.top = `${originY}px`;
      heart.style.fontSize = `${10 + Math.random() * 20}px`;
      heart.style.pointerEvents = "none";
      heart.style.zIndex = "80";
      heart.style.filter = "drop-shadow(0 0 6px rgba(255,143,199,0.8))";
      heart.style.willChange = "transform, opacity";

      const angle = Math.random() * Math.PI * 2;
      const distance = 120 + Math.random() * 320;
      const dx = Math.cos(angle) * distance;
      const dy = Math.sin(angle) * distance;
      const rotate = (Math.random() - 0.5) * 720;
      const duration = 900 + Math.random() * 900;

      document.body.appendChild(heart);

      heart.animate(
        [
          { transform: "translate(-50%, -50%) scale(0.6) rotate(0deg)", opacity: 1 },
          { transform: `translate(calc(-50% + ${dx}px), calc(-50% + ${dy}px)) scale(1.1) rotate(${rotate}deg)`, opacity: 0 }
        ],
        { duration, easing: "cubic-bezier(0.22, 1, 0.36, 1)", fill: "forwards" }
      );

      setTimeout(() => heart.remove(), duration + 100);
    }
  }

  /* ---------------------------------------------------------
     8. TYPING ANIMATION
  --------------------------------------------------------- */
  let typingTimeoutId = null;
  let typingRunId = 0; // guards against overlapping runs on "Read Again"

  function buildMessage(name) {
    const safeName = name && name.trim() ? name.trim() : "Friend";
    return messageLines.map((line) => line.replace("{name}", safeName));
  }

  function typeMessage(name) {
    const runId = ++typingRunId;
    clearTimeout(typingTimeoutId);

    typingText.textContent = "";
    typingCursor.classList.remove("done");
    heartReveal.classList.add("hidden");

    const lines = buildMessage(name);
    const fullText = lines.join("\n");

    let charIndex = 0;

    function typeChar() {
      if (runId !== typingRunId) return; // a newer run has started

      if (charIndex <= fullText.length) {
        typingText.textContent = fullText.slice(0, charIndex);
        charIndex++;

        // Vary speed slightly for a natural feel; pause a touch longer after punctuation
        const prevChar = fullText[charIndex - 2] || "";
        let delay = 32 + Math.random() * 28;
        if (".!?".includes(prevChar)) delay += 260;
        else if (",".includes(prevChar)) delay += 140;
        else if (prevChar === "\n") delay += 200;

        typingTimeoutId = setTimeout(typeChar, delay);
      } else {
        finishTyping(runId);
      }
    }

    typeChar();
  }

  function finishTyping(runId) {
    if (runId !== typingRunId) return;
    typingCursor.classList.add("done");

    setTimeout(() => {
      if (runId !== typingRunId) return;
      heartReveal.classList.remove("hidden");
      launchConfetti(40, [2.5, 4]);
    }, 400);
  }

  /* ---------------------------------------------------------
     9. SCREEN TRANSITION: LANDING → SURPRISE
  --------------------------------------------------------- */
  function openSurprise() {
    const value = nameInput.value.trim();

    if (!value) {
      inputGroup.classList.add("error");
      landingCard.classList.remove("shake");
      // Force reflow so the animation can restart if triggered again
      void landingCard.offsetWidth;
      landingCard.classList.add("shake");
      nameInput.focus();
      return;
    }

    inputGroup.classList.remove("error");
    currentName = value;

    // Fade out the landing screen
    landingScreen.classList.add("fading-out");

    setTimeout(() => {
      landingScreen.classList.add("hidden");
      landingScreen.classList.remove("fading-out");

      surpriseScreen.classList.remove("hidden");
      surpriseScreen.classList.add("fading-in");
      document.body.classList.add("surprise-active");

      launchConfetti(70, [3, 5.5]);
      typeMessage(currentName);
    }, 750);
  }

  openBtn.addEventListener("click", openSurprise);
  nameInput.addEventListener("keydown", (e) => {
    if (e.key === "Enter") openSurprise();
  });
  nameInput.addEventListener("input", () => {
    if (inputGroup.classList.contains("error") && nameInput.value.trim()) {
      inputGroup.classList.remove("error");
    }
  });
  landingCard.addEventListener("animationend", (e) => {
    if (e.animationName === "shake") landingCard.classList.remove("shake");
  });

  /* ---------------------------------------------------------
     10. READ AGAIN
  --------------------------------------------------------- */
  readAgainBtn.addEventListener("click", () => {
    typeMessage(currentName);
  });

  /* ---------------------------------------------------------
     11. MAKE A WISH
  --------------------------------------------------------- */
  wishBtn.addEventListener("click", () => {
    explodeHearts(surpriseCard, 150);

    surpriseCard.classList.remove("pulse-scale");
    void surpriseCard.offsetWidth;
    surpriseCard.classList.add("pulse-scale");

    document.body.style.setProperty("--wish-glow", "1");
    surpriseScreen.classList.add("wish-glowing");
    setTimeout(() => surpriseScreen.classList.remove("wish-glowing"), 1200);

    launchConfetti(50, [2.5, 4.5]);
  });

  /* ---------------------------------------------------------
     12. MUSIC ICON TOGGLE (visual only — decorative)
  --------------------------------------------------------- */
  musicToggle.addEventListener("click", () => {
    musicToggle.classList.toggle("playing");
  });

  /* ---------------------------------------------------------
     13. CREATOR CREDIT — subtle interaction
  --------------------------------------------------------- */
  const creatorCredit = document.getElementById("creatorCredit");
  creatorCredit.title = "© 2026 Created with ❤️ by Harsh_Budheliya_2308";

});
