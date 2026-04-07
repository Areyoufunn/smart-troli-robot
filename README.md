# 🛒 Smart Shopping Cart Robot

> **"Troli yang mengikuti Anda, bukan sebaliknya."**

Robot troli belanja pintar berbasis **Arduino Mega + ESP32** dengan fitur *Auto-Follow*, *Self-Scan*, verifikasi berat, dan model bisnis *Freemium Bundle*.

---

## 📋 Daftar Isi

1. [Latar Belakang](#1-latar-belakang)
2. [Fitur Utama](#2-fitur-utama)
3. [Arsitektur Sistem](#3-arsitektur-sistem)
4. [Komponen Hardware](#4-komponen-hardware)
5. [Wiring & Pin Allocation](#5-wiring--pin-allocation)
6. [Software & Algoritma](#6-software--algoritma)
7. [Estimasi Biaya (BOM)](#7-estimasi-biaya-bom)
8. [Model Bisnis & ROI](#8-model-bisnis--roi)
9. [Langkah Perakitan](#9-langkah-perakitan)
10. [Troubleshooting](#10-troubleshooting)
11. [Pengembangan Lanjutan](#11-pengembangan-lanjutan)

---

## 1. Latar Belakang

### Masalah Berbelanja Saat Ini

| Masalah | Dampak |
|---------|--------|
| 🛒 Troli berat | Lelah mendorong, khususnya lansia & ibu hamil |
| ⏱️ Antrian kasir panjang | Buang waktu 10–30 menit |
| 💰 Tidak tahu total belanja | Kaget saat di kasir, budget jebol |
| 📋 Lupa item yang mau dibeli | Bolak-balik lorong |

### Solusi

Smart Shopping Cart hadir sebagai solusi teknologi berbasis robotika yang:
- Mengikuti pembeli secara otomatis (Auto-Follow via IR Beacon)
- Memungkinkan scan barang langsung di troli (Self-Scan)
- Menampilkan total belanja secara real-time (Live Total)
- Mencegah pencurian dengan verifikasi berat (Anti-Theft)

---

## 2. Fitur Utama

| Fitur | Keterangan |
|-------|------------|
| 🤖 **Auto-Follow** | Troli mengikuti user via sensor IR Beacon 5-channel |
| 📷 **Self-Scan** | Scanner barcode terpasang di handle troli |
| ⚖️ **Weight Verify** | Load cell verifikasi berat item setelah scan |
| 🖥️ **Dual Display** | LCD 16x2 di troli + sinkronisasi ke Mobile App (ESP32) |
| 🚧 **Obstacle Stop** | Ultrasonic sensor hentikan troli jika ada halangan |
| ⚡ **Smart Follow** | Steering buffer + adaptive speed untuk gerakan halus & aman |

---

## 3. Arsitektur Sistem

```
┌─────────────────────────────────────────────────────────────────┐
│                     SISTEM ARSITEKTUR                           │
├──────────────┬──────────────────────────┬───────────────────────┤
│    INPUT     │       PROCESSING         │        OUTPUT         │
├──────────────┼──────────────────────────┼───────────────────────┤
│ IR Sensor x5 │                          │ Motor Kiri & Kanan    │
│ Ultrasonic x3│  ┌──────────────────┐   │ LCD Display           │
│ Barcode Scan │  │  Arduino Mega    │   │ Buzzer / LED          │
│ Load Cell    │  │  (Real-time I/O) │   │                       │
│              │  └────────┬─────────┘   │                       │
│              │           │ Serial UART │                       │
│              │  ┌────────▼─────────┐   │                       │
│              │  │     ESP32        │   │ WiFi → Cloud          │
│              │  │  (Connectivity)  │───►│ Bluetooth App Sync   │
│              │  └──────────────────┘   │ REST API / Firebase   │
└──────────────┴──────────────────────────┴───────────────────────┘
```

### Pembagian Tugas Controller

| Controller | Chip | Fokus | Spesifikasi |
|------------|------|-------|-------------|
| **Arduino Mega 2560** | ATmega2560 @ 16MHz | Real-time: Motor, Sensor, LCD | 54 digital I/O, 16 analog |
| **ESP32 DevKit V1** | Xtensa LX6 @ 240MHz | Konektivitas: WiFi, BT, Cloud | 802.11 b/g/n, BLE 4.2 |

> **Mengapa Dual Controller?**
> Arduino presisi untuk real-time (motor/sensor), ESP32 untuk network.
> Keduanya berkomunikasi via **UART Serial (TX1/RX1 Arduino ↔ RX/TX ESP32)**.

---

## 4. Komponen Hardware

### Bill of Materials (BOM)

| No | Komponen | Spesifikasi | Harga Estimasi |
|----|----------|-------------|----------------|
| 1 | Arduino Mega 2560 | Clone (Elegoo/RobotDyn) | Rp 150.000 |
| 2 | ESP32 DevKit V1 | DOIT, WiFi+BT Built-in | Rp 65.000 |
| 3 | Motor DC + Gearbox | 12V, Torque tinggi | Rp 120.000 (2x) |
| 4 | L298N Motor Driver | Dual H-Bridge | Rp 25.000 |
| 5 | IR Receiver Array | 5 channel, A0-A4 | Rp 50.000 |
| 6 | HC-SR04 Ultrasonic | 3 unit (depan, kiri, kanan) | Rp 45.000 |
| 7 | Load Cell + HX711 | 50kg capacity | Rp 75.000 |
| 8 | Barcode Scanner | USB/Serial, 1D/2D | Rp 350.000 |
| 9 | LCD 16x2 + I2C | 5V, Backlight | Rp 35.000 |
| 10 | LiPo Battery 3S | 11.1V, 5000mAh | Rp 250.000 |
| 11 | Buck Converter | 12V → 5V | Rp 30.000 (2x) |
| 12 | IR Beacon Transmitter | Gantungan kunci, CR2032 | Rp 30.000 |
| 13 | Chassi / Troli Bekas | Frame modifikasi | Rp 200.000 |
| 14 | Komponen Pasif | Kabel, PCB, Buzzer, LED | Rp 100.000 |
| **Total** | | | **Rp 1.525.000 – 2.125.000** |

> **Catatan:** Harga berdasarkan referensi Tokopedia/Shopee, Jan 2026. Bisa bervariasi ±20%.

---

## 5. Wiring & Pin Allocation

### Arduino Mega 2560 — Pin Map

```
┌─────────────────────────────────────────────────────────────────┐
│                 ARDUINO MEGA 2560 - PIN ALLOCATION              │
├─────────────────────────────────────────────────────────────────┤
│  ANALOG:   A0-A4  → IR Receiver Array (5 channel)              │
│            A5     → Battery Voltage Monitor                     │
│                                                                  │
│  PWM:      Pin 6  → L298N ENA (Motor Kiri Speed)               │
│            Pin 9  → L298N ENB (Motor Kanan Speed)              │
│                                                                  │
│  DIGITAL:  Pin 7,8   → IN1, IN2 (Motor Kiri Arah)              │
│            Pin 10,11 → IN3, IN4 (Motor Kanan Arah)             │
│            Pin 22,23 → Ultrasonic Depan (Trig, Echo)           │
│            Pin 24,25 → Ultrasonic Kiri (Trig, Echo)            │
│            Pin 26,27 → Ultrasonic Kanan (Trig, Echo)           │
│            Pin 30    → Buzzer                                   │
│            Pin 31    → Status LED                               │
│                                                                  │
│  I2C:      SDA (20) → LCD I2C Data                             │
│            SCL (21) → LCD I2C Clock                            │
│                                                                  │
│  SERIAL:   TX1 (18) ↔ ESP32 RX  (UART Bridge)                  │
│            RX1 (19) ↔ ESP32 TX                                  │
│            TX2 (16) ↔ Barcode Scanner RX                       │
│            RX2 (17) ↔ Barcode Scanner TX                       │
│                                                                  │
│  LOAD CELL: Pin 40 → HX711 DT   │  Pin 41 → HX711 SCK         │
└─────────────────────────────────────────────────────────────────┘
```

---

## 6. Software & Algoritma

### Library Arduino

```cpp
#include <Wire.h>               // I2C (LCD)
#include <LiquidCrystal_I2C.h>  // LCD 16x2
#include <HX711.h>              // Load Cell
#include <SoftwareSerial.h>     // Komunikasi serial tambahan
```

---

### 6.1 Smart Follow System

Algoritma menggunakan **Differential Drive** + **Steering Buffer** + **Adaptive Speed**.

```
READ IR → BUFFER(10 data) → AVERAGE → DETECT TURN?
                                          │
                                          ▼
                              ADAPTIVE SPEED → APPLY MOTOR
```

```cpp
#define BUFFER_SIZE    10     // Smoothing buffer
#define TURN_THRESHOLD 0.3    // Threshold belok
#define NORMAL_SPEED   180    // Speed lurus
#define TURN_SPEED     100    // Speed saat belok
#define KP             2.0    // Proporsional gain

float directionBuffer[BUFFER_SIZE];
int bufferIndex = 0;

float calculateDirection() {
    int ir[5];
    for (int i = 0; i < 5; i++) ir[i] = analogRead(A0 + i);
    int total = ir[0]+ir[1]+ir[2]+ir[3]+ir[4];
    if (total < 100) return 0;  // Tidak ada sinyal
    return (-2*ir[0] - ir[1] + ir[3] + 2*ir[4]) / (float)total;
}

float getSmoothedDirection() {
    directionBuffer[bufferIndex] = calculateDirection();
    bufferIndex = (bufferIndex + 1) % BUFFER_SIZE;
    float sum = 0;
    for (int i = 0; i < BUFFER_SIZE; i++) sum += directionBuffer[i];
    return sum / BUFFER_SIZE;
}

void followUserSmart() {
    int frontDist = getUltrasonicDistance(22, 23);
    if (frontDist > 0 && frontDist < 30) { stopMotors(); beepWarning(); return; }

    float dir = getSmoothedDirection();
    int baseSpeed = (abs(dir) > TURN_THRESHOLD) ? TURN_SPEED : NORMAL_SPEED;
    if (frontDist > 0 && frontDist < 50) baseSpeed /= 2;  // Kurangi kecepatan jika dekat

    int steering = KP * dir * 100;
    setMotorLeft(constrain(baseSpeed + steering, 0, 255));
    setMotorRight(constrain(baseSpeed - steering, 0, 255));
}
```

**Keunggulan Smart Follow vs Basic Follow:**

| Aspek | Basic | Smart Follow |
|-------|-------|--------------|
| Gerakan | Tersentak | Halus |
| Cutting Corner | Sering ❌ | Jarang ✅ |
| Keamanan | Dasar | Obstacle Stop ✅ |

---

### 6.2 Weight Verification

```cpp
HX711 scale;

void onBarcodeScanned(float expectedWeight) {
    lastWeight = getCurrentWeight();
    waitingForItem = true;
}

void checkWeight() {
    if (!waitingForItem) return;
    float diff = getCurrentWeight() - lastWeight;
    float tolerance = expectedWeight * 0.2;   // Toleransi 20%

    if (abs(diff - expectedWeight) < tolerance) {
        addToCart(); beepSuccess();           // Berat sesuai ✅
    } else if (diff > 50 && expectedWeight == 0) {
        alertWeightMismatch();               // Barang masuk tanpa scan! ⚠️
    }
}
```

---

### 6.3 Barcode Scanner

```cpp
void processBarcode(String barcode) {
    Product p = lookupProduct(barcode);  // Lookup via ESP32 → Cloud API
    if (p.found) {
        lcd.print(p.name);
        lcd.print("Rp " + String(p.price));
        onBarcodeScanned(p.weight);
        pendingTotal += p.price;
    } else {
        lcd.print("Produk tidak ada");
        beepError();
    }
}
```

---

### 6.4 Alur Kerja Sistem

```
[START] → User scan member card / aktifkan troli
    ↓
[MODE: FOLLOW] → Troli ikuti user via IR Beacon
    ↓
[SCAN BARANG] → User scan barcode di handle troli
    ↓
[VERIFY] → Load cell cek berat (toleransi 20%)
    ↓
  [OK?] ──No──► [ALERT] buzzer + LCD warning
    │ Yes
    ▼
[UPDATE TOTAL] → LCD & App update total belanja
    ↓
[CHECKOUT] → User ke kasir / self-checkout
    ↓
[STOP & RESET] → Troli kembali ke docking station
```

---

## 7. Estimasi Biaya (BOM)

> Biaya per unit produksi: **Rp 1.525.000 – Rp 2.125.000**
> Range tergantung kualitas komponen yang dipilih (original vs clone).

---

## 8. Model Bisnis & ROI

### Strategi: Freemium Bundle

| Aspek | Detail |
|-------|--------|
| **Model** | Freemium Bundle |
| **Gratis** | 30 menit pertama |
| **Charge** | Rp 3.000 untuk perpanjangan hingga 90 menit |
| **Target** | End User (dibebankan langsung) |
| **Revenue Share** | 80% Kita : 20% Mall |

### Proyeksi Finansial (Per Unit)

| Parameter | Estimasi |
|-----------|----------|
| HPP (Modal) | Rp 2.125.000 |
| Turnover | 8 user / hari |
| Konversi Berbayar | 60% (4–5 user) |
| Revenue Harian | 5 × Rp 3.000 = Rp 15.000 |
| Revenue Bulanan | Rp 450.000 |
| Jatah Mall (20%) | Rp 90.000 |
| **Net Profit / Bulan** | **Rp 335.000** |
| **BEP (Balik Modal)** | **6–7 Bulan** |
| **Profit / Tahun** | **Rp 4.020.000** |

### Proyeksi 10 Unit / Mall

| Parameter | 10 Unit |
|-----------|---------|
| Investasi Awal | Rp 21.250.000 |
| Net Profit / Bulan | Rp 3.350.000 |
| Profit / Tahun | **Rp 40.200.000** |

### Mengapa Strategi Ini?

- **Mall:** Tidak keluar modal. Malah dapat passive income Rp 90.000/unit/bulan.
- **User:** Tarif murah "goceng", tidak merasa dirugikan.
- **Kita:** Revenue stabil dari volume, bukan harga tinggi.

---

## 9. Langkah Perakitan

### Phase 1 — Persiapan Troli
1. Bersihkan & modifikasi troli bekas
2. Marking lokasi: motor, LCD, scanner, elektronik, load cell

### Phase 2 — Sistem Motor
1. Pasang mounting bracket di bagian bawah
2. Install motor DC kiri & kanan
3. Pasang roda drive & caster wheel depan
4. Test manual rotasi roda

### Phase 3 — Load Cell
1. Buat platform tipis di dasar keranjang
2. Pasang 4× load cell di 4 sudut
3. Wiring ke HX711
4. Kalibrasi dengan berat standar (100g, 500g, 1kg)

### Phase 4 — Elektronik
1. Mount Arduino Mega & ESP32 di panel
2. Wiring L298N ke motor & Arduino
3. Sambung semua sensor (IR, Ultrasonic, Load Cell)
4. Pasang LCD & Barcode Scanner

### Phase 5 — Testing & Kalibrasi
1. Test motor: maju, mundur, belok L/R
2. Test IR tracking dengan beacon
3. Test load cell akurasi
4. Test barcode scanner input
5. Integration test: full system

---

## 10. Troubleshooting

| Masalah | Kemungkinan Sebab | Solusi |
|---------|-------------------|--------|
| Troli tidak mengikuti | IR beacon lemah / baterai habis | Ganti baterai CR2032 |
| Gerakan tersentak | BUFFER_SIZE terlalu kecil | Naikkan ke 15–20 |
| Cutting corner | KP terlalu tinggi | Turunkan KP dari 2.0 ke 1.5 |
| Load cell tidak akurat | Kalibrasi bergeser | Jalankan `scale.tare()` & kalibrasi ulang |
| Barcode tidak terbaca | Jarak terlalu jauh | Dekatkan ±5–15 cm dari scanner |
| ESP32 tidak konek WiFi | SSID/password salah | Cek config di `WiFi.begin()` |
| Motor panas | PWM terlalu tinggi | Kurangi BASE_SPEED, tambah heatsink L298N |

---

## 11. Pengembangan Lanjutan

| Fitur | Teknologi | Estimasi |
|-------|-----------|----------|
| 🗺️ Indoor Navigation | SLAM / UWB Positioning | Kompleks |
| 🤖 AI Recommendations | TensorFlow Lite on ESP32 | Sedang |
| 💳 Self-Checkout | QR Code Payment (QRIS) | Sedang |
| 📊 Analytics Dashboard | Firebase + Web Dashboard | Mudah |
| 🔋 Auto-Docking | IR Beacon di charging station | Sedang |

---

## 📌 Tools & Environment

| Tool | Kegunaan |
|------|----------|
| Arduino IDE | Upload kode ke Arduino Mega |
| ESP-IDF / Arduino Core ESP32 | Firmware ESP32 |
| Fritzing | Desain skema wiring |
| TinkerCAD | Simulasi sebelum hardware |
| Firebase / REST API | Backend cloud produk |

---

## 📁 Struktur File Proyek

```
smart-cart/
├── README-smart-cart.md       ← Dokumen ini
├── smart-cart-robot-part1.md  ← Konsep, Komponen, Estimasi Biaya
├── smart-cart-robot-part2.md  ← Wiring, Software, Perakitan
├── business_model_options.md  ← Analisis model bisnis
├── smart-cart-ppt/
│   ├── index.html             ← Presentasi interaktif
│   ├── style.css              ← Styling presentasi
│   └── images/                ← Aset gambar
```

---

*Dibuat untuk keperluan presentasi Robotika — Januari 2026*
*Teknologi: Arduino Mega 2560 + ESP32 | Bahasa: C/C++ + Arduino Language*
