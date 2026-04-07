# 🛒 SMART SHOPPING CART ROBOT

**Robot Troli Belanja Pintar dengan Fitur Auto-Follow & Self-Scanning**

---

## 📋 DAFTAR ISI

1. [Latar Belakang](#1-latar-belakang)
2. [Konsep Smart Troli](#2-konsep-smart-troli)
   - 2.1 Bentuk Fisik
   - 2.2 Dimensi
   - 2.3 Fitur Utama
   - 2.4 IR Beacon System
   - 2.5 Dual Display System
3. [Alur Kerja Sistem](#3-alur-kerja-sistem)
   - 3.1 Tahapan Penggunaan
   - 3.2 Sistem Anti-Pencurian
   - 3.3 Fitur Batalkan Barang
4. [Flowchart](#4-flowchart)
5. [Komponen Utama](#5-komponen-utama)
6. [Estimasi Biaya](#6-estimasi-biaya)
7. [Program Follow System](#7-program-follow-system)

---

## 1. LATAR BELAKANG

### 1.1 Masalah yang Ada Saat Ini

Berbelanja di supermarket sering kali menjadi pengalaman yang melelahkan:

| Masalah | Dampak |
|---------|--------|
| 🛒 **Troli berat** | Lelah mendorong, terutama bagi lansia/ibu hamil |
| ⏱️ **Antrian kasir panjang** | Buang waktu 10-30 menit |
| 💰 **Lupa harga barang** | Kaget saat di kasir, budget jebol |
| 🤷 **Tidak tahu total belanja** | Sampai di kasir baru tahu over budget |
| 📋 **Lupa item yang mau dibeli** | Bolak-balik lorong |

### 1.2 Solusi: Smart Shopping Cart

```
┌─────────────────────────────────────────────────────────────┐
│                 SMART SHOPPING CART                          │
│        "Troli yang mengikuti Anda, bukan sebaliknya"        │
├─────────────────────────────────────────────────────────────┤
│                                                              │
│  ✅ AUTO-FOLLOW     → Troli jalan sendiri mengikuti Anda    │
│  ✅ SELF-SCAN       → Scan barang langsung di troli         │
│  ✅ LIVE TOTAL      → Total belanja terus update            │
│  ✅ ANTI-THEFT      → Verifikasi berat mencegah pencurian   │
│  ✅ HANDS-FREE      → Tangan bebas untuk ambil barang       │
│                                                              │
└─────────────────────────────────────────────────────────────┘
```

### 1.3 Mengapa Ini Penting?

**Tren Global:**
- Amazon Go dan Alibaba sudah implementasi di luar negeri
- Supermarket premium butuh diferensiasi layanan
- Masyarakat Indonesia mulai familiar dengan teknologi (QRIS, e-wallet)

**Peluang di Indonesia:**
- Belum ada supermarket yang menggunakan smart cart
- Target pasar: 500+ supermarket menengah-atas
- Potensi sebagai **first mover** di industri retail Indonesia

---

## 2. KONSEP SMART TROLI

### 2.1 Bentuk Fisik

```
                    TAMPAK DEPAN
              ┌──────────────────────┐
              │   ┌──────────────┐   │
              │   │   📷 BARCODE │   │ ← Scanner
              │   │    SCANNER   │   │
              │   └──────────────┘   │
              │   ┌──────────────┐   │
              │   │  🖥️ LCD     │   │ ← Display total
              │   │   DISPLAY   │   │
              │   └──────────────┘   │
              │                      │
              │  ┌────────────────┐  │
              │  │                │  │
              │  │   KERANJANG    │  │ ← Area barang
              │  │   (+ Load Cell)│  │   dengan sensor berat
              │  │                │  │
              │  └────────────────┘  │
              │                      │
              ├──────────────────────┤
              │   🔊  SPEAKER  🔔   │ ← Audio feedback
              ├──────────────────────┤
              │  ⚫ IR SENSOR ⚫    │ ← Tracking pembeli
              │  ⚫   ARRAY   ⚫    │
              ├──────────────────────┤
              │  ⬤ MOTOR ⬤        │ ← Penggerak
              │     RODA            │
              └──────────────────────┘
```

### 2.2 Dimensi

| Parameter | Ukuran |
|-----------|--------|
| Tinggi | 90-100 cm |
| Lebar | 50-60 cm |
| Panjang | 70-80 cm |
| Kapasitas | 100 liter |
| Beban Max | 50 kg |

### 2.3 Fitur Utama

| Fitur | Penjelasan |
|-------|------------|
| **🚶 Auto-Follow** | Troli mengikuti pembeli menggunakan IR Beacon |
| **📷 Self-Scan** | Barcode scanner terintegrasi di troli |
| **⚖️ Weight Verify** | Load cell verifikasi berat untuk mencegah pencurian |
| **🖥️ Dual Display** | LCD di troli + App HP (opsional) |
| **🔊 Audio Feedback** | Bunyi konfirmasi saat scan berhasil |
| **📱 App Sync** | Sinkronisasi dengan aplikasi HP pembeli |
| **🔋 Long Battery** | Operasi 8+ jam dengan sekali charging |

### 2.4 IR Beacon System

Troli mengikuti pembeli menggunakan **IR Beacon** yang dibawa user:

```
┌─────────────────────────────────────────────────────────────┐
│                   IR BEACON OPTIONS                          │
├─────────────────────────────────────────────────────────────┤
│                                                              │
│  OPSI 1: DEDICATED DEVICE (Rekomendasi)                     │
│  ┌─────────────────────────────────────────────────────┐    │
│  │  🔴 IR Beacon Transmitter                            │    │
│  │  • Ukuran kecil (seperti gantungan kunci)           │    │
│  │  • Baterai coin cell CR2032                          │    │
│  │  • Clip ke pinggang/tas/trolley handle               │    │
│  │  • Dipinjam dari docking station troli               │    │
│  │  ✅ Sinyal kuat, konsisten, tidak butuh HP          │    │
│  └─────────────────────────────────────────────────────┘    │
│                                                              │
│  OPSI 2: SMARTPHONE BLE (Alternatif)                        │
│  ┌─────────────────────────────────────────────────────┐    │
│  │  📱 App dengan Bluetooth Low Energy                  │    │
│  │  • Troli punya BLE receiver                          │    │
│  │  • App broadcast signal BLE                          │    │
│  │  • Tracking via RSSI (signal strength)               │    │
│  │  ⚠️ HP harus aktif, boros baterai, kurang presisi   │    │
│  └─────────────────────────────────────────────────────┘    │
│                                                              │
└─────────────────────────────────────────────────────────────┘
```

### 2.5 Dual Display System

```
┌─────────────────────────────────────────────────────────────┐
│                    DUAL DISPLAY SYSTEM                       │
├─────────────────────────────────────────────────────────────┤
│                                                              │
│   🛒 LCD TROLI                       📱 APP HP (Opsional)   │
│   ┌──────────────┐                  ┌──────────────────┐    │
│   │ Total: 45.5K │    sync via      │  [Susu]    15.000│    │
│   │ Items: 3     │ ◄────────────►  │  [Roti]    12.000│    │
│   │ Mode: ADD    │   Bluetooth      │  [Teh]     18.500│    │
│   └──────────────┘                  │  ─────────────── │    │
│   Info ringkas                       │  TOTAL   45.500 │    │
│                                      │  📍 Map toko    │    │
│                                      │  🎁 Promo       │    │
│                                      └──────────────────┘    │
│                                      Info lengkap            │
└─────────────────────────────────────────────────────────────┘
```

| Fitur | LCD Troli | App HP |
|-------|-----------|--------|
| Total harga | ✅ Ringkas | ✅ Detail |
| Daftar barang | ❌ Terbatas | ✅ Lengkap |
| Promo/diskon | ❌ | ✅ |
| Lokasi barang | ❌ | ✅ Peta |
| Struk digital | ❌ | ✅ |

---

## 3. ALUR KERJA SISTEM

### 3.1 Tahapan Penggunaan

```
┌─────────────────────────────────────────────────────────────┐
│                    ALUR PENGGUNAAN                           │
├─────────────────────────────────────────────────────────────┤
│                                                              │
│  ┌─────────────────────────────────────────────────────┐    │
│  │  1️⃣ PAIRING (Menghubungkan)                         │    │
│  │                                                      │    │
│  │     👤 Pembeli scan QR Code di troli                │    │
│  │             │                                        │    │
│  │             ▼                                        │    │
│  │     📱 App di HP terhubung dengan troli             │    │
│  │             │                                        │    │
│  │             ▼                                        │    │
│  │     🛒 Troli ambil IR Beacon dari docking           │    │
│  │        (atau HP jadi beacon via Bluetooth)          │    │
│  │                                                      │    │
│  └─────────────────────────────────────────────────────┘    │
│                          │                                   │
│                          ▼                                   │
│  ┌─────────────────────────────────────────────────────┐    │
│  │  2️⃣ SHOPPING (Berbelanja)                           │    │
│  │                                                      │    │
│  │     👤 Pembeli jalan → 🛒 Troli mengikuti           │    │
│  │                                                      │    │
│  │     👤 Ambil barang dari rak                        │    │
│  │             │                                        │    │
│  │             ▼                                        │    │
│  │     📷 Scan barcode di scanner troli                │    │
│  │             │                                        │    │
│  │             ▼                                        │    │
│  │     🖥️ Nama & harga muncul di LCD                   │    │
│  │     💰 "Indomie Goreng - Rp 3.500"                  │    │
│  │             │                                        │    │
│  │             ▼                                        │    │
│  │     📦 Masukkan barang ke keranjang                 │    │
│  │             │                                        │    │
│  │             ▼                                        │    │
│  │     ⚖️ Load cell verifikasi berat                   │    │
│  │        ✅ Berat sesuai → OK                         │    │
│  │        ❌ Berat tidak sesuai → Alert!               │    │
│  │             │                                        │    │
│  │             ▼                                        │    │
│  │     🔄 Ulangi untuk setiap barang                   │    │
│  │                                                      │    │
│  └─────────────────────────────────────────────────────┘    │
│                          │                                   │
│                          ▼                                   │
│  ┌─────────────────────────────────────────────────────┐    │
│  │  3️⃣ CHECKOUT (Pembayaran)                           │    │
│  │                                                      │    │
│  │     👤 Pembeli menuju kasir                         │    │
│  │             │                                        │    │
│  │             ▼                                        │    │
│  │     💳 Kasir scan QR dari app pembeli               │    │
│  │             │                                        │    │
│  │             ▼                                        │    │
│  │     📋 Data belanja otomatis muncul di POS          │    │
│  │             │                                        │    │
│  │             ▼                                        │    │
│  │     💰 Pembeli bayar (cash/QRIS/kartu)              │    │
│  │             │                                        │    │
│  │             ▼                                        │    │
│  │     🧾 Selesai! Struk digital ke HP                 │    │
│  │                                                      │    │
│  └─────────────────────────────────────────────────────┘    │
│                          │                                   │
│                          ▼                                   │
│  ┌─────────────────────────────────────────────────────┐    │
│  │  4️⃣ RETURN (Pengembalian)                           │    │
│  │                                                      │    │
│  │     🛒 Troli kembali ke docking station             │    │
│  │             │                                        │    │
│  │             ▼                                        │    │
│  │     🔌 Charging otomatis                            │    │
│  │             │                                        │    │
│  │             ▼                                        │    │
│  │     ✅ Siap untuk pembeli berikutnya                │    │
│  │                                                      │    │
│  └─────────────────────────────────────────────────────┘    │
│                                                              │
└─────────────────────────────────────────────────────────────┘
```

### 3.2 Sistem Anti-Pencurian

```
┌─────────────────────────────────────────────────────────────┐
│               WEIGHT VERIFICATION SYSTEM                     │
├─────────────────────────────────────────────────────────────┤
│                                                              │
│   SKENARIO 1: Normal (Scan → Masukkan)                      │
│   ┌────────────────────────────────────┐                    │
│   │  1. Scan "Susu Ultra 1L" (1000g)   │                    │
│   │  2. Masukkan ke keranjang          │                    │
│   │  3. Berat +1000g terdeteksi        │                    │
│   │  4. ✅ VALID - Lanjut belanja      │                    │
│   └────────────────────────────────────┘                    │
│                                                              │
│   SKENARIO 2: Curang (Tidak Scan → Masukkan)                │
│   ┌────────────────────────────────────┐                    │
│   │  1. TIDAK scan barang              │                    │
│   │  2. Masukkan ke keranjang          │                    │
│   │  3. Berat +1000g terdeteksi        │                    │
│   │  4. Tidak ada data scan!           │                    │
│   │  5. ⚠️ ALERT! Troli bunyi alarm   │                    │
│   │  6. Troli berhenti bergerak        │                    │
│   │  7. Staff datang untuk assist      │                    │
│   └────────────────────────────────────┘                    │
│                                                              │
│   SKENARIO 3: Curang (Scan → Tidak Masukkan)                │
│   ┌────────────────────────────────────┐                    │
│   │  1. Scan "Coklat 100g"             │                    │
│   │  2. Tidak dimasukkan (disimpan)    │                    │
│   │  3. Berat tidak bertambah          │                    │
│   │  4. Timeout 30 detik               │                    │
│   │  5. Item otomatis dibatalkan       │                    │
│   └────────────────────────────────────┘                    │
│                                                              │
└─────────────────────────────────────────────────────────────┘
```

### 3.3 Fitur Batalkan Barang (Return Item)

Jika pembeli berubah pikiran dan tidak jadi membeli barang yang sudah di-scan, sistem menyediakan fitur pembatalan:

```
┌─────────────────────────────────────────────────────────────┐
│                 MODE SCANNER                                 │
├─────────────────────────────────────────────────────────────┤
│                                                              │
│     ┌───────────────────┐          ┌───────────────────┐    │
│     │     MODE ADD      │    ⇄    │    MODE REMOVE    │    │
│     │   (Default)       │          │  (Tekan BATAL)    │    │
│     │                   │          │                   │    │
│     │  Scan → Tambah    │          │  Scan → Hapus     │    │
│     │  ke keranjang     │          │  dari keranjang   │    │
│     │                   │          │                   │    │
│     │  Berat ↑          │          │  Berat ↓          │    │
│     └───────────────────┘          └───────────────────┘    │
│                                                              │
└─────────────────────────────────────────────────────────────┘
```

**Alur Pembatalan Barang:**

```
┌─────────────────────────────────────────────────────────────┐
│                LANGKAH BATALKAN BARANG                       │
├─────────────────────────────────────────────────────────────┤
│                                                              │
│   1️⃣  Tekan tombol "BATAL" di LCD atau tombol fisik         │
│       └→ Scanner berubah ke MODE REMOVE                     │
│       └→ LCD menampilkan "Mode: HAPUS BARANG"               │
│                                                              │
│   2️⃣  Scan ulang barcode barang yang ingin dibatalkan       │
│       └→ Sistem mencari item di daftar belanja              │
│       └→ Jika ditemukan → Lanjut ke step 3                  │
│       └→ Jika tidak ada → "Barang tidak ada di cart"        │
│                                                              │
│   3️⃣  Keluarkan barang dari keranjang                       │
│       └→ LCD: "Silakan keluarkan [Nama Barang]"             │
│                                                              │
│   4️⃣  Load Cell verifikasi berat BERKURANG                  │
│       └→ Expected: Berat total - berat item                 │
│       └→ Jika cocok → ✅ Item dihapus dari total            │
│       └→ Jika tidak → ⚠️ "Berat tidak sesuai"              │
│                                                              │
│   5️⃣  Kembalikan barang ke rak                              │
│       └→ Scanner otomatis kembali ke MODE ADD               │
│       └→ LCD: "Barang [X] dihapus. Total: Rp XXX"           │
│                                                              │
└─────────────────────────────────────────────────────────────┘
```

**Contoh Kasus:**

| Step | Aksi | Hasil |
|------|------|-------|
| 1 | User sudah scan "Susu 1L (Rp 15.000)" | Total: Rp 15.000, Berat: 1000g |
| 2 | User berubah pikiran, tekan BATAL | Mode: REMOVE |
| 3 | Scan ulang "Susu 1L" | LCD: "Hapus Susu 1L?" |
| 4 | Keluarkan susu dari keranjang | Berat: -1000g terdeteksi |
| 5 | Sistem verifikasi | ✅ Total: Rp 0, Berat: 0g |

---

## 4. FLOWCHART

### 4.1 Flowchart Utama

```
                              ┌─────────┐
                              │  START  │
                              └────┬────┘
                                   │
                                   ▼
                           ┌──────────────┐
                           │ User Pairing │
                           │ (Scan QR)    │
                           └──────┬───────┘
                                  │
                                  ▼
                           ┌──────────────┐
                           │ Follow Mode  │◄─────────────────┐
                           │   Active     │                  │
                           └──────┬───────┘                  │
                                  │                          │
                     ┌────────────┼────────────┐             │
                     │            │            │             │
                     ▼            ▼            ▼             │
              ┌──────────┐ ┌──────────┐ ┌──────────┐        │
              │  User    │ │  User    │ │ Obstacle │        │
              │  Moves   │ │  Stops   │ │ Detected │        │
              └────┬─────┘ └────┬─────┘ └────┬─────┘        │
                   │            │            │               │
                   ▼            ▼            ▼               │
              ┌──────────┐ ┌──────────┐ ┌──────────┐        │
              │  Follow  │ │  Stop    │ │  Stop    │        │
              │  User    │ │  & Wait  │ │  & Beep  │        │
              └────┬─────┘ └────┬─────┘ └────┬─────┘        │
                   │            │            │               │
                   └────────────┴────────────┘               │
                                │                            │
                                ▼                            │
                         ┌─────────────┐                     │
                         │ Scan Barang?│                     │
                         └──────┬──────┘                     │
                                │                            │
                    ┌───────────┴───────────┐                │
                    │ YES                   │ NO             │
                    ▼                       │                │
             ┌─────────────┐                │                │
             │ Display     │                │                │
             │ Item + Price│                │                │
             └──────┬──────┘                │                │
                    │                       │                │
                    ▼                       │                │
             ┌─────────────┐                │                │
             │ Weight      │                │                │
             │ Detected?   │                │                │
             └──────┬──────┘                │                │
                    │                       │                │
          ┌─────────┴─────────┐             │                │
          │ Match             │ No Match   │                │
          ▼                   ▼             │                │
    ┌──────────┐       ┌──────────┐        │                │
    │ Add to   │       │ ALERT!   │        │                │
    │ Cart     │       │ Weight   │        │                │
    │ Total    │       │ Mismatch │        │                │
    └────┬─────┘       └──────────┘        │                │
         │                                  │                │
         └──────────────┬───────────────────┘                │
                        │                                    │
                        ▼                                    │
                 ┌─────────────┐                             │
                 │ Checkout?   │                             │
                 └──────┬──────┘                             │
                        │                                    │
            ┌───────────┴───────────┐                        │
            │ YES                   │ NO                     │
            ▼                       └────────────────────────┘
     ┌─────────────┐
     │ Go to       │
     │ Cashier     │
     └──────┬──────┘
            │
            ▼
     ┌─────────────┐
     │ Payment     │
     │ Complete    │
     └──────┬──────┘
            │
            ▼
     ┌─────────────┐
     │ Return to   │
     │ Dock        │
     └──────┬──────┘
            │
            ▼
        ┌───────┐
        │  END  │
        └───────┘
```

### 4.2 Flowchart Follow System

```
                    ┌──────────────────┐
                    │  Read IR Sensors │
                    │  (5 channels)    │
                    └────────┬─────────┘
                             │
                             ▼
                    ┌──────────────────┐
                    │ Calculate        │
                    │ User Direction   │
                    └────────┬─────────┘
                             │
              ┌──────────────┼──────────────┐
              │              │              │
              ▼              ▼              ▼
        ┌──────────┐  ┌──────────┐  ┌──────────┐
        │ User on  │  │ User in  │  │ User on  │
        │ LEFT     │  │ CENTER   │  │ RIGHT    │
        └────┬─────┘  └────┬─────┘  └────┬─────┘
             │             │             │
             ▼             ▼             ▼
        ┌──────────┐  ┌──────────┐  ┌──────────┐
        │ Turn     │  │ Go       │  │ Turn     │
        │ LEFT     │  │ STRAIGHT │  │ RIGHT    │
        └────┬─────┘  └────┬─────┘  └────┬─────┘
             │             │             │
             └─────────────┴─────────────┘
                           │
                           ▼
                    ┌──────────────────┐
                    │ Check Distance   │
                    │ (Ultrasonic)     │
                    └────────┬─────────┘
                             │
              ┌──────────────┼──────────────┐
              │              │              │
              ▼              ▼              ▼
        ┌──────────┐  ┌──────────┐  ┌──────────┐
        │ Too FAR  │  │ OPTIMAL  │  │ Too CLOSE│
        │ (>80cm)  │  │ (50-80cm)│  │ (<50cm)  │
        └────┬─────┘  └────┬─────┘  └────┬─────┘
             │             │             │
             ▼             ▼             ▼
        ┌──────────┐  ┌──────────┐  ┌──────────┐
        │ Speed UP │  │ Normal   │  │ Slow     │
        │          │  │ Speed    │  │ Down/Stop│
        └──────────┘  └──────────┘  └──────────┘
```

---

## 5. KOMPONEN UTAMA

### 5.1 Daftar Komponen

| No | Komponen | Qty | Fungsi |
|----|----------|-----|--------|
| 1 | **Troli Bekas 100L** | 1 | Body utama |
| 2 | **Arduino Mega 2560** | 1 | Main controller |
| 3 | **ESP32 DevKit** | 1 | WiFi + Bluetooth connectivity |
| 4 | **Barcode Scanner GM65** | 1 | Scan barcode produk |
| 5 | **Load Cell 50kg** | 4 | Sensor berat (anti-theft) |
| 6 | **HX711 Amplifier** | 1 | Amplifier load cell |
| 7 | **IR Receiver TSOP38238** | 5 | Tracking arah pembeli |
| 8 | **IR Beacon (Transmitter)** | 1 | Dibawa pembeli |
| 9 | **Ultrasonic HC-SR04** | 3 | Jarak & obstacle detection |
| 10 | **LCD 16x2 I2C** | 1 | Display harga & total |
| 11 | **DC Motor + Gearbox** | 2 | Penggerak roda |
| 12 | **L298N Motor Driver** | 1 | Kontrol motor |
| 13 | **Roda 15cm** | 2 | Roda belakang (drive) |
| 14 | **Caster Wheel** | 2 | Roda depan (free) |
| 15 | **LiPo Battery 3S 5000mAh** | 1 | Power supply |
| 16 | **Buzzer** | 1 | Audio feedback |
| 17 | **Speaker 3W** | 1 | Voice prompts |

### 5.2 Diagram Blok Sistem

```
┌─────────────────────────────────────────────────────────────────────┐
│                        SMART CART SYSTEM                             │
├─────────────────────────────────────────────────────────────────────┤
│                                                                      │
│  ┌────────────────────────────────────────────────────────────┐     │
│  │                    INPUT LAYER                              │     │
│  ├────────────────────────────────────────────────────────────┤     │
│  │                                                             │     │
│  │  ┌─────────────┐  ┌─────────────┐  ┌─────────────┐        │     │
│  │  │ IR Receiver │  │ Ultrasonic  │  │  Barcode    │        │     │
│  │  │ Array (5x)  │  │ Sensor (3x) │  │  Scanner    │        │     │
│  │  └─────────────┘  └─────────────┘  └─────────────┘        │     │
│  │                                                             │     │
│  │  ┌─────────────┐  ┌─────────────┐                          │     │
│  │  │ Load Cell   │  │ Buttons     │                          │     │
│  │  │ (4x)        │  │             │                          │     │
│  │  └─────────────┘  └─────────────┘                          │     │
│  │                                                             │     │
│  └────────────────────────────────────────────────────────────┘     │
│                              │                                       │
│                              ▼                                       │
│  ┌────────────────────────────────────────────────────────────┐     │
│  │                 PROCESSING LAYER                            │     │
│  ├────────────────────────────────────────────────────────────┤     │
│  │                                                             │     │
│  │  ┌─────────────────────┐    ┌─────────────────────┐       │     │
│  │  │   ARDUINO MEGA      │    │   ESP32             │       │     │
│  │  │   - Motor Control   │◄──►│   - WiFi Server     │       │     │
│  │  │   - Sensor Reading  │    │   - Bluetooth Pair  │       │     │
│  │  │   - Weight Verify   │    │   - Cloud Sync      │       │     │
│  │  └─────────────────────┘    └─────────────────────┘       │     │
│  │                                                             │     │
│  └────────────────────────────────────────────────────────────┘     │
│                              │                                       │
│                              ▼                                       │
│  ┌────────────────────────────────────────────────────────────┐     │
│  │                   OUTPUT LAYER                              │     │
│  ├────────────────────────────────────────────────────────────┤     │
│  │                                                             │     │
│  │  ┌─────────────┐  ┌─────────────┐  ┌─────────────┐        │     │
│  │  │ DC Motors   │  │ LCD Display │  │ Speaker     │        │     │
│  │  │ (2x)        │  │             │  │ + Buzzer    │        │     │
│  │  └─────────────┘  └─────────────┘  └─────────────┘        │     │
│  │                                                             │     │
│  └────────────────────────────────────────────────────────────┘     │
│                              │                                       │
│                              ▼                                       │
│  ┌────────────────────────────────────────────────────────────┐     │
│  │                   POWER LAYER                               │     │
│  ├────────────────────────────────────────────────────────────┤     │
│  │                                                             │     │
│  │  ┌─────────────┐  ┌─────────────┐  ┌─────────────┐        │     │
│  │  │ LiPo 3S     │  │ Buck Conv   │  │ Charging    │        │     │
│  │  │ 11.1V       │──►│ 5V / 12V   │  │ Circuit     │        │     │
│  │  └─────────────┘  └─────────────┘  └─────────────┘        │     │
│  │                                                             │     │
│  └────────────────────────────────────────────────────────────┘     │
│                                                                      │
└─────────────────────────────────────────────────────────────────────┘
```

---

## 6. ESTIMASI BIAYA

### 6.1 Biaya Per Unit (Harga Januari 2026)

| Komponen | Harga Estimasi | Range Harga |
|----------|----------------|-------------|
| Troli Bekas 100L | Rp 400.000 | Rp 300-500K |
| Arduino Mega 2560 (Clone) | Rp 150.000 | Rp 95-180K |
| ESP32 DevKit | Rp 70.000 | Rp 57-80K |
| Barcode Scanner GM65 | Rp 250.000 | Rp 200-350K |
| Load Cell 50kg (4x) + HX711 | Rp 130.000 | Rp 120-150K |
| IR Receiver (5x) + Beacon | Rp 60.000 | Rp 50-70K |
| Ultrasonic HC-SR04 (3x) | Rp 35.000 | Rp 30-45K |
| LCD 16x2 I2C | Rp 30.000 | Rp 25-40K |
| Motor DC + Gearbox (2x) | Rp 350.000 | Rp 300-500K |
| L298N Motor Driver | Rp 35.000 | Rp 25-45K |
| Roda 15cm + Caster | Rp 120.000 | Rp 100-150K |
| LiPo Battery 3S 5000mAh | Rp 350.000 | Rp 300-450K |
| Speaker + Buzzer | Rp 25.000 | Rp 20-35K |
| Kabel, Housing, dll | Rp 120.000 | Rp 100-150K |
| **TOTAL** | **Rp 2.125.000** | **Rp 1,8 - 2,7 juta** |

> **Catatan:** Harga dapat bervariasi tergantung marketplace dan penjual.
> Sumber: Tokopedia, Shopee, Lazada (Januari 2026)

### 6.2 Model Bisnis & ROI

### 6.2 Model Bisnis & ROI

### 6.2 Model Bisnis & ROI

**Strategi:** Freemium Bundle (Gratis Dulu, Bayar Kalau Lama)
- **Gratis:** 30 menit pertama.
- **Charge:** **Rp 3.000** untuk perpanjangan s/d 90 menit.
- **Revenue Share:** 80% Kita : 20% Mall.

| Parameter | Per Unit | 10 Unit/Mall |
|-----------|----------|--------------|
| **Investasi (HPP)** | Rp 2.125.000 | **Rp 21.250.000** |
| **Revenue/Bulan** | Rp 450.000 | Rp 4.500.000 |
| **Jatah Mall (20%)** | Rp 90.000 | Rp 900.000 |
| **Net Profit** | Rp 335.000 | **Rp 3.350.000** |
| **BEP (Balik Modal)** | ~6-7 Bulan | **~6-7 Bulan** |
| **Profit/Tahun** | Rp 4.020.000 | **Rp 40.200.000** |

> **Catatan:**
> - Asumsi: 8 user/hari turnover (tinggi karena ada "gratis").
> - Konversi berbayar: 60% user melebihi 30 menit.
> - Mall senang karena dapat passive income tanpa modal.

### 6.3 Target Implementasi

| Segmen | Jumlah Unit | Investasi | Profit/Bulan |
|--------|-------------|-----------|--------------|
| Premium Grocery | 10 unit | Rp 21,25 jt | Rp 3,35 jt |
| Supermarket Mall | 25 unit | Rp 53,12 jt | Rp 8,37 jt |
| Hypermart Besar | 50 unit | Rp 106,25 jt | Rp 16,75 jt |
---

## 7. PROGRAM FOLLOW SYSTEM

### 7.1 Prinsip Kerja

Troli mengikuti pembeli menggunakan **IR Beacon Tracking**:

```
        👤 PEMBELI
        │ membawa IR Beacon
        │ (memancarkan sinyal infrared)
        │
        ▼ ▼ ▼ ▼ ▼
    ┌─────────────────────┐
    │  IR RECEIVER ARRAY  │
    │  [1] [2] [3] [4] [5]│  ← 5 sensor di troli
    │  kiri          kanan│
    └─────────────────────┘
            🛒 TROLI
```

### 7.2 Algoritma Follow (Sederhana)

```
┌─────────────────────────────────────────────────────────┐
│                   ALGORITMA FOLLOW                       │
├─────────────────────────────────────────────────────────┤
│                                                          │
│   1. Baca semua sensor IR (5 channel)                   │
│                                                          │
│   2. Hitung posisi user dengan WEIGHTED AVERAGE:        │
│      ┌─────────────────────────────────────────────┐    │
│      │                                              │    │
│      │   Posisi = (-2×IR1) + (-1×IR2) + (0×IR3)    │    │
│      │            + (+1×IR4) + (+2×IR5)             │    │
│      │            ─────────────────────             │    │
│      │               Total Signal                   │    │
│      │                                              │    │
│      └─────────────────────────────────────────────┘    │
│                                                          │
│   3. Hasil:                                              │
│      • Posisi NEGATIF → User di KIRI → Belok KIRI      │
│      • Posisi NOL     → User di TENGAH → Lurus         │
│      • Posisi POSITIF → User di KANAN → Belok KANAN    │
│                                                          │
│   4. Kontrol Motor:                                      │
│      • Motor Kiri  = BaseSpeed + Steering               │
│      • Motor Kanan = BaseSpeed - Steering               │
│                                                          │
└─────────────────────────────────────────────────────────┘
```

### 7.3 Pseudocode

```
LOOP setiap 50ms:
    
    // 1. Baca sensor
    ir1 = bacaSensor(A0)  // paling kiri
    ir2 = bacaSensor(A1)  // kiri
    ir3 = bacaSensor(A2)  // tengah
    ir4 = bacaSensor(A3)  // kanan
    ir5 = bacaSensor(A4)  // paling kanan
    
    total = ir1 + ir2 + ir3 + ir4 + ir5
    
    // 2. Jika tidak ada signal → stop
    JIKA total < 100 MAKA:
        stopMotor()
        RETURN
    
    // 3. Hitung arah (weighted average)
    arah = ((-2*ir1) + (-1*ir2) + (0*ir3) + (1*ir4) + (2*ir5)) / total
    arah = arah * 100  // skala ke -200 sampai +200
    
    // 4. Hitung steering
    steering = Kp * arah  // Kp = konstanta proportional (misal: 2.0)
    
    // 5. Kontrol motor
    motorKiri  = BASE_SPEED + steering
    motorKanan = BASE_SPEED - steering
    
    // 6. Batasi nilai 0-255
    motorKiri  = constrain(motorKiri, 0, 255)
    motorKanan = constrain(motorKanan, 0, 255)
    
    // 7. Jalankan motor
    setMotor(KIRI, motorKiri)
    setMotor(KANAN, motorKanan)
    
END LOOP
```

### 7.4 Contoh Kasus

```
CONTOH 1: User di TENGAH
──────────────────────────
Sensor:  [20] [50] [200] [50] [20]
                   ▲
                   pembeli
                   
Posisi = (-2×20 + -1×50 + 0×200 + 1×50 + 2×20) / 340
       = (-40 - 50 + 0 + 50 + 40) / 340
       = 0 / 340 = 0

→ Troli jalan LURUS


CONTOH 2: User di KANAN
──────────────────────────
Sensor:  [10] [20] [50] [150] [200]
                             ▲
                             pembeli
                             
Posisi = (-2×10 + -1×20 + 0×50 + 1×150 + 2×200) / 430
       = (-20 - 20 + 0 + 150 + 400) / 430
       = 510 / 430 = +1.18

→ Positif = Troli belok KANAN


CONTOH 3: User di KIRI
──────────────────────────
Sensor:  [180] [150] [60] [20] [10]
          ▲
          pembeli
          
Posisi = (-2×180 + -1×150 + 0×60 + 1×20 + 2×10) / 420
       = (-360 - 150 + 0 + 20 + 20) / 420
       = -470 / 420 = -1.12

→ Negatif = Troli belok KIRI
```

### 7.5 Kontrol Jarak (Ultrasonic)

```
┌─────────────────────────────────────────────────────────┐
│                 DISTANCE CONTROL                         │
├─────────────────────────────────────────────────────────┤
│                                                          │
│   Jarak < 30cm  → STOP (terlalu dekat)                  │
│   Jarak 30-50cm → SLOW (kurangi speed)                  │
│   Jarak 50-80cm → NORMAL (jaga kecepatan)               │
│   Jarak > 80cm  → FAST (kejar user)                     │
│   Jarak > 150cm → STOP + BEEP (user terlalu jauh)       │
│                                                          │
└─────────────────────────────────────────────────────────┘
```

### 7.6 Diagram Kontrol Motor

```
          User di KIRI           User di TENGAH          User di KANAN
              ↙                       ↓                      ↘
              
         ┌────────┐              ┌────────┐              ┌────────┐
         │ L < R  │              │ L = R  │              │ L > R  │
         │Motor   │              │Motor   │              │Motor   │
         │Kiri    │              │        │              │Kiri    │
         │Pelan   │              │Sama    │              │Cepat   │
         └────────┘              └────────┘              └────────┘
              │                       │                       │
              ▼                       ▼                       ▼
         BELOK KIRI              LURUS                   BELOK KANAN
```

---

## 📋 RINGKASAN

| Aspek | Keterangan |
|-------|-------------|
| **Nama Produk** | Smart Shopping Cart Robot |
| **Fungsi Utama** | Auto-follow + Self-scan + Anti-theft |
| **Target User** | Pembeli modern di premium supermarket |
| **Biaya Produksi** | Rp 2.315.000 / unit |
| **Keunggulan** | Hands-free, real-time total, aman dari pencurian |

---

*Dokumen ini adalah Part 1: Konsep & Cara Kerja*
*Part 2 akan membahas: Perakitan, Wiring, dan Software Detail*

---
