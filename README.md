<div align="center">

# 🟣 BIT SMASH v3.0 ⚡
### *Neon Mor Siberpunk Atari Breakout PWA*

![Version](https://img.shields.io/badge/version-v3.0-b026ff?style=for-the-badge)
![Upgrades](https://img.shields.io/badge/upgrades-30-9D4EDD?style=for-the-badge)
![Levels](https://img.shields.io/badge/levels-25%20FINAL-eab308?style=for-the-badge)
![PWA](https://img.shields.io/badge/PWA-Offline%20Ready-22c55e?style=for-the-badge)
![Lang](https://img.shields.io/badge/lang-TR%20%7C%20EN-38bdf8?style=for-the-badge)

> **Purpleguy / SGM** imzalı, çevrimdışı çalışabilen (PWA), Web Audio sentezleyicili ve 30 yükseltmeli neon atari deneyimi.

<img width="1920" height="984" alt="Bit Smash MT Manager Screenshot" src="https://github.com/user-attachments/assets/9064c15d-f58b-44ae-b59f-f8eec4833081" />

</div>

---

## ✨ Öne Çıkan Özellikler

* 🟣 **Purpleguy Neon Tema:** `#0d0116`, `#170426`, `#9D4EDD` ve `#b026ff` renk paleti, ızgara arka planı, neon izli toplar ve ekran sarsıntısı.
* 🏆 **25 Seviyelik Final:** 25. seviye tamamlandığında oyun biter ve **10.000 × Jeton Çarpanı (`upg5`)** kadar dev final ödülü verir *(örneğin 50. seviyede **500.000 jeton**)*.
* ⚡ **30 Dinamik Güçlendirme:** `upgradesList` üzerinden otomatik üretilen 30 yükseltme (palet boyutu, kritik hasar, zırh delme, altın tuğla şansı, Purpleguy Çekirdeği vb.).
* 🔊 **Web Audio Chiptune Motoru:** Harici ses dosyası gerektirmeden çalışan SFX ve synthwave/retro arka plan müziği.
* 🌍 **TR / EN Çoklu Dil:** `localStorage` destekli anlık dil geçişi, yüksek skor ve jeton kaydı.
* 📱 **Mobil & Masaüstü Uyumlu:** Dokunmatik (`touchstart`/`touchmove`), fare ve klavye (`A/D`, `←/→`, `P`/`Esc` duraklatma) desteği.

---

## 🗂️ Proje Yapısı

```text
├── index.html      # Arayüz, menüler ve PWA servis kaydı
├── style.css       # Neon mor siberpunk stiller ve responsive kutu
├── game.js         # Oyun motoru, 30 upgrade, ses sentezi ve 25 seviye mantığı
├── manifest.json   # PWA uygulama kimliği ve ikon ayarları
└── sw.js           # Çevrimdışı önbellek (bitsmash-v3)
```
___
🎮 Kontroller

Kontrol İşlev
← → veya A D Paleti hareket ettir
Fare / Dokunmatik Doğrudan palet kontrolü
P veya Esc Oyunu duraklat / devam et
---

## 🚀 Kurulum & Çalıştırma

```text
git clone [https://github.com/kullanici-adin/bit-smash.git](https://github.com/kullanici-adin/bit-smash.git)
cd bit-smash
# Herhangi bir yerel sunucu veya PWA barındırıcı (Vercel, GitHub Pages, WebView) ile aç:
npx serve .
```
---

📜 Lisans
Tüm hakları saklıdır — Purpleguy / SGM projesi.
---