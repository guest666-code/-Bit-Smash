// Bit Smash v4.3 - Firebase Firestore Liderlik & Jeton Profili Senkronu
const FIREBASE_CONFIG = {
  apiKey: "AIzaSyBvtpL9H6-_Oboat5MNyk1dZ0rmqpKhRsk",
  authDomain: "bit-smash.firebaseapp.com",
  databaseURL: "https://bit-smash-default-rtdb.firebaseio.com",
  projectId: "bit-smash",
  storageBucket: "bit-smash.firebasestorage.app",
  messagingSenderId: "621087229324",
  appId: "1:621087229324:web:add41054d6d026bd8742a9",
  measurementId: "G-FV8K3HP5W4"
};

const FIREBASE_SDK_VERSION = "13.5.1";
const VALID_MODES = new Set(["classic", "endless", "blitz"]);
const PLAYER_TAG_STORAGE_KEY = "bs_player_tag";

class FirebaseScoreSync {
  constructor() {
    this.enabled = Boolean(FIREBASE_CONFIG.apiKey && FIREBASE_CONFIG.projectId);
    this.db = null;
    this.fs = null;
    this.initialized = false;
    this.lastError = "";
    this._initPromise = null;
  }

  async init() {
    if (!this.enabled) return false;
    if (this.initialized) return true;
    if (this._initPromise) return this._initPromise;

    this._initPromise = (async () => {
      try {
        if (typeof window !== "undefined" && window.location && window.location.protocol === "file:") {
          this.lastError = "file:// protokolünde bulut senkronu kapalı";
          this.enabled = false;
          return false;
        }

        const [{ initializeApp, getApps, getApp }, firestore] = await Promise.all([
          import(`https://www.gstatic.com/firebasejs/${FIREBASE_SDK_VERSION}/firebase-app.js`),
          import(`https://www.gstatic.com/firebasejs/${FIREBASE_SDK_VERSION}/firebase-firestore.js`)
        ]);

        const app = getApps().length ? getApp() : initializeApp(FIREBASE_CONFIG);
        this.db = firestore.getFirestore(app);
        this.fs = firestore;
        this.initialized = true;
        this.lastError = "";
        return true;
      } catch (err) {
        this.lastError = (err && err.message) || "Firebase SDK yüklenemedi";
        this.enabled = false;
        return false;
      } finally {
        this._initPromise = null;
      }
    })();

    return this._initPromise;
  }

  sanitizeTag(raw) {
    const clean = String(raw || "")
      .trim()
      .replace(/[^a-zA-Z0-9_-]/g, "")
      .slice(0, 24);
    return clean.length >= 2 ? clean : "";
  }

  getPlayerTag() {
    try {
      const saved = this.sanitizeTag(localStorage.getItem(PLAYER_TAG_STORAGE_KEY));
      if (saved) return saved;
      const generated = `Purpleguy_${Math.floor(1000 + Math.random() * 9000)}`;
      localStorage.setItem(PLAYER_TAG_STORAGE_KEY, generated);
      return generated;
    } catch {
      return "Purpleguy_1987";
    }
  }

  setPlayerTag(newTag) {
    const clean = this.sanitizeTag(newTag);
    if (!clean) return false;
    try {
      localStorage.setItem(PLAYER_TAG_STORAGE_KEY, clean);
      return true;
    } catch {
      return false;
    }
  }

  normalizeMode(mode) {
    const m = String(mode || "classic").toLowerCase();
    return VALID_MODES.has(m) ? m : "classic";
  }

  async submitHighScore(mode, score, bestCombo = 0) {
    if (!(await this.init())) return false;
    try {
      const cleanMode = this.normalizeMode(mode);
      const player = this.getPlayerTag();
      const safeScore = Math.max(0, Math.min(50000000, Math.floor(Number(score) || 0)));
      const safeCombo = Math.max(0, Math.floor(Number(bestCombo) || 0));
      const docId = `${player}_${cleanMode}`;

      const ref = this.fs.doc(this.db, "bit_smash_scores", docId);
      const existing = await this.fs.getDoc(ref);
      const prevScore = existing.exists() ? Number(existing.data().score || 0) : 0;
      const prevCombo = existing.exists() ? Number(existing.data().bestCombo || 0) : 0;

      await this.fs.setDoc(
        ref,
        {
          player,
          mode: cleanMode,
          score: Math.max(prevScore, safeScore),
          bestCombo: Math.max(prevCombo, safeCombo),
          updatedAt: Date.now()
        },
        { merge: true }
      );
      this.lastError = "";
      return true;
    } catch (err) {
      this.lastError = (err && err.message) || "Skor kaydedilemedi";
      return false;
    }
  }

  async fetchTopScores(mode, limitCount = 5) {
    if (!(await this.init())) return [];
    const cleanMode = this.normalizeMode(mode);
    const safeLimit = Math.max(1, Math.min(20, Math.floor(Number(limitCount) || 5)));

    try {
      const q = this.fs.query(
        this.fs.collection(this.db, "bit_smash_scores"),
        this.fs.where("mode", "==", cleanMode),
        this.fs.orderBy("score", "desc"),
        this.fs.limit(safeLimit)
      );
      const snap = await this.fs.getDocs(q);
      this.lastError = "";
      return snap.docs.map((doc) => doc.data());
    } catch (err) {
      // Composite index henüz yoksa fallback olarak mode filtresiyle çekip istemcide sırala
      try {
        const fallbackQ = this.fs.query(
          this.fs.collection(this.db, "bit_smash_scores"),
          this.fs.where("mode", "==", cleanMode)
        );
        const snap = await this.fs.getDocs(fallbackQ);
        this.lastError = "";
        return snap.docs
          .map((doc) => doc.data())
          .sort((a, b) => Number(b.score || 0) - Number(a.score || 0))
          .slice(0, safeLimit);
      } catch (fallbackErr) {
        this.lastError =
          (fallbackErr && fallbackErr.message) ||
          (err && err.message) ||
          "Liderlik tablosu alınamadı";
        return [];
      }
    }
  }

  async fetchProfile(playerTag) {
    if (!(await this.init())) return null;
    const tag = this.sanitizeTag(playerTag || this.getPlayerTag());
    if (!tag) return null;

    try {
      const ref = this.fs.doc(this.db, "bit_smash_profiles", tag);
      const snap = await this.fs.getDoc(ref);
      this.lastError = "";
      return snap.exists() ? snap.data() : null;
    } catch (err) {
      this.lastError = (err && err.message) || "Profil okunamadı";
      return null;
    }
  }

  async saveCoins(coins, playerTag) {
    if (!(await this.init())) return false;
    const player = this.sanitizeTag(playerTag || this.getPlayerTag());
    if (!player) return false;

    try {
      const safeCoins = Math.max(0, Math.min(100000000, Math.floor(Number(coins) || 0)));
      const ref = this.fs.doc(this.db, "bit_smash_profiles", player);
      await this.fs.setDoc(
        ref,
        {
          player,
          coins: safeCoins,
          updatedAt: Date.now()
        },
        { merge: true }
      );
      this.lastError = "";
      return true;
    } catch (err) {
      this.lastError = (err && err.message) || "Jeton kaydedilemedi";
      return false;
    }
  }

  getStatus() {
    return {
      enabled: this.enabled,
      initialized: this.initialized,
      playerTag: this.getPlayerTag(),
      lastError: this.lastError
    };
  }
}

window.firebaseScoreSync = new FirebaseScoreSync();
