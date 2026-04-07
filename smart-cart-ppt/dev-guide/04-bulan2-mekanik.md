# 🔧 Bulan 2 — MEKANIK: Modifikasi Troli Full-Size

**Periode:** Minggu 5–8 (1–30 April 2026)
**Penanggung Jawab:** Tim Mekanik
**Tujuan:** Modifikasi troli asli 100L menjadi platform robot: pasang motor besar, load cell, dan housing sensor.

---

## BOM Mekanik Bulan 2

| Komponen | Harga |
|---|---|
| Troli bekas 100L | Rp 400.000 |
| Motor DC 12V + Gearbox (2x) | Rp 350.000 |
| Roda karet 15cm (2x) | Rp 80.000 |
| Caster wheel besar (2x) | Rp 40.000 |
| Bracket L besi / aluminium | Rp 30.000 |
| Platform akrilik (tempat elektronik) | Rp 40.000 |
| Platform tipis (tempat load cell) | Rp 30.000 |
| Baut, mur, spacer, dll | Rp 20.000 |
| **Total Mekanik B2** | **~Rp 990.000** |

---

## Minggu 5 (1–7 Apr): Modifikasi Chassis Troli

### Langkah Kerja

```
STEP 1: Persiapan Troli
─────────────────────────
1. Bersihkan troli bekas (cuci, keringkan)
2. Lepas 4 roda asli troli
3. Lepas child seat (jika ada)
4. Ukur dimensi: panjang, lebar, tinggi
5. Marking posisi komponen dengan spidol

STEP 2: Pasang Motor
─────────────────────
            TAMPAK BAWAH BELAKANG
    ┌──────────────────────────────────┐
    │                                  │
    │                                  │
    │                                  │
    │  ┌────────┐        ┌────────┐   │
    │  │BRACKET │        │BRACKET │   │  Bracket L besi
    │  │ ┌────┐ │        │ ┌────┐ │   │  di-baut ke frame
    │  │ │MOTR│ │        │ │MOTR│ │   │  troli
    │  │ │ L  │ │        │ │ R  │ │   │
    │  │ └──┬─┘ │        │ └──┬─┘ │   │
    │  └────│───┘        └────│───┘   │
    │       │                 │       │
    │     [RODA]           [RODA]     │  Roda karet 15cm
    │      15cm             15cm      │
    └──────────────────────────────────┘

    Jarak antar roda: ~45-50cm (sama dengan lebar troli)

STEP 3: Pasang Caster Wheel
─────────────────────────────
    ┌──────────────────────────────────┐
    │  [CASTER]          [CASTER]      │  ← Depan
    │                                  │
    │                                  │
    │                                  │
    │      [MOTOR L]    [MOTOR R]      │  ← Belakang
    └──────────────────────────────────┘

    Caster di depan = roda bebas (free wheel)
    Motor di belakang = roda drive
```

### Deliverable W5
- [ ] Troli bersih, roda lama dilepas
- [ ] Motor bracket terpasang kokoh (tidak goyang!)
- [ ] Motor + roda drive terpasang
- [ ] Caster wheel depan terpasang
- [ ] **✅ Test:** Dorong manual → jalan lurus, roda lancar
- [ ] **✅ Test:** Motor berputar manual (tanpa beban) → OK

---

## Minggu 6 (8–14 Apr): Load Cell Platform + Panel Elektronik

### Load Cell Platform

```
LOAD CELL PLACEMENT (dasar keranjang)

            TAMPAK ATAS KERANJANG
    ┌──────────────────────────────────┐
    │                                  │
    │  [LC1]                   [LC2]   │  LC = Load Cell 50kg
    │   ○                       ○     │
    │                                  │
    │         ┌────────────┐           │  Platform tipis
    │         │  PLATFORM  │           │  (kayu/akrilik 3mm)
    │         │  TIMBANG   │           │  di atas load cell
    │         └────────────┘           │
    │                                  │
    │   ○                       ○     │
    │  [LC3]                   [LC4]   │
    │                                  │
    └──────────────────────────────────┘

    Struktur sandwich:
    [Dasar Keranjang] → [Load Cell ×4] → [Platform Tipis]
                                           ↑ barang ditaruh di sini
```

### Panel Elektronik

```
PANEL ELEKTRONIK (di body bawah belakang)

    ┌──────────────────────────────────┐
    │                                  │
    │  ┌──────────┐  ┌──────────┐     │
    │  │ ARDUINO  │  │  ESP32   │     │  Controller
    │  │  MEGA    │  │          │     │
    │  └──────────┘  └──────────┘     │
    │                                  │
    │  ┌──────────┐  ┌──────────┐     │
    │  │  L298N   │  │ HX711   │     │  Driver + Amplifier
    │  │  DRIVER  │  │         │     │
    │  └──────────┘  └──────────┘     │
    │                                  │
    │  ┌──────────┐  ┌──────────┐     │
    │  │  BATT    │  │ BUCK    │     │  Power
    │  │  LiPo    │  │ CONV ×2 │     │
    │  └──────────┘  └──────────┘     │
    │                                  │
    └──────────────────────────────────┘
    
    Material: akrilik 3mm atau kayu triplek 5mm
    Fiksasi: baut ke frame troli
```

### Deliverable W6
- [ ] Load cell platform terpasang di dasar keranjang
- [ ] 4x load cell terpasang di 4 sudut
- [ ] Panel elektronik terpasang di body bawah
- [ ] Semua komponen bisa diakses untuk maintenance
- [ ] **✅ Test:** Platform load cell stabil, tidak goyang

---

## Minggu 7 (15–21 Apr): Sensor Mount + Handle

### Handle Modification

```
TAMPAK HANDLE (atas troli)

    ──────────────────────────────────
    │    ┌──────────┐  ┌────────┐   │
    │    │   LCD    │  │BARCODE │   │
    │    │  16×2    │  │SCANNER │   │
    │    └──────────┘  └────────┘   │
    ──────────────────────────────────
         ↑ Dipasang dengan bracket / zip tie
```

### IR + Ultrasonic Mount

```
POSISI SENSOR (tampak depan bawah)

    ┌──────────────────────────────────┐
    │       [US_L]  [US_F]  [US_R]     │  ← Ultrasonic ×3
    │         ↙      ↓      ↘         │
    │                                  │
    │  ╭─────────────────────────╮     │
    │  │  ○  ○  ○  ○  ○         │     │  ← IR Receiver ×5
    │  │ IR1 IR2 IR3 IR4 IR5    │     │    (Arc shape)
    │  ╰─────────────────────────╯     │
    └──────────────────────────────────┘

    US_F: obstacle depan (22,23)
    US_L: obstacle kiri  (24,25)
    US_R: obstacle kanan  (26,27)
```

### Deliverable W7
- [ ] LCD mount di handle terpasang
- [ ] Barcode scanner mount di handle terpasang
- [ ] IR sensor arc mount di depan bawah terpasang
- [ ] 3x ultrasonic mount terpasang
- [ ] Speaker/buzzer mount di body samping
- [ ] **✅ Test:** Semua mount stabil, sensor tidak goyang

---

## Minggu 8 (22–30 Apr): Kabel Management + Final

- [ ] Rapikan semua kabel dengan zip tie
- [ ] Pasang cable duct / spiral wrap
- [ ] Pastikan kabel tidak mengganggu roda berputar!
- [ ] Label setiap kabel (untuk troubleshooting)
- [ ] Cek semua baut kencang setelah stress test
- [ ] **✅ Test akhir mekanik:** Troli bergerak 30 menit nonstop tanpa masalah

---

*Selanjutnya: [05-bulan2-elektrikal.md](05-bulan2-elektrikal.md)*
