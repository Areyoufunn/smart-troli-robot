# 🎨 Business Model Canvas (BMC) — Smart Cart Robot

> BMC adalah cara terbaik untuk menjelaskan bisnis dalam 1 halaman.
> Hampir semua lomba meminta ini secara eksplisit atau implisit.

---

## 1. Apa itu Business Model Canvas?

BMC adalah framework yang dibuat Alex Osterwalder untuk mendeskripsikan, mendesain, dan menganalisis model bisnis dalam **9 blok** pada 1 halaman.

```
┌─────────────┬─────────────┬──────────────┬─────────────┬──────────────┐
│KEY          │KEY          │VALUE         │CUSTOMER     │CUSTOMER      │
│PARTNERS     │ACTIVITIES   │PROPOSITIONS  │RELATIONS    │SEGMENTS      │
│             │             │              │             │              │
│             ├─────────────┤              ├─────────────┤              │
│             │KEY          │              │CHANNELS     │              │
│             │RESOURCES    │              │             │              │
├─────────────┴─────────────┴──────────────┴─────────────┴──────────────┤
│COST STRUCTURE                            │REVENUE STREAMS              │
│                                          │                             │
└──────────────────────────────────────────┴─────────────────────────────┘
```

---

## 2. BMC Smart Shopping Cart Robot

### BLOK 1 — Customer Segments (Siapa Pelanggan?)

**Segmen Primer:** Supermarket & Retail Medium-Besar (B2B)
- Ranch Market, Farmers Market, Superindo, Hero
- Supermarket regional & lokal premium
- Mall dengan supermarket anchor tenant

**Segmen Sekunder:** Pembeli Supermarket (B2C via B2B)
- Ibu rumah tangga usia 25–45 tahun
- Lansia yang kesulitan mendorong troli
- Pembeli yang sering kelebihan budget

**Segmen Tersier — Masa Depan:**
- Brand FMCG yang butuh data consumer behavior
- Platform e-commerce yang ekspansi ke offline

---

### BLOK 2 — Value Propositions (Nilai yang Ditawarkan)

**Untuk Supermarket (B2B):**

| Nilai | Penjelasan |
|-------|-----------|
| 💰 Zero Capital Required | Mall tidak keluar biaya instalasi sama sekali |
| 📈 Passive Income Baru | Rp 90.000/unit/bulan dari revenue share |
| 🔒 Kurangi Shrinkage | Anti-theft real-time → hemat Rp 4–8 T/tahun industri |
| ⭐ Diferensiasi Layanan | Jadi "supermarket pertama dengan smart cart di Indonesia" |
| 😊 Customer Satisfaction | Antrian berkurang → customer retention meningkat |

**Untuk Pembeli (B2C):**

| Nilai | Penjelasan |
|-------|-----------|
| 🤲 Hands-Free Shopping | Tangan bebas ambil barang, troli ikut sendiri |
| 💡 Budget Control | Tahu total belanja real-time sebelum ke kasir |
| ⏱️ Hemat Waktu | Tidak perlu antri kasir panjang |
| 🔊 Pengalaman Modern | Berbelanja seperti di masa depan |

---

### BLOK 3 — Channels (Cara Sampai ke Pelanggan)

**Akuisisi (Dapat Pelanggan Baru):**
1. Direct sales — meet langsung manager operasional supermarket
2. Demo day — showcase di event retail / tech expo
3. Kompetisi / PKM — credibility + coverage media
4. Social media — video demo viral di TikTok/YouTube

**Delivery (Cara Layanan Sampai):**
1. Instalasi langsung di lokasi supermarket
2. Training staff toko untuk maintenance dasar
3. Remote monitoring via dashboard ESP32/cloud

**After Sales:**
1. WhatsApp group untuk laporan bug/kerusakan
2. Maintenance visit bulanan
3. Software update OTA (Over The Air) via WiFi

---

### BLOK 4 — Customer Relationships (Hubungan dengan Pelanggan)

**Tipe Hubungan:**

| Segmen | Tipe | Implementasi |
|--------|------|-------------|
| Supermarket (B2B) | Long-term partnership | Kontrak revenue share, SLA maintenance |
| Supermarket (B2B) | Dedicated account | 1 PIC tim kami per toko |
| Pembeli (B2C) | Automated | App notifikasi, FAQ, chatbot |

**Retensi:**
- Monthly performance report ke manager toko
- Bonus unit jika toko referensikan ke toko lain
- Update fitur gratis dalam masa kontrak

---

### BLOK 5 — Revenue Streams (Dari Mana Uang Masuk)

**Stream 1 (Utama): Revenue Share dari End User**
```
User bayar Rp 3.000/sesi (setelah 30 menit gratis)
→ 80% untuk kami → Rp 2.400/sesi
Asumsi 5 sesi berbayar/hari/unit:
  Rp 2.400 × 5 × 30 hari = Rp 360.000/bulan/unit
```

**Stream 2: B2B Sewa (Alternatif)**
```
Toko sewa fixed Rp 200.000–500.000/unit/bulan
Lebih predictable, cocok untuk toko yang tidak mau complexity
```

**Stream 3: B2B Jual Putus (Untuk Skala Besar)**
```
Harga jual: Rp 4.000.000–5.000.000/unit
Margin: Rp 1.880.000–2.880.000 per unit
Cocok untuk chain supermarket besar yang mau ownership
```

**Stream 4 (Masa Depan): Data Analytics**
```
Data consumer behavior (anonim):
- Jam ramai belanja
- Jalur yang sering dilalui (heatmap)
- Produk yang sering dibatalkan
Dijual ke brand FMCG: Rp 500.000–2.000.000/bulan/toko
```

**Stream 5 (Masa Depan): SaaS Platform**
```
Dashboard manajemen fleet smart cart berbasis cloud
Subscription: Rp 100.000–500.000/bulan/toko
```

---

### BLOK 6 — Key Resources (Aset Kunci)

**Fisik:**
- Unit Smart Cart (hardware)
- 3D Printer (untuk cetak housing & mounting)
- Workshop/lab assembly

**Intelektual:**
- Firmware & software (Arduino + ESP32)
- Algoritma Smart Follow (weighted average + adaptive speed)
- Dokumentasi teknis 3.000+ baris
- Desain wiring & BOM

**Manusia:**
- Tim teknis (embedded systems engineer)
- Tim sales/bisnis
- Dosen advisor / mentor industri

**Finansial:**
- Modal awal (hibah PKM / angel investor)
- Line of credit untuk pembelian komponen bulk

---

### BLOK 7 — Key Activities (Aktivitas Utama)

**R&D & Produksi:**
- Pengembangan firmware (fitur baru, bug fix)
- Assembly & QC unit baru
- Kalibrasi per unit sebelum deploy

**Operasional:**
- Deployment & instalasi di lokasi toko
- Maintenance berkala (fisik + software)
- Monitoring performa unit via dashboard

**Bisnis:**
- Sales & negosiasi dengan manajemen toko
- Pengurusan kontrak & legal
- Pitching ke investor

**Marketing:**
- Konten video demo untuk sosial media
- Mengikuti kompetisi startup/bisnis
- Press release & media relations

---

### BLOK 8 — Key Partnerships (Mitra Kunci)

| Mitra | Peran | Benefit Buat Mereka |
|-------|-------|--------------------|
| **Supermarket mitra pilot** | Lokasi uji coba pertama | Revenue share + nilai inovasi |
| **Supplier komponen** (Tokopedia/Aliexpress) | Pasokan hardware | Volume order yang stabil |
| **Bengkel las** lokal | Fabrikasi motor bracket | Order rutin |
| **Jasa JLCPCB** | PCB custom | Volume order |
| **Kampus / Inkubator** | Lab, fasilitas, credibility | Nama kampus di media |
| **Dosen pembimbing** | Mentor teknis & bisnis | Co-authorship / advisory fee |
| **Vendor troli bekas** | Supply chassis murah | Pelanggan tetap |

---

### BLOK 9 — Cost Structure (Struktur Biaya)

**Cost per Unit (Variable):**

| Item | Biaya |
|------|-------|
| Komponen elektronik | Rp 1.055.000 |
| Motor + Gearbox + Roda | Rp 470.000 |
| Chassis (troli modifikasi) | Rp 300.000 |
| 3D print parts | Rp 80.000 |
| Kabel, PCB, solder, misc | Rp 120.000 |
| **Total COGS** | **Rp 2.025.000** |
| Tenaga kerja (12–16 jam) | Rp 300.000 |
| Overhead per unit | Rp 95.000 |
| **HPP All-In** | **Rp 2.420.000** |

**Fixed Costs (Bulanan):**

| Item | Estimasi |
|------|----------|
| Sewa workshop (shared/lab kampus) | Rp 0–500.000 |
| Internet untuk cloud dashboard | Rp 100.000 |
| Transport maintenance visit | Rp 200.000–500.000 |
| Marketing & sosmed | Rp 100.000–300.000 |
| **Total Fixed/bulan** | **Rp 400.000–1.400.000** |

**Breakeven Unit:**
```
Fixed cost / (Net revenue per unit per bulan)
= Rp 900.000 / Rp 337.500
= Perlu minimal 3 unit aktif untuk cover fixed cost
```

---

## 3. BMC Versi Visual (Untuk Slide Presentasi)

Gunakan layout ini di PowerPoint/Canva:

```
╔══════════╦══════════╦════════════════╦══════════╦══════════╗
║ KEY      ║ KEY      ║ VALUE          ║ CUSTOMER ║ CUSTOMER ║
║ PARTNERS ║ ACTIV.   ║ PROPOSITIONS   ║ RELAT.   ║ SEGMENTS ║
║          ║          ║                ║          ║          ║
║• Supplier║•R&D      ║ B2B:           ║•Revenue  ║• Supermkt║
║  komponen║•Produksi ║ •Zero capital  ║  share   ║  premium ║
║• Bengkel ║•Sales    ║ •Anti-theft    ║  partner ║• Supermkt║
║  las     ║•Maint.   ║ •Passive income║•SLA maint║  medium  ║
║• Kampus  ╠══════════╣                ╠══════════╣          ║
║• Toko    ║ KEY      ║ B2C:           ║ CHANNELS ║• Pembeli ║
║  pilot   ║ RESOURCES║ •Hands-free    ║•Direct   ║  aktif   ║
║          ║•Firmware ║ •Budget ctrl   ║  sales   ║          ║
║          ║•3D Print ║ •Hemat waktu   ║•Demo hari║          ║
║          ║•Tim teknis║               ║•Sosmed   ║          ║
╠══════════╩══════════╩════════════════╩══════════╩══════════╣
║ COST STRUCTURE           ║ REVENUE STREAMS                  ║
║                          ║                                  ║
║ Variable: Rp 2,42jt/unit ║ • Revenue share user (80%)      ║
║ Fixed: Rp 900rb/bulan    ║ • B2B Sewa Rp 200-500rb/unit    ║
║ BEP: 3 unit aktif        ║ • B2B Jual putus Rp 4-5jt/unit  ║
║                          ║ • [Future] Data analytics        ║
╚══════════════════════════╩══════════════════════════════════╝
```

---

## 4. Tips Presentasi BMC ke Juri

1. **Jangan baca semua blok** — highlight 3–4 blok paling menarik
2. **Mulai dari Value Proposition** → sambungkan ke Revenue Streams
3. **Tekankan yang unik:** "Zero capital untuk mall" adalah VALUE PROP paling powerful
4. **Gunakan warna berbeda** per blok untuk memudahkan pembacaan
5. **Siapkan 1 kalimat per blok** jika juri bertanya detail

---

*Baca selanjutnya: `06-proyeksi-keuangan.md`*
