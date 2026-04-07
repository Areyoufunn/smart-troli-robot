# 💰 Proyeksi Keuangan — Template Lengkap

> Bagian ini WAJIB ada dan WAJIB masuk akal.
> Juri langsung skip proposal dengan angka fantasi atau tidak ada sumbernya.

---

## 1. Prinsip Proyeksi Keuangan yang Dipercaya Juri

### ✅ Yang Membuat Juri Percaya
- Setiap angka ada sumber/asumsinya
- BEP dihitung dengan benar
- Skenario konservatif, moderat, optimis
- Cash flow negatif di awal diakui (realistis)
- Margin diakui kecil di awal dan tumbuh wajar

### ❌ Yang Langsung Dicoret Juri
- Revenue tumbuh 1000% per bulan tanpa penjelasan
- "Hampir tidak ada biaya operasional"
- Profit besar dari bulan pertama
- Tidak ada biaya maintenance/cadangan
- Proyeksi tanpa asumsi yang bisa diverifikasi

---

## 2. Komponen Wajib Proyeksi Keuangan

```
1. COGS / HPP per unit          ← Biaya buat 1 unit
2. Harga jual & gross margin    ← Berapa untung kotor per unit
3. Fixed & variable costs       ← Biaya tetap vs tidak tetap
4. Revenue projection (12-36 bln) ← Target pendapatan bertahap
5. Cash flow statement          ← Kapan uang masuk & keluar
6. Break Even Analysis          ← Kapan balik modal
7. ROI calculation              ← Return on Investment
8. Funding requirement          ← Butuh berapa & untuk apa
```

---

## 3. HPP Detail — Smart Cart Robot

### Bill of Materials (BOM) Terperinci

| No | Komponen | Qty | Harga/unit | Subtotal |
|----|----------|-----|-----------|----------|
| 1 | Arduino Mega 2560 (clone) | 1 | Rp 150.000 | Rp 150.000 |
| 2 | ESP32 DevKit V1 | 1 | Rp 70.000 | Rp 70.000 |
| 3 | Motor DC 12V + Gearbox | 2 | Rp 175.000 | Rp 350.000 |
| 4 | L298N Motor Driver | 1 | Rp 35.000 | Rp 35.000 |
| 5 | IR Receiver TSOP38238 | 5 | Rp 8.000 | Rp 40.000 |
| 6 | IR Beacon Transmitter | 1 | Rp 20.000 | Rp 20.000 |
| 7 | HC-SR04 Ultrasonic | 3 | Rp 12.000 | Rp 36.000 |
| 8 | Load Cell 50kg | 4 | Rp 20.000 | Rp 80.000 |
| 9 | HX711 Amplifier | 1 | Rp 15.000 | Rp 15.000 |
| 10 | Barcode Scanner GM65 | 1 | Rp 250.000 | Rp 250.000 |
| 11 | LCD 16x2 + I2C | 1 | Rp 30.000 | Rp 30.000 |
| 12 | LiPo Battery 3S 5000mAh | 1 | Rp 350.000 | Rp 350.000 |
| 13 | Buck Converter 5V | 2 | Rp 25.000 | Rp 50.000 |
| 14 | Roda 15cm + Caster | 4 | Rp 30.000 | Rp 120.000 |
| 15 | Buzzer + Speaker 3W | 1 | Rp 25.000 | Rp 25.000 |
| 16 | Troli bekas 100L | 1 | Rp 300.000 | Rp 300.000 |
| 17 | Kabel, PCB, header | - | Rp 80.000 | Rp 80.000 |
| 18 | Filamen 3D Print (housing) | - | Rp 40.000 | Rp 40.000 |
| 19 | Besi bracket + las | 1 set | Rp 60.000 | Rp 60.000 |
| 20 | Komponen cadangan (+10%) | - | Rp 195.000 | Rp 195.000 |
| **TOTAL BAHAN** | | | | **Rp 1.946.000** |
| Tenaga kerja (14 jam × Rp 20.000/jam) | | | | Rp 280.000 |
| Overhead & utilitas | | | | Rp 95.000 |
| **HPP TOTAL PER UNIT** | | | | **Rp 2.321.000** |

> **Catatan:** Harga berdasarkan Tokopedia/Shopee, April 2026. Pembelian bulk (5 unit) dapat hemat 15–25%.

### HPP dengan Pembelian Bulk (5 Unit)

| Komponen | Penghematan | HPP Bulk |
|----------|------------|---------|
| Bahan (hemat 20%) | -Rp 389.200 | Rp 1.556.800 |
| Tenaga kerja (efisiensi batch) | -Rp 70.000 | Rp 210.000 |
| Overhead | tetap | Rp 95.000 |
| **HPP Bulk per Unit** | | **Rp 1.861.800** |

---

## 4. Model Revenue — Perhitungan Detail

### Asumsi Dasar (Konservatif)

| Parameter | Nilai | Basis Asumsi |
|-----------|-------|-------------|
| Jam operasional toko | 12 jam/hari | Umumnya 09.00–21.00 |
| Turnover per slot | 8 sesi/hari/unit | Setiap 1,5 jam ada 1 user baru |
| Konversi berbayar | 60% | 4,8 user bayar per hari |
| Tarif bayar | Rp 3.000/sesi | Psikologis "goceng" |
| Revenue share mall | 20% | MoU standar |
| Hari operasional | 30 hari/bulan | Asumsi full bulan |

### Kalkulasi Revenue Per Unit Per Bulan

```
GROSS REVENUE:
  8 sesi/hari × 60% bayar = 4,8 sesi berbayar
  4,8 × Rp 3.000 = Rp 14.400/hari
  Rp 14.400 × 30 hari = Rp 432.000/bulan

DISTRIBUSI:
  Mall (20%)    : Rp 86.400/bulan
  Kami (80%)    : Rp 345.600/bulan

BIAYA OPERASIONAL PER UNIT:
  Maintenance   : Rp 25.000/bulan (≈ 5.8%)
  Biaya admin   : Rp 10.000/bulan
  Cadangan      : Rp 15.000/bulan
  Total opex    : Rp 50.000/bulan

NET PROFIT PER UNIT:
  Rp 345.600 - Rp 50.000 = Rp 295.600/bulan
```

### Tiga Skenario Revenue

| Skenario | Turnover/hari | Konversi | Revenue/bln | Net Profit/bln |
|----------|--------------|---------|------------|---------------|
| **Konservatif** | 6 sesi | 50% | Rp 270.000 | Rp 166.000 |
| **Moderat** ⭐ | 8 sesi | 60% | Rp 432.000 | Rp 295.600 |
| **Optimis** | 12 sesi | 70% | Rp 756.000 | Rp 554.800 |

> **Pakai skenario MODERAT di proposal** — realistis dan masuk akal bagi juri.

---

## 5. Break Even Analysis

### BEP Per Unit

```
HPP per unit: Rp 2.321.000

Dengan net profit moderat Rp 295.600/bulan:
BEP = Rp 2.321.000 / Rp 295.600 = 7,85 bulan ≈ 8 bulan

Dengan HPP bulk Rp 1.862.000:
BEP = Rp 1.862.000 / Rp 295.600 = 6,3 bulan ≈ 6-7 bulan
```

### BEP 10 Unit di 1 Mall

```
Total investasi 10 unit: Rp 23.210.000
Net profit per bulan 10 unit: Rp 2.956.000

BEP = Rp 23.210.000 / Rp 2.956.000 = 7,85 bulan ≈ 8 bulan
```

---

## 6. Proyeksi 12 Bulan (1 Unit)

| Bulan | Event | Revenue | Expense | Net | Kumulatif |
|-------|-------|---------|---------|-----|-----------|
| 1 | Prototype | 0 | -Rp 800.000 | -Rp 800.000 | **-Rp 2.321.000** |
| 2 | Build unit | 0 | -Rp 1.521.000 | -Rp 1.521.000 | **-Rp 3.842.000** |
| 3 | QC & deploy | 0 | -Rp 200.000 | -Rp 200.000 | **-Rp 4.042.000** |
| 4 | Pilot (50% conv) | Rp 216.000 | -Rp 50.000 | +Rp 166.000 | -Rp 3.876.000 |
| 5 | Pilot normal | Rp 345.600 | -Rp 50.000 | +Rp 295.600 | -Rp 3.580.400 |
| 6 | Normal ops | Rp 345.600 | -Rp 50.000 | +Rp 295.600 | -Rp 3.284.800 |
| 7 | Normal ops | Rp 345.600 | -Rp 50.000 | +Rp 295.600 | -Rp 2.989.200 |
| 8 | Normal ops | Rp 345.600 | -Rp 50.000 | +Rp 295.600 | -Rp 2.693.600 |
| 9 | Normal ops | Rp 345.600 | -Rp 50.000 | +Rp 295.600 | -Rp 2.398.000 |
| 10 | Normal ops | Rp 345.600 | -Rp 50.000 | +Rp 295.600 | -Rp 2.102.400 |
| 11 | Normal ops | Rp 345.600 | -Rp 50.000 | +Rp 295.600 | -Rp 1.806.800 |
| 12 | Normal ops | Rp 345.600 | -Rp 50.000 | +Rp 295.600 | **-Rp 1.511.200** |

> **Catatan:** Modal awal (HPP Rp 2.321.000) diperhitungkan di bulan 1-2.
> BEP terjadi di bulan ke-15 untuk 1 unit standalone.
> Dengan modal dari PKM/investor (bukan sendiri), BEP tetap 6–8 bulan dari deploy.

---

## 7. Proyeksi 3 Tahun (10 Unit per Mall)

| | Tahun 1 | Tahun 2 | Tahun 3 |
|--|---------|---------|---------|
| **Unit Aktif** | 10 | 25 | 50 |
| **Mall** | 1 | 3 | 5 |
| **Investasi Baru** | Rp 23,21 jt | Rp 35,54 jt | Rp 35,54 jt |
| **Investasi Kumulatif** | Rp 23,21 jt | Rp 58,75 jt | Rp 94,29 jt |
| **Revenue/bln** | Rp 4,32 jt | Rp 10,8 jt | Rp 21,6 jt |
| **Net Profit/bln** | Rp 2,956 jt | Rp 7,39 jt | Rp 14,78 jt |
| **Net Profit/tahun** | Rp 35,47 jt | Rp 88,68 jt | Rp 177,36 jt |
| **Kumulatif Profit** | Rp 35,47 jt | Rp 124,15 jt | Rp 301,51 jt |
| **ROI Kumulatif** | 53% | 111% | 220% |

---

## 8. Kebutuhan Dana & Penggunaan

### Kebutuhan Untuk 5 Unit Pilot

| Alokasi | Jumlah | % |
|---------|--------|---|
| Komponen & produksi 5 unit | Rp 11.605.000 | 67% |
| Tooling & peralatan workshop | Rp 1.000.000 | 6% |
| IR Beacon transmitter (10 pcs) | Rp 200.000 | 1% |
| Transport & instalasi | Rp 500.000 | 3% |
| Marketing & dokumentasi | Rp 1.000.000 | 6% |
| Pengembangan software lanjutan | Rp 500.000 | 3% |
| Cadangan operasional 3 bulan | Rp 2.400.000 | 14% |
| **TOTAL** | **Rp 17.205.000** | **100%** |

### Sumber Dana yang Ditargetkan

| Sumber | Target | Status |
|--------|--------|--------|
| PKM-K Dikti | Rp 7.000.000 | Dalam proses/plan |
| Hibah UKM Kampus | Rp 3.000.000 | Dalam proses |
| Modal sendiri | Rp 2.000.000 | Tersedia |
| Investor/Dosen | Rp 5.205.000 | Dicari |
| **Total** | **Rp 17.205.000** | |

---

## 9. ROI Calculator (Untuk Investor)

```
INVESTOR MENARUH: Rp 10.000.000

BAGI HASIL DISEPAKATI: 30% dari net profit

NET PROFIT PER BULAN (5 unit): 5 × Rp 295.600 = Rp 1.478.000
JATAH INVESTOR (30%): Rp 443.400/bulan

BEP INVESTOR: Rp 10.000.000 / Rp 443.400 = 22,6 bulan ≈ 2 tahun

SETELAH 3 TAHUN:
Total penerimaan investor: Rp 443.400 × 36 = Rp 15.962.400
Return on investment: 59,6%
```

---

## 10. Sensitivity Analysis

Apa yang terjadi jika asumsi berubah?

| Variabel Berubah | Kondisi | Net Profit/bln/unit |
|----------------|---------|-------------------|
| Konversi berbayar 40% (bukan 60%) | Lebih susah konversi | Rp 147.600 (-50%) |
| Konversi berbayar 80% | Lebih mudah | Rp 443.800 (+50%) |
| Tarif turun ke Rp 2.000 | Persaingan harga | Rp 147.600 (-50%) |
| Tarif naik ke Rp 5.000 | Premium positioning | Rp 493.600 (+67%) |
| HPP naik 20% (shortage komponen) | Supply disruption | BEP +2 bulan |
| HPP turun 15% (bulk order) | Efisiensi produksi | BEP -1,5 bulan |

**Kesimpulan:** Bahkan di skenario paling konservatif (konversi 40% + tarif Rp 2.000), bisnis masih profitable dengan BEP < 16 bulan.

---

*Baca selanjutnya: `07-pitch-deck-guide.md`*
