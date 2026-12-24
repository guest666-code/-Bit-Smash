(() => {
  "use strict";

  const CANVAS_W = 480;
  const CANVAS_H = 320;
  const STORAGE_KEY = "bit_smash_v43_save";
  const MAX_UPGRADE_LEVEL = 5;

  const DIFFICULTIES = {
    easy: { ballSpeedMult: 0.86, paddleMult: 1.18, brickHpMult: 0.85, livesBonus: 1, scoreMult: 0.85, coinMult: 0.9 },
    normal: { ballSpeedMult: 1.0, paddleMult: 1.0, brickHpMult: 1.0, livesBonus: 0, scoreMult: 1.0, coinMult: 1.0 },
    hard: { ballSpeedMult: 1.2, paddleMult: 0.88, brickHpMult: 1.25, livesBonus: 0, scoreMult: 1.35, coinMult: 1.3 }
  };

  const I18N = {
    tr: {
      title: "BIT SMASH", highScore: "YÜKSEK SKOR", start: "BAŞLA", leaderboard: "TOP-5 LİDERLİK",
      quests: "GÜNLÜK GÖREVLER", upgrades: "GÜÇLENDİRMELER", settings: "AYARLAR", resume: "DEVAM ET",
      mainMenu: "ANA MENÜ", back: "GERİ", pause: "DURAKLATILDI", win: "KAZANDIN!", lose: "OYUN BİTTİ",
      restart: "TEKRAR OYNA", retry: "TEKRAR DENE", coins: "JETON", buyAffordable: "UYGUNLARI AL",
      reset: "SIFIRLA", sfx: "Ses Efektleri", bgm: "Arka Plan Müziği", shake: "Ekran Sarsıntısı",
      difficulty: "Zorluk", lang: "Dil", comboRecord: "KOMBO REKORU", score: "SKOR",
      claim: "AL", claimed: "ALINDI", maxLevel: "MAX", cloudStatus: "Firebase Top-5 (Bulut)",
      offlineStatus: "Yerel Rekor (Çevrimdışı)", emptyLb: "Henüz bulut skoru yok.",
      modeClassic: "KLASİK", modeEndless: "SONSUZ", modeBlitz: "BLITZ 90S",
      streak: (d, m) => `🔥 SERİ: ${d} GÜN (${m.toFixed(2)}x)`
    },
    en: {
      title: "BIT SMASH", highScore: "HIGH SCORE", start: "START", leaderboard: "TOP-5 BOARD",
      quests: "DAILY QUESTS", upgrades: "UPGRADES", settings: "SETTINGS", resume: "RESUME",
      mainMenu: "MAIN MENU", back: "BACK", pause: "PAUSED", win: "YOU WIN!", lose: "GAME OVER",
      restart: "PLAY AGAIN", retry: "TRY AGAIN", coins: "COINS", buyAffordable: "BUY AFFORDABLE",
      reset: "RESET", sfx: "Sound Effects", bgm: "Background Music", shake: "Screen Shake",
      difficulty: "Difficulty", lang: "Language", comboRecord: "COMBO RECORD", score: "SCORE",
      claim: "CLAIM", claimed: "CLAIMED", maxLevel: "MAX", cloudStatus: "Firebase Top-5 (Cloud)",
      offlineStatus: "Local Record (Offline)", emptyLb: "No cloud scores yet.",
      modeClassic: "CLASSIC", modeEndless: "ENDLESS", modeBlitz: "BLITZ 90S",
      streak: (d, m) => `🔥 STREAK: ${d} DAYS (${m.toFixed(2)}x)`
    }
  };

  const UPGRADE_DEFS = [
    { id: "u01_wide", baseCost: 18, tr: "Geniş Palet", en: "Wide Paddle" },
    { id: "u02_magnet", baseCost: 24, tr: "Mıknatıs Palet", en: "Magnet Paddle" },
    { id: "u03_turbo", baseCost: 20, tr: "Turbo Palet", en: "Turbo Paddle" },
    { id: "u04_grip", baseCost: 22, tr: "Kavis Kontrolü", en: "Curve Grip" },
    { id: "u05_bumper", baseCost: 28, tr: "Tampon Kalkan", en: "Bumper Edge" },
    { id: "u06_power", baseCost: 22, tr: "Hasar Gücü", en: "Ball Power" },
    { id: "u07_crit", baseCost: 30, tr: "Kritik Vuruş", en: "Crit Strike" },
    { id: "u08_pierce", baseCost: 34, tr: "Delici Top", en: "Pierce Ball" },
    { id: "u09_explosive", baseCost: 38, tr: "Patlayıcı Top", en: "Blast Ball" },
    { id: "u10_nova", baseCost: 42, tr: "Mor Nova", en: "Purple Nova" },
    { id: "u11_speed", baseCost: 20, tr: "Top Hızı", en: "Ball Speed" },
    { id: "u12_spin", baseCost: 25, tr: "Spin İvmesi", en: "Spin Boost" },
    { id: "u13_drop", baseCost: 26, tr: "Düşüş Hızı", en: "Drop Speed" },
    { id: "u14_reflex", baseCost: 24, tr: "Refleks Sekme", en: "Reflex Bounce" },
    { id: "u15_hyper", baseCost: 36, tr: "Hiper Çizgi", en: "Hyper Dash" },
    { id: "u16_multi", baseCost: 45, tr: "Çoklu Top", en: "Multi-Ball" },
    { id: "u17_twin", baseCost: 40, tr: "İkiz Başlangıç", en: "Twin Start" },
    { id: "u18_split", baseCost: 48, tr: "Bölünme Şansı", en: "Split Chance" },
    { id: "u19_orbit", baseCost: 52, tr: "Yörünge Topu", en: "Orbit Ball" },
    { id: "u20_swarm", baseCost: 60, tr: "Sürü Modu", en: "Swarm Mode" },
    { id: "u21_shield", baseCost: 35, tr: "Alt Kalkan", en: "Bottom Shield" },
    { id: "u22_life", baseCost: 50, tr: "Ekstra Can", en: "Extra Life" },
    { id: "u23_armor", baseCost: 32, tr: "Zırh Kaplama", en: "Armor Plating" },
    { id: "u24_regen", baseCost: 44, tr: "Kalkan Dolumu", en: "Shield Regen" },
    { id: "u25_grace", baseCost: 38, tr: "Son Şans", en: "Last Grace" },
    { id: "u26_coin", baseCost: 22, tr: "Jeton Avcısı", en: "Coin Hunter" },
    { id: "u27_score", baseCost: 24, tr: "Skor Çarpanı", en: "Score Boost" },
    { id: "u28_dropRate", baseCost: 28, tr: "Kapsül Şansı", en: "Drop Rate" },
    { id: "u29_combo", baseCost: 30, tr: "Kombo Koruması", en: "Combo Keeper" },
    { id: "u30_jackpot", baseCost: 55, tr: "Siber Jackpot", en: "Cyber Jackpot" }
  ];

  const DROP_TYPES = [
    { type: "W", color: "#38bdf8", label: "W" },
    { type: "M", color: "#e879f9", label: "M" },
    { type: "P", color: "#f97316", label: "P" },
    { type: "S", color: "#22c55e", label: "S" },
    { type: "L", color: "#f43f5e", label: "♥" },
    { type: "C", color: "#eab308", label: "🪙" }
  ];

  const QUEST_TEMPLATES = [
    { id: "bricks_60", target: 60, reward: 60, metric: "bricks", tr: "60 tuğla kır", en: "Break 60 bricks" },
    { id: "combo_12", target: 12, reward: 80, metric: "combo", tr: "12x komboya ulaş", en: "Reach 12x combo" },
    { id: "coins_120", target: 120, reward: 95, metric: "coinsEarned", tr: "120 jeton topla", en: "Earn 120 coins" },
    { id: "games_3", target: 3, reward: 70, metric: "games", tr: "3 el tamamla", en: "Finish 3 runs" }
  ];

  function todayKey() {
    const d = new Date();
    return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
  }

  function yesterdayKey() {
    const d = new Date(Date.now() - 86400000);
    return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
  }

  function getComboTier(combo) {
    if (combo >= 40) return { label: "PURPLEGOD", cls: "tier-purplegod" };
    if (combo >= 25) return { label: "CYBER", cls: "tier-cyber" };
    if (combo >= 15) return { label: "PRO", cls: "tier-pro" };
    if (combo >= 7) return { label: "NEON", cls: "tier-neon" };
    return { label: "ROOKIE", cls: "" };
  }

  // İlk sürümdeki AudioEngine (BGM, SFX'ten bağımsız)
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
        if (AudioCtx) this.ctx = new AudioCtx();
      }
      if (this.ctx && this.ctx.state === "suspended") this.ctx.resume().catch(() => {});
    }

    playTone(freq, type, duration, vol = 0.1) {
      if (!this.sfxEnabled) return;
      this.init();
      if (!this.ctx) return;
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
    brickHit(combo = 1) { this.playTone(Math.min(480 + combo * 35, 1100), "square", 0.07, 0.09); }
    armorHit() { this.playTone(220, "sawtooth", 0.06, 0.08); }
    powerupHit() {
      this.playTone(660, "sine", 0.08, 0.12);
      setTimeout(() => this.playTone(990, "sine", 0.12, 0.12), 70);
    }
    winSound() {
      [440, 554, 659, 880, 1108].forEach((n, i) => setTimeout(() => this.playTone(n, "sine", 0.2, 0.12), i * 100));
    }
    gameOverSound() {
      if (!this.sfxEnabled) return;
      this.init();
      if (!this.ctx) return;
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
      if (this.bgmTimer || !this.bgmEnabled) return;
      const notes = [110.0, 110.0, 130.81, 146.83, 110.0, 110.0, 164.81, 146.83];
      this.bgmTimer = setInterval(() => {
        if (!this.bgmEnabled) return;
        this.init();
        if (!this.ctx) return;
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
      }, 240);
    }

    stopBGM() {
      if (this.bgmTimer) {
        clearInterval(this.bgmTimer);
        this.bgmTimer = null;
      }
    }
  }

  class BitSmashGame {
    constructor() {
      this.canvas = document.getElementById("gameCanvas");
      this.ctx = this.canvas.getContext("2d");
      this.audio = new AudioEngine();
      this.state = this.loadState();
      this.syncSettingsToAudio();

      this.mode = "classic";
      this.lbMode = "classic";
      this.screen = "mainMenu";
      this.running = false;
      this.paused = false;
      this.lastTime = 0;

      this.score = 0;
      this.lives = 3;
      this.level = 1;
      this.combo = 0;
      this.runBestCombo = 0;
      this.blitzLeft = 90;
      this.shieldActive = false;
      this.wideTimer = 0;
      this.pierceTimer = 0;
      this.shakeTime = 0;

      this.paddle = { x: CANVAS_W / 2 - 42, y: CANVAS_H - 22, w: 84, h: 10, vx: 0, prevX: CANVAS_W / 2 - 42 };
      this.balls = [];
      this.bricks = [];
      this.drops = [];
      this.particles = [];
      this.keys = { left: false, right: false };

      this.bindUI();
      this.applyLocalization();
      this.refreshMenuUI();
      this.buildLevel(1);
      this.syncCloudOnBoot();

      requestAnimationFrame((ts) => this.loop(ts));
    }

    defaultUpgrades() {
      const map = {};
      for (const u of UPGRADE_DEFS) map[u.id] = 0;
      return map;
    }

    defaultState() {
      return {
        coins: 0, bestCombo: 0,
        highScores: { classic: 0, endless: 0, blitz: 0 },
        upgrades: this.defaultUpgrades(),
        settings: { sfx: true, bgm: true, shake: true, difficulty: "normal", lang: "tr" },
        streak: { count: 0, lastClaimDay: "" },
        quests: { day: todayKey(), progress: { bricks: 0, combo: 0, coinsEarned: 0, games: 0 }, claimed: {} }
      };
    }

    loadState() {
      const base = this.defaultState();
      try {
        const raw = localStorage.getItem(STORAGE_KEY);
        if (!raw) return base;
        const parsed = JSON.parse(raw);
        const merged = {
          ...base, ...parsed,
          highScores: { ...base.highScores, ...(parsed.highScores || {}) },
          upgrades: { ...base.upgrades, ...(parsed.upgrades || {}) },
          settings: { ...base.settings, ...(parsed.settings || {}) },
          streak: { ...base.streak, ...(parsed.streak || {}) },
          quests: {
            ...base.quests, ...(parsed.quests || {}),
            progress: { ...base.quests.progress, ...((parsed.quests && parsed.quests.progress) || {}) },
            claimed: { ...((parsed.quests && parsed.quests.claimed) || {}) }
          }
        };
        for (const u of UPGRADE_DEFS) {
          merged.upgrades[u.id] = Math.max(0, Math.min(MAX_UPGRADE_LEVEL, Number(merged.upgrades[u.id] || 0)));
        }
        if (merged.quests.day !== todayKey()) {
          merged.quests = { day: todayKey(), progress: { bricks: 0, combo: 0, coinsEarned: 0, games: 0 }, claimed: {} };
        }
        return merged;
      } catch {
        return base;
      }
    }

    saveState(pushCloud = false) {
      try { localStorage.setItem(STORAGE_KEY, JSON.stringify(this.state)); } catch {}
      if (pushCloud && window.firebaseScoreSync) {
        window.firebaseScoreSync.saveCoins(this.state.coins).catch(() => {});
      }
    }

    syncSettingsToAudio() {
      this.audio.sfxEnabled = Boolean(this.state.settings.sfx);
      this.audio.bgmEnabled = Boolean(this.state.settings.bgm);
    }

    async syncCloudOnBoot() {
      if (!window.firebaseScoreSync) return;
      const ok = await window.firebaseScoreSync.init();
      if (!ok) return;
      const profile = await window.firebaseScoreSync.fetchProfile();
      if (profile && typeof profile.coins === "number") {
        const cloudCoins = Math.floor(profile.coins);
        if (cloudCoins > this.state.coins) {
          this.state.coins = cloudCoins;
          this.saveState(false);
          this.refreshMenuUI();
        } else if (this.state.coins > cloudCoins) {
          await window.firebaseScoreSync.saveCoins(this.state.coins);
        }
      }
    }

    upg(id) { return Number(this.state.upgrades[id] || 0); }

    getUpgradeCost(id, level = null) {
      const def = UPGRADE_DEFS.find((u) => u.id === id);
      if (!def) return Infinity;
      const lvl = level === null ? this.upg(id) : level;
      if (lvl >= MAX_UPGRADE_LEVEL) return Infinity;
      return Math.round(def.baseCost * (1 + lvl * 0.55));
    }

    getDifficultyCfg() { return DIFFICULTIES[this.state.settings.difficulty] || DIFFICULTIES.normal; }

    bindUI() {
      const on = (id, ev, fn) => { const el = document.getElementById(id); if (el) el.addEventListener(ev, fn); };
      on("btnStart", "click", () => this.startGame());
      on("btnLeaderboard", "click", () => this.openLeaderboard());
      on("btnLeaderboardBack", "click", () => this.showScreen("mainMenu"));
      on("btnQuests", "click", () => this.openQuests());
      on("btnQuestsBack", "click", () => this.showScreen("mainMenu"));
      on("btnUpgrades", "click", () => this.openUpgrades());
      on("btnUpgradesBack", "click", () => this.showScreen("mainMenu"));
      on("btnSettings", "click", () => this.showScreen("settingsMenu"));
      on("btnSettingsBack", "click", () => this.showScreen(this.running && this.paused ? "pauseMenu" : "mainMenu"));
      on("btnPause", "click", () => this.togglePause(true));
      on("btnHudSettings", "click", () => { this.togglePause(true); this.showScreen("settingsMenu"); });
      on("btnResume", "click", () => this.togglePause(false));
      on("btnPauseSettings", "click", () => this.showScreen("settingsMenu"));
      on("btnPauseMenu", "click", () => this.returnToMenu());
      on("btnWinRestart", "click", () => this.startGame());
      on("btnWinMenu", "click", () => this.returnToMenu());
      on("btnLoseRestart", "click", () => this.startGame());
      on("btnLoseMenu", "click", () => this.returnToMenu());

      document.querySelectorAll(".mode-btn[data-mode]").forEach((btn) => {
        btn.addEventListener("click", () => {
          this.mode = btn.dataset.mode;
          document.querySelectorAll(".mode-btn[data-mode]").forEach((b) => b.classList.toggle("active", b === btn));
          this.refreshMenuUI();
        });
      });

      document.querySelectorAll(".lb-mode-btn").forEach((btn) => {
        btn.addEventListener("click", () => {
          this.lbMode = btn.dataset.lbMode;
          document.querySelectorAll(".lb-mode-btn").forEach((b) => b.classList.toggle("active", b === btn));
          this.renderLeaderboard();
        });
      });

      on("btnBuyAffordable", "click", () => this.buyAffordableUpgrades());
      on("btnResetUpgrades", "click", () => this.resetUpgrades());

      on("btnToggleSfx", "click", () => {
        this.state.settings.sfx = !this.state.settings.sfx;
        this.syncSettingsToAudio();
        this.saveState(false);
        this.refreshSettingsUI();
      });

      on("btnToggleBgm", "click", () => {
        this.state.settings.bgm = !this.state.settings.bgm;
        this.syncSettingsToAudio();
        if (this.state.settings.bgm && this.running && !this.paused) this.audio.startBGM();
        else this.audio.stopBGM();
        this.saveState(false);
        this.refreshSettingsUI();
      });

      on("btnToggleShake", "click", () => {
        this.state.settings.shake = !this.state.settings.shake;
        this.saveState(false);
        this.refreshSettingsUI();
      });

      document.querySelectorAll(".diff-btn").forEach((btn) => {
        btn.addEventListener("click", () => {
          this.state.settings.difficulty = btn.dataset.diff;
          this.saveState(false);
          this.refreshSettingsUI();
        });
      });

      on("btnLang", "click", () => {
        this.state.settings.lang = this.state.settings.lang === "tr" ? "en" : "tr";
        this.saveState(false);
        this.applyLocalization();
        this.refreshMenuUI();
      });

      window.addEventListener("keydown", (e) => {
        this.audio.init();
        if (e.key === "ArrowLeft" || e.key === "a" || e.key === "A") this.keys.left = true;
        if (e.key === "ArrowRight" || e.key === "d" || e.key === "D") this.keys.right = true;
        if ((e.key === "p" || e.key === "P" || e.key === "Escape") && this.running) this.togglePause(!this.paused);
      });

      window.addEventListener("keyup", (e) => {
        if (e.key === "ArrowLeft" || e.key === "a" || e.key === "A") this.keys.left = false;
        if (e.key === "ArrowRight" || e.key === "d" || e.key === "D") this.keys.right = false;
      });

      const movePaddleFromClientX = (clientX) => {
        const rect = this.canvas.getBoundingClientRect();
        if (!rect.width) return;
        const x = ((clientX - rect.left) / rect.width) * CANVAS_W;
        this.paddle.x = Math.max(0, Math.min(CANVAS_W - this.paddle.w, x - this.paddle.w / 2));
      };

      this.canvas.addEventListener("mousemove", (e) => { if (this.running && !this.paused) movePaddleFromClientX(e.clientX); });
      this.canvas.addEventListener("touchmove", (e) => {
        if (!this.running || this.paused) return;
        if (e.touches && e.touches[0]) { e.preventDefault(); movePaddleFromClientX(e.touches[0].clientX); }
      }, { passive: false });
    }

    t(key) {
      const lang = this.state.settings.lang === "en" ? "en" : "tr";
      return I18N[lang][key] || I18N.tr[key] || key;
    }

    applyLocalization() {
      const setText = (id, val) => { const el = document.getElementById(id); if (el) el.textContent = val; };
      setText("titleText", this.t("title")); setText("menuHeading", this.t("title"));
      setText("lblHighScore", this.t("highScore")); setText("btnStart", this.t("start"));
      setText("btnLeaderboard", this.t("leaderboard")); setText("leaderboardHeading", this.t("leaderboard"));
      setText("btnQuests", this.t("quests")); setText("questsHeading", this.t("quests"));
      setText("btnUpgrades", this.t("upgrades")); setText("upgradesHeading", this.t("upgrades"));
      setText("btnSettings", this.t("settings")); setText("settingsHeading", this.t("settings"));
      setText("btnResume", this.t("resume")); setText("pauseHeading", this.t("pause"));
      setText("winHeading", this.t("win")); setText("loseHeading", this.t("lose"));
      setText("btnWinRestart", this.t("restart")); setText("btnLoseRestart", this.t("retry"));
      setText("lblCoins", this.t("coins")); setText("lblCoinsQuest", this.t("coins"));
      setText("btnBuyAffordable", this.t("buyAffordable")); setText("btnResetUpgrades", this.t("reset"));
      setText("lblSfx", this.t("sfx")); setText("lblBgm", this.t("bgm")); setText("lblShake", this.t("shake"));
      setText("lblDifficulty", this.t("difficulty")); setText("lblLang", this.t("lang"));
      setText("lblFinalScoreWin", this.t("score")); setText("lblFinalScoreLose", this.t("score"));

      document.querySelectorAll(".back-btn").forEach((btn) => {
        btn.textContent = btn.id.includes("Menu") ? this.t("mainMenu") : this.t("back");
      });
      const modeMap = { classic: "modeClassic", endless: "modeEndless", blitz: "modeBlitz" };
      document.querySelectorAll(".mode-btn[data-mode]").forEach((b) => { b.textContent = this.t(modeMap[b.dataset.mode]); });
      document.querySelectorAll(".lb-mode-btn").forEach((b) => { b.textContent = this.t(modeMap[b.dataset.lbMode]); });
      this.refreshSettingsUI();
    }

    refreshSettingsUI() {
      const s = this.state.settings;
      const setBtn = (id, on) => { const el = document.getElementById(id); if (el) el.textContent = on ? "ON" : "OFF"; };
      setBtn("btnToggleSfx", s.sfx); setBtn("btnToggleBgm", s.bgm); setBtn("btnToggleShake", s.shake);
      const langBtn = document.getElementById("btnLang");
      if (langBtn) langBtn.textContent = s.lang.toUpperCase();
      document.querySelectorAll(".diff-btn").forEach((btn) => btn.classList.toggle("active", btn.dataset.diff === s.difficulty));
    }

    refreshMenuUI() {
      const tier = getComboTier(this.state.bestCombo);
      const badge = document.getElementById("comboBadge");
      if (badge) {
        badge.className = `combo-badge ${tier.cls}`.trim();
        badge.textContent = `🏆 ${this.t("comboRecord")}: ${this.state.bestCombo} · ${tier.label}`;
      }
      const hs = this.state.highScores || {};
      const valHs = document.getElementById("valHighScore");
      if (valHs) valHs.textContent = Number(hs[this.mode] || 0).toLocaleString("tr-TR");
      const strip = document.getElementById("modeScoresStrip");
      if (strip) strip.textContent = `K: ${Number(hs.classic || 0).toLocaleString("tr-TR")} · S: ${Number(hs.endless || 0).toLocaleString("tr-TR")} · B: ${Number(hs.blitz || 0).toLocaleString("tr-TR")}`;
      const cStr = Number(this.state.coins || 0).toLocaleString("tr-TR");
      const vc1 = document.getElementById("valCoins");
      const vc2 = document.getElementById("valCoinsQuest");
      if (vc1) vc1.textContent = cStr;
      if (vc2) vc2.textContent = cStr;
    }

    showScreen(id) {
      this.screen = id;
      document.querySelectorAll(".menu-screen").forEach((el) => el.classList.toggle("active", el.id === id));
      const hud = document.getElementById("hudButtons");
      if (hud) hud.classList.toggle("hidden", !(this.running && !this.paused && id === "game"));
    }

    startGame() {
      const diff = this.getDifficultyCfg();
      this.score = 0;
      this.lives = 3 + diff.livesBonus + this.upg("u22_life");
      this.level = 1;
      this.combo = 0;
      this.runBestCombo = 0;
      this.blitzLeft = 90;
      this.shieldActive = this.upg("u21_shield") > 0;
      this.wideTimer = 0;
      this.pierceTimer = 0;
      this.drops = [];
      this.particles = [];

      const baseW = 78 + this.upg("u01_wide") * 8 + this.upg("u05_bumper") * 3;
      this.paddle.w = Math.min(165, Math.round(baseW * diff.paddleMult));
      this.paddle.x = (CANVAS_W - this.paddle.w) / 2;
      this.paddle.prevX = this.paddle.x;

      this.buildLevel(1);
      const startBalls = 1 + (this.upg("u17_twin") >= 3 ? 1 : 0) + (this.upg("u16_multi") >= 5 ? 1 : 0);
      this.spawnBalls(startBalls);

      this.running = true;
      this.paused = false;
      this.showScreen("game");
      this.audio.startBGM();
      this.audio.powerupHit();
    }

    togglePause(forcePause = null) {
      if (!this.running) return;
      this.paused = forcePause === null ? !this.paused : Boolean(forcePause);
      if (this.paused) { this.audio.stopBGM(); this.showScreen("pauseMenu"); }
      else { this.audio.startBGM(); this.showScreen("game"); }
    }

    returnToMenu() {
      this.running = false;
      this.paused = false;
      this.audio.stopBGM();
      this.refreshMenuUI();
      this.showScreen("mainMenu");
    }

    spawnBalls(count) {
      const diff = this.getDifficultyCfg();
      const speedBonus = this.upg("u11_speed") * 10 + this.upg("u15_hyper") * 6;
      const baseSpeed = (220 + speedBonus + (this.level - 1) * 5) * diff.ballSpeedMult;
      this.balls = [];
      for (let i = 0; i < count; i++) {
        const angle = -Math.PI / 2 + (i - (count - 1) / 2) * 0.25;
        this.balls.push({ x: CANVAS_W / 2, y: CANVAS_H - 42, r: 5.2, vx: Math.cos(angle) * baseSpeed, vy: Math.sin(angle) * baseSpeed, trail: [] });
      }
    }

    buildLevel(lvl) {
      const diff = this.getDifficultyCfg();
      const rows = Math.min(7, 3 + Math.floor((lvl - 1) / 2));
      const cols = 10;
      const gap = 4;
      const marginX = 16;
      const brickW = (CANVAS_W - marginX * 2 - gap * (cols - 1)) / cols;
      const brickH = 15;
      const palette = ["#b026ff", "#9D4EDD", "#c084fc", "#e879f9", "#38bdf8", "#22c55e", "#eab308"];
      this.bricks = [];
      for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
          const baseHp = 1 + Math.floor((r + lvl - 1) / 3);
          const hp = Math.max(1, Math.round(baseHp * diff.brickHpMult));
          const isGold = Math.random() < 0.06;
          this.bricks.push({
            x: marginX + c * (brickW + gap),
            y: 44 + r * (brickH + gap),
            w: brickW, h: brickH, hp, maxHp: hp, isGold,
            color: isGold ? "#eab308" : palette[(r + lvl) % palette.length]
          });
        }
      }
    }

    spawnDrop(x, y) {
      if (Math.random() > 0.22 + this.upg("u28_dropRate") * 0.05) return;
      const item = DROP_TYPES[Math.floor(Math.random() * DROP_TYPES.length)];
      this.drops.push({ x, y, w: 20, h: 14, vy: 78 + this.upg("u13_drop") * 7, type: item.type, color: item.color, label: item.label });
    }

    applyDrop(type) {
      if (type === "W") { this.wideTimer = 10; this.paddle.w = Math.min(180, this.paddle.w + 26); }
      else if (type === "M" && this.balls.length < 5) {
        const src = this.balls[0] || { x: CANVAS_W / 2, y: CANVAS_H - 50, vx: 160, vy: -200, r: 5.2 };
        this.balls.push({ ...src, vx: -src.vx || 150, vy: -Math.abs(src.vy || 200), trail: [] });
      } else if (type === "P") this.pierceTimer = 8;
      else if (type === "S") this.shieldActive = true;
      else if (type === "L") this.lives = Math.min(9, this.lives + 1);
      else if (type === "C") {
        const bonus = 15 + this.upg("u30_jackpot") * 10;
        this.state.coins += bonus;
        this.trackQuest("coinsEarned", bonus);
        this.saveState(true);
      }
      this.audio.powerupHit();
    }

    addParticles(x, y, color, count = 8) {
      for (let i = 0; i < count; i++) {
        const a = Math.random() * Math.PI * 2;
        const sp = 40 + Math.random() * 110;
        this.particles.push({ x, y, vx: Math.cos(a) * sp, vy: Math.sin(a) * sp, life: 0.35 + Math.random() * 0.25, color });
      }
    }

    trackQuest(metric, amount) {
      const p = this.state.quests.progress;
      if (metric === "combo") p.combo = Math.max(p.combo || 0, amount);
      else p[metric] = (p[metric] || 0) + amount;
      this.saveState(false);
    }

    finishRun(won) {
      this.running = false;
      this.paused = false;
      this.audio.stopBGM();
      const finalScore = Math.floor(this.score);
      if (finalScore > Number(this.state.highScores[this.mode] || 0)) this.state.highScores[this.mode] = finalScore;
      if (this.runBestCombo > this.state.bestCombo) this.state.bestCombo = this.runBestCombo;
      this.trackQuest("games", 1);
      this.saveState(true);
      if (window.firebaseScoreSync) {
        window.firebaseScoreSync.submitHighScore(this.mode, Math.max(finalScore, this.state.highScores[this.mode]), this.state.bestCombo).catch(() => {});
      }
      const tier = getComboTier(this.state.bestCombo);
      const comboLine = `🏆 ${this.t("comboRecord")}: ${this.runBestCombo} (${tier.label})`;
      if (won) {
        document.getElementById("winComboText").textContent = comboLine;
        document.getElementById("valFinalScoreWin").textContent = finalScore.toLocaleString("tr-TR");
        this.audio.winSound();
        this.showScreen("winMenu");
      } else {
        document.getElementById("loseComboText").textContent = comboLine;
        document.getElementById("valFinalScoreLose").textContent = finalScore.toLocaleString("tr-TR");
        this.audio.gameOverSound();
        this.showScreen("loseMenu");
      }
    }

    openLeaderboard() { this.showScreen("leaderboardMenu"); this.renderLeaderboard(); }

    async renderLeaderboard() {
      const list = document.getElementById("leaderboardList");
      const status = document.getElementById("leaderboardStatus");
      if (!list) return;
      list.innerHTML = `<div class="lb-row"><span>...</span></div>`;
      let rows = [];
      let cloudOk = false;
      if (window.firebaseScoreSync) {
        rows = await window.firebaseScoreSync.fetchTopScores(this.lbMode, 5);
        cloudOk = window.firebaseScoreSync.enabled && window.firebaseScoreSync.initialized;
      }
      if (status) status.textContent = cloudOk ? this.t("cloudStatus") : this.t("offlineStatus");
      if (!rows.length) {
        const localScore = Number(this.state.highScores[this.lbMode] || 0);
        const tag = window.firebaseScoreSync ? window.firebaseScoreSync.getPlayerTag() : "Purpleguy";
        if (localScore > 0) rows = [{ player: tag, score: localScore }];
      }
      if (!rows.length) { list.innerHTML = `<div class="lb-row"><span>${this.t("emptyLb")}</span></div>`; return; }
      list.innerHTML = rows.slice(0, 5).map((r, i) => `<div class="lb-row"><span><span class="lb-rank">#${i + 1}</span>${String(r.player || "Player")}</span><span class="lb-score">${Number(r.score || 0).toLocaleString("tr-TR")}</span></div>`).join("");
    }

    openQuests() { this.showScreen("questsMenu"); this.renderQuests(); }

    renderQuests() {
      const streak = this.state.streak || { count: 0 };
      const mult = 1 + Math.min(0.5, (streak.count || 0) * 0.05);
      const streakEl = document.getElementById("streakText");
      if (streakEl) streakEl.textContent = this.t("streak")(streak.count || 0, mult);
      const vc = document.getElementById("valCoinsQuest");
      if (vc) vc.textContent = Number(this.state.coins || 0).toLocaleString("tr-TR");
      const list = document.getElementById("questsList");
      if (!list) return;
      const lang = this.state.settings.lang === "en" ? "en" : "tr";
      list.innerHTML = QUEST_TEMPLATES.map((q) => {
        const cur = Math.min(q.target, Number(this.state.quests.progress[q.metric] || 0));
        const claimed = Boolean(this.state.quests.claimed[q.id]);
        const reward = Math.round(q.reward * mult);
        const ready = cur >= q.target && !claimed;
        return `<div class="quest-item"><div class="quest-meta"><span>${q[lang]} (+${reward} 🪙)</span><span class="quest-progress">${cur}/${q.target}</span></div><button class="claim-btn" data-quest-id="${q.id}" ${ready ? "" : "disabled"}>${claimed ? this.t("claimed") : this.t("claim")}</button></div>`;
      }).join("");
      list.querySelectorAll(".claim-btn").forEach((btn) => btn.addEventListener("click", () => this.claimQuest(btn.dataset.questId)));
    }

    claimQuest(id) {
      const q = QUEST_TEMPLATES.find((item) => item.id === id);
      if (!q || this.state.quests.claimed[id] || Number(this.state.quests.progress[q.metric] || 0) < q.target) return;
      const today = todayKey();
      if (this.state.streak.lastClaimDay !== today) {
        this.state.streak.count = this.state.streak.lastClaimDay === yesterdayKey() ? (this.state.streak.count || 0) + 1 : 1;
        this.state.streak.lastClaimDay = today;
      }
      const mult = 1 + Math.min(0.5, (this.state.streak.count || 0) * 0.05);
      this.state.coins += Math.round(q.reward * mult);
      this.state.quests.claimed[id] = true;
      this.saveState(true);
      this.audio.powerupHit();
      this.renderQuests();
      this.refreshMenuUI();
    }

    openUpgrades() { this.showScreen("upgradesMenu"); this.renderUpgrades(); }

    renderUpgrades() {
      const vc = document.getElementById("valCoins");
      if (vc) vc.textContent = Number(this.state.coins || 0).toLocaleString("tr-TR");
      const list = document.getElementById("upgradesList");
      if (!list) return;
      const lang = this.state.settings.lang === "en" ? "en" : "tr";
      list.innerHTML = UPGRADE_DEFS.map((u, idx) => {
        const lvl = this.upg(u.id);
        const maxed = lvl >= MAX_UPGRADE_LEVEL;
        const cost = this.getUpgradeCost(u.id, lvl);
        return `<div class="upgrade-item"><span>${idx + 1}. ${u[lang]} <small>(${lvl}/${MAX_UPGRADE_LEVEL})</small></span><button class="shop-btn" data-upg="${u.id}" ${!maxed && this.state.coins >= cost ? "" : "disabled"}>${maxed ? this.t("maxLevel") : `${cost} 🪙`}</button></div>`;
      }).join("");
      list.querySelectorAll(".shop-btn").forEach((btn) => btn.addEventListener("click", () => this.buyUpgrade(btn.dataset.upg)));
    }

    buyUpgrade(id) {
      const lvl = this.upg(id);
      if (lvl >= MAX_UPGRADE_LEVEL) return;
      const cost = this.getUpgradeCost(id, lvl);
      if (this.state.coins < cost) return;
      this.state.coins -= cost;
      this.state.upgrades[id] = lvl + 1;
      this.saveState(true);
      this.audio.powerupHit();
      this.renderUpgrades();
      this.refreshMenuUI();
    }

    buyAffordableUpgrades() {
      let bought = false;
      for (let g = 0; g < 160; g++) {
        let bestId = null, bestCost = Infinity;
        for (const u of UPGRADE_DEFS) {
          const lvl = this.upg(u.id);
          if (lvl >= MAX_UPGRADE_LEVEL) continue;
          const cost = this.getUpgradeCost(u.id, lvl);
          if (cost <= this.state.coins && cost < bestCost) { bestCost = cost; bestId = u.id; }
        }
        if (!bestId) break;
        this.state.coins -= bestCost;
        this.state.upgrades[bestId] = this.upg(bestId) + 1;
        bought = true;
      }
      if (bought) { this.saveState(true); this.audio.powerupHit(); this.renderUpgrades(); this.refreshMenuUI(); }
    }

    resetUpgrades() {
      let refund = 0;
      for (const u of UPGRADE_DEFS) {
        const lvl = this.upg(u.id);
        for (let l = 0; l < lvl; l++) refund += this.getUpgradeCost(u.id, l);
      }
      this.state.coins += refund;
      this.state.upgrades = this.defaultUpgrades();
      this.saveState(true);
      this.audio.wallHit();
      this.renderUpgrades();
      this.refreshMenuUI();
    }

    update(dt) {
      if (this.shakeTime > 0) this.shakeTime = Math.max(0, this.shakeTime - dt);
      if (this.wideTimer > 0) { this.wideTimer -= dt; if (this.wideTimer <= 0) this.paddle.w = Math.max(68, this.paddle.w - 26); }
      if (this.pierceTimer > 0) this.pierceTimer = Math.max(0, this.pierceTimer - dt);

      for (let i = this.particles.length - 1; i >= 0; i--) {
        const pt = this.particles[i];
        pt.x += pt.vx * dt; pt.y += pt.vy * dt; pt.life -= dt;
        if (pt.life <= 0) this.particles.splice(i, 1);
      }

      for (let i = this.drops.length - 1; i >= 0; i--) {
        const d = this.drops[i];
        d.y += d.vy * dt;
        if (this.running && !this.paused && d.y + d.h >= this.paddle.y && d.y <= this.paddle.y + this.paddle.h && d.x + d.w >= this.paddle.x && d.x <= this.paddle.x + this.paddle.w) {
          this.applyDrop(d.type); this.drops.splice(i, 1); continue;
        }
        if (d.y > CANVAS_H + 20) this.drops.splice(i, 1);
      }

      if (!this.running || this.paused) return;
      if (this.mode === "blitz") { this.blitzLeft -= dt; if (this.blitzLeft <= 0) { this.blitzLeft = 0; this.finishRun(true); return; } }

      const diff = this.getDifficultyCfg();
      this.paddle.prevX = this.paddle.x;
      const pSpeed = 340 * diff.paddleMult * (1 + this.upg("u03_turbo") * 0.08);
      if (this.keys.left) this.paddle.x -= pSpeed * dt;
      if (this.keys.right) this.paddle.x += pSpeed * dt;
      this.paddle.x = Math.max(0, Math.min(CANVAS_W - this.paddle.w, this.paddle.x));
      this.paddle.vx = (this.paddle.x - this.paddle.prevX) / Math.max(0.001, dt);

      const powerDmg = 1 + Math.floor(this.upg("u06_power") / 2) + (this.upg("u10_nova") >= 5 ? 1 : 0);
      const critChance = this.upg("u07_crit") * 0.07;
      const pierceChance = Math.min(0.85, this.upg("u08_pierce") * 0.12) + (this.pierceTimer > 0 ? 0.65 : 0);

      for (let bIdx = this.balls.length - 1; bIdx >= 0; bIdx--) {
        const ball = this.balls[bIdx];
        ball.trail.push({ x: ball.x, y: ball.y });
        if (ball.trail.length > 9) ball.trail.shift();
        ball.x += ball.vx * dt; ball.y += ball.vy * dt;

        if (ball.x - ball.r < 0) { ball.x = ball.r; ball.vx = Math.abs(ball.vx); this.audio.wallHit(); }
        else if (ball.x + ball.r > CANVAS_W) { ball.x = CANVAS_W - ball.r; ball.vx = -Math.abs(ball.vx); this.audio.wallHit(); }
        if (ball.y - ball.r < 24) { ball.y = 24 + ball.r; ball.vy = Math.abs(ball.vy); this.audio.wallHit(); }

        if (ball.vy > 0 && ball.y + ball.r >= this.paddle.y && ball.y - ball.r <= this.paddle.y + this.paddle.h && ball.x >= this.paddle.x - ball.r && ball.x <= this.paddle.x + this.paddle.w + ball.r) {
          const hitNorm = Math.max(-1, Math.min(1, (ball.x - (this.paddle.x + this.paddle.w / 2)) / (this.paddle.w / 2)));
          const speed = Math.hypot(ball.vx, ball.vy);
          const spin = Math.max(-0.35, Math.min(0.35, this.paddle.vx * (0.0006 + this.upg("u12_spin") * 0.0001)));
          const angle = -Math.PI / 2 + hitNorm * (1.02 + this.upg("u04_grip") * 0.04) + spin;
          ball.vx = Math.cos(angle) * speed; ball.vy = Math.sin(angle) * speed;
          ball.y = this.paddle.y - ball.r - 0.5;
          this.audio.paddleHit();
        }

        for (let i = this.bricks.length - 1; i >= 0; i--) {
          const br = this.bricks[i];
          if (ball.x + ball.r > br.x && ball.x - ball.r < br.x + br.w && ball.y + ball.r > br.y && ball.y - ball.r < br.y + br.h) {
            const isCrit = Math.random() < critChance;
            br.hp -= powerDmg * (isCrit ? 2 : 1);
            this.combo += 1;
            this.runBestCombo = Math.max(this.runBestCombo, this.combo);
            this.trackQuest("combo", this.runBestCombo);
            const mult = (1 + Math.min(2.5, this.combo * 0.05)) * diff.scoreMult * (1 + this.upg("u27_score") * 0.1);
            this.score += Math.round(25 * mult);

            if (br.hp <= 0) {
              const coinGain = Math.max(1, Math.round((3 + this.upg("u26_coin") + (br.isGold ? 6 : 0)) * diff.coinMult));
              this.state.coins += coinGain;
              this.trackQuest("bricks", 1);
              this.trackQuest("coinsEarned", coinGain);
              this.addParticles(br.x + br.w / 2, br.y + br.h / 2, br.color, 10);
              this.spawnDrop(br.x + br.w / 2 - 10, br.y + br.h);
              this.bricks.splice(i, 1);
              this.audio.brickHit(this.combo);
            } else {
              this.addParticles(ball.x, ball.y, "#f8fafc", 5);
              this.audio.armorHit();
            }

            if (this.state.settings.shake) this.shakeTime = 0.08;
            if (Math.random() > pierceChance) {
              const minOverlap = Math.min(ball.x + ball.r - br.x, br.x + br.w - (ball.x - ball.r), ball.y + ball.r - br.y, br.y + br.h - (ball.y - ball.r));
              if (minOverlap === ball.y + ball.r - br.y || minOverlap === br.y + br.h - (ball.y - ball.r)) ball.vy *= -1;
              else ball.vx *= -1;
            }
            break;
          }
        }
        if (ball.y - ball.r > CANVAS_H) this.balls.splice(bIdx, 1);
      }

      if (this.balls.length === 0) {
        if (Math.random() >= this.upg("u29_combo") * 0.14) this.combo = 0;
        if (this.shieldActive) { this.shieldActive = false; this.spawnBalls(1); this.audio.powerupHit(); }
        else {
          this.lives -= 1;
          if (this.lives <= 0) { this.finishRun(false); return; }
          this.shieldActive = this.upg("u24_regen") >= 4;
          this.spawnBalls(1);
          this.audio.armorHit();
        }
      }

      if (this.bricks.length === 0) {
        if (this.mode === "classic" && this.level >= 25) { this.finishRun(true); return; }
        this.level += 1;
        this.score += 250 * this.level;
        this.buildLevel(this.level);
        if (this.balls.length === 0) this.spawnBalls(1);
        this.audio.powerupHit();
      }
    }

    draw() {
      const ctx = this.ctx;
      ctx.save();
      ctx.fillStyle = "#0d0116";
      ctx.fillRect(0, 0, CANVAS_W, CANVAS_H);
      if (this.shakeTime > 0 && this.state.settings.shake) ctx.translate((Math.random() - 0.5) * 5, (Math.random() - 0.5) * 5);

      ctx.strokeStyle = "rgba(157, 78, 221, 0.08)";
      ctx.lineWidth = 1;
      for (let x = 0; x < CANVAS_W; x += 32) { ctx.beginPath(); ctx.moveTo(x, 24); ctx.lineTo(x, CANVAS_H); ctx.stroke(); }
      for (let y = 24; y < CANVAS_H; y += 32) { ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(CANVAS_W, y); ctx.stroke(); }

      ctx.fillStyle = "#170426";
      ctx.fillRect(0, 0, CANVAS_W, 24);
      ctx.strokeStyle = "#581c87";
      ctx.beginPath(); ctx.moveTo(0, 24); ctx.lineTo(CANVAS_W, 24); ctx.stroke();

      ctx.fillStyle = "#f3e8ff";
      ctx.font = "bold 10.5px 'Courier New', monospace";
      const modeTag = this.mode === "endless" ? "SONSUZ" : this.mode === "blitz" ? "BLITZ" : "KLASİK";
      const lvlTag = this.mode === "endless" ? `∞${this.level}` : `${this.level}/25`;
      const rightTag = this.mode === "blitz" ? `⏱${Math.ceil(this.blitzLeft)}s` : `❤${this.lives}`;
      ctx.fillText(`[${modeTag}] LVL:${lvlTag} SKOR:${Math.floor(this.score)} x${this.combo}`, 8, 16);
      ctx.textAlign = "right";
      ctx.fillStyle = "#eab308";
      ctx.fillText(`🪙${this.state.coins}  `, CANVAS_W - 36, 16);
      ctx.fillStyle = "#f43f5e";
      ctx.fillText(rightTag, CANVAS_W - 8, 16);
      ctx.textAlign = "left";

      for (const br of this.bricks) {
        ctx.beginPath();
        ctx.roundRect(br.x, br.y, br.w, br.h, 3);
        ctx.fillStyle = br.color;
        ctx.globalAlpha = (br.hp / br.maxHp) * 0.65 + 0.35;
        ctx.fill();
        ctx.globalAlpha = 1;
        ctx.strokeStyle = br.isGold ? "#fef08a" : br.hp > 1 ? "#f8fafc" : "rgba(255,255,255,0.22)";
        ctx.lineWidth = br.hp > 1 || br.isGold ? 1.4 : 0.8;
        ctx.stroke();
        if (br.hp > 1) {
          ctx.fillStyle = "#ffffff";
          ctx.font = "bold 9px 'Courier New', monospace";
          ctx.textAlign = "center";
          ctx.textBaseline = "middle";
          ctx.fillText(String(br.hp), br.x + br.w / 2, br.y + br.h / 2 + 0.5);
        }
      }
      ctx.textAlign = "left"; ctx.textBaseline = "alphabetic";

      for (const d of this.drops) {
        ctx.beginPath(); ctx.roundRect(d.x, d.y, d.w, d.h, 3);
        ctx.fillStyle = "#170426"; ctx.fill();
        ctx.strokeStyle = d.color; ctx.lineWidth = 1.5; ctx.stroke();
        ctx.fillStyle = d.color; ctx.font = "bold 9px 'Courier New', monospace"; ctx.textAlign = "center";
        ctx.fillText(d.label, d.x + d.w / 2, d.y + 10);
      }
      ctx.textAlign = "left";

      if (this.shieldActive) { ctx.fillStyle = "#22c55e"; ctx.fillRect(0, CANVAS_H - 5, CANVAS_W, 3); }

      ctx.save();
      ctx.beginPath(); ctx.roundRect(this.paddle.x, this.paddle.y, this.paddle.w, this.paddle.h, 4);
      ctx.fillStyle = this.pierceTimer > 0 ? "#f97316" : "#9D4EDD";
      ctx.shadowColor = "#b026ff"; ctx.shadowBlur = 12; ctx.fill();
      ctx.strokeStyle = "#f0abfc"; ctx.lineWidth = 1; ctx.stroke();
      ctx.restore();

      for (const ball of this.balls) {
        (ball.trail || []).forEach((pos, idx) => {
          const alpha = ((idx + 1) / Math.max(1, ball.trail.length)) * 0.45;
          ctx.beginPath();
          ctx.arc(pos.x, pos.y, ball.r * ((idx + 1) / Math.max(1, ball.trail.length)), 0, Math.PI * 2);
          ctx.fillStyle = `rgba(176, 38, 255, ${alpha})`;
          ctx.fill();
        });
        ctx.save();
        ctx.beginPath(); ctx.arc(ball.x, ball.y, ball.r, 0, Math.PI * 2);
        ctx.fillStyle = this.pierceTimer > 0 ? "#fde047" : "#e879f9";
        ctx.shadowColor = "#b026ff"; ctx.shadowBlur = 10; ctx.fill();
        ctx.restore();
      }

      for (const pt of this.particles) {
        ctx.save();
        ctx.globalAlpha = Math.max(0, pt.life * 2);
        ctx.fillStyle = pt.color; ctx.shadowColor = pt.color; ctx.shadowBlur = 6;
        ctx.fillRect(pt.x, pt.y, 3.5, 3.5);
        ctx.restore();
      }
      ctx.restore();
    }

    loop(ts) {
      if (!this.lastTime) this.lastTime = ts;
      const dt = Math.min(0.033, (ts - this.lastTime) / 1000);
      this.lastTime = ts;
      this.update(dt);
      this.draw();
      requestAnimationFrame((nextTs) => this.loop(nextTs));
    }
  }

  window.addEventListener("DOMContentLoaded", () => { window.bitSmashGame = new BitSmashGame(); });
})();
