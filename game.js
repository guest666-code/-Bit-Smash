// --- 30 Upgrade Definitions ---
const UPGRADE_DEFS = [
  { id: 1, baseCost: 10, en: "Paddle Size", tr: "Palet Boyutu" },
  { id: 2, baseCost: 15, en: "Ball Speed", tr: "Top Hızı" },
  { id: 3, baseCost: 25, en: "Extra Life", tr: "Ekstra Can" },
  { id: 4, baseCost: 30, en: "Multi-Ball Drop", tr: "Çoklu Top Şansı" },
  { id: 5, baseCost: 20, en: "Coin Multiplier", tr: "Jeton Çarpanı" },
  { id: 6, baseCost: 35, en: "Score Multiplier", tr: "Skor Çarpanı" },
  { id: 7, baseCost: 40, en: "Combo Bonus", tr: "Kombo Bonusu" },
  { id: 8, baseCost: 45, en: "Paddle Speed", tr: "Palet Hızı" },
  { id: 9, baseCost: 50, en: "Crit Damage", tr: "Kritik Hasar" },
  { id: 10, baseCost: 55, en: "Armor Pierce", tr: "Zırh Delme" },
  { id: 11, baseCost: 60, en: "PowerUp Luck", tr: "Güçlendirme Şansı" },
  { id: 12, baseCost: 65, en: "Coin Magnet", tr: "Jeton Mıknatısı" },
  { id: 13, baseCost: 70, en: "Expand Boost", tr: "Genişletme Gücü" },
  { id: 14, baseCost: 80, en: "Starting Ball+", tr: "Başlangıç Topu+" },
  { id: 15, baseCost: 90, en: "Brick Bounty", tr: "Tuğla Ganimeti" },
  { id: 16, baseCost: 100, en: "Level Bonus", tr: "Seviye Bonusu" },
  { id: 17, baseCost: 110, en: "Neon Trail", tr: "Neon İz Gücü" },
  { id: 18, baseCost: 125, en: "Mega Crit", tr: "Mega Kritik" },
  { id: 19, baseCost: 140, en: "Shield Bounce", tr: "Kalkan Sekmesi" },
  { id: 20, baseCost: 155, en: "Hyper Paddle", tr: "Hiper Palet" },
  { id: 21, baseCost: 170, en: "Gold Brick Chance", tr: "Altın Tuğla Şansı" },
  { id: 22, baseCost: 190, en: "Lucky Life Drop", tr: "Şanslı Can Düşüşü" },
  { id: 23, baseCost: 210, en: "Combo Surge", tr: "Kombo Patlaması" },
  { id: 24, baseCost: 230, en: "Turbo Speed", tr: "Turbo Hız" },
  { id: 25, baseCost: 260, en: "Plasma Ball", tr: "Plazma Topu" },
  { id: 26, baseCost: 290, en: "Overdrive Coins", tr: "Aşırı Jeton" },
  { id: 27, baseCost: 320, en: "Titanium Bricks", tr: "Titanyum Kırıcı" },
  { id: 28, baseCost: 360, en: "Quantum Score", tr: "Kuantum Skor" },
  { id: 29, baseCost: 400, en: "Omega Luck", tr: "Omega Şans" },
  { id: 30, baseCost: 500, en: "Purpleguy Core", tr: "Purpleguy Çekirdeği" }
];

// --- Localization Translations ---
const TRANSLATIONS = {
  en: {
    title: "BIT SMASH",
    highScore: "HIGH SCORE",
    start: "START",
    upgrades: "UPGRADES",
    settings: "SETTINGS",
    coins: "COINS",
    back: "BACK",
    sfx: "Sound Effects",
    bgm: "Background Music",
    lang: "Language",
    win: "YOU WIN!",
    lose: "GAME OVER",
    score: "SCORE",
    level: "LVL",
    lives: "LIVES",
    combo: "COMBO",
    winBonus: "FINAL REWARD",
    playAgain: "PLAY AGAIN",
    tryAgain: "TRY AGAIN",
    mainMenu: "MAIN MENU",
    pause: "PAUSED",
    resume: "RESUME",
    pauseSettings: "SETTINGS"
  },
  tr: {
    title: "BIT SMASH",
    highScore: "YÜKSEK SKOR",
    start: "BAŞLA",
    upgrades: "GÜÇLENDİRMELER",
    settings: "AYARLAR",
    coins: "JETON",
    back: "GERİ",
    sfx: "Ses Efektleri",
    bgm: "Arka Plan Müziği",
    lang: "Dil",
    win: "KAZANDIN!",
    lose: "OYUN BİTTİ",
    score: "SKOR",
    level: "SVY",
    lives: "CAN",
    combo: "KOMBO",
    winBonus: "FİNAL ÖDÜLÜ",
    playAgain: "TEKRAR OYNA",
    tryAgain: "TEKRAR DENE",
    mainMenu: "ANA MENÜ",
    pause: "DURAKLATILDI",
    resume: "DEVAM ET",
    pauseSettings: "AYARLAR"
  }
};

// --- Web Audio & BGM Synthesizer ---
class AudioEngine {
  constructor() {
    this.ctx = null;
    this.sfxEnabled = true;
    this.bgmEnabled = true;
    this.bgmTimer = null;
    this.noteIndex = 0;
  }

  init() {
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      this.ctx = new AudioCtx();
    }
    if (this.ctx.state === "suspended") {
      this.ctx.resume();
    }
  }

  playTone(freq, type, duration, vol = 0.1) {
    if (!this.sfxEnabled) return;
    this.init();
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, this.ctx.currentTime);
    gain.gain.setValueAtTime(vol, this.ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, this.ctx.currentTime + duration);
    osc.connect(gain);
    gain.connect(this.ctx.destination);
    osc.start();
    osc.stop(this.ctx.currentTime + duration);
  }

  paddleHit() { this.playTone(190, "triangle", 0.08, 0.12); }
  wallHit() { this.playTone(320, "sine", 0.05, 0.08); }
  brickHit(combo = 1) {
    const pitch = Math.min(480 + combo * 35, 1100);
    this.playTone(pitch, "square", 0.07, 0.09);
  }
  armorHit() { this.playTone(220, "sawtooth", 0.06, 0.08); }
  powerupHit() {
    this.playTone(660, "sine", 0.08, 0.12);
    setTimeout(() => this.playTone(990, "sine", 0.12, 0.12), 70);
  }
  levelUpSound() {
    [440, 554, 659, 880].forEach((n, i) => {
      setTimeout(() => this.playTone(n, "triangle", 0.12, 0.11), i * 80);
    });
  }
  winSound() {
    [440, 554, 659, 880, 1108].forEach((n, i) => {
      setTimeout(() => this.playTone(n, "sine", 0.2, 0.12), i * 100);
    });
  }
  gameOverSound() {
    if (!this.sfxEnabled) return;
    this.init();
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    osc.type = "sawtooth";
    osc.frequency.setValueAtTime(220, this.ctx.currentTime);
    osc.frequency.linearRampToValueAtTime(55, this.ctx.currentTime + 0.45);
    gain.gain.setValueAtTime(0.12, this.ctx.currentTime);
    gain.gain.linearRampToValueAtTime(0.001, this.ctx.currentTime + 0.45);
    osc.connect(gain);
    gain.connect(this.ctx.destination);
    osc.start();
    osc.stop(this.ctx.currentTime + 0.45);
  }

  startBGM() {
    if (this.bgmTimer) return;
    const notes = [110.0, 110.0, 130.81, 146.83, 110.0, 110.0, 164.81, 146.83];
    this.bgmTimer = setInterval(() => {
      if (this.bgmEnabled) {
        this.init();
        const freq = notes[this.noteIndex % notes.length];
        this.noteIndex++;
        const osc = this.ctx.createOscillator();
        const gain = this.ctx.createGain();
        osc.type = "square";
        osc.frequency.setValueAtTime(freq, this.ctx.currentTime);
        gain.gain.setValueAtTime(0.04, this.ctx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.001, this.ctx.currentTime + 0.18);
        osc.connect(gain);
        gain.connect(this.ctx.destination);
        osc.start();
        osc.stop(this.ctx.currentTime + 0.18);
      }
    }, 240);
  }

  stopBGM() {
    if (this.bgmTimer) {
      clearInterval(this.bgmTimer);
      this.bgmTimer = null;
    }
  }
}

// --- Particle FX System ---
class Particle {
  constructor(x, y, color) {
    this.x = x;
    this.y = y;
    this.color = color;
    this.vx = (Math.random() - 0.5) * 5;
    this.vy = (Math.random() - 0.5) * 5;
    this.life = 1.0;
    this.decay = Math.random() * 0.04 + 0.025;
    this.size = Math.random() * 3.5 + 1.5;
  }

  update() {
    this.x += this.vx;
    this.y += this.vy;
    this.life -= this.decay;
  }

  draw(ctx) {
    ctx.save();
    ctx.globalAlpha = Math.max(this.life, 0);
    ctx.fillStyle = this.color;
    ctx.shadowColor = this.color;
    ctx.shadowBlur = 6;
    ctx.fillRect(this.x, this.y, this.size, this.size);
    ctx.restore();
  }
}

// --- Floating Text FX ---
class FloatingText {
  constructor(x, y, text, color = "#e9d5ff") {
    this.x = x;
    this.y = y;
    this.text = text;
    this.color = color;
    this.life = 1.0;
  }

  update() {
    this.y -= 0.7;
    this.life -= 0.022;
  }

  draw(ctx) {
    ctx.save();
    ctx.globalAlpha = Math.max(this.life, 0);
    ctx.font = "bold 11px 'Courier New', monospace";
    ctx.fillStyle = this.color;
    ctx.textAlign = "center";
    ctx.fillText(this.text, this.x, this.y);
    ctx.restore();
  }
}

// --- Dynamic Entities ---
class Ball {
  constructor(canvas, speedMultiplier = 1, trailLen = 8) {
    this.canvas = canvas;
    this.ctx = canvas.getContext("2d");
    this.radius = 5;
    this.trail = [];
    this.trailLen = trailLen;
    this.reset(speedMultiplier);
  }

  reset(speedMultiplier = 1) {
    this.x = this.canvas.width / 2;
    this.y = this.canvas.height - 30;
    this.speed = 3.0 * speedMultiplier;
    const angle = (Math.random() * 0.6 + 0.2) * (Math.random() > 0.5 ? 1 : -1);
    this.dx = Math.sin(angle) * this.speed;
    this.dy = -Math.cos(angle) * this.speed;
    this.trail = [];
  }

  update() {
    this.trail.push({ x: this.x, y: this.y });
    if (this.trail.length > this.trailLen) this.trail.shift();
    this.x += this.dx;
    this.y += this.dy;
  }

  draw() {
    this.trail.forEach((pos, idx) => {
      const alpha = ((idx + 1) / this.trail.length) * 0.45;
      this.ctx.beginPath();
      this.ctx.arc(pos.x, pos.y, this.radius * ((idx + 1) / this.trail.length), 0, Math.PI * 2);
      this.ctx.fillStyle = `rgba(176, 38, 255, ${alpha})`;
      this.ctx.fill();
      this.ctx.closePath();
    });

    this.ctx.save();
    this.ctx.beginPath();
    this.ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
    this.ctx.fillStyle = "#e879f9";
    this.ctx.shadowColor = "#b026ff";
    this.ctx.shadowBlur = 10;
    this.ctx.fill();
    this.ctx.closePath();
    this.ctx.restore();
  }
}

class Paddle {
  constructor(canvas, sizeMultiplier = 1, speedBonus = 0) {
    this.canvas = canvas;
    this.ctx = canvas.getContext("2d");
    this.height = 10;
    this.baseWidth = 76;
    this.width = Math.min(this.baseWidth * sizeMultiplier, 200);
    this.x = (canvas.width - this.width) / 2;
    this.speed = 6.5 + speedBonus;
    this.isMovingRight = false;
    this.isMovingLeft = false;
  }

  updateWidth(sizeMultiplier) {
    this.width = Math.min(this.baseWidth * sizeMultiplier, 200);
    this.clamp();
  }

  moveTo(xPosition) {
    this.x = xPosition - this.width / 2;
    this.clamp();
  }

  clamp() {
    if (this.x < 0) this.x = 0;
    if (this.x > this.canvas.width - this.width) {
      this.x = this.canvas.width - this.width;
    }
  }

  update() {
    if (this.isMovingRight) this.x += this.speed;
    if (this.isMovingLeft) this.x -= this.speed;
    this.clamp();
  }

  draw() {
    this.ctx.save();
    this.ctx.beginPath();
    this.ctx.roundRect(this.x, this.canvas.height - this.height - 4, this.width, this.height, 4);
    this.ctx.fillStyle = "#9D4EDD";
    this.ctx.shadowColor = "#b026ff";
    this.ctx.shadowBlur = 12;
    this.ctx.fill();
    this.ctx.strokeStyle = "#f0abfc";
    this.ctx.lineWidth = 1;
    this.ctx.stroke();
    this.ctx.closePath();
    this.ctx.restore();
  }
}

class Brick {
  constructor(x, y, width, height, color, hp = 1, isGold = false) {
    this.x = x;
    this.y = y;
    this.width = width;
    this.height = height;
    this.color = isGold ? "#eab308" : color;
    this.hp = hp;
    this.maxHp = hp;
    this.isGold = isGold;
    this.isDestroyed = false;
  }

  draw(ctx) {
    if (this.isDestroyed) return;
    ctx.save();
    ctx.beginPath();
    ctx.roundRect(this.x, this.y, this.width, this.height, 3);
    ctx.fillStyle = this.color;
    ctx.globalAlpha = (this.hp / this.maxHp) * 0.65 + 0.35;
    ctx.fill();
    ctx.strokeStyle = this.isGold ? "#fef08a" : this.hp > 1 ? "#f8fafc" : "rgba(255,255,255,0.2)";
    ctx.lineWidth = this.hp > 1 || this.isGold ? 1.5 : 0.8;
    ctx.stroke();
    ctx.closePath();

    if (this.hp > 1) {
      ctx.fillStyle = "#fff";
      ctx.font = "bold 9px monospace";
      ctx.textAlign = "center";
      ctx.fillText(this.hp, this.x + this.width / 2, this.y + this.height / 2 + 3);
    }
    ctx.restore();
  }
}

class PowerUp {
  constructor(x, y, type) {
    this.x = x;
    this.y = y;
    this.type = type;
    this.width = 18;
    this.height = 12;
    this.dy = 1.7;
    this.isCollected = false;
  }

  update() { this.y += this.dy; }

  draw(ctx) {
    if (this.isCollected) return;
    ctx.save();
    const colors = { multiball: "#eab308", expand: "#22c55e", life: "#f43f5e", coin: "#b026ff" };
    const labels = { multiball: "x2", expand: "<>", life: "+♥", coin: "C+" };
    ctx.fillStyle = colors[this.type];
    ctx.shadowColor = colors[this.type];
    ctx.shadowBlur = 8;
    ctx.beginPath();
    ctx.roundRect(this.x, this.y, this.width, this.height, 3);
    ctx.fill();
    ctx.fillStyle = "#0d0116";
    ctx.font = "bold 8px monospace";
    ctx.textAlign = "center";
    ctx.fillText(labels[this.type], this.x + this.width / 2, this.y + 9);
    ctx.restore();
  }
}

// --- Main Engine ---
class Game {
  constructor() {
    this.canvas = document.getElementById("gameCanvas");
    this.ctx = this.canvas.getContext("2d");

    this.audio = new AudioEngine();
    this.lang = localStorage.getItem("bs_lang") || "tr";

    // Save State (auto-initializes all 30 upgrades cleanly)
    this.highScore = parseInt(localStorage.getItem("bs_highscore") || "0");
    this.coins = parseInt(localStorage.getItem("bs_coins") || "0");
    const savedUpg = JSON.parse(localStorage.getItem("bs_upgrades") || "{}");
    this.upgrades = {};
    for (let i = 1; i <= 30; i++) {
      this.upgrades[`upg${i}`] = savedUpg[`upg${i}`] || 1;
    }

    this.score = 0;
    this.lives = 3;
    this.level = 1;
    this.maxLevel = 25;
    this.combo = 0;
    this.shakeTimer = 0;
    this.isPaused = false;
    this.cameFromPause = false;

    this.hudButtons = document.getElementById("hudButtons");
    this.btnPause = document.getElementById("btnPause");

    this.balls = [];
    this.paddle = new Paddle(this.canvas, 1, 0);
    this.bricks = [];
    this.particles = [];
    this.floatingTexts = [];
    this.powerups = [];
    this.isRunning = false;

    this.buildUpgradesUI();
    this.initUI();
    this.bindEvents();
    this.applyLanguage();
  }

  buildUpgradesUI() {
    const container = document.getElementById("upgradesList");
    if (!container) return;
    container.innerHTML = "";
    UPGRADE_DEFS.forEach((u) => {
      const row = document.createElement("div");
      row.className = "upgrade-item";

      const label = document.createElement("span");
      label.id = `upg${u.id}Name`;
      label.innerText = u[this.lang];

      const btn = document.createElement("button");
      btn.id = `btnUpg${u.id}`;
      btn.className = "shop-btn";
      btn.onclick = () => this.buyUpgrade(u.id);

      row.appendChild(label);
      row.appendChild(btn);
      container.appendChild(row);
    });
  }

  setHudButtonsVisible(visible) {
    if (!this.hudButtons) return;
    this.hudButtons.classList.toggle("hidden", !visible);
  }

  togglePause(forcePause = null) {
    if (!this.isRunning) return;
    this.isPaused = forcePause !== null ? forcePause : !this.isPaused;
    if (this.btnPause) this.btnPause.innerText = this.isPaused ? "▶" : "II";

    if (this.isPaused) {
      this.audio.stopBGM();
      this.showScreen("pauseMenu");
      this.render();
    } else {
      this.cameFromPause = false;
      this.showScreen(null);
      if (this.audio.bgmEnabled) this.audio.startBGM();
      requestAnimationFrame(() => this.gameLoop());
    }
  }

  openSettingsFromGame() {
    if (!this.isRunning) return;
    this.isPaused = true;
    this.cameFromPause = true;
    if (this.btnPause) this.btnPause.innerText = "▶";
    this.audio.stopBGM();
    this.showScreen("settingsMenu");
    this.render();
  }

  initUI() {
    document.getElementById("btnStart").onclick = () => this.startGame();
    document.getElementById("btnUpgrades").onclick = () => this.showScreen("upgradesMenu");
    document.getElementById("btnSettings").onclick = () => {
      this.cameFromPause = false;
      this.showScreen("settingsMenu");
    };
    document.getElementById("btnUpgradesBack").onclick = () => this.showScreen("mainMenu");

    if (this.btnPause) this.btnPause.onclick = () => this.togglePause(true);
    document.getElementById("btnHudSettings").onclick = () => this.openSettingsFromGame();
    document.getElementById("btnResume").onclick = () => this.togglePause(false);
    document.getElementById("btnPauseSettings").onclick = () => this.openSettingsFromGame();
    document.getElementById("btnPauseMenu").onclick = () => {
      this.isRunning = false;
      this.isPaused = false;
      this.cameFromPause = false;
      this.audio.stopBGM();
      this.setHudButtonsVisible(false);
      this.showScreen("mainMenu");
    };

    document.getElementById("btnSettingsBack").onclick = () => {
      if (this.cameFromPause) {
        this.cameFromPause = false;
        this.showScreen("pauseMenu");
      } else {
        this.showScreen("mainMenu");
      }
    };

    document.getElementById("btnWinRestart").onclick = () => this.startGame();
    document.getElementById("btnWinMenu").onclick = () => this.showScreen("mainMenu");
    document.getElementById("btnLoseRestart").onclick = () => this.startGame();
    document.getElementById("btnLoseMenu").onclick = () => this.showScreen("mainMenu");

    document.getElementById("btnToggleSfx").onclick = (e) => {
      this.audio.sfxEnabled = !this.audio.sfxEnabled;
      e.target.innerText = this.audio.sfxEnabled ? "ON" : "OFF";
    };
    document.getElementById("btnToggleBgm").onclick = (e) => {
      this.audio.bgmEnabled = !this.audio.bgmEnabled;
      e.target.innerText = this.audio.bgmEnabled ? "ON" : "OFF";
      if (!this.audio.bgmEnabled) this.audio.stopBGM();
      else if (this.isRunning && !this.isPaused) this.audio.startBGM();
    };

    document.getElementById("btnLang").onclick = () => {
      this.lang = this.lang === "en" ? "tr" : "en";
      localStorage.setItem("bs_lang", this.lang);
      this.applyLanguage();
    };

    this.updateUIValues();
  }

  applyLanguage() {
    const t = TRANSLATIONS[this.lang];
    document.getElementById("titleText").innerText = t.title;
    document.getElementById("menuHeading").innerText = t.title;
    document.getElementById("lblHighScore").innerText = t.highScore;
    document.getElementById("btnStart").innerText = t.start;
    document.getElementById("btnUpgrades").innerText = t.upgrades;
    document.getElementById("btnSettings").innerText = t.settings;
    document.getElementById("upgradesHeading").innerText = t.upgrades;
    document.getElementById("lblCoins").innerText = t.coins;
    document.getElementById("btnUpgradesBack").innerText = t.back;
    document.getElementById("pauseHeading").innerText = t.pause;
    document.getElementById("btnResume").innerText = t.resume;
    document.getElementById("btnPauseSettings").innerText = t.pauseSettings;
    document.getElementById("btnPauseMenu").innerText = t.mainMenu;
    document.getElementById("settingsHeading").innerText = t.settings;
    document.getElementById("lblSfx").innerText = t.sfx;
    document.getElementById("lblBgm").innerText = t.bgm;
    document.getElementById("lblLang").innerText = t.lang;
    document.getElementById("btnLang").innerText = this.lang.toUpperCase();
    document.getElementById("btnSettingsBack").innerText = t.back;
    document.getElementById("winHeading").innerText = t.win;
    document.getElementById("lblFinalScoreWin").innerText = t.score;
    document.getElementById("btnWinRestart").innerText = t.playAgain;
    document.getElementById("btnWinMenu").innerText = t.mainMenu;
    document.getElementById("loseHeading").innerText = t.lose;
    document.getElementById("lblFinalScoreLose").innerText = t.score;
    document.getElementById("btnLoseRestart").innerText = t.tryAgain;
    document.getElementById("btnLoseMenu").innerText = t.mainMenu;

    UPGRADE_DEFS.forEach((u) => {
      const el = document.getElementById(`upg${u.id}Name`);
      if (el) el.innerText = u[this.lang];
    });
  }

  getUpgradeCost(id) {
    const def = UPGRADE_DEFS[id - 1];
    const lvl = this.upgrades[`upg${id}`];
    return Math.floor(lvl * def.baseCost);
  }

  updateUIValues() {
    document.getElementById("valHighScore").innerText = this.highScore.toLocaleString();
    document.getElementById("valCoins").innerText = this.coins.toLocaleString();

    for (let i = 1; i <= 30; i++) {
      const lvl = this.upgrades[`upg${i}`];
      const cost = this.getUpgradeCost(i);
      const btn = document.getElementById(`btnUpg${i}`);
      if (btn) {
        btn.innerText = `LVL ${lvl} (${cost}C)`;
        btn.disabled = this.coins < cost;
      }
    }
  }

  buyUpgrade(id) {
    const cost = this.getUpgradeCost(id);
    if (this.coins >= cost) {
      this.coins -= cost;
      this.upgrades[`upg${id}`]++;
      this.audio.powerupHit();
      localStorage.setItem("bs_coins", this.coins);
      localStorage.setItem("bs_upgrades", JSON.stringify(this.upgrades));
      this.updateUIValues();
    }
  }

  showScreen(id) {
    document.querySelectorAll(".menu-screen").forEach(s => s.classList.remove("active"));
    if (id) document.getElementById(id).classList.add("active");
  }

  initBricks() {
    const rows = Math.min(4 + Math.floor((this.level - 1) / 3), 6);
    const cols = 7;
    const width = 56;
    const height = 15;
    const padding = 6;
    const offsetTop = 36;
    const offsetLeft = (this.canvas.width - (cols * (width + padding) - padding)) / 2;
    const colors = ["#b026ff", "#9D4EDD", "#ec4899", "#38bdf8", "#a855f7", "#22c55e"];
    const goldChance = Math.min(0.03 + (this.upgrades.upg21 - 1) * 0.03, 0.45);

    this.bricks = [];
    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        let hp = 1;
        if (this.level >= 2 && r === 0) hp = 2;
        if (this.level >= 5 && r <= 1 && c % 2 === 0) hp = 3;
        if (this.level >= 10 && r === 0) hp = 4;
        if (this.level >= 20 && r <= 1) hp = 5;
        const isGold = Math.random() < goldChance;
        this.bricks.push(new Brick(
          c * (width + padding) + offsetLeft,
          r * (height + padding) + offsetTop,
          width,
          height,
          colors[r % colors.length],
          hp,
          isGold
        ));
      }
    }
  }

  bindEvents() {
    document.addEventListener("keydown", (e) => {
      this.audio.init();
      if (e.key === "p" || e.key === "P" || e.key === "Escape") {
        if (this.isRunning) {
          this.togglePause();
        }
      }
      if (e.key === "Right" || e.key === "ArrowRight" || e.key === "d" || e.key === "D") {
        this.paddle.isMovingRight = true;
      }
      if (e.key === "Left" || e.key === "ArrowLeft" || e.key === "a" || e.key === "A") {
        this.paddle.isMovingLeft = true;
      }
    });

    document.addEventListener("keyup", (e) => {
      if (e.key === "Right" || e.key === "ArrowRight" || e.key === "d" || e.key === "D") {
        this.paddle.isMovingRight = false;
      }
      if (e.key === "Left" || e.key === "ArrowLeft" || e.key === "a" || e.key === "A") {
        this.paddle.isMovingLeft = false;
      }
    });

    document.addEventListener("mousemove", (e) => {
      if (!this.isRunning || this.isPaused) return;
      const rect = this.canvas.getBoundingClientRect();
      const relativeX = (e.clientX - rect.left) * (this.canvas.width / rect.width);
      this.paddle.moveTo(relativeX);
    });

    const handleTouchMove = (e) => {
      if (!this.isRunning || this.isPaused) return;
      e.preventDefault();
      if (e.touches.length > 0) {
        const rect = this.canvas.getBoundingClientRect();
        const scale = this.canvas.width / rect.width;
        const relativeX = (e.touches[0].clientX - rect.left) * scale;
        this.paddle.moveTo(relativeX);
      }
    };

    const handleTouchStart = (e) => {
      if (!this.isRunning || this.isPaused) return;
      e.preventDefault();
      this.audio.init();
      handleTouchMove(e);
    };

    this.canvas.addEventListener("touchstart", handleTouchStart, { passive: false });
    this.canvas.addEventListener("touchmove", handleTouchMove, { passive: false });
  }

  getBallSpeedMultiplier() {
    return 1 + (this.upgrades.upg2 - 1) * 0.05 + (this.upgrades.upg24 - 1) * 0.03 + (this.level - 1) * 0.04;
  }

  getTrailLen() {
    return Math.min(8 + (this.upgrades.upg17 - 1) * 2, 24);
  }

  startGame() {
    this.score = 0;
    this.level = 1;
    this.combo = 0;
    this.isPaused = false;
    this.cameFromPause = false;
    this.lives = 3 + (this.upgrades.upg3 - 1);

    const paddleScale = 1 + (this.upgrades.upg1 - 1) * 0.12 + (this.upgrades.upg20 - 1) * 0.08;
    const paddleSpeedBonus = (this.upgrades.upg8 - 1) * 0.6;
    this.paddle = new Paddle(this.canvas, paddleScale, paddleSpeedBonus);

    const startBalls = Math.min(1 + Math.floor((this.upgrades.upg14 - 1) / 2), 4);
    this.balls = [];
    for (let i = 0; i < startBalls; i++) {
      this.balls.push(new Ball(this.canvas, this.getBallSpeedMultiplier(), this.getTrailLen()));
    }

    this.particles = [];
    this.floatingTexts = [];
    this.powerups = [];

    this.initBricks();
    this.showScreen(null);
    this.isRunning = true;
    if (this.btnPause) this.btnPause.innerText = "II";
    this.setHudButtonsVisible(true);
    if (this.audio.bgmEnabled) this.audio.startBGM();

    requestAnimationFrame(() => this.gameLoop());
  }

  nextLevel() {
    if (this.level >= this.maxLevel) {
      const megaBonus = 10000 * this.upgrades.upg5;
      this.coins += megaBonus;
      this.score += 50000 * this.upgrades.upg6;
      this.floatingTexts.push(
        new FloatingText(
          this.canvas.width / 2,
          this.canvas.height / 2,
          `+${megaBonus.toLocaleString()} ${TRANSLATIONS[this.lang].coins}!`,
          "#eab308"
        )
      );
      this.endGame(true);
      return;
    }

    const levelCoinBonus = (this.upgrades.upg16 - 1) * 20 * this.upgrades.upg5;
    if (levelCoinBonus > 0) this.coins += levelCoinBonus;

    this.level++;
    this.combo = 0;
    this.audio.levelUpSound();
    this.balls = [new Ball(this.canvas, this.getBallSpeedMultiplier(), this.getTrailLen())];
    this.powerups = [];
    this.initBricks();
    this.floatingTexts.push(
      new FloatingText(
        this.canvas.width / 2,
        this.canvas.height / 2,
        `${TRANSLATIONS[this.lang].level} ${this.level}/${this.maxLevel}!`,
        "#f0abfc"
      )
    );
  }

  spawnExplosion(x, y, color, count = 12) {
    for (let i = 0; i < count; i++) {
      this.particles.push(new Particle(x, y, color));
    }
  }

  handleCollisions() {
    for (let i = this.powerups.length - 1; i >= 0; i--) {
      const p = this.powerups[i];
      p.update();
      if (!p.isCollected && p.y + p.height >= this.canvas.height - this.paddle.height - 4 &&
          p.x + p.width >= this.paddle.x && p.x <= this.paddle.x + this.paddle.width) {
        p.isCollected = true;
        this.audio.powerupHit();
        if (p.type === "multiball") {
          this.balls.push(new Ball(this.canvas, this.getBallSpeedMultiplier(), this.getTrailLen()));
          this.floatingTexts.push(new FloatingText(p.x, p.y, "+1 BALL", "#eab308"));
        } else if (p.type === "life") {
          this.lives++;
          this.floatingTexts.push(new FloatingText(p.x, p.y, "+1 LIFE", "#f43f5e"));
        } else if (p.type === "expand") {
          this.paddle.width = Math.min(this.paddle.width + 14 + this.upgrades.upg13 * 2, 210);
          this.floatingTexts.push(new FloatingText(p.x, p.y, "EXPAND!", "#22c55e"));
        } else if (p.type === "coin") {
          const bonus = (5 + this.upgrades.upg12 * 3) * this.upgrades.upg5;
          this.coins += bonus;
          this.floatingTexts.push(new FloatingText(p.x, p.y, `+${bonus}C`, "#d8b4fe"));
        }
        this.powerups.splice(i, 1);
      } else if (p.y > this.canvas.height) {
        this.powerups.splice(i, 1);
      }
    }

    for (let i = this.balls.length - 1; i >= 0; i--) {
      const ball = this.balls[i];
      ball.update();

      if (ball.x + ball.dx > this.canvas.width - ball.radius || ball.x + ball.dx < ball.radius) {
        ball.dx = -ball.dx;
        this.audio.wallHit();
      }

      if (ball.y + ball.dy < ball.radius) {
        ball.dy = -ball.dy;
        this.audio.wallHit();
      } else if (ball.y + ball.dy > this.canvas.height - ball.radius - 4) {
        if (ball.x > this.paddle.x && ball.x < this.paddle.x + this.paddle.width && ball.dy > 0) {
          const hitPos = (ball.x - (this.paddle.x + this.paddle.width / 2)) / (this.paddle.width / 2);
          const angle = hitPos * (Math.PI / 3);
          const currentSpeed = Math.hypot(ball.dx, ball.dy);
          ball.dx = Math.sin(angle) * currentSpeed;
          ball.dy = -Math.cos(angle) * currentSpeed;
          this.combo = 0;
          this.audio.paddleHit();
        } else if (ball.y > this.canvas.height) {
          this.balls.splice(i, 1);
          if (this.balls.length === 0) {
            this.lives--;
            this.shakeTimer = 10;
            this.combo = 0;
            if (this.lives > 0) {
              this.balls.push(new Ball(this.canvas, this.getBallSpeedMultiplier(), this.getTrailLen()));
            } else {
              this.endGame(false);
              return;
            }
          }
        }
      }

      for (const brick of this.bricks) {
        if (!brick.isDestroyed) {
          if (ball.x + ball.radius > brick.x && ball.x - ball.radius < brick.x + brick.width &&
              ball.y + ball.radius > brick.y && ball.y - ball.radius < brick.y + brick.height) {
            ball.dy = -ball.dy;

            let dmg = 1;
            const critChance = Math.min((this.upgrades.upg9 - 1) * 0.05 + (this.upgrades.upg18 - 1) * 0.03, 0.75);
            if (Math.random() < critChance) dmg += 1;
            if (this.upgrades.upg10 >= 3) dmg += Math.floor(this.upgrades.upg10 / 3);
            if (this.upgrades.upg25 >= 2) dmg += 1;
            brick.hp -= dmg;

            if (brick.hp <= 0) {
              brick.isDestroyed = true;
              this.combo++;

              const scoreMult = 1 + (this.upgrades.upg6 - 1) * 0.25 + (this.upgrades.upg28 - 1) * 0.4;
              const comboBonus = this.combo > 1 ? this.combo * (2 + this.upgrades.upg7 + this.upgrades.upg23) : 0;
              const pts = Math.floor((10 * this.level + comboBonus) * scoreMult);
              this.score += pts;

              const baseCoin = brick.isGold ? 10 : 1;
              const overdrive = 1 + (this.upgrades.upg26 - 1) * 0.25 + (this.upgrades.upg30 - 1) * 0.5;
              const earnedCoins = Math.ceil((baseCoin + (this.upgrades.upg15 - 1)) * this.upgrades.upg5 * overdrive);
              this.coins += earnedCoins;

              this.shakeTimer = 4;
              this.audio.brickHit(this.combo);
              this.spawnExplosion(brick.x + brick.width / 2, brick.y + brick.height / 2, brick.color, 14);
              if (this.combo >= 2) {
                this.floatingTexts.push(new FloatingText(brick.x + brick.width / 2, brick.y, `${this.combo}x!`, "#f0abfc"));
              }

              const dropChance = Math.min(0.18 + (this.upgrades.upg4 - 1) * 0.04 + (this.upgrades.upg11 - 1) * 0.02 + (this.upgrades.upg29 - 1) * 0.02, 0.65);
              if (Math.random() < dropChance) {
                const types = ["multiball", "expand", "life", "coin"];
                this.powerups.push(new PowerUp(brick.x + brick.width / 2, brick.y, types[Math.floor(Math.random() * types.length)]));
              }

              if (this.bricks.every(b => b.isDestroyed)) {
                this.nextLevel();
                return;
              }
            } else {
              this.audio.armorHit();
              this.spawnExplosion(ball.x, ball.y, "#f8fafc", 5);
            }
            break;
          }
        }
      }
    }
  }

  endGame(isWin) {
    this.isRunning = false;
    this.isPaused = false;
    this.cameFromPause = false;
    this.audio.stopBGM();
    this.setHudButtonsVisible(false);

    if (this.score > this.highScore) {
      this.highScore = this.score;
      localStorage.setItem("bs_highscore", this.highScore);
    }
    localStorage.setItem("bs_coins", this.coins);
    this.updateUIValues();

    if (isWin) {
      this.audio.winSound();
      document.getElementById("valFinalScoreWin").innerText = this.score.toLocaleString();
      this.showScreen("winMenu");
    } else {
      this.audio.gameOverSound();
      document.getElementById("valFinalScoreLose").innerText = this.score.toLocaleString();
      this.showScreen("loseMenu");
    }
  }

  render() {
    this.ctx.save();
    if (this.shakeTimer > 0) {
      const dx = (Math.random() - 0.5) * 4;
      const dy = (Math.random() - 0.5) * 4;
      this.ctx.translate(dx, dy);
      this.shakeTimer--;
    }

    this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);

    this.ctx.strokeStyle = "rgba(157, 78, 221, 0.08)";
    this.ctx.lineWidth = 1;
    for (let x = 0; x < this.canvas.width; x += 32) {
      this.ctx.beginPath(); this.ctx.moveTo(x, 0); this.ctx.lineTo(x, this.canvas.height); this.ctx.stroke();
    }
    for (let y = 0; y < this.canvas.height; y += 32) {
      this.ctx.beginPath(); this.ctx.moveTo(0, y); this.ctx.lineTo(this.canvas.width, y); this.ctx.stroke();
    }

    for (const brick of this.bricks) brick.draw(this.ctx);
    for (const ball of this.balls) ball.draw();
    for (const powerup of this.powerups) powerup.draw(this.ctx);
    this.paddle.draw();

    for (let i = this.particles.length - 1; i >= 0; i--) {
      this.particles[i].update();
      this.particles[i].draw(this.ctx);
      if (this.particles[i].life <= 0) this.particles.splice(i, 1);
    }

    for (let i = this.floatingTexts.length - 1; i >= 0; i--) {
      this.floatingTexts[i].update();
      this.floatingTexts[i].draw(this.ctx);
      if (this.floatingTexts[i].life <= 0) this.floatingTexts.splice(i, 1);
    }

    const t = TRANSLATIONS[this.lang];
    this.ctx.font = "bold 11px 'Courier New', monospace";
    this.ctx.fillStyle = "#d8b4fe";
    this.ctx.textAlign = "left";
    this.ctx.fillText(`${t.score}: ${this.score.toLocaleString()}`, 10, 18);
    this.ctx.fillText(`${t.level}: ${this.level}/${this.maxLevel}`, 135, 18);
    this.ctx.fillStyle = "#f43f5e";
    this.ctx.fillText(`${t.lives}: ${this.lives}`, 235, 18);
    this.ctx.fillStyle = "#eab308";
    this.ctx.textAlign = "right";
    this.ctx.fillText(`${t.coins}: ${this.coins.toLocaleString()}`, this.canvas.width - 10, 18);

    if (this.isPaused) {
      this.ctx.fillStyle = "rgba(13, 1, 22, 0.7)";
      this.ctx.fillRect(0, 0, this.canvas.width, this.canvas.height);
      this.ctx.fillStyle = "#b026ff";
      this.ctx.font = "bold 24px monospace";
      this.ctx.textAlign = "center";
      this.ctx.fillText(t.pause, this.canvas.width / 2, this.canvas.height / 2);
    }

    this.ctx.restore();
  }

  gameLoop() {
    if (!this.isRunning || this.isPaused) {
      if (this.isPaused) this.render();
      return;
    }
    this.paddle.update();
    this.handleCollisions();
    this.render();
    requestAnimationFrame(() => this.gameLoop());
  }
}

// Instantiate Game
const game = new Game();
