<div align="center">

# 🟣 BIT SMASH v4.3 ⚡
### *Neon Mor Siberpunk Atari Breakout PWA*

![Version](https://img.shields.io/badge/version-v4.3-b026ff?style=for-the-badge)
![Modes](https://img.shields.io/badge/modes-3-9D4EDD?style=for-the-badge)
![Upgrades](https://img.shields.io/badge/upgrades-30%20x%20Lv.5-eab308?style=for-the-badge)
![Backend](https://img.shields.io/badge/Backend-Firebase%20Firestore-f59e0b?style=for-the-badge)
![PWA](https://img.shields.io/badge/PWA-Offline%20Ready-22c55e?style=for-the-badge)
![Lang](https://img.shields.io/badge/lang-TR%20%7C%20EN-38bdf8?style=for-the-badge)

> **Purpleguy / SGM (Purplelabs)** imzalı; çevrimdışı çalışabilen (PWA), CRT tarama çizgili, Web Audio sentezleyicili, 30 yükseltmeli ve **Firebase Top-5** bulut senkronlu neon atari deneyimi.

<<img width="1920" height="866" alt="Screenshot_20261224_185044_Brave" src="https://github.com/user-attachments/assets/8f9079b3-7f4d-4c0f-89d7-5d9f87137790" />

</div>

---

## ✨ Öne Çıkan Özellikler

* 🟣 **Purpleguy Neon Tema & CRT Efekti:** `#0d0116`, `#170426`, `#9D4EDD` ve `#b026ff` renk paleti, ızgara arka planı, neon izli toplar, parıltılı parçacık patlamaları ve ekran sarsıntısı.
* 🕹️ **3 Oyun Modu:**
  * **Klasik:** 25 seviyelik final deneyimi.
  * **Sonsuz:** Sürekli ölçeklenen `∞` dalgalar.
  * **Blitz 90S:** 90 saniyelik zamana karşı skor yarışı.
* 🎚️ **Zorluk Seçici:** **Kolay**, **Normal** ve **Zor** ön ayarları (top hızı, palet genişliği, tuğla canı, ekstra can, skor ve jeton çarpanı).
* 🎾 **Dinamik Fizik & Kombo Rozetleri:** Palet vuruş noktasına ve hareket hızına göre açı/spin hesabı; `ROOKIE` → `NEON` → `PRO` → `CYBER` → `PURPLEGOD` kombo seviyeleri.
* ⚡ **30 Güçlendirme × Max Lv.5:** Geniş palet, delici top, kritik vuruş, alt kalkan, çoklu top, siber jackpot ve daha fazlası; **Uygunları Al** (toplu satın alma) ve **%100 iadeli Sıfırla** desteği.
* 🎁 **Kapsül Düşüşleri (Drops):** `W` (Genişlet), `M` (Çoklu Top), `P` (Delici), `S` (Kalkan), `♥` (Can) ve `🪙` (Jeton).
* 📅 **Günlük Görevler & Seri:** Tuğla kırma, kombo, jeton ve oyun tamamlama görevleri ile ardışık gün çarpanı.
* ☁️ **Firebase Bulut Senkronu:** Kayıt ekranı gerektirmeden oyuncu etiketi (`bs_player_tag`) ile **Top-5 Liderlik Tablosu** (`bit_smash_scores`) ve jeton profili (`bit_smash_profiles`). İnternet yoksa otomatik olarak yerel rekorlara düşer.
* 🔊 **Web Audio Chiptune Motoru:** Harici ses dosyası gerektirmeyen SFX ve SFX'ten bağımsız çalışabilen arka plan müziği (BGM).
* 🌍 **TR / EN Çoklu Dil & Mobil Uyum:** Anlık dil geçişi, dokunmatik/fare/klavye kontrolü ve `./icon.png` tabanlı çevrimdışı PWA desteği.

---

## 🗂️ Proje Yapısı

```text
├── index.html          # Arayüz, menüler, HUD ve PWA servis kaydı
├── style.css           # Neon mor siberpunk tema, CRT efekti ve responsive düzen
├── game.js             # v4.3 motoru + neon görsel çizimler + Web Audio sentezleyici
├── firebase-scores.js  # Firebase Firestore Top-5 liderlik ve profil senkronu
├── manifest.json       # PWA uygulama kimliği ve yerel ./icon.png ayarları
├── sw.js               # Çevrimdışı önbellek (bit-smash-v4.3)
└── icon.png            # Uygulama ve favicon ikonu
```

---

## 🎮 Kontroller

| Kontrol | İşlev |
| :--- | :--- |
| `←` `→` veya `A` `D` | Paleti hareket ettir |
| Fare / Dokunmatik | Doğrudan palet konumlandırma |
| `P` veya `Esc` | Oyunu duraklat / devam et |

---

## 🚀 Kurulum & Çalıştırma

```bash
git clone https://github.com/guest666-code/bit-smash.git
cd bit-smash
# En sağlıklı PWA ve Firebase davranışı için yerel bir HTTP sunucusu ile aç:
npx serve .
```

---

## 📜 Lisans

Tüm hakları saklıdır — **Purpleguy / SGM (Purplelabs)** projesi.
