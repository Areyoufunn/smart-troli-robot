# 🛒 SMART SHOPPING CART ROBOT - PART 2

**Perakitan, Software, dan Potensi Pengembangan**

---

## 📋 DAFTAR ISI

1. [Wiring & Koneksi](#1-wiring--koneksi)
2. [Software & Algoritma](#2-software--algoritma)
3. [Langkah Perakitan](#3-langkah-perakitan)
4. [Testing & Troubleshooting](#4-testing--troubleshooting)
5. [Potensi Pengembangan](#5-potensi-pengembangan)

---

## 1. WIRING & KONEKSI

### 1.1 Pin Allocation Arduino Mega

```
┌─────────────────────────────────────────────────────────────────────┐
│                    ARDUINO MEGA 2560 - PIN ALLOCATION                │
├─────────────────────────────────────────────────────────────────────┤
│                                                                      │
│  ANALOG PINS:                                                        │
│  ├─ A0-A4    → IR Receiver Array (5 channel)                        │
│  ├─ A5       → Battery Voltage Monitor                              │
│                                                                      │
│  PWM PINS (Motor Control):                                          │
│  ├─ Pin 6    → L298N ENA (Motor Kiri Speed)                         │
│  ├─ Pin 9    → L298N ENB (Motor Kanan Speed)                        │
│                                                                      │
│  DIGITAL PINS:                                                       │
│  ├─ Pin 7,8  → L298N IN1,IN2 (Motor Kiri Direction)                 │
│  ├─ Pin 10,11 → L298N IN3,IN4 (Motor Kanan Direction)               │
│  ├─ Pin 22,23 → Ultrasonic Front (Trig, Echo)                       │
│  ├─ Pin 24,25 → Ultrasonic Left (Trig, Echo)                        │
│  ├─ Pin 26,27 → Ultrasonic Right (Trig, Echo)                       │
│  ├─ Pin 30   → Buzzer                                               │
│  ├─ Pin 31   → Status LED                                           │
│                                                                      │
│  I2C PINS:                                                          │
│  ├─ SDA (20) → LCD I2C Data                                         │
│  ├─ SCL (21) → LCD I2C Clock                                        │
│                                                                      │
│  SERIAL PINS:                                                        │
│  ├─ TX1 (18) → ESP32 RX                                             │
│  ├─ RX1 (19) → ESP32 TX                                             │
│  ├─ TX2 (16) → Barcode Scanner RX                                   │
│  ├─ RX2 (17) → Barcode Scanner TX                                   │
│                                                                      │
│  LOAD CELL:                                                          │
│  ├─ Pin 40   → HX711 DT (Data)                                      │
│  ├─ Pin 41   → HX711 SCK (Clock)                                    │
│                                                                      │
└─────────────────────────────────────────────────────────────────────┘
```

### 1.2 Diagram Wiring

```
                         ┌─────────────────┐
                         │  LIPO BATTERY   │
                         │  3S 11.1V       │
                         └────────┬────────┘
                                  │
                    ┌─────────────┼─────────────┐
                    │             │             │
                    ▼             ▼             ▼
             ┌──────────┐  ┌──────────┐  ┌──────────┐
             │Buck Conv │  │Buck Conv │  │  Direct  │
             │  → 5V    │  │  → 5V    │  │  → 12V   │
             └────┬─────┘  └────┬─────┘  └────┬─────┘
                  │             │             │
                  ▼             ▼             ▼
           ┌──────────┐  ┌──────────┐  ┌──────────┐
           │ Arduino  │  │  ESP32   │  │  L298N   │
           │  Mega    │  │          │  │  Driver  │
           └────┬─────┘  └────┬─────┘  └────┬─────┘
                │             │             │
      ┌─────────┼─────────────┼─────────────┤
      │         │             │             │
      ▼         ▼             ▼             ▼
┌─────────┐ ┌─────────┐ ┌─────────┐ ┌─────────────┐
│ Sensors │ │   LCD   │ │  WiFi/  │ │   Motors    │
│ IR, US, │ │ 16x2    │ │Bluetooth│ │   (2x)      │
│LoadCell │ │         │ │         │ │             │
└─────────┘ └─────────┘ └─────────┘ └─────────────┘
```

---

## 2. SOFTWARE & ALGORITMA

### 2.1 Library yang Diperlukan

```cpp
// Arduino Libraries
#include <Wire.h>              // I2C communication
#include <LiquidCrystal_I2C.h> // LCD display
#include <HX711.h>             // Load cell
#include <SoftwareSerial.h>    // Serial communication
```

### 2.2 Kode Follow System

```cpp
// IR Receiver pins
#define IR1 A0  // Kiri jauh
#define IR2 A1  // Kiri
#define IR3 A2  // Tengah
#define IR4 A3  // Kanan
#define IR5 A4  // Kanan jauh

// Motor pins
#define ENA 6
#define IN1 7
#define IN2 8
#define ENB 9
#define IN3 10
#define IN4 11

// Constants
#define BASE_SPEED 150
#define KP 2.0

void followUser() {
    // Baca semua IR sensor
    int ir[5];
    ir[0] = analogRead(IR1);
    ir[1] = analogRead(IR2);
    ir[2] = analogRead(IR3);
    ir[3] = analogRead(IR4);
    ir[4] = analogRead(IR5);
    
    // Hitung total signal
    int total = ir[0] + ir[1] + ir[2] + ir[3] + ir[4];
    
    if (total < 100) {
        // User tidak terdeteksi
        stopMotors();
        return;
    }
    
    // Weighted average untuk arah
    // -2, -1, 0, +1, +2
    float direction = (-2*ir[0] - 1*ir[1] + 0*ir[2] + 1*ir[3] + 2*ir[4]);
    direction = direction / total * 100;
    
    // Hitung steering
    int steering = KP * direction;
    
    // Apply ke motor
    int leftSpeed = BASE_SPEED + steering;
    int rightSpeed = BASE_SPEED - steering;
    
    leftSpeed = constrain(leftSpeed, 0, 255);
    rightSpeed = constrain(rightSpeed, 0, 255);
    
    setMotorLeft(leftSpeed);
    setMotorRight(rightSpeed);
}

void setMotorLeft(int speed) {
    if (speed > 0) {
        digitalWrite(IN1, HIGH);
        digitalWrite(IN2, LOW);
        analogWrite(ENA, speed);
    } else {
        digitalWrite(IN1, LOW);
        digitalWrite(IN2, LOW);
        analogWrite(ENA, 0);
    }
}

void setMotorRight(int speed) {
    if (speed > 0) {
        digitalWrite(IN3, HIGH);
        digitalWrite(IN4, LOW);
        analogWrite(ENB, speed);
    } else {
        digitalWrite(IN3, LOW);
        digitalWrite(IN4, LOW);
        analogWrite(ENB, 0);
    }
}

void stopMotors() {
    setMotorLeft(0);
    setMotorRight(0);
}
```

### 2.2.1 Smart Follow dengan Safety Features

Untuk menghindari masalah **cutting corner** dan **gerakan terlalu cepat**, kita tambahkan:

**1. Steering Buffer** - Troli tidak langsung bereaksi (delay 0.5-1 detik)
**2. Adaptive Speed** - Troli melambat saat belok

```
┌─────────────────────────────────────────────────────────────┐
│                 SMART FOLLOW SYSTEM                          │
├─────────────────────────────────────────────────────────────┤
│                                                              │
│   ┌──────────────┐    ┌──────────────┐    ┌──────────────┐  │
│   │  READ IR     │───►│  BUFFER      │───►│  CALCULATE   │  │
│   │  SENSORS     │    │  (10 data)   │    │  AVERAGE     │  │
│   └──────────────┘    └──────────────┘    └──────────────┘  │
│                                                  │           │
│                                                  ▼           │
│   ┌──────────────┐    ┌──────────────┐    ┌──────────────┐  │
│   │  APPLY TO    │◄───│  ADAPTIVE    │◄───│  DETECT      │  │
│   │  MOTORS      │    │  SPEED       │    │  TURN?       │  │
│   └──────────────┘    └──────────────┘    └──────────────┘  │
│                                                              │
│   EFEK: Gerakan HALUS + AMAN, tidak cutting corner          │
│                                                              │
└─────────────────────────────────────────────────────────────┘
```

```cpp
// ========================================
// SMART FOLLOW SYSTEM
// dengan Steering Buffer + Adaptive Speed
// ========================================

// === CONSTANTS ===
#define BUFFER_SIZE 10        // Jumlah data untuk smoothing
#define TURN_THRESHOLD 0.3    // Threshold untuk deteksi belok
#define NORMAL_SPEED 180      // Speed saat lurus
#define TURN_SPEED 100        // Speed saat belok (lebih pelan)
#define KP 2.0                // Proportional constant

// === BUFFER ===
float directionBuffer[BUFFER_SIZE];
int bufferIndex = 0;

// === FUNGSI: Hitung arah dari IR sensors ===
float calculateDirection() {
    int ir[5];
    ir[0] = analogRead(A0);  // Kiri jauh
    ir[1] = analogRead(A1);  // Kiri
    ir[2] = analogRead(A2);  // Tengah
    ir[3] = analogRead(A3);  // Kanan
    ir[4] = analogRead(A4);  // Kanan jauh
    
    int total = ir[0] + ir[1] + ir[2] + ir[3] + ir[4];
    
    if (total < 100) return 0;  // Tidak ada signal
    
    // Weighted average: -2, -1, 0, +1, +2
    float direction = (-2*ir[0] - 1*ir[1] + 0*ir[2] + 1*ir[3] + 2*ir[4]);
    return direction / total;
}

// === FUNGSI: Smoothing dengan Buffer ===
float getSmoothedDirection() {
    float currentDir = calculateDirection();
    
    // Simpan ke buffer
    directionBuffer[bufferIndex] = currentDir;
    bufferIndex = (bufferIndex + 1) % BUFFER_SIZE;
    
    // Hitung average dari semua buffer
    float smoothDir = 0;
    for (int i = 0; i < BUFFER_SIZE; i++) {
        smoothDir += directionBuffer[i];
    }
    return smoothDir / BUFFER_SIZE;
}

// === FUNGSI: Adaptive Speed ===
int getAdaptiveSpeed(float direction) {
    // Jika user di samping (belok), kurangi speed
    if (abs(direction) > TURN_THRESHOLD) {
        return TURN_SPEED;   // Belok → Speed 100
    }
    return NORMAL_SPEED;     // Lurus → Speed 180
}

// === FUNGSI: Cek Obstacle dengan Ultrasonic ===
int getUltrasonicDistance(int trigPin, int echoPin) {
    digitalWrite(trigPin, LOW);
    delayMicroseconds(2);
    digitalWrite(trigPin, HIGH);
    delayMicroseconds(10);
    digitalWrite(trigPin, LOW);
    
    long duration = pulseIn(echoPin, HIGH, 30000);
    return duration * 0.034 / 2;
}

// === MAIN FUNCTION: Smart Follow ===
void followUserSmart() {
    // 1. CEK OBSTACLE DULU (Safety Priority)
    int frontDist = getUltrasonicDistance(22, 23);
    
    if (frontDist > 0 && frontDist < 30) {
        // Ada halangan di depan → STOP!
        stopMotors();
        beepWarning();
        return;
    }
    
    // 2. Ambil smoothed direction (dengan buffer)
    float smoothDir = getSmoothedDirection();
    
    // 3. Tentukan speed berdasarkan situasi
    int baseSpeed = getAdaptiveSpeed(smoothDir);
    
    // Jika dekat obstacle, tambah pelan
    if (frontDist > 0 && frontDist < 50) {
        baseSpeed = baseSpeed / 2;
    }
    
    // 4. Hitung steering
    int steering = KP * smoothDir * 100;
    
    // 5. Apply ke motor
    int leftSpeed = baseSpeed + steering;
    int rightSpeed = baseSpeed - steering;
    
    leftSpeed = constrain(leftSpeed, 0, 255);
    rightSpeed = constrain(rightSpeed, 0, 255);
    
    setMotorLeft(leftSpeed);
    setMotorRight(rightSpeed);
}

// === HELPER: Beep Warning ===
void beepWarning() {
    tone(30, 1000, 200);  // Pin 30, 1kHz, 200ms
}
```

**Keuntungan Smart Follow:**

| Aspek | Basic Follow | Smart Follow |
|-------|--------------|--------------|
| Gerakan | Jerky | Smooth |
| Saat User Belok | Langsung ikut | Delay, pelan dulu |
| Cutting Corner | ❌ Sering | ✅ Jarang |
| Safety | Basic | Enhanced |

### 2.3 Kode Weight Verification

```cpp
#include <HX711.h>

#define DT_PIN 40
#define SCK_PIN 41

HX711 scale;

float lastWeight = 0;
float expectedWeight = 0;
bool waitingForItem = false;

void setupScale() {
    scale.begin(DT_PIN, SCK_PIN);
    scale.set_scale(2280.0);  // Calibration factor
    scale.tare();             // Reset ke 0
}

float getCurrentWeight() {
    return scale.get_units(5);  // Average 5 readings
}

void onBarcodeScanned(String barcode, float itemWeight) {
    expectedWeight = itemWeight;
    waitingForItem = true;
    lastWeight = getCurrentWeight();
    
    lcd.print("Masukkan barang...");
}

void checkWeight() {
    if (!waitingForItem) return;
    
    float currentWeight = getCurrentWeight();
    float diff = currentWeight - lastWeight;
    
    // Toleransi 20%
    float tolerance = expectedWeight * 0.2;
    
    if (abs(diff - expectedWeight) < tolerance) {
        // Berat sesuai!
        waitingForItem = false;
        lcd.print("OK!");
        beepSuccess();
        addToCart();
    } 
    else if (diff > 50 && expectedWeight == 0) {
        // Ada barang masuk tanpa scan!
        alertWeightMismatch();
    }
}

void alertWeightMismatch() {
    lcd.print("ALERT: Scan dulu!");
    buzzerAlarm();
    stopMotors();  // Troli berhenti
}
```

### 2.4 Kode Barcode Scanner

```cpp
// Serial2 untuk Barcode Scanner
void setupBarcodeScanner() {
    Serial2.begin(9600);
}

String readBarcode() {
    if (Serial2.available()) {
        String barcode = Serial2.readStringUntil('\n');
        barcode.trim();
        return barcode;
    }
    return "";
}

void processBarcode(String barcode) {
    // Lookup dari database
    Product product = lookupProduct(barcode);
    
    if (product.found) {
        // Tampilkan di LCD
        lcd.clear();
        lcd.setCursor(0, 0);
        lcd.print(product.name);
        lcd.setCursor(0, 1);
        lcd.print("Rp " + String(product.price));
        
        // Set expected weight
        onBarcodeScanned(barcode, product.weight);
        
        // Update total (sementara)
        pendingTotal += product.price;
    } else {
        lcd.print("Produk tidak ada");
        beepError();
    }
}
```

---

## 3. LANGKAH PERAKITAN

### 3.1 Phase 1: Persiapan Troli

```
1. Bersihkan troli bekas
2. Lepas bagian yang tidak perlu
3. Ukur dan marking untuk:
   - Tempat motor (bawah belakang)
   - Tempat LCD (handle atas)
   - Tempat scanner (handle atas)
   - Tempat elektronik (body tengah)
```

### 3.2 Phase 2: Instalasi Motor

```
1. Pasang mounting bracket di bagian bawah
2. Install motor kiri dan kanan
3. Pasang roda drive ke motor
4. Pasang caster wheel di depan
5. Test manual: apakah roda bisa berputar?
```

### 3.3 Phase 3: Load Cell

```
1. Buat platform di dasar keranjang
2. Pasang 4x load cell di 4 sudut
3. Wiring ke HX711
4. Kalibrasi dengan berat standar
```

### 3.4 Phase 4: Elektronik

```
1. Mount Arduino Mega dan ESP32
2. Pasang L298N driver
3. Wiring semua komponen
4. Install sensor IR dan ultrasonic
5. Pasang LCD dan barcode scanner
```

### 3.5 Phase 5: Testing

```
1. Test motor (maju, mundur, belok)
2. Test sensor IR (tracking)
3. Test load cell (akurasi berat)
4. Test barcode scanner
5. Integration test
```

---

## 4. TESTING & TROUBLESHOOTING

### 4.1 Common Issues

| Masalah | Penyebab | Solusi |
|---------|----------|--------|
| Motor tidak jalan | Wiring salah | Cek IN1-IN4, ENA-ENB |
| Troli jalan oleng | IR tidak seimbang | Kalibrasi IR threshold |
| Berat tidak akurat | Load cell belum kalibrasi | Kalibrasi ulang HX711 |
| Barcode tidak terbaca | Jarak terlalu jauh | Dekatkan barang ke scanner |
| LCD blank | I2C address salah | Scan I2C address |

### 4.2 Debug Commands

```cpp
void debugMode() {
    // Print sensor values
    Serial.print("IR: ");
    for (int i = 0; i < 5; i++) {
        Serial.print(analogRead(A0 + i));
        Serial.print(" ");
    }
    Serial.println();
    
    // Print weight
    Serial.print("Weight: ");
    Serial.println(scale.get_units(3));
    
    // Print ultrasonic
    Serial.print("Distance: ");
    Serial.println(getDistance());
}
```

---

## 5. POTENSI PENGEMBANGAN

### 5.1 Phase 2: Enhanced Features

| Fitur | Deskripsi | Manfaat |
|-------|-----------|---------|
| **📱 Mobile App** | Aplikasi untuk shopping list, history, promo | User experience lebih baik |
| **🎯 Personalized Promo** | Rekomendasi produk berdasarkan history | Tingkatkan sales toko |
| **🗺️ Indoor Navigation** | Panduan ke lokasi barang di toko | Hemat waktu pembeli |
| **💳 Self-Checkout** | Bayar langsung di troli (tanpa kasir) | Kurangi antrian |

### 5.2 Phase 3: Advanced Technology

| Fitur | Deskripsi | Teknologi |
|-------|-----------|-----------|
| **👁️ Computer Vision** | Tracking tanpa beacon, face recognition VIP | Raspberry Pi + Camera |
| **🤖 AI Recommendation** | "User A biasa beli X, suggest Y" | Machine Learning |
| **📊 Analytics Dashboard** | Heat map lorong, jam ramai, produk populer | Big Data |
| **🔗 Multi-Cart Fleet** | Koordinasi banyak troli, hindari tabrakan | IoT Network |

### 5.3 Phase 4: Ecosystem Integration

```
┌─────────────────────────────────────────────────────────────┐
│                    SMART RETAIL ECOSYSTEM                    │
├─────────────────────────────────────────────────────────────┤
│                                                              │
│   ┌─────────────┐     ┌─────────────┐     ┌─────────────┐  │
│   │ Smart Cart  │◄───►│ Smart Shelf │◄───►│ POS System  │  │
│   │ (Robot)     │     │ (Auto Stock)│     │             │  │
│   └──────┬──────┘     └──────┬──────┘     └──────┬──────┘  │
│          │                   │                   │          │
│          └───────────────────┴───────────────────┘          │
│                              │                               │
│                              ▼                               │
│                    ┌─────────────────┐                      │
│                    │  CLOUD SERVER   │                      │
│                    │  - Inventory    │                      │
│                    │  - Analytics    │                      │
│                    │  - AI Engine    │                      │
│                    └────────┬────────┘                      │
│                             │                                │
│                             ▼                                │
│          ┌──────────────────┴──────────────────┐            │
│          │                                      │            │
│   ┌──────▼──────┐                      ┌───────▼──────┐     │
│   │ Mobile App  │                      │ Management   │     │
│   │ (Customer)  │                      │ Dashboard    │     │
│   └─────────────┘                      └──────────────┘     │
│                                                              │
└─────────────────────────────────────────────────────────────┘
```

### 5.4 Potensi Bisnis

| Arah Pengembangan | Target | Revenue Model |
|-------------------|--------|---------------|
| **B2B: Jual ke Supermarket** | Supermarket premium | Jual putus + maintenance |
| **B2B: Leasing** | Retail chain | Sewa bulanan Rp 500k/unit |
| **B2B2C: Data Analytics** | Brand/FMCG | Jual data consumer behavior |
| **SaaS: Platform** | Multi-toko | Subscription cloud service |
| **Franchise Model** | Investor lokal | Royalty per unit |

### 5.5 Ekspansi Market

| Phase | Target | Estimasi |
|-------|--------|----------|
| **Year 1** | 5-10 supermarket premium (Jakarta) | 50-100 unit |
| **Year 2** | Ekspansi ke Surabaya, Bandung, Bali | 200-500 unit |
| **Year 3** | Partnership dengan retail chain | 1000+ unit |
| **Year 4+** | Ekspor ke SEA (Malaysia, Singapura) | Regional |

### 5.6 R&D Possibilities

| Inovasi | Deskripsi |
|---------|-----------|
| **Autonomous Return** | Troli kembali ke dock sendiri setelah checkout |
| **Voice Assistant** | "Hey Cart, dimana susu UHT?" |
| **AR Display** | Augmented reality untuk info produk |
| **Delivery Mode** | Troli antar barang ke mobil di parkiran |
| **Elderly Assist** | Mode khusus untuk lansia (lebih pelan, reminder obat) |

### 5.7 Development Roadmap

```
┌─────────────────────────────────────────────────────────────────────┐
│                       DEVELOPMENT ROADMAP                            │
├─────────────────────────────────────────────────────────────────────┤
│                                                                      │
│   TAHUN 1: MVP                                                      │
│   ├─ Basic Auto-follow                                              │
│   ├─ Self-scan + Weight verify                                      │
│   ├─ LCD display                                                    │
│   └─ Target: 50-100 units                                           │
│                                                                      │
│   TAHUN 2: ENHANCED                                                 │
│   ├─ Mobile App integration                                         │
│   ├─ Self-checkout option                                           │
│   ├─ Indoor navigation                                              │
│   └─ Target: 500 units                                              │
│                                                                      │
│   TAHUN 3: SMART                                                    │
│   ├─ AI recommendation                                              │
│   ├─ Analytics dashboard                                            │
│   ├─ Fleet management                                               │
│   └─ Target: 1000+ units                                            │
│                                                                      │
│   TAHUN 4+: ECOSYSTEM                                               │
│   ├─ Full smart retail integration                                  │
│   ├─ Regional expansion (SEA)                                       │
│   ├─ White-label solution                                           │
│   └─ Target: Market leader                                          │
│                                                                      │
└─────────────────────────────────────────────────────────────────────┘
```

---

## 📋 RINGKASAN

| Part | Konten |
|------|--------|
| **Wiring** | Pin allocation, diagram koneksi |
| **Software** | Follow algorithm, weight verify, barcode |
| **Perakitan** | 5 phase perakitan step-by-step |
| **Troubleshooting** | Common issues & solutions |
| **Pengembangan** | 4 phase development roadmap |

---

*Dokumen ini adalah Part 2 dari Smart Shopping Cart Robot Guide*
*Part 1: Konsep & Cara Kerja*

---
