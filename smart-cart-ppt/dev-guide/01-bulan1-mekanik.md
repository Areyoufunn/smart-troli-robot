# 🔧 Bulan 1 — MEKANIK: Prototype Mini 1:3 (3D Print)

**Periode:** Minggu 1–4 (1–31 Maret 2026)
**Penanggung Jawab:** Tim Mekanik
**Tujuan:** Buat chassis troli skala 1:3 dengan 3D printer untuk validasi bentuk dan mekanisme gerak.

---

## BOM Mekanik Bulan 1

| Komponen | Spesifikasi | Harga | Qty |
|---|---|---|---|
| Filamen PLA | 1.75mm, ~150g | Rp 45.000 | 1 |
| Motor N20 + Roda | 6V micro gearmotor | Rp 20.000 | 2 |
| Caster wheel mini | 15-20mm | Rp 8.000 | 1 |
| Baut M3 + Mur | Paket | Rp 10.000 | 1 set |
| **Total Mekanik** | | **~Rp 103.000** | |

---

## Minggu 1 (1–7 Mar): Desain & Print Chassis

### Dimensi Target (Skala 1:3)

| Parameter | Full-size | Mini (1:3) |
|---|---|---|
| Panjang | 70-80 cm | ~25 cm |
| Lebar | 50-60 cm | ~18 cm |
| Tinggi | 90-100 cm | ~30 cm |

### Parts yang Di-print

```
PART 1: BASE PLATE (alas utama)
┌──────────────────────────┐
│  ○ ○         ○ ○         │  ← Lubang baut motor L & R
│                          │
│  □ □ □ □ □ □ □ □ □ □     │  ← Slot komponen elektronik
│                          │
│     ○                    │  ← Lubang caster wheel
└──────────────────────────┘
Estimasi print: 3–4 jam, infill 40%

PART 2: KERANJANG (wadah barang)
┌──────────────┐
│ ┌──────────┐ │
│ │          │ │  ← Kotak terbuka atas
│ │          │ │     Bisa dilepas dari base
│ └──────────┘ │
└──────────────┘
Estimasi print: 2–3 jam, infill 30%

PART 3: HANDLE BAR
    ┌────────────┐
    │  LCD SLOT  │  ← Tempat LCD 16x2 nanti
    │            │
────┘            └────
Estimasi print: 1–2 jam, infill 50%

PART 4: MOTOR MOUNTING BRACKET (x2)
┌─────────┐
│  ┌───┐  │
│  │MOT│  │  ← Bracket L untuk motor N20
│  └───┘  │
└─────────┘
Estimasi print: 30 menit per bracket, infill 60%

PART 5: IR SENSOR MOUNT (arc shape)
    ╭─────────────╮
    │ ○ ○ ○ ○ ○   │  ← 5 slot untuk IR receiver
    ╰─────────────╯     Bentuk melengkung (arc)
Estimasi print: 1 jam, infill 50%
```

### Setting 3D Print

| Parameter | Nilai |
|---|---|
| Material | PLA |
| Nozzle | 0.4mm |
| Layer Height | 0.2mm (draft) atau 0.16mm (quality) |
| Infill | 30-60% (tergantung part, lihat di atas) |
| Support | Minimal (desain self-supporting) |
| Total waktu print | ~8-12 jam |

### Deliverable W1
- [ ] Desain 3D semua parts di Fusion 360 / TinkerCAD
- [ ] Export STL → slice di Cura/PrusaSlicer
- [ ] Print semua parts
- [ ] Assembly: base + keranjang + handle
- [ ] Pasang motor N20 di bracket, pasang roda
- [ ] Pasang caster wheel depan
- [ ] **✅ Test:** Troli mini bisa didorong manual, roda berputar bebas

---

## Minggu 2 (8–14 Mar): Perbaikan Mekanik

Setelah motor dan roda terpasang (dari tim elektrikal W2), cek:

- [ ] Roda drive **sejajar** (tidak miring)
- [ ] Troli jalan **lurus** saat kedua motor speed sama
- [ ] Caster wheel bebas putar tanpa macet
- [ ] Motor bracket **kuat**, tidak goyang saat bergerak
- [ ] Print ulang part yang **retak** atau kurang fit

> **Tips:** Jika troli belok sendiri padahal speed sama, periksa: (1) roda sejajar? (2) caster bebas? (3) weight distribution merata?

---

## Minggu 3 (15–21 Mar): 3D Print Tambahan

Print komponen mount sensor:

- [ ] **IR Sensor Mount** — bentuk arc, 5 slot, pasang di depan bawah chassis
- [ ] **IR Beacon Case** — kotak kecil untuk beacon transmitter (ukuran gantungan kunci)
- [ ] Pasang IR mount ke chassis dengan baut

---

## Minggu 4 (22–31 Mar): Ultrasonic Mount + Final

- [ ] Print **Ultrasonic Mount** — bracket untuk HC-SR04 di depan
- [ ] Pasang semua mount sensor dengan aman
- [ ] Cek semua baut kencang
- [ ] **✅ Test akhir mekanik:** Troli mini bergerak halus, semua mount stabil
- [ ] 📸 Dokumentasi foto prototype mini dari berbagai sudut

---

## Tips Anti-Gagal Mekanik

| Masalah | Solusi |
|---|---|
| Part retak saat dirakit | Naikkan infill ke 60%, print cadangan |
| Motor goyang di bracket | Tambah shim (spacer) dari potongan filamen |
| Roda selip di permukaan licin | Pasang rubber ring kecil di roda |
| Caster wheel macet | Beri minyak, atau ganti tipe ball caster |

---

*Selanjutnya: [02-bulan1-elektrikal.md](02-bulan1-elektrikal.md)*
