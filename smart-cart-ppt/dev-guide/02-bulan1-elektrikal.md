# ⚡ Bulan 1 — ELEKTRIKAL: Wiring Prototype Mini

**Periode:** Minggu 2–4 (8–31 Maret 2026)
**Penanggung Jawab:** Tim Elektrikal
**Tujuan:** Wiring motor, IR sensor array, ultrasonic, dan buzzer pada prototype mini.

> ⏳ **Mulai di W2** — tunggu chassis dari tim mekanik selesai (W1).

---

## BOM Elektrikal Bulan 1

| Komponen | Spesifikasi | Harga | Pin Arduino |
|---|---|---|---|
| Arduino Uno/Nano | Clone | Rp 35.000 | — |
| L298N Mini / L9110S | Dual H-Bridge | Rp 15.000 | Pin 5-10 |
| IR Receiver TSOP1838 | 38kHz, 5 unit | Rp 25.000 | A0-A4 |
| IR LED + Resistor | Beacon transmitter | Rp 10.000 | — |
| NE555 / ATtiny85 | Modulasi 38kHz | Rp 8.000 | — |
| HC-SR04 | Ultrasonic, 1 unit | Rp 12.000 | Pin 11, 12 |
| Buzzer | 5V active | Rp 5.000 | Pin 13 |
| Battery holder | 4x AA (6V) | Rp 15.000 | — |
| Baterai AA | 4 buah | Rp 20.000 | — |
| Breadboard + kabel | Jumper wire | Rp 20.000 | — |
| **Total Elektrikal** | | **~Rp 165.000** | |

---

## Minggu 2 (8–14 Mar): Motor Wiring

### Diagram Wiring Motor

```
                        BATERAI 6V (4x AA)
                            │
                    ┌───────┴───────┐
                    │               │
                    ▼               ▼
            ┌──────────┐    ┌──────────┐
            │  L298N   │    │ Arduino  │
            │  Driver  │    │ Uno/Nano │
            │          │    │          │
            │  12V←────│────│──VIN     │
            │  GND─────│────│──GND     │
            │          │    │          │
            │  ENA←────│────│──Pin 5   │ PWM Motor Kiri
            │  IN1←────│────│──Pin 7   │ Dir Motor Kiri
            │  IN2←────│────│──Pin 8   │ Dir Motor Kiri
            │  ENB←────│────│──Pin 6   │ PWM Motor Kanan
            │  IN3←────│────│──Pin 9   │ Dir Motor Kanan
            │  IN4←────│────│──Pin 10  │ Dir Motor Kanan
            │          │    │          │
            │ OUT1─┐   │    └──────────┘
            │ OUT2─┤   │
            │ OUT3─┤   │
            │ OUT4─┘   │
            └──────────┘
                │  │  │  │
                ▼  ▼  ▼  ▼
            Motor L    Motor R
            (N20)      (N20)
```

### Langkah Pemasangan
1. Pasang Arduino di breadboard/chassis
2. Hubungkan L298N ke Arduino sesuai diagram
3. Hubungkan motor N20 kiri ke OUT1/OUT2
4. Hubungkan motor N20 kanan ke OUT3/OUT4
5. Hubungkan baterai ke L298N (12V input) dan Arduino (VIN)
6. **Common GND** wajib terhubung!

### Deliverable W2
- [ ] Motor kiri dan kanan terwiring ke L298N
- [ ] Arduino mendapat power dari baterai via VIN
- [ ] **✅ Test:** Upload `motor_test.ino` → motor maju, mundur, belok

### ⚠️ Troubleshooting Motor
| Masalah | Cek |
|---|---|
| Motor tidak putar | VIN cukup? GND terhubung? IN1-IN4 benar? |
| Motor putar 1 arah saja | Tukar IN1↔IN2 atau IN3↔IN4 |
| Motor cuma getar | Tegangan baterai kurang, ganti baterai baru |
| Hanya 1 motor jalan | Cek ENA/ENB — harus PWM pin (5 atau 6) |

---

## Minggu 3 (15–21 Mar): IR Sensor Array + Beacon

### Diagram Wiring IR Receiver

```
IR RECEIVER ARRAY (5 unit TSOP1838)
Setiap unit punya 3 pin: VCC, GND, OUT

     IR1      IR2      IR3      IR4      IR5
    (Kiri    (Kiri)  (Tengah) (Kanan)  (Kanan
     Jauh)                              Jauh)
      │        │        │        │        │
      │VCC─────┼────────┼────────┼────────┼──── 5V Arduino
      │GND─────┼────────┼────────┼────────┼──── GND Arduino
      │OUT     │OUT     │OUT     │OUT     │OUT
      │        │        │        │        │
      ▼        ▼        ▼        ▼        ▼
      A0       A1       A2       A3       A4
                 (Arduino Analog Pins)
```

### Membuat IR Beacon (Transmitter)

```
IR BEACON — NE555 + IR LED

Skema sederhana:
┌──────────────────────────────────┐
│                                  │
│  CR2032 (3V) ──┬── NE555        │
│                │   (Astable     │
│                │    38kHz)      │
│                │      │         │
│                │      ▼         │
│                │   IR LED       │
│                │   + R 100Ω    │
│                │                │
│  GND ──────────┘                │
│                                  │
│  Komponen NE555 Astable 38kHz:  │
│  R1 = 560Ω                     │
│  R2 = 560Ω                     │
│  C1 = 22nF                     │
└──────────────────────────────────┘

Alternatif: pakai ATtiny85 yang diprogram 
output 38kHz PWM di 1 pin → lebih fleksibel
```

### Deliverable W3
- [ ] 5x IR receiver terwiring ke A0-A4
- [ ] IR beacon transmitter dibuat dan berfungsi (LED menyala saat dihidupkan)
- [ ] Pasang IR receiver di sensor mount (dari tim mekanik)
- [ ] **✅ Test:** Serial monitor menampilkan 5 nilai analog yang berubah saat beacon didekatkan
- [ ] **✅ Test:** Nilai berubah sesuai posisi beacon (kiri/tengah/kanan)

### ⚠️ Troubleshooting IR
| Masalah | Cek |
|---|---|
| Semua sensor baca 0 | Beacon menyala? Frekuensi 38kHz tepat? |
| Nilai tidak berubah arah | Pastikan urutan sensor benar (A0=kiri jauh) |
| Jarak deteksi pendek | Tambah IR LED di beacon, atau kurangi resistor |
| Terganggu lampu ruangan | Pasang shield (tabung hitam) di depan setiap IR receiver |

---

## Minggu 4 (22–31 Mar): Ultrasonic + Buzzer

### Diagram Wiring Ultrasonic + Buzzer

```
HC-SR04 (Depan):
    VCC → 5V
    GND → GND
    Trig → Pin 11
    Echo → Pin 12

BUZZER:
    (+) → Pin 13
    (–) → GND
```

### Deliverable W4
- [ ] Ultrasonic terwiring dan terpasang di mount depan
- [ ] Buzzer terwiring
- [ ] **✅ Test:** Serial monitor print jarak (cm) yang akurat
- [ ] **✅ Test:** Buzzer berbunyi saat obstacle < 15cm

---

## Rangkuman Pin Arduino Uno/Nano (Bulan 1)

| Pin | Komponen | Tipe |
|---|---|---|
| A0-A4 | IR Receiver 1-5 | Analog Input |
| 5 | L298N ENA (Motor Kiri PWM) | PWM Output |
| 6 | L298N ENB (Motor Kanan PWM) | PWM Output |
| 7, 8 | L298N IN1, IN2 (Motor Kiri Dir) | Digital Output |
| 9, 10 | L298N IN3, IN4 (Motor Kanan Dir) | Digital Output |
| 11 | HC-SR04 Trig | Digital Output |
| 12 | HC-SR04 Echo | Digital Input |
| 13 | Buzzer | Digital Output |
| VIN | Power dari Baterai 6V | Power |
| GND | Common Ground | Power |

---

*Selanjutnya: [03-bulan1-programming.md](03-bulan1-programming.md)*
