# 🏭 Panduan Produksi Smart Cart

## Konteks: Mahasiswa, Budget Terbatas, Punya 3D Printer

---

## 1. Perbandingan Metode Produksi

| Metode | Skala | Biaya/unit | Waktu/unit | Cocok untuk |
|---|---|---|---|---|
| **A. DIY Total** | 1-5 unit | Paling murah | 3-5 hari | Prototype & awal |
| **B. Hybrid** (DIY + outsource part tertentu) | 5-15 unit | Sedang | 2-3 hari | **⭐ REKOMENDASI** |
| **C. Outsource Bengkel** | 10-50 unit | Mahal tapi efisien | 1-2 hari | Scaling serius |
| **D. Contract Manufacturing** | 50+ unit | Paling efisien | Tergantung kontrak | Mass production |

> ⭐ **Rekomendasi: Metode B (Hybrid)** — DIY elektronik + outsource mekanik berat. Paling efisien untuk 5-15 unit pertama.

---

## 2. Metode A: DIY Total (1-5 Unit)

### Cocok untuk Fase Awal / Prototype

**Kamu kerjakan sendiri:**
- 3D print semua mounting bracket
- Wiring & soldering
- Programming
- Modifikasi troli

**Alur produksi per unit:**

```
Hari 1: Modifikasi troli
        ├── Lepas roda lama
        ├── Pasang motor bracket (3D print / besi)
        ├── Pasang motor + roda
        └── Pasang caster wheel

Hari 2: Load cell & panel
        ├── Pasang load cell platform
        ├── Pasang panel elektronik
        └── Mount sensor (IR, ultrasonic, barcode)

Hari 3: Wiring
        ├── Solder semua konektor
        ├── Wiring ke Arduino Mega
        ├── Power distribution
        └── Test setiap sensor

Hari 4: Software & kalibrasi
        ├── Upload firmware
        ├── Kalibrasi load cell
        ├── Kalibrasi IR follow
        └── Full test scenario

Hari 5: Polish
        ├── Housing
        ├── Kabel management
        ├── Branding
        └── Final check
```

**Kelebihan:** Modal paling kecil
**Kekurangan:** Lambat, capek, kualitas tidak konsisten

---

## 3. Metode B: Hybrid (⭐ REKOMENDASI, 5-15 Unit)

### Prinsip: DIY yang Kamu Bisa, Outsource yang Berat

| Pekerjaan | DIY ✅ | Outsource 🔧 |
|---|---|---|
| Modifikasi troli (las, bor) | ❌ | ✅ Bengkel las |
| Motor bracket (besi) | ❌ | ✅ Bengkel las |
| 3D print (sensor mount, housing) | ✅ | ❌ |
| PCB custom (solder permanen) | ❌ | ✅ Jasa PCB |
| Wiring & assembly elektronik | ✅ | ❌ |
| Programming & kalibrasi | ✅ | ❌ |
| Load cell platform | ❌ | ✅ Tukang akrilik |

### Sourcing Partner di Indonesia

| Kebutuhan | Vendor / Tempat | Estimasi Biaya |
|---|---|---|
| **Troli bekas** | Facebook Marketplace, OLX, toko surplus | Rp 200-400K/unit |
| **Bengkel las** (motor bracket) | Bengkel las terdekat | Rp 50-80K/troli |
| **Tukang akrilik** (panel, housing) | Toko akrilik / laser cut | Rp 40-60K/set |
| **PCB custom** | JLCPCB.com (China, kirim 7-14 hari) | Rp 15-30K / 5 PCB |
|  | Tokopedia "jasa PCB" (lokal) | Rp 30-50K/PCB |
| **Komponen elektronik** | Tokopedia, Shopee, Bukalapak | Sesuai BOM |
| **Komponen bulk** | Aliexpress (lebih murah, kirim 2-3 minggu) | -20-40% dari lokal |
| **3D Print** (jika printer rusak) | Evolusi 3D, DR. 3D, Tokopedia | Rp 5-15K per part |

### Alur Produksi Hybrid (5 Unit Sekaligus)

```
MINGGU 1: PERSIAPAN (paralel)
├── ✅ DIY: Order semua komponen (Tokopedia/Aliexpress)
├── ✅ DIY: 3D print 5 set sensor mount + housing
├── 🔧 Outsource: Beli 5 troli bekas
└── 🔧 Outsource: Bengkel las — 5 set motor bracket
                    (bawa gambar teknis, biasanya 2-3 hari)

MINGGU 2: MEKANIK
├── ✅ DIY: Pasang motor + roda ke troli (sudah ada bracket)
├── 🔧 Outsource: Tukang akrilik — 5 set panel + load cell platform
└── ✅ DIY: Assembly mekanik (mount sensor, lcd, barcode)

MINGGU 3: ELEKTRONIK
├── ✅ DIY: Solder 5 set PCB / wiring harness
├── ✅ DIY: Pasang semua komponen elektronik
└── ✅ DIY: Test per unit

MINGGU 4: SOFTWARE + QC
├── ✅ DIY: Upload firmware ke 5 unit
├── ✅ DIY: Kalibrasi setiap unit
├── ✅ DIY: Full test scenario setiap unit
└── ✅ DIY: Labeling + packaging
```

**Timeline: 4 minggu untuk 5 unit (1 batch)**
**Cost: ~Rp 2.300.000 / unit** (sedikit hemat dari DIY karena bulk buy)

---

## 4. Optimasi Biaya Produksi

### A. Beli Bulk (Hemat 20-40%)

| Komponen | Satuan | Bulk (5-10 qty) | Hemat |
|---|---|---|---|
| Arduino Mega Clone | Rp 150K | Rp 120K | 20% |
| Motor DC 12V | Rp 175K | Rp 140K | 20% |
| HC-SR04 | Rp 12K | Rp 8K | 33% |
| Load Cell 50kg | Rp 25K | Rp 18K | 28% |
| LiPo 3S 5000mAh | Rp 250K | Rp 200K | 20% |
| L298N Driver | Rp 35K | Rp 25K | 29% |

**Tips:** Beli dari **Aliexpress** untuk hemat terbesar, tapi pesan 3-4 minggu sebelumnya.

### B. PCB Custom vs Breadboard

| Aspek | Breadboard | PCB Custom |
|---|---|---|
| Biaya | Rp 20K | Rp 30-50K (JLCPCB) |
| Keandalan | Rendah (kabel lepas) | Tinggi |
| Tampilan | Berantakan | Rapi, profesional |
| Waktu assembly | 2-3 jam/unit | 30-60 menit/unit |
| **Rekomendasi** | Prototype saja | **✅ Produksi** |

> **Gunakan JLCPCB.com:** Upload Gerber file → pesan 5-10 PCB → harga ~$2-5 per PCB + ongkir ~$5-10 → total Rp 15-30K per PCB. Desain PCB bisa pakai **KiCad** (gratis).

### C. Wiring Harness (Kabel Pre-made)

Buat template kabel:
```
1. Potong semua kabel untuk 1 unit
2. Beri label di setiap ujung (A0, A1, ENA, dll)
3. Pasang konektor JST / Dupont
4. Foto dan dokumentasikan
5. Ulangi proses yang SAMA untuk unit 2, 3, 4, 5

Hemat waktu: dari 3 jam → 1 jam per unit
```

---

## 5. Quality Control (QC) Checklist

### Setiap unit harus lulus SEMUA test sebelum deploy:

| # | Test | Metode | Pass |
|---|---|---|---|
| QC-1 | Motor berputar, arah benar | `motor_test.ino` | ☐ |
| QC-2 | Troli jalan lurus (tidak belok) | Jalankan 5 meter | ☐ |
| QC-3 | 5 IR sensor baca signal | Serial Monitor | ☐ |
| QC-4 | Follow beacon (tengah, kiri, kanan) | Manual test | ☐ |
| QC-5 | Obstacle stop (< 30cm) | Letakkan tangan | ☐ |
| QC-6 | LCD tampilkan text | `lcd_test.ino` | ☐ |
| QC-7 | Load cell baca berat (akurasi ±20g) | Timbang botol 500ml | ☐ |
| QC-8 | Barcode scanner baca kode | Scan 3 produk | ☐ |
| QC-9 | Full scenario (5 barang + checkout) | Manual test | ☐ |
| QC-10 | Anti-theft alarm bekerja | Masukkan tanpa scan | ☐ |
| QC-11 | Baterai tahan 4+ jam | Endurance test | ☐ |
| QC-12 | Semua kabel rapi, tidak ada yang longgar | Visual inspection | ☐ |

**Rule: 12/12 pass = siap deploy. < 12 = FIX DULU.**

---

## 6. Scaling Roadmap

```
FASE 1: Handmade (1-5 unit)
   Metode: DIY Total / Hybrid
   Timeline: 4-5 minggu per batch
   Kamu: assembler utama
   
        │
        ▼

FASE 2: Small Batch (5-15 unit)
   Metode: Hybrid (outsource mekanik)
   Timeline: 4 minggu per 5 unit
   Kamu: assembly + QC, hire 1 asisten
   PCB: custom dari JLCPCB
   
        │
        ▼

FASE 3: Medium Batch (15-50 unit)
   Metode: Outsource bengkel + PCB
   Timeline: 2-3 minggu per 10 unit
   Tim: 2-3 orang assembly
   Mulai developing SOP tertulis
   
        │
        ▼

FASE 4: Mass Production (50+ unit)
   Metode: Contract manufacturer
   PCB assembly: SMT factory (Batam/China)
   Mekanik: vendor troli custom
   Tim: fokus QC + deployment saja
```

---

## 7. Layout Area Kerja (Workshop Mini)

```
Tidak perlu ruang besar — meja 120×60cm cukup!

┌──────────────────────────────────────────────┐
│                                              │
│  ┌──────────┐  ┌──────────┐  ┌──────────┐   │
│  │ 3D Print │  │ Solder   │  │ Test     │   │
│  │ Station  │  │ Station  │  │ Bench    │   │
│  │          │  │          │  │          │   │
│  │ Printer  │  │ Solder   │  │ Arduino  │   │
│  │ Filamen  │  │ Flux     │  │ + Laptop │   │
│  │ Tools    │  │ Wire     │  │ Battery  │   │
│  └──────────┘  └──────────┘  └──────────┘   │
│                                              │
│  ┌──────────────────────────────────────┐    │
│  │      AREA ASSEMBLY TROLI             │    │
│  │      (lantai, 2×2 meter)             │    │
│  └──────────────────────────────────────┘    │
│                                              │
│  ┌──────────┐  ┌──────────┐                  │
│  │ Komponen │  │ Finished │                  │
│  │ Storage  │  │ Goods    │                  │
│  └──────────┘  └──────────┘                  │
└──────────────────────────────────────────────┘
```

---

## 8. SOP Produksi (Standard Operating Procedure)

### Per Unit — Estimasi 12-16 Jam Total

| Step | Durasi | Pekerjaan | Output |
|---|---|---|---|
| 1 | 2 jam | Modifikasi troli (bracket, motor, roda) | Troli bergerak |
| 2 | 1 jam | Pasang load cell + akrilik platform | Timbangan ready |
| 3 | 1 jam | Mount sensor (IR, US, barcode, LCD) | Semua sensor mounted |
| 4 | 3 jam | Wiring / solder PCB | Semua terhubung |
| 5 | 1 jam | Upload firmware + kalibrasi | Software ready |
| 6 | 2 jam | QC test (12 point checklist) | Lulus QC |
| 7 | 1 jam | Housing + kabel management | Rapi |
| 8 | 1 jam | Labeling + branding + packaging | Siap deploy |
| **Total** | **12-16 jam** | | **1 unit siap** |

### Batch Production (5 unit paralel)

```
Jika 5 unit dikerjakan paralel:

Step 1: Modifikasi 5 troli sekaligus     → 5 jam (batch)
Step 2: Pasang load cell 5 unit          → 3 jam
Step 3: Mount sensor 5 unit              → 3 jam
Step 4: Wiring 5 unit                    → 10 jam
Step 5: Upload + kalibrasi 5 unit        → 3 jam
Step 6: QC 5 unit                        → 5 jam
Step 7-8: Housing + labeling 5 unit      → 4 jam
─────────────────────────────────────────────
TOTAL 5 UNIT:  ~33 jam (vs 60-80 jam jika satu-satu)

Jika kerja 6 jam/hari: ~5-6 hari kerja untuk 5 unit
```

---

## 9. Tools yang Dibutuhkan

### Sudah Punya ✅
- 3D Printer
- Laptop + Arduino IDE

### Perlu Beli (Sekali Beli)

| Tool | Harga | Fungsi |
|---|---|---|
| Solder station (Hakko/clone) | Rp 150-300K | Solder permanen |
| Multimeter digital | Rp 50-100K | Test voltage, continuity |
| Wire stripper + crimper | Rp 30-50K | Potong & strip kabel |
| Obeng set (PH + flat + hex) | Rp 30-50K | Assembly |
| Kunci pas set | Rp 25-40K | Baut motor |
| Bor tangan (optional) | Rp 100-200K | Lubang di troli |
| Glue gun | Rp 25-40K | Fiksasi kabel, mount |
| Kabel ties (100pcs) | Rp 15K | Kabel management |
| Label maker / spidol | Rp 15-25K | Labeling kabel |
| **Total tools** | **Rp 440-830K** | **Investasi sekali** |

---

## 10. Kesalahan Produksi yang Harus Dihindari

| # | Kesalahan | Dampak | Pencegahan |
|---|---|---|---|
| 1 | Beli komponen pas-pasan | 1 rusak = delay semua | Beli +20% cadangan |
| 2 | Tidak buat template kabel | Setiap unit beda → debugging susah | Buat wiring harness standar |
| 3 | Tidak kalibrasi per unit | Berat tidak akurat | Kalibrasi load cell SETIAP unit |
| 4 | Skip QC | Unit gagal di lapangan → reputasi jelek | WAJIB 12/12 pass |
| 5 | Tidak foto dokumentasi | Tidak bisa reproduce jika berhasil | Foto + catat setiap step |
| 6 | Wiring tanpa label | Troubleshooting = mimpi buruk | Label SEMUA kabel |
| 7 | Pakai breadboard untuk produksi | Kabel lepas sendiri | Solder permanen / PCB |
| 8 | Tidak test baterai | Unit mati di lapangan | Charge + test 4 jam SEBELUM deploy |
