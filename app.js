(function () {
  "use strict";

  const TARGET_CLICKS = 15;
  const ENCOURAGE_AT = 7;

  // ---------- 1. ASCII GIFT BOX (15 rows x 29 cols, pure keyboard chars) ----------
  const GW = 29;
  const GIFT_BASE = [
    "        ___       ___        ", // 0  bow top
    "      .'   '.   .'   '.      ", // 1  bow loops
    "      '._    \\_/    _.'      ", // 2  bow tie
    "         '--.[@].--'         ", // 3  bow knot
    "  +===========#===========+  ", // 4  lid top
    "  |:::::::====#====:::::::|  ", // 5  lid side
    "  +-----------#-----------+  ", // 6  lid brim
    "   |          #          |   ", // 7  body
    "   |          #          |   ", // 8  body
    "   |          #          |   ", // 9  body
    "   |##########+##########|   ", // 10 horizontal ribbon
    "   |          #          |   ", // 11 body
    "   |          #          |   ", // 12 body
    "   |          #          |   ", // 13 body
    "   +----------#----------+   "  // 14 base
  ];

  // Progressive ASCII cracks revealed from click 1 through click 14
  // Each entry replaces characters at [row, col, ch, glow]
  const GIFT_CRACKS = [
    // 1
    [[4, 8, "\\", false], [5, 8, "/", false]],
    // 2
    [[7, 9, "\\", false], [8, 10, "\\", false]],
    // 3
    [[4, 20, "/", false], [5, 19, "\\", false], [7, 19, "/", false]],
    // 4
    [[8, 9, "/", false], [9, 8, "\\", false], [6, 9, "v", false]],
    // 5
    [[8, 18, "\\", false], [9, 19, "/", false], [10, 19, "X", false]],
    // 6
    [[9, 10, "X", true], [10, 9, "%", false], [11, 8, "/", true]],
    // 7 (encouraging message!)
    [[11, 10, "\\", true], [12, 11, "\\", true], [10, 14, "*", true], [6, 14, ":", true]],
    // 8
    [[8, 14, ":", true], [9, 14, "!", true], [11, 18, "\\", true], [12, 17, "/", true]],
    // 9
    [[5, 6, "\\", true], [6, 6, "/", true], [11, 5, "~", false], [12, 6, "\\", true]],
    // 10
    [[5, 22, "/", true], [6, 22, "\\", true], [11, 22, "/", true], [12, 23, "~", false]],
    // 11
    [[12, 13, "/", true], [13, 12, "/", true], [12, 15, "\\", true], [13, 16, "\\", true]],
    // 12
    [[3, 14, "*", true], [4, 14, "X", true], [7, 12, "*", true], [7, 16, "*", true], [10, 11, "!", true], [10, 17, "!", true]],
    // 13
    [[7, 5, "/", true], [8, 6, "\\", true], [7, 23, "\\", true], [8, 22, "/", true], [13, 8, "\\", true], [13, 20, "/", true]],
    // 14 (about to burst!)
    [[2, 13, "*", true], [2, 15, "*", true], [5, 11, "*", true], [5, 17, "*", true], [9, 6, "*", true], [9, 22, "*", true], [12, 9, "*", true], [12, 19, "*", true], [13, 14, "!", true], [14, 13, "^", true], [14, 15, "^", true]]
  ];

  // ---------- 2. GIANT ~2x ASCII CHRISTMAS TREE (27 rows x 57 cols) ----------
  const W = 57;
  const H = 27;
  const CENTER = Math.floor(W / 2);

  const TREE_ART = [
    "                            .                            ", // 0  star spark
    "                          \\ | /                          ", // 1  star rays
    "                         ---*---                         ", // 2  star core
    "                           /^\\                           ", // 3  tier 1
    "                          /+__\\                          ", // 4
    "                         /+^^^*\\                         ", // 5
    "                        /__*____\\                        ", // 6
    "                         /^^^_^\\                         ", // 7  tier 2
    "                       /^_**^+^^*\\                       ", // 8
    "                     /_o^+^*_*_+_+_\\                     ", // 9
    "                   /*^^*o__**o^*__^*+\\                   ", // 10
    "                 /__+____*____*____*___\\                 ", // 11
    "                      /^o^@_@^o^^_\\                      ", // 12 tier 3
    "                    /*_^@^^**__o^o_+\\                    ", // 13
    "                  /*^_@^__*_*^^^*__^_@\\                  ", // 14
    "                /^o_@_o_@_+^^_^**+^+_o_@\\                ", // 15
    "              /__*____@____@____+____@____\\              ", // 16
    "                   /o__@_*^_@^*_+^___\\                   ", // 17 tier 4
    "                /@__@^o^+^^^__*o^@^@^*_*\\                ", // 18
    "              /^*_@_^*+^+_^*o__^o^@^^^^*^*\\              ", // 19
    "           /o^_+_o^o^+_^*_^+^*@^*^*^@^*__o^^+\\           ", // 20
    "         /*^+_^*__o__o_*o^^o_*_@^o^^^^^_o_**o^@\\         ", // 21
    "      /__o____*____o____+____+____@____+____o_____\\      ", // 22
    "                        [|||#|||]                        ", // 23 trunk
    "                        [|||#|||]                        ", // 24 trunk
    "    ___[#=#]____[+=+]___[|||#|||]___[@=@]____[#+#]___    ", // 25 gifts + trunk + ground
    "  ~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~  "  // 26 snowbank
  ];

  // Snow density +25% compared to 16 flakes on 33x15 (495 cells) -> 62 flakes on 57x27
  const SNOW_COUNT = 62;

  // ---------- 3. WE WISH YOU A MERRY CHRISTMAS MELODY (G major, 3/4) ----------
  const NOTE = {
    G3: 196.00, A3: 220.00, B3: 246.94, C4: 261.63,
    D4: 293.66, E4: 329.63, Fs4: 369.99, G4: 392.00,
    A4: 440.00, B4: 493.88, C5: 523.25, D5: 587.33
  };

  const SONG = [
    [NOTE.D4, 1, null, "♪ We wish you a Merry Christmas"],
    [NOTE.G4, 1, NOTE.G3, null], [NOTE.G4, 0.5, null, null], [NOTE.A4, 0.5, null, null], [NOTE.G4, 0.5, null, null], [NOTE.Fs4, 0.5, null, null],
    [NOTE.E4, 1, NOTE.C4, "♪ We wish you a Merry Christmas"], [NOTE.E4, 1, null, null], [NOTE.E4, 1, null, null],
    [NOTE.A4, 1, NOTE.A3, null], [NOTE.A4, 0.5, null, null], [NOTE.B4, 0.5, null, null], [NOTE.A4, 0.5, null, null], [NOTE.G4, 0.5, null, null],
    [NOTE.Fs4, 1, NOTE.D4, "♪ We wish you a Merry Christmas"], [NOTE.D4, 1, null, null], [NOTE.D4, 1, null, null],
    [NOTE.B4, 1, NOTE.G3, null], [NOTE.B4, 0.5, null, null], [NOTE.C5, 0.5, null, null], [NOTE.B4, 0.5, null, null], [NOTE.A4, 0.5, null, null],
    [NOTE.G4, 1, NOTE.E4, "♪ And a Happy New Year!"], [NOTE.E4, 1, null, null], [NOTE.D4, 0.5, null, null], [NOTE.D4, 0.5, null, null],
    [NOTE.E4, 1, NOTE.C4, null], [NOTE.A4, 1, NOTE.A3, null], [NOTE.Fs4, 1, NOTE.D4, null],
    [NOTE.G4, 2, NOTE.G3, "♫ Good tidings we bring to you and your kin"], [NOTE.D4, 1, null, null],
    [NOTE.G4, 1, NOTE.G3, null], [NOTE.G4, 1, null, null], [NOTE.G4, 1, null, null],
    [NOTE.Fs4, 2, NOTE.D4, null], [NOTE.Fs4, 1, null, null],
    [NOTE.G4, 1, NOTE.E4, null], [NOTE.Fs4, 1, NOTE.B3, null], [NOTE.E4, 1, NOTE.C4, null],
    [NOTE.D4, 2, NOTE.D4, "♫ Good tidings for Christmas and a Happy New Year!"], [NOTE.A4, 1, null, null],
    [NOTE.B4, 1, NOTE.G3, null], [NOTE.A4, 1, null, null], [NOTE.G4, 1, null, null],
    [NOTE.D5, 1, NOTE.D4, null], [NOTE.D4, 1, null, null], [NOTE.D4, 0.5, null, null], [NOTE.D4, 0.5, null, null],
    [NOTE.E4, 1, NOTE.C4, null], [NOTE.A4, 1, NOTE.A3, null], [NOTE.Fs4, 1, NOTE.D4, null],
    [NOTE.G4, 3, NOTE.G3, "♪ We wish you a Merry Christmas & a Happy New Year! ♪"]
  ];

  // Elements
  const htmlEl = document.documentElement;
  const topMessage = document.getElementById("top-message");
  const themeBtn = document.getElementById("theme-btn");
  const muteBtn = document.getElementById("mute-btn");
  const shareBtn = document.getElementById("share-btn");
  const resetBtn = document.getElementById("reset-btn");
  const nameView = document.getElementById("name-view");
  const nameForm = document.getElementById("name-form");
  const nameInput = document.getElementById("name-input");
  const welcomeAscii = document.getElementById("welcome-ascii");
  const giftView = document.getElementById("gift-view");
  const giftBtn = document.getElementById("gift-btn");
  const giftCanvas = document.getElementById("gift-canvas");
  const innerGlow = document.getElementById("inner-glow");
  const treeView = document.getElementById("tree-view");
  const asciiCanvas = document.getElementById("ascii-canvas");
  const burstLayer = document.getElementById("burst-layer");
  const flashOverlay = document.getElementById("flash-overlay");
  const greetingTitle = document.getElementById("greeting-title");
  const lyricCaption = document.getElementById("lyric-caption");
  const toastEl = document.getElementById("toast");

  // State
  let userName = "bạn";
  let clicks = 0;
  let phase = "name"; // name | gift | exploding | tree
  let muted = false;
  let audioCtx = null;
  let songTimers = [];
  let treeStartTime = 0;
  let lastRender = 0;
  let toastTimer = null;
  const snowflakes = [];
  const snowChars = [".", "*", "+"];

  function isLightTheme() {
    return htmlEl.getAttribute("data-theme") === "light";
  }

  function getPalette() {
    if (isLightTheme()) {
      return {
        foliage: "#15803d",
        foliageAlt: "#166534",
        trunk: "#92400e",
        star: "#b45309",
        starGlow: "#d97706",
        lights: ["#dc2626", "#ca8a04", "#2563eb", "#db2777"],
        giftBox: "#dc2626",
        giftBoxShade: "#991b1b",
        ribbon: "#ca8a04",
        bow: "#b45309",
        crack: "#1f2937",
        crackGlow: "#d97706",
        gift1: "#dc2626",
        gift2: "#2563eb",
        gift3: "#0f766e",
        gift4: "#db2777",
        ground: "#64748b",
        snow: "#475569",
        greeting: "#b91c1c",
        seed: "#b45309",
        sprout: "#16a34a",
        dim: "#94a3b8",
        encourage: "#c2410c"
      };
    }
    return {
      foliage: "#4ade80",
      foliageAlt: "#22c55e",
      trunk: "#d97706",
      star: "#fde047",
      starGlow: "#facc15",
      lights: ["#fb7185", "#fde047", "#38bdf8", "#f472b6"],
      giftBox: "#f87171",
      giftBoxShade: "#ef4444",
      ribbon: "#facc15",
      bow: "#fde047",
      crack: "#fca5a5",
      crackGlow: "#fef08a",
      gift1: "#f87171",
      gift2: "#60a5fa",
      gift3: "#2dd4bf",
      gift4: "#f472b6",
      ground: "#94a3b8",
      snow: "#e2e8f0",
      greeting: "#fda4af",
      seed: "#fbbf24",
      sprout: "#86efac",
      dim: "#64748b",
      encourage: "#fbbf24"
    };
  }

  function escapeHtml(str) {
    return str.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
  }

  function showToast(msg) {
    toastEl.textContent = msg;
    toastEl.classList.add("show");
    if (toastTimer) clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toastEl.classList.remove("show"), 2200);
  }

  // ---- Welcome ASCII ----
  function renderWelcomeAscii() {
    const pal = getPalette();
    welcomeAscii.style.color = pal.star;
    welcomeAscii.textContent = [
      "    .    *    .    ",
      "       \\ | /       ",
      "   *  ---*---  *   ",
      "       / | \\       ",
      "    .         .    "
    ].join("\n");
  }

  // ---- Render ASCII Gift Box with Progressive Cracks ----
  function renderGiftBox() {
    const pal = getPalette();
    const grid = GIFT_BASE.map((row, r) =>
      row.split("").map((ch, c) => {
        if (ch === " ") return { ch: " ", color: null };
        if (r <= 3) {
          return { ch, color: (ch === "@" || ch === "[" || ch === "]") ? pal.ribbon : pal.bow };
        }
        if (ch === "#" || (ch === "+" && (r === 10 || (r >= 4 && r <= 6 && c === 14)))) {
          return { ch, color: pal.ribbon };
        }
        if (ch === ":" || ch === "=") {
          return { ch, color: ch === "=" ? pal.bow : pal.giftBoxShade };
        }
        return { ch, color: pal.giftBox };
      })
    );

    for (let c = 4; c <= 24; c++) {
      grid[10][c].color = pal.ribbon;
    }
    for (let r = 4; r <= 14; r++) {
      grid[r][14].color = pal.ribbon;
    }

    const crackCount = Math.min(clicks, GIFT_CRACKS.length);
    for (let i = 0; i < crackCount; i++) {
      for (const [r, c, ch, glow] of GIFT_CRACKS[i]) {
        if (r >= 0 && r < grid.length && c >= 0 && c < GW) {
          grid[r][c] = {
            ch,
            color: glow && clicks >= 6 ? pal.crackGlow : pal.crack
          };
        }
      }
    }

    if (clicks >= 8) {
      const sparkPos = [[3, 5, "'"], [3, 23, "'"]];
      if (clicks >= 11) sparkPos.push([1, 14, "*"], [4, 1, "!"], [4, 27, "!"]);
      if (clicks >= 13) sparkPos.push([0, 3, "+"], [0, 25, "+"], [6, 0, "*"], [6, 28, "*"]);
      for (const [r, c, ch] of sparkPos) {
        if (grid[r][c].ch === " ") {
          grid[r][c] = { ch, color: pal.crackGlow };
        }
      }
    }

    const lines = [];
    for (let r = 0; r < grid.length; r++) {
      let line = "";
      let curColor = null;
      for (let c = 0; c < GW; c++) {
        const cell = grid[r][c];
        const col = cell.color || "";
        if (col !== curColor) {
          if (curColor !== null) line += "</span>";
          if (col !== "") line += `<span style="color:${col}">`;
          curColor = col;
        }
        line += escapeHtml(cell.ch);
      }
      if (curColor !== null) line += "</span>";
      lines.push(line);
    }
    giftCanvas.innerHTML = lines.join("\n");

    const glowOpacity = clicks < 5 ? 0 : Math.min(0.95, (clicks - 4) * 0.1);
    innerGlow.style.opacity = glowOpacity.toFixed(2);
  }

  // ---- Web Audio synthesizer ----
  function ensureAudio() {
    if (!audioCtx) {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (AC) audioCtx = new AC();
    }
    if (audioCtx && audioCtx.state === "suspended") {
      audioCtx.resume().catch(() => {});
    }
  }

  function playCrackSound(level) {
    if (muted) return;
    ensureAudio();
    if (!audioCtx) return;
    const now = audioCtx.currentTime;

    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();
    osc.type = "triangle";
    osc.frequency.setValueAtTime(140 + level * 18, now);
    osc.frequency.exponentialRampToValueAtTime(65, now + 0.09);
    gain.gain.setValueAtTime(0.18, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.11);
    osc.connect(gain);
    gain.connect(audioCtx.destination);
    osc.start(now);
    osc.stop(now + 0.12);

    const len = Math.floor(audioCtx.sampleRate * 0.055);
    const buf = audioCtx.createBuffer(1, len, audioCtx.sampleRate);
    const data = buf.getChannelData(0);
    for (let i = 0; i < len; i++) {
      data[i] = (Math.random() * 2 - 1) * Math.exp(-i / (len * 0.25));
    }
    const noise = audioCtx.createBufferSource();
    noise.buffer = buf;
    const nGain = audioCtx.createGain();
    nGain.gain.setValueAtTime(0.06 + level * 0.006, now);
    nGain.gain.exponentialRampToValueAtTime(0.001, now + 0.055);
    noise.connect(nGain);
    nGain.connect(audioCtx.destination);
    noise.start(now);
  }

  function playBoomSound() {
    if (muted) return;
    ensureAudio();
    if (!audioCtx) return;
    const now = audioCtx.currentTime;

    const osc = audioCtx.createOscillator();
    const g = audioCtx.createGain();
    osc.type = "sine";
    osc.frequency.setValueAtTime(220, now);
    osc.frequency.exponentialRampToValueAtTime(42, now + 0.42);
    g.gain.setValueAtTime(0.32, now);
    g.gain.exponentialRampToValueAtTime(0.001, now + 0.45);
    osc.connect(g);
    g.connect(audioCtx.destination);
    osc.start(now);
    osc.stop(now + 0.46);

    const len = Math.floor(audioCtx.sampleRate * 0.35);
    const buf = audioCtx.createBuffer(1, len, audioCtx.sampleRate);
    const data = buf.getChannelData(0);
    for (let i = 0; i < len; i++) {
      data[i] = (Math.random() * 2 - 1) * Math.exp(-i / (len * 0.28));
    }
    const src = audioCtx.createBufferSource();
    src.buffer = buf;
    const filter = audioCtx.createBiquadFilter();
    filter.type = "bandpass";
    filter.frequency.setValueAtTime(1400, now);
    const ng = audioCtx.createGain();
    ng.gain.setValueAtTime(0.22, now);
    ng.gain.exponentialRampToValueAtTime(0.001, now + 0.35);
    src.connect(filter);
    filter.connect(ng);
    ng.connect(audioCtx.destination);
    src.start(now);

    [NOTE.G4, NOTE.B4, NOTE.D5, NOTE.G4 * 2].forEach((freq, idx) => {
      const o = audioCtx.createOscillator();
      const og = audioCtx.createGain();
      o.type = "sine";
      const t = now + 0.05 + idx * 0.05;
      o.frequency.setValueAtTime(freq, t);
      og.gain.setValueAtTime(0.001, t);
      og.gain.linearRampToValueAtTime(0.09, t + 0.015);
      og.gain.exponentialRampToValueAtTime(0.001, t + 0.55);
      o.connect(og);
      og.connect(audioCtx.destination);
      o.start(t);
      o.stop(t + 0.58);
    });
  }

  function playChimeNote(freq, startAt, dur, volume) {
    if (muted || !audioCtx || !freq) return;
    const osc1 = audioCtx.createOscillator();
    const osc2 = audioCtx.createOscillator();
    const gain = audioCtx.createGain();

    osc1.type = "sine";
    osc1.frequency.setValueAtTime(freq, startAt);
    osc2.type = "triangle";
    osc2.frequency.setValueAtTime(freq * 2, startAt);

    const g2 = audioCtx.createGain();
    g2.gain.setValueAtTime(0.18, startAt);

    gain.gain.setValueAtTime(0.0001, startAt);
    gain.gain.linearRampToValueAtTime(volume, startAt + 0.018);
    gain.gain.exponentialRampToValueAtTime(0.0008, startAt + Math.max(dur * 1.15, 0.35));

    osc1.connect(gain);
    osc2.connect(g2);
    g2.connect(gain);
    gain.connect(audioCtx.destination);

    osc1.start(startAt);
    osc2.start(startAt);
    const stopAt = startAt + Math.max(dur * 1.2, 0.4);
    osc1.stop(stopAt);
    osc2.stop(stopAt);
  }

  function stopSong() {
    for (const id of songTimers) clearTimeout(id);
    songTimers = [];
  }

  function startMerryChristmasSong() {
    stopSong();
    ensureAudio();
    const beatSec = 0.42;
    let offsetSec = 0.15;

    for (const [freq, beats, bass, caption] of SONG) {
      const dur = beats * beatSec;
      const fireMs = offsetSec * 1000;
      const tid = setTimeout(() => {
        if (phase !== "tree") return;
        if (caption) lyricCaption.textContent = caption;
        if (!audioCtx || muted) return;
        const t = audioCtx.currentTime;
        playChimeNote(freq, t, dur, 0.11);
        if (bass) playChimeNote(bass, t, dur * 2.2, 0.045);
      }, fireMs);
      songTimers.push(tid);
      offsetSec += dur;
    }

    const loopId = setTimeout(() => {
      if (phase === "tree") startMerryChristmasSong();
    }, (offsetSec + 1.8) * 1000);
    songTimers.push(loopId);
  }

  // ---- Particles & Shake ----
  function spawnParticles(count, chars, spreadX, spreadY, sizeClass) {
    const pal = getPalette();
    const colors = [pal.star, "#f87171", "#4ade80", "#38bdf8", "#f472b6", "#fbbf24"];
    for (let i = 0; i < count; i++) {
      const el = document.createElement("span");
      el.className = `burst-particle ${sizeClass}`;
      el.textContent = chars[i % chars.length];
      const angle = Math.random() * Math.PI * 2;
      const dist = 0.35 + Math.random() * 0.9;
      el.style.setProperty("--dx", `${(Math.cos(angle) * spreadX * dist).toFixed(1)}px`);
      el.style.setProperty("--dy", `${(Math.sin(angle) * spreadY * dist).toFixed(1)}px`);
      el.style.setProperty("--dur", `${(0.55 + Math.random() * 0.6).toFixed(2)}s`);
      el.style.color = colors[i % colors.length];
      burstLayer.appendChild(el);
      setTimeout(() => el.remove(), 1250);
    }
  }

  function triggerShake(level) {
    giftBtn.classList.remove("gift-idle-float", "anim-shake-1", "anim-shake-2", "anim-shake-3");
    void giftBtn.offsetWidth;
    const cls = level < 5 ? "anim-shake-1" : level < 10 ? "anim-shake-2" : "anim-shake-3";
    giftBtn.classList.add(cls);
  }

  function handleGiftClick() {
    if (phase !== "gift") return;
    ensureAudio();
    clicks++;

    if (clicks < TARGET_CLICKS) {
      playCrackSound(clicks);
      renderGiftBox();
      triggerShake(clicks);
      spawnParticles(clicks >= 7 ? 8 : 4, [".", "*", "+", "'", "\\", "/"], 95, 78, "burst-sm");

      if (clicks === ENCOURAGE_AT) {
        topMessage.textContent = "Cố lên, gần được rồi";
        topMessage.style.color = getPalette().encourage;
        topMessage.classList.add("prompt-encourage");
      }
    } else {
      explodeAndLaunchCutscene();
    }
  }

  // ---- Giant 2x ASCII Tree Cutscene ----
  function initSnow() {
    snowflakes.length = 0;
    for (let i = 0; i < SNOW_COUNT; i++) {
      snowflakes.push({
        r: Math.random() * (H - 1),
        c: Math.random() * W,
        speed: 0.25 + Math.random() * 0.32,
        drift: (Math.random() - 0.5) * 0.38,
        ch: snowChars[i % snowChars.length]
      });
    }
  }

  function makeGrid() {
    return Array.from({ length: H }, () =>
      Array.from({ length: W }, () => ({ ch: " ", color: null }))
    );
  }

  function setCell(grid, r, c, ch, color) {
    if (r >= 0 && r < H && c >= 0 && c < W) {
      grid[r][c] = { ch, color };
    }
  }

  function renderGrid(grid) {
    const lines = [];
    for (let r = 0; r < H; r++) {
      let line = "";
      let curColor = null;
      for (let c = 0; c < W; c++) {
        const cell = grid[r][c];
        const col = cell.color || "";
        if (col !== curColor) {
          if (curColor !== null) line += "</span>";
          if (col !== "") line += `<span style="color:${col}">`;
          curColor = col;
        }
        line += escapeHtml(cell.ch);
      }
      if (curColor !== null) line += "</span>";
      lines.push(line);
    }
    asciiCanvas.innerHTML = lines.join("\n");
  }

  function drawGround(grid, pal) {
    const row = H - 1;
    const base = TREE_ART[row];
    for (let c = 0; c < W; c++) {
      if (base[c] !== " ") setCell(grid, row, c, base[c], pal.ground);
    }
  }

  function drawTreeCell(grid, r, c, ch, pal, lightStep, starBright) {
    if (ch === " ") return;
    if (r <= 2) {
      if (r === 2 && ch === "*") {
        setCell(grid, r, c, starBright ? "*" : "+", pal.star);
      } else if (r === 0 && ch === ".") {
        setCell(grid, r, c, starBright ? "." : "+", pal.starGlow);
      } else {
        setCell(grid, r, c, ch, starBright ? pal.star : pal.starGlow);
      }
      return;
    }
    if (r === 23 || r === 24 || (r === 25 && c >= CENTER - 4 && c <= CENTER + 4)) {
      setCell(grid, r, c, ch, ch === "#" ? pal.starGlow : pal.trunk);
      return;
    }
    if (r === 25) {
      if (ch === "_") {
        setCell(grid, r, c, ch, pal.ground);
      } else if (c < 13) {
        setCell(grid, r, c, ch, (ch === "#" || ch === "=") ? pal.star : pal.gift1);
      } else if (c < CENTER - 4) {
        setCell(grid, r, c, ch, (ch === "+" || ch === "=") ? pal.star : pal.gift2);
      } else if (c < 41) {
        setCell(grid, r, c, ch, (ch === "@" || ch === "=") ? pal.star : pal.gift3);
      } else {
        setCell(grid, r, c, ch, (ch === "#" || ch === "+") ? pal.star : pal.gift4);
      }
      return;
    }
    if (r === 26) {
      setCell(grid, r, c, ch, pal.ground);
      return;
    }
    if (ch === "o" || ch === "@" || ch === "+") {
      const idx = (r * 3 + c * 5 + lightStep) % pal.lights.length;
      setCell(grid, r, c, ch, lightStep >= 0 ? pal.lights[idx] : pal.foliageAlt);
    } else if (ch === "*") {
      if (lightStep >= 0 && (r + c + lightStep) % 3 === 0) {
        setCell(grid, r, c, "*", pal.lights[(r + c + lightStep) % pal.lights.length]);
      } else {
        setCell(grid, r, c, ch, pal.foliage);
      }
    } else {
      setCell(grid, r, c, ch, ch === "^" ? pal.foliageAlt : pal.foliage);
    }
  }

  function updateSnow() {
    for (const s of snowflakes) {
      s.r += s.speed;
      s.c += s.drift;
      if (s.c < 0) s.c += W;
      if (s.c >= W) s.c -= W;
      if (s.r >= H - 1) {
        s.r = 0;
        s.c = Math.random() * W;
      }
    }
  }

  function renderTreeScene(now) {
    if (phase !== "tree") return;
    const pal = getPalette();
    const elapsed = now - treeStartTime;
    const grid = makeGrid();

    if (elapsed < 800) {
      drawGround(grid, pal);
      const seedRow = Math.min(H - 2, Math.floor((elapsed / 800) * (H - 1.5)));
      setCell(grid, seedRow, CENTER, seedRow % 2 === 0 ? "." : "*", pal.seed);
      if (seedRow > 1) setCell(grid, seedRow - 1, CENTER, "'", pal.dim);
      renderGrid(grid);
      return;
    }

    if (elapsed < 1500) {
      drawGround(grid, pal);
      const p = (elapsed - 800) / 700;
      if (p < 0.35) {
        setCell(grid, 25, CENTER, "|", pal.sprout);
      } else if (p < 0.7) {
        setCell(grid, 25, CENTER, "|", pal.trunk);
        setCell(grid, 24, CENTER - 1, "\\", pal.sprout);
        setCell(grid, 24, CENTER, "|", pal.sprout);
        setCell(grid, 24, CENTER + 1, "/", pal.sprout);
      } else {
        for (const c of [CENTER - 2, CENTER - 1, CENTER, CENTER + 1, CENTER + 2]) {
          setCell(grid, 25, c, c === CENTER ? "#" : "|", pal.trunk);
        }
        setCell(grid, 24, CENTER, "|", pal.trunk);
        setCell(grid, 23, CENTER - 1, "/", pal.foliage);
        setCell(grid, 23, CENTER, "^", pal.foliage);
        setCell(grid, 23, CENTER + 1, "\\", pal.foliage);
      }
      renderGrid(grid);
      return;
    }

    if (elapsed < 4400) {
      drawGround(grid, pal);
      const p = (elapsed - 1500) / 2900;
      const totalRows = 23;
      const floatRows = p * totalRows;
      const fullRows = Math.floor(floatRows);
      const frac = floatRows - fullRows;

      for (let i = 0; i <= Math.min(fullRows, totalRows - 1); i++) {
        const r = 25 - i;
        const rowStr = TREE_ART[r];
        const isTop = i === fullRows;
        const halfSpan = isTop ? Math.ceil(frac * 27) : 28;
        for (let c = 0; c < W; c++) {
          if (r === 25 && (c < CENTER - 4 || c > CENTER + 4)) {
            if (rowStr[c] === "_") setCell(grid, r, c, "_", pal.ground);
            continue;
          }
          if (Math.abs(c - CENTER) <= halfSpan) {
            drawTreeCell(grid, r, c, rowStr[c], pal, -1, false);
          }
        }
      }
      renderGrid(grid);
      return;
    }

    const lightOn = elapsed >= 5000;
    const lightStep = lightOn ? Math.floor(elapsed / 320) : -1;
    const starBright = Math.floor(elapsed / 400) % 2 === 0;

    for (let r = 0; r < H; r++) {
      if (elapsed < 4700 && r === 0) continue;
      if (elapsed < 4600 && r === 1) continue;
      if (elapsed < 4550 && r === 2) {
        setCell(grid, 2, CENTER, "+", pal.star);
        continue;
      }
      for (let c = 0; c < W; c++) {
        if (elapsed < 4850 && r === 25 && (c < CENTER - 4 || c > CENTER + 4)) {
          setCell(grid, r, c, TREE_ART[r][c] === "_" ? "_" : " ", pal.ground);
          continue;
        }
        drawTreeCell(grid, r, c, TREE_ART[r][c], pal, lightStep, starBright);
      }
    }

    if (elapsed >= 5000) {
      for (const s of snowflakes) {
        const rr = Math.floor(s.r);
        const cc = Math.floor(s.c);
        if (rr >= 0 && rr < H - 1 && cc >= 0 && cc < W && grid[rr][cc].ch === " ") {
          setCell(grid, rr, cc, s.ch, pal.snow);
        }
      }
    }
    renderGrid(grid);

    if (elapsed >= 5200) {
      const target = `Chúc ${userName} một mùa giáng sinh vui vẻ, bình an và hạnh phúc <3`;
      const count = Math.min(target.length, Math.floor((elapsed - 5200) / 38));
      greetingTitle.style.color = pal.greeting;
      greetingTitle.textContent = target.slice(0, count);
    }
  }

  function loop(now) {
    if (phase === "tree" && now - lastRender >= 85) {
      lastRender = now;
      if (now - treeStartTime >= 5000) updateSnow();
      renderTreeScene(now);
    }
    requestAnimationFrame(loop);
  }

  function enterGiftStage(name) {
    userName = (name || "").trim() || "bạn";
    clicks = 0;
    phase = "gift";
    nameView.classList.add("hidden");
    treeView.classList.add("hidden");
    giftView.classList.remove("hidden");
    shareBtn.classList.remove("hidden");
    topMessage.classList.remove("prompt-encourage");
    topMessage.style.color = "";
    topMessage.textContent = "bạn mở thử mở ra đi";
    greetingTitle.textContent = "";
    lyricCaption.textContent = "";
    renderGiftBox();
    giftBtn.focus();
  }

  function explodeAndLaunchCutscene() {
    phase = "exploding";
    playBoomSound();
    giftBtn.classList.remove("gift-idle-float", "anim-shake-1", "anim-shake-2", "anim-shake-3");
    giftBtn.classList.add("anim-explode");
    flashOverlay.classList.remove("anim-flash");
    void flashOverlay.offsetWidth;
    flashOverlay.classList.add("anim-flash");
    spawnParticles(48, ["*", "+", "#", "~", "/", "\\", "!", "o", "@", "%", "="], 260, 210, "burst-lg");

    topMessage.classList.remove("prompt-encourage");
    topMessage.style.color = "";
    topMessage.textContent = "We Wish You a Merry Christmas!";
    resetBtn.classList.remove("hidden");
    shareBtn.classList.remove("hidden");

    setTimeout(() => {
      giftView.classList.add("hidden");
      innerGlow.style.opacity = "0";
      treeView.classList.remove("hidden");
      phase = "tree";
      treeStartTime = performance.now();
      initSnow();
      startMerryChristmasSong();
      renderTreeScene(treeStartTime);
    }, 420);
  }

  function resetAll() {
    stopSong();
    clicks = 0;
    phase = "name";
    topMessage.classList.remove("prompt-encourage");
    topMessage.style.color = "";
    topMessage.textContent = "";
    greetingTitle.textContent = "";
    lyricCaption.textContent = "";
    innerGlow.style.opacity = "0";
    resetBtn.classList.add("hidden");
    shareBtn.classList.add("hidden");
    treeView.classList.add("hidden");
    giftView.classList.add("hidden");
    nameView.classList.remove("hidden");
    giftBtn.classList.remove("anim-explode", "anim-shake-1", "anim-shake-2", "anim-shake-3");
    giftBtn.classList.add("gift-idle-float");
    renderWelcomeAscii();
    nameInput.focus();
  }

  function setTheme(theme) {
    htmlEl.setAttribute("data-theme", theme);
    themeBtn.textContent = theme === "light" ? "Tối" : "Sáng";
    try {
      localStorage.setItem("christmas_gift_theme", theme);
    } catch (_) {}
    renderWelcomeAscii();
    if (phase === "gift") {
      renderGiftBox();
      if (clicks >= ENCOURAGE_AT) topMessage.style.color = getPalette().encourage;
    } else if (phase === "tree") {
      renderTreeScene(performance.now());
    }
  }

  // Event listeners
  nameForm.addEventListener("submit", function (e) {
    e.preventDefault();
    ensureAudio();
    enterGiftStage(nameInput.value);
  });

  giftBtn.addEventListener("click", handleGiftClick);
  resetBtn.addEventListener("click", resetAll);

  muteBtn.addEventListener("click", function () {
    muted = !muted;
    muteBtn.textContent = muted ? "Âm thanh: Tắt" : "Âm thanh: Bật";
    if (!muted) ensureAudio();
  });

  themeBtn.addEventListener("click", function () {
    setTheme(isLightTheme() ? "dark" : "light");
  });

  shareBtn.addEventListener("click", function () {
    const url = new URL(window.location.href);
    if (userName && userName !== "bạn") {
      url.searchParams.set("name", userName);
    } else {
      url.searchParams.delete("name");
    }
    const shareUrl = url.toString();
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(shareUrl).then(
        () => showToast("Đã sao chép đường dẫn tặng quà!"),
        () => showToast("Không thể tự sao chép đường dẫn")
      );
    } else {
      showToast("Đường dẫn: " + shareUrl);
    }
  });

  // Boot: restore theme preference and check optional ?name= parameter
  let initialTheme = "dark";
  try {
    const saved = localStorage.getItem("christmas_gift_theme");
    if (saved === "light" || saved === "dark") initialTheme = saved;
  } catch (_) {}
  setTheme(initialTheme);

  const params = new URLSearchParams(window.location.search);
  const presetName = params.get("name");
  if (presetName && presetName.trim()) {
    nameInput.value = presetName.trim().slice(0, 32);
    enterGiftStage(nameInput.value);
  } else {
    renderWelcomeAscii();
  }

  requestAnimationFrame(loop);
})();
