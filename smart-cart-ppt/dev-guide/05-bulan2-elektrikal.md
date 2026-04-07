# ⚡ Bulan 2 — ELEKTRIKAL: Wiring Lengkap Arduino Mega

**Periode:** Minggu 6–8 (8–30 April 2026)
**Penanggung Jawab:** Tim Elektrikal
**Tujuan:** Wiring semua sensor dan aktuator ke Arduino Mega 2560 pada troli full-size.

> ⏳ **Mulai di W6** — tunggu troli dimodifikasi oleh tim mekanik (W5).

---

## BOM Elektrikal Bulan 2

| Komponen | Harga | Catatan |
|---|---|---|
| Arduino Mega 2560 (Clone) | Rp 150.000 | Upgrade dari Nano |
| L298N Motor Driver | Rp 35.000 | Full-size |
| IR Receiver TSOP38238 (5x) | Rp 50.000 | Sama tipe |
| Ultrasonic HC-SR04 (3x) | Rp 35.000 | 3 arah |
| Load Cell 50kg (4x) + HX711 | Rp 130.000 | Anti-theft |
| Barcode Scanner GM65 | Rp 250.000 | Self-scan |
| LCD 16×2 I2C | Rp 30.000 | Display |
| LiPo 3S 5000mAh | Rp 250.000 | ~8 jam |
| Buck Converter 5V (2x) | Rp 30.000 | Power regulation |
| Buzzer + LED | Rp 10.000 | Feedback |
| Kabel, konektor, terminal | Rp 50.000 | Misc |
| **Total Elektrikal B2** | **~Rp 1.020.000** | |

---

## Minggu 6 (8–14 Apr): Wiring Utama

### Master Pin Allocation — Arduino Mega 2560

```
┌─────────────────────────────────────────────────────────────────────┐
│                    ARDUINO MEGA 2560 — PIN MAP                       │
├─────────────────────────────────────────────────────────────────────┤
│                                                                      │
│  ┌─── ANALOG ──────────────────────────────────────────────┐        │
│  │  A0  → IR Receiver 1 (Kiri Jauh)                       │        │
│  │  A1  → IR Receiver 2 (Kiri)                             │        │
│  │  A2  → IR Receiver 3 (Tengah)                           │        │
│  │  A3  → IR Receiver 4 (Kanan)                            │        │
│  │  A4  → IR Receiver 5 (Kanan Jauh)                      │        │
│  │  A5  → Battery Voltage Monitor (voltage divider)        │        │
│  └──────────────────────────────────────────────────────────┘        │
│                                                                      │
│  ┌─── PWM (Motor) ─────────────────────────────────────────┐        │
│  │  Pin 6   → L298N ENA (Motor Kiri Speed)                 │        │
│  │  Pin 9   → L298N ENB (Motor Kanan Speed)                │        │
│  └──────────────────────────────────────────────────────────┘        │
│                                                                      │
│  ┌─── DIGITAL (Motor Direction) ───────────────────────────┐        │
│  │  Pin 7   → L298N IN1 (Motor Kiri Dir A)                 │        │
│  │  Pin 8   → L298N IN2 (Motor Kiri Dir B)                 │        │
│  │  Pin 10  → L298N IN3 (Motor Kanan Dir A)                │        │
│  │  Pin 11  → L298N IN4 (Motor Kanan Dir B)                │        │
│  └──────────────────────────────────────────────────────────┘        │
│                                                                      │
│  ┌─── DIGITAL (Ultrasonic ×3) ─────────────────────────────┐        │
│  │  Pin 22  → US Depan Trig    Pin 23  → US Depan Echo     │        │
│  │  Pin 24  → US Kiri  Trig    Pin 25  → US Kiri  Echo     │        │
│  │  Pin 26  → US Kanan Trig    Pin 27  → US Kanan Echo     │        │
│  └──────────────────────────────────────────────────────────┘        │
│                                                                      │
│  ┌─── DIGITAL (Misc) ─────────────────────────────────────┐         │
│  │  Pin 30  → Buzzer                                       │         │
│  │  Pin 31  → Status LED                                   │         │
│  │  Pin 40  → HX711 DT (Load Cell Data)                   │         │
│  │  Pin 41  → HX711 SCK (Load Cell Clock)                  │         │
│  └──────────────────────────────────────────────────────────┘        │
│                                                                      │
│  ┌─── I2C ─────────────────────────────────────────────────┐        │
│  │  SDA (20)  → LCD I2C Data                               │        │
│  │  SCL (21)  → LCD I2C Clock                              │        │
│  └──────────────────────────────────────────────────────────┘        │
│                                                                      │
│  ┌─── SERIAL (UART) ──────────────────────────────────────┐         │
│  │  TX0/RX0   → USB Debug (Serial Monitor)                │         │
│  │  TX1 (18)  → ESP32 RX  ← UART Bridge (Bulan 3)        │         │
│  │  RX1 (19)  → ESP32 TX                                  │         │
│  │  TX2 (16)  → Barcode Scanner RX                        │         │
│  │  RX2 (17)  → Barcode Scanner TX                        │         │
│  └──────────────────────────────────────────────────────────┘        │
│                                                                      │
└─────────────────────────────────────────────────────────────────────┘
```

### Power Distribution

```
POWER DISTRIBUTION DIAGRAM

LiPo 3S (11.1V, 5000mAh)
    │
    ├──── Direct 11.1V ──→ L298N (motor power input)
    │
    ├──── Buck Converter #1 ──→ 5V ──→ Arduino Mega (VIN)
    │                                   IR Sensors (VCC)
    │                                   Ultrasonic (VCC)
    │                                   LCD (VCC)
    │                                   HX711 (VCC)
    │                                   Buzzer
    │
    └──── Buck Converter #2 ──→ 5V ──→ Barcode Scanner
                                        ESP32 (reserved, Bulan 3)

⚠️  PENTING:
    - SEMUA GND harus terhubung (common ground)
    - Buck converter output dicek pakai multimeter = 5.0V ± 0.1V
    - LiPo HARUS pakai balance charger

VOLTAGE DIVIDER (Battery Monitor):
    LiPo (+) ──[R1 10kΩ]──┬──[R2 3.3kΩ]── GND
                           │
                           └── A5 (Arduino)
    
    V_A5 = V_bat × 3.3 / (10 + 3.3) = V_bat × 0.248
    Jika V_bat = 11.1V → V_A5 = 2.75V (aman untuk Arduino)
```

### Urutan Wiring (W6)

| Langkah | Komponen | Test |
|---|---|---|
| 1 | Buck converter → cek 5V output | Multimeter |
| 2 | Arduino Mega power (VIN + GND) | LED on-board nyala |
| 3 | L298N → motor | Upload motor test → roda putar |
| 4 | IR Receiver ×5 → A0-A4 | Serial print analog |
| 5 | Ultrasonic ×3 → Pin 22-27 | Serial print jarak |
| 6 | Load Cell → HX711 → Pin 40,41 | Serial print berat |
| 7 | Barcode Scanner → TX2/RX2 | Serial print barcode |
| 8 | LCD → SDA/SCL | `lcd.print("Hello")` |
| 9 | Buzzer → Pin 30 | `tone(30, 1000)` |
| 10 | Battery monitor → A5 | Serial print voltage |

### Deliverable W6
- [ ] Semua komponen terwiring ke Arduino Mega
- [ ] Power distribution stabil (5V dikonfirmasi)
- [ ] **✅ Test tiap sensor satu per satu** via Serial Monitor

---

## Minggu 7 (15–21 Apr): Kalibrasi Sensor

### Kalibrasi Load Cell

```
Langkah:
1. Upload sketch kalibrasi HX711
2. Letakkan berat standar (botol air 500ml = ~520g)
3. Baca raw value dari HX711
4. Hitung calibration_factor = raw_value / berat_gram
5. Update scale.set_scale(calibration_factor) di kode
6. Test: letakkan benda → bandingkan berat digital vs timbangan manual
```

### Kalibrasi Barcode Scanner GM65

```
Langkah:
1. Scanner biasanya auto-configure
2. Hubungkan ke Serial2 (TX2=16, RX2=17, baud 9600)
3. Scan barcode → cek di Serial Monitor → string muncul
4. Jika tidak keluar: cek baud rate (9600 default GM65)
```

### Deliverable W7
- [ ] Load cell akurasi ±20g (toleransi)
- [ ] Barcode scanner bisa baca kode produk
- [ ] LCD menampilkan data dengan benar
- [ ] Semua 3 ultrasonic menampilkan jarak akurat

---

## Minggu 8 (22–30 Apr): Final Test + Debug

- [ ] Test SEMUA sensor **bersamaan** (bukan satu-satu)
- [ ] Cek apakah ada **interferensi** antar sensor
- [ ] Pastikan motor tidak mengganggu pembacaan sensor
- [ ] Cek konsumsi arus total (jangan melebihi buck converter)
- [ ] **✅ Test:** Semua sensor stabil selama 30 menit operasi

### ⚠️ Troubleshooting Bulan 2

| Masalah | Cek |
|---|---|
| LCD kosong | I2C address benar? Scan dengan I2C scanner |
| Load cell baca 0 | Kalibrasi ulang, cek DT/SCK tidak terbalik |
| Barcode tidak terbaca | Jarak barang ke scanner 5-15cm, cek baud rate |
| Motor panas | Kurangi PWM, tambah heatsink ke L298N |
| Arduino reset sendiri | Arus kurang — tambah kapasitor 100µF di VIN |

---

*Selanjutnya: [06-bulan2-programming.md](06-bulan2-programming.md)*
