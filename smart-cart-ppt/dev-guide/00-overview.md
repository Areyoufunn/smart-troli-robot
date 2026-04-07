# 🛒 Smart Cart — Panduan Development Overview

## Periode: Maret – Juni 2026 (16 Minggu / 4 Bulan)

> **Strategi Anti-Gagal:** Pendekatan *incremental* — setiap minggu menghasilkan deliverable yang **bisa diuji**. Bulan 1 pakai miniatur 3D print untuk validasi sebelum investasi besar.

---

## 📁 Struktur Dokumen

| File | Isi |
|---|---|
| **00-overview.md** | Kalender, budget, pembagian tim (dokumen ini) |
| | |
| **BULAN 1 — PROTOTYPE MINI** | |
| **01-bulan1-mekanik.md** | 3D print chassis mini 1:3, assembly |
| **02-bulan1-elektrikal.md** | Wiring motor, IR, ultrasonic (mini) |
| **03-bulan1-programming.md** | Motor test → basic follow → smart follow |
| | |
| **BULAN 2 — FULL-SIZE MEKANIK + ELEKTRIKAL** | |
| **04-bulan2-mekanik.md** | Modifikasi troli asli, load cell platform |
| **05-bulan2-elektrikal.md** | Wiring lengkap Arduino Mega, semua sensor |
| **06-bulan2-programming.md** | Sensor test scripts, kalibrasi |
| | |
| **BULAN 3 — SOFTWARE INTEGRATION** | |
| **07-bulan3-programming.md** | Main program FSM: follow + scan + verify |
| **08-bulan3-testing.md** | Full scenario testing, stress test |
| | |
| **BULAN 4 — ESP32 + POLISH + DEMO** | |
| **09-bulan4-elektrikal.md** | ESP32 UART bridge, level shifter |
| **10-bulan4-programming.md** | ESP32 firmware, WiFi, BLE, cloud |
| **11-bulan4-integration.md** | Housing, endurance test, demo day |
| | |
| **12-risk-gate-review.md** | 10 gate review, risk mitigation |

---

## 📐 FASE OVERVIEW

```
BULAN 1 (Mar)        BULAN 2 (Apr)        BULAN 3 (Mei)        BULAN 4 (Jun)
┌────────────┐      ┌────────────┐      ┌────────────┐      ┌────────────┐
│ PROTOTYPE  │      │ FULL-SIZE  │      │  SOFTWARE  │      │   POLISH   │
│  MINI 1:3  │ ───► │ MEKANIK +  │ ───► │    FSM     │ ───► │  ESP32 +   │
│ (3D Print) │      │ ELEKTRIKAL │      │ SCAN+VERIF │      │   DEMO     │
└────────────┘      └────────────┘      └────────────┘      └────────────┘
Fokus:              Fokus:              Fokus:              Fokus:
Validasi konsep     Hardware build      Kode utama          Konektivitas
+ algoritma dasar   + wiring semua      + testing           + finishing
```

---

## 🗓️ Kalender 16 Minggu

```
MARET 2026             APRIL 2026             MEI 2026               JUNI 2026
W0  W1  W2  W3  W4     W5  W6  W7  W8         W9  W10 W11 W12       W13 W14 W15 W16
┌───┬───┬───┬───┬───┐  ┌───┬───┬───┬───┐      ┌───┬───┬───┬───┐     ┌───┬───┬───┬───┐
│Wrk│3D │Mtr│IR │Smt│  │Trl│Ful│Kal│Str│      │FSM│Scn│Ful│Bug│     │ESP│BLE│Hou│DEM│
│shp│Prt│Tst│Flw│Flw│  │Mod│Wre│ibr│Tst│      │Cod│+Wt│Scn│Fix│     │32 │App│sin│O  │
│Bel│Chs│Bas│Bas│+Ob│  │Mtr│All│Sns│Ele│      │e  │Ver│rio│   │     │UAR│Cld│g  │DAY│
│i  │sis│Mv │   │st │  │Big│Sns│   │kt │      │   │ify│Tst│   │     │T  │   │Pol│   │
└───┴───┴───┴───┴───┘  └───┴───┴───┴───┘      └───┴───┴───┴───┘     └───┴───┴───┴───┘
   🟢 PROTOTYPE MINI      🔵 FULL-SIZE HW        🟡 SOFTWARE           🟣 DEPLOY
   Budget: Rp 230K        Budget: Rp 1.930K      Budget: Rp 50K       Budget: Rp 210K
```

### W0: Persiapan (sebelum Minggu 1)
- [ ] **Workshop Arduino** — semua anggota belajar dasar
- [ ] **Pesan SEMUA komponen** Bulan 1 + 2 sekaligus (kirim 3-7 hari)
- [ ] **Install Arduino IDE**, library, driver

---

## 👥 Siapa Mengerjakan Apa, Kapan?

| Minggu | Tim Mekanik 🔧 | Tim Elektrikal ⚡ | Tim Programming 💻 |
|---|---|---|---|
| **W0** | Studi desain troli | Belajar Arduino | Belajar Arduino + C++ |
| | | | |
| **W1** | 3D print chassis mini | — | — |
| **W2** | Perbaikan mekanik | Wiring motor + driver | `motor_test.ino` |
| **W3** | 3D print IR mount | Wiring IR sensor + beacon | `basic_follow.ino` |
| **W4** | 3D print US mount | Wiring ultrasonic + buzzer | `smart_follow.ino` |
| | | | |
| **W5** | Modifikasi troli asli | — (tunggu mekanik) | — (tunggu hardware) |
| **W6** | Load cell platform | Wiring SEMUA sensor ke Mega | Sensor test scripts |
| **W7** | Cable routing | Kalibrasi sensor | Tuning + kalibrasi |
| **W8** | Stress test mekanik | Debug wiring + stress test | — |
| | | | |
| **W9** | — | — | Main FSM code |
| **W10** | — | Debug jika perlu | Scan + weight verify |
| **W11** | — | — | Full scenario testing |
| **W12** | — | — | Bug fix + optimization |
| | | | |
| **W13** | — | ESP32 + level shifter | ESP32 firmware |
| **W14** | — | Debug koneksi | BLE + cloud API |
| **W15** | Housing akrilik | Kabel management final | Endurance test |
| **W16** | Final assembly | Final check | **DEMO DAY** |

---

## 📦 Budget Total

| Fase | Budget | Kumulatif |
|---|---|---|
| Bulan 1: Prototype Mini | Rp 230.000 | Rp 230.000 |
| Bulan 2: Full-Size Build | Rp 1.930.000 | Rp 2.160.000 |
| Bulan 3: Software (minimal HW) | Rp 50.000 | Rp 2.210.000 |
| Bulan 4: ESP32 + Polish | Rp 210.000 | **Rp 2.420.000** |

---

## 🎯 Target Per Bulan

| Bulan | Target | Bisa Demo? |
|---|---|---|
| 1 | Troli mini follow IR beacon | ✅ Demo mini |
| 2 | Troli asli bergerak, semua sensor terwiring | ⚠️ Belum — hardware only |
| 3 | Troli asli bisa follow + scan + verify | ✅ Demo full standalone |
| 4 | + WiFi + BLE + housing rapi + endurance | ✅ Demo production-ready |

> **Keuntungan 4 bulan:** Setelah Bulan 3 sudah bisa demo! Bulan 4 adalah bonus polish. Jika deadline mepet, bisa presentasi setelah Bulan 3.

---

*Lanjut ke: [01-bulan1-mekanik.md](01-bulan1-mekanik.md)*
