# 💻 Bulan 2 — PROGRAMMING: Sensor Test & Kalibrasi

**Periode:** Minggu 6–8 (8–30 April 2026)
**Penanggung Jawab:** Tim Programming
**Tujuan:** Test setiap sensor secara individual, kalibrasi, pastikan hardware Ready sebelum masuk programming FSM di Bulan 3.

> 📌 Di timeline 4 bulan, Bulan 2 fokus **hardware + kalibrasi**. Kode FSM utama dipindah ke Bulan 3.

---

## Test Scripts

### 1. `sensor_test_ir.ino` — Test IR Array
```cpp
void setup() {
    Serial.begin(9600);
    Serial.println("=== IR Sensor Test ===");
}

void loop() {
    Serial.print("IR: ");
    for (int i = 0; i < 5; i++) {
        Serial.print(analogRead(A0 + i));
        Serial.print("\t");
    }
    Serial.println();
    delay(200);
}
```
**Harapan:** Semua 5 nilai berubah saat beacon didekatkan. Sensor tengah (A2) paling tinggi saat beacon di depan.

---

### 2. `sensor_test_ultrasonic.ino` — Test 3 Ultrasonic
```cpp
#define TRIG_F 22
#define ECHO_F 23
#define TRIG_L 24
#define ECHO_L 25
#define TRIG_R 26
#define ECHO_R 27

void setup() {
    Serial.begin(9600);
    int trigs[] = {TRIG_F, TRIG_L, TRIG_R};
    int echos[] = {ECHO_F, ECHO_L, ECHO_R};
    for (int i = 0; i < 3; i++) {
        pinMode(trigs[i], OUTPUT);
        pinMode(echos[i], INPUT);
    }
    Serial.println("=== Ultrasonic Test ===");
}

void loop() {
    Serial.print("Front: "); Serial.print(getDist(TRIG_F, ECHO_F));
    Serial.print("  Left: "); Serial.print(getDist(TRIG_L, ECHO_L));
    Serial.print("  Right: "); Serial.println(getDist(TRIG_R, ECHO_R));
    delay(300);
}

int getDist(int trig, int echo) {
    digitalWrite(trig, LOW); delayMicroseconds(2);
    digitalWrite(trig, HIGH); delayMicroseconds(10);
    digitalWrite(trig, LOW);
    return pulseIn(echo, HIGH, 25000) * 0.034 / 2;
}
```
**Harapan:** Jarak (cm) akurat ±2cm dibanding penggaris.

---

### 3. `sensor_test_loadcell.ino` — Kalibrasi Load Cell
```cpp
#include <HX711.h>

HX711 scale;
#define DT 40
#define SCK 41

void setup() {
    Serial.begin(9600);
    scale.begin(DT, SCK);
    Serial.println("=== Load Cell Kalibrasi ===");
    Serial.println("1. Kosongkan timbangan, ketik 't' untuk tare");
    Serial.println("2. Letakkan berat 500g, ketik 'c' untuk kalibrasi");
}

float calibration_factor = 2280.0;

void loop() {
    scale.set_scale(calibration_factor);

    if (Serial.available()) {
        char c = Serial.read();
        if (c == 't') { scale.tare(); Serial.println("Tare done!"); }
        if (c == '+') { calibration_factor += 50; }
        if (c == '-') { calibration_factor -= 50; }
    }

    Serial.print("Berat: ");
    Serial.print(scale.get_units(5), 1);
    Serial.print(" g  |  Factor: ");
    Serial.println(calibration_factor);
    delay(500);
}
```
**Langkah kalibrasi:**
1. Kosongkan timbangan → ketik `t` (tare)
2. Letakkan botol air 500ml (520g)
3. Jika terlihat bukan 520 → ketik `+` atau `-` untuk adjust
4. Catat `calibration_factor` yang benar → pakai di kode utama

---

### 4. `sensor_test_barcode.ino` — Test Barcode Scanner
```cpp
void setup() {
    Serial.begin(9600);
    Serial2.begin(9600);
    Serial.println("=== Barcode Scanner Test ===");
    Serial.println("Scan barcode produk...");
}

void loop() {
    if (Serial2.available()) {
        String code = Serial2.readStringUntil('\n');
        code.trim();
        Serial.print("Barcode: ");
        Serial.println(code);
    }
}
```
**Harapan:** Scan barcode → string nomor muncul di Serial Monitor.

---

### 5. `sensor_test_lcd.ino` — Test LCD
```cpp
#include <Wire.h>
#include <LiquidCrystal_I2C.h>

LiquidCrystal_I2C lcd(0x27, 16, 2);

void setup() {
    Serial.begin(9600);
    lcd.init();
    lcd.backlight();
    lcd.setCursor(0, 0);
    lcd.print("Smart Cart v2.0");
    lcd.setCursor(0, 1);
    lcd.print("LCD OK!");
    Serial.println("LCD initialized at 0x27");
}

void loop() {}
```
**Jika LCD kosong:** Jalankan I2C scanner → cek address (biasanya 0x27 atau 0x3F).

---

## Checklist Bulan 2 Programming

| Minggu | Task | Status |
|---|---|---|
| W6 | Upload dan test setiap sensor script | ☐ |
| W7 | Kalibrasi load cell (catat factor) | ☐ |
| W7 | Kalibrasi IR threshold (catat minimum total) | ☐ |
| W7 | Verifikasi barcode scanner baud rate | ☐ |
| W8 | Test SEMUA sensor bersamaan (1 sketch) | ☐ |
| W8 | Catat semua parameter kalibrasi → diserahkan ke Tim Programming Bulan 3 | ☐ |

---

*Selanjutnya: [07-bulan3-programming.md](07-bulan3-programming.md)*
