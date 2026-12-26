<div align="center">

# 🟣 BIT SMASH v4.4 ⚡
### *Neon Mor Siberpunk Atari Breakout PWA*

![Version](https://img.shields.io/badge/version-v4.4-b026ff?style=for-the-badge)
![Modes](https://img.shields.io/badge/modes-4%20MOD-e879f9?style=for-the-badge)
![Upgrades](https://img.shields.io/badge/upgrades-30%20x%20Lv.5-9D4EDD?style=for-the-badge)
![Cloud](https://img.shields.io/badge/Firebase-Firestore%20Top--5-eab308?style=for-the-badge)
![PWA](https://img.shields.io/badge/PWA-Offline%20Ready-22c55e?style=for-the-badge)

> **Purpleguy / SGM** imzalı, çevrimdışı çalışabilen (PWA), Web Audio sentezleyicili, 4 oyun modlu, 30 güçlendirmeli ve Firebase Firestore destekli neon atari deneyimi.

<img width="1920" height="984" alt="Bit Smash MT Manager Screenshot" src="https://github.com/guest666-code/-Bit-Smash/issues/5#issue-7297820878" />

</div>

---

## ✨ Öne Çıkan Özellikler

* 🟣 **Purpleguy Neon Tema & CRT:** `#0d0116`, `#170426`, `#9D4EDD` ve `#b026ff` renk paleti, CRT tarama çizgileri, ızgara arka planı, neon izli toplar ve ekran sarsıntısı.
* 🕹️ **4 Oyun Modu:**
  * **Klasik:** 25 seviye ilerleme.
  * **Sonsuz:** `∞` ölçeklenen dalgalar.
  * **Blitz 90S:** 90 saniyelik zamana karşı yarış.
  * **Geçiş (v4.4):** Ön sırada kırılmaz bloklardan şerit, topun sızabileceği geçit ve arkasında normal/altın bloklar.
* 🎚️ **Zorluk Seçici:** Kolay, Normal ve Zor ön ayarları (top hızı, palet genişliği, tuğla HP, can, skor ve jeton çarpanı).
* ⚡ **30 Güçlendirme (Max Lv.5):** Otomatik üretilen 30 yükseltme, **Uygunları Al** toplu satın alma, **%100 iadeli sıfırlama** ve kapsül dropları (`W`, `M`, `P`, `S`, `♥`, `🪙`).
* 📅 **Günlük Görevler & Seri:** Tuğla kırma, kombo ve jeton görevleri ile ardışık gün çarpanı (`ROOKIE` → `PURPLEGOD`).
* ☁️ **Firebase Firestore Bulut Senkronu:** Oyuncu etiketi (`bs_player_tag`) ile **Top-5 Liderlik** (`bit_smash_scores`) ve jeton profili (`bit_smash_profiles`), çevrimdışı durumda yerel rekor yedeği.
* 🔊 **Web Audio Chiptune Motoru:** Harici ses dosyası gerektirmeden çalışan SFX ve arka plan müziği (BGM ayarı SFX'ten bağımsız çalışır).
* 🌍 **TR / EN Çoklu Dil & Geçiş Kaydı:** Anlık dil geçişi ve `bit_smash_v43_save` → `bit_smash_v44_save` otomatik kayıt aktarımı.

---

## 🗂️ Proje Yapısı

```text
├── index.html          # Arayüz, menüler, HUD ve PWA servis kaydı
├── style.css           # CRT tarama çizgileri, mor neon tema ve responsive kutu
├── game.js             # Oyun motoru, 4 mod, 30 upgrade, görevler ve ses sentezi
├── firebase-scores.js  # Firebase Firestore Top-5 liderlik ve profil senkronu
├── manifest.json       # PWA uygulama kimliği ve ./icon.png ayarı
├── sw.js               # Çevrimdışı önbellek (bit-smash-v4.4.1)
├── icon.png            # Uygulama ve favicon ikonu
└── README.md           # Proje dokümantasyonu
```

## 🎮 Kontroller

| Kontrol | İşlev |
|---|---|
| ← → veya A D | Paleti hareket ettir |
| Fare / Dokunmatik | Doğrudan palet kontrolü |
| P veya Esc | Duraklat / Devam et |

## 🚀 Kurulum & Çalıştırma
```text
git clone https://github.com/guest666-code/-Bit-Smash.git
cd -Bit-Smash
npx serve .
```
---
## 📜 Lisans

Tüm hakları saklıdır — Purpleguy / SGM projesi.
---