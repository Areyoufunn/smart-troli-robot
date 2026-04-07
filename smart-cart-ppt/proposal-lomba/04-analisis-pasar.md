# 📊 Analisis Pasar — TAM/SAM/SOM + Kompetitor

> Bagian ini sering menjadi kelemahan proposal mahasiswa.
> Juri langsung tahu kalau angkanya asal-asalan. Gunakan metode ini.

---

## 1. Mengapa Analisis Pasar Penting?

Juri ingin tahu satu hal: **"Apakah ini layak jadi bisnis besar, atau hanya proyek kecil?"**

Angka TAM/SAM/SOM menjawab pertanyaan itu secara kuantitatif.

> **Kesalahan fatal:** Menulis "Pasar retail Indonesia sangat besar" tanpa angka.
> **Yang benar:** Hitung dari data nyata dengan metodologi yang bisa dijelaskan.

---

## 2. Metode Hitung TAM / SAM / SOM

### Apa Artinya?

```
TAM  =  Total Addressable Market
         "Jika semua orang yang MUNGKIN butuh produk ini beli,
          berapa total uangnya?"

SAM  =  Serviceable Addressable Market
         "Dari TAM, berapa yang BISA kita layani
          dengan model bisnis kita sekarang?"

SOM  =  Serviceable Obtainable Market
         "Dari SAM, berapa yang REALISTIS bisa kita
          raih dalam 3–5 tahun?"
```

### Dua Metode Hitung

**Metode 1: Top-Down (dari data industri)**
> Mulai dari total pasar industri → filter ke target kita

**Metode 2: Bottom-Up (dari unit economics)**
> Mulai dari unit terkecil → kalikan ke atas

---

## 3. Perhitungan TAM/SAM/SOM Smart Cart

### Metode Top-Down

**Sumber data:** BPS 2024, APRINDO, Kemendag

```
LANGKAH 1: Tentukan Universe
Total toko modern di Indonesia: 33.000+ toko
(Supermarket, Hypermarket, Department Store)

LANGKAH 2: Hitung TAM
Asumsi rata-rata 20 troli per toko:
  33.000 × 20 unit × Rp 2.120.000/unit
  = Rp 1.399 MILIAR ≈ Rp 1,4 TRILIUN

→ TAM = Rp 1,4 Triliun (market hardware)

LANGKAH 3: Filter ke SAM
Supermarket medium-besar yang punya:
  - Traffic > 300 pengunjung/hari
  - Manajemen terbuka teknologi
  - Budget operasional memadai
  ≈ 10% dari total = 3.300 toko

  3.300 × 20 unit × Rp 2.120.000
  = Rp 139,9 Miliar

→ SAM = Rp 140 Miliar

LANGKAH 4: Target Realistis SOM (5 tahun)
Penetrasi 0,5% dari SAM:
  165 toko × 20 unit × Rp 2.120.000
  = Rp 6,99 Miliar

→ SOM = Rp 7 Miliar (hardware saja)
```

### Metode Bottom-Up (untuk validasi)

```
Tahun 1:  10 unit × 1 supermarket = 10 unit
           10 × Rp 2.120.000 = Rp 21,2 juta (investasi)
           10 × Rp 337.500/bln × 12 = Rp 40,5 juta (revenue)

Tahun 2:  25 unit × 3 supermarket = 75 unit
           Revenue: 75 × Rp 337.500 × 12 = Rp 303,75 juta

Tahun 3:  50 unit × 5 supermarket = 250 unit
           Revenue: 250 × Rp 337.500 × 12 = Rp 1,01 Miliar

Tahun 5:  500 unit × 15 supermarket
           Revenue: 500 × Rp 337.500 × 12 = Rp 2,025 Miliar
```

> **Tips presentasi:** Tampilkan KEDUA metode — juri tahu kamu serius.

---

## 4. Visualisasi TAM/SAM/SOM

Gunakan diagram segitiga/kerucut di slide:

```
         ┌───────────────────────────────┐
         │          TAM                  │
         │       Rp 1,4 Triliun          │
         │  33.000 supermarket           │
         │  Indonesia                    │
         │     ┌─────────────────────┐   │
         │     │       SAM           │   │
         │     │  Rp 140 Miliar      │   │
         │     │  3.300 supermarket  │   │
         │     │  medium-besar       │   │
         │     │   ┌─────────────┐   │   │
         │     │   │    SOM      │   │   │
         │     │   │  Rp 7 M     │   │   │
         │     │   │ 165 toko    │   │   │
         │     │   │ (5 tahun)   │   │   │
         │     │   └─────────────┘   │   │
         │     └─────────────────────┘   │
         └───────────────────────────────┘
```

---

## 5. Analisis Kompetitor — Framework

### Competitive Landscape Matrix

Plot semua pemain dalam 2 dimensi:
- **Sumbu X:** Harga / Biaya Implementasi (Murah → Mahal)
- **Sumbu Y:** Fitur / Intelligence (Sederhana → Canggih)

```
CANGGIH         Amazon Go●
                              ●Caper Cart
                ●Smart Cart Kita ← Posisi ideal: canggih tapi terjangkau

SEDERHANA       ●Troli
                           ●Self-Checkout
                              ●EAS/CCTV

                MURAH                    MAHAL
```

**Posisi Smart Cart:** Canggih tapi HPP terjangkau = Sweet spot yang belum ada pemainnya di Indonesia.

---

## 6. Tabel Analisis Kompetitor Lengkap

| Kompetitor | Tipe | HPP/Harga | Fitur Auto-Follow | Self-Scan | Anti-Theft | Tersedia di Indonesia |
|-----------|------|-----------|------------------|-----------|-----------|----------------------|
| **Smart Cart (Kita)** | Hardware IoT | Rp 2,1 jt | ✅ IR Beacon | ✅ Built-in | ✅ Load Cell | ✅ |
| Amazon Go | AI + Camera | >Rp 100 M/toko | ✅ Camera AI | ✅ | ✅ | ❌ |
| Caper Cart (US) | Smart Cart | >$5.000/unit | ✅ | ✅ | ✅ | ❌ |
| Troli eBike | E-Trolley | Rp 5–15 jt | ❌ | ❌ | ❌ | Terbatas |
| Self-Checkout | Mesin kasir | Rp 50–150 jt | ❌ | ✅ | Sebagian | ✅ |
| CCTV + EAS | Passive security | Rp 5–20 jt | ❌ | ❌ | Parsial | ✅ |
| Kasir Manual | Konvensional | Gaji Rp 3–5 jt/bln | ❌ | ❌ | ❌ | ✅ |

**Insight:** Tidak ada produk yang menggabungkan 3 fitur utama (Auto-follow + Self-scan + Anti-theft) dengan HPP < Rp 5 juta di Indonesia.

---

## 7. Analisis SWOT Smart Cart

| | **Positif** | **Negatif** |
|--|------------|------------|
| **Internal** | **STRENGTHS** | **WEAKNESSES** |
| | • HPP rendah (Arduino-based) | • Masih prototype, belum proven scale |
| | • First mover Indonesia | • Tim masih mahasiswa (belum pengalaman bisnis nyata) |
| | • Model bisnis zero-capital untuk mall | • Bergantung komponen impor |
| | • Dokumentasi teknis lengkap | • IR beacon rentan interferensi |
| | • Adaptif (bisa iterasi cepat) | |
| **Eksternal** | **OPPORTUNITIES** | **THREATS** |
| | • 33.000+ supermarket belum ada smart cart | • Amazon Go bisa masuk Indonesia |
| | • Post-COVID — sensitivitas antrian tinggi | • Kompetitor hardware startup baru |
| | • Harga komponen makin murah | • Regulasi data konsumen makin ketat |
| | • Tren cashless payment mendukung | • Resistensi adopsi dari toko konvensional |
| | • Potensi ekspansi ke SEA | • Profitabilitas per unit tergantung traffic |

---

## 8. Porter's Five Forces (Untuk Proposal Level Lanjut)

| Kekuatan | Level | Analisis |
|----------|-------|----------|
| **Ancaman Pendatang Baru** | 🟡 Sedang | Butuh keahlian embedded systems + modal hardware — tidak semua bisa |
| **Daya Tawar Pemasok** | 🟡 Sedang | Komponen dari Tokopedia/Shopee mudah, tapi kualitas variatif |
| **Daya Tawar Pembeli** | 🟡 Sedang | Mall punya banyak pilihan — tawarkan zero-capital untuk turunkan barrier |
| **Ancaman Subtitusi** | 🟢 Rendah | Self-checkout terlalu mahal, CCTV tidak preventif |
| **Persaingan Internal** | 🟢 Rendah | Belum ada pemain lokal di segmen ini |

**Kesimpulan Porter:** Industri ini **MENARIK** untuk dimasuki — 4 dari 5 kekuatan favorable.

---

## 9. Target Customer Profile (Persona)

### Persona 1: Manager Operasional Supermarket

```
Nama: Budi Santoso
Usia: 38 tahun
Jabatan: Manajer Operasional Superindo Cabang Bintaro

Pain Points:
- Shrinkage 1,5% dari omzet per tahun = kerugian besar
- Antrian kasir panjang = customer unhappy = tidak balik lagi
- Staff kasir turnover tinggi = biaya rekrutmen terus menerus

Goals:
- Kurangi shrinkage
- Tingkatkan kepuasan customer
- Efisiensi biaya operasional

Keberatan terhadap Smart Cart:
- "Berapa biaya instalasi?" → JAWAB: Nol. Revenue share saja.
- "Bagaimana kalau rusak?" → JAWAB: Maintenance kami tanggung
- "Apakah customer mau pakai?" → JAWAB: Gratis 30 menit pertama

Decision maker? Ya — bisa approve pilot langsung.
```

### Persona 2: Pembeli Supermarket

```
Nama: Rina Kurnia
Usia: 32 tahun
Status: Ibu rumah tangga, 2 anak

Pain Points:
- Sambil bawa barang bawaan & anak = susah dorong troli
- Tidak tau total belanja = kaget di kasir
- Antrian kasir = anak-anak rewel

Goals:
- Belanja nyaman, efisien
- Tahu total sebelum kasir
- Tidak antri lama

Mau bayar Rp 3.000 extra? Ya — jika dapat value: tidak antri & tangan bebas.
```

---

*Baca selanjutnya: `05-model-bisnis-canvas.md`*
