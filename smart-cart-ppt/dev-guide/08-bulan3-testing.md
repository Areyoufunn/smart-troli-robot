# 🧪 Bulan 3 — TESTING: Skenario & Stress Test

**Periode:** Minggu 11–12 (15–31 Mei 2026)
**Penanggung Jawab:** Semua Tim
**Tujuan:** Validasi semua fitur bekerja bersamaan, temukan bug, dan pastikan siap untuk integrasi ESP32.

---

## Test Skenario

### Skenario 1: Happy Path (Normal Shopping)
```
1. Nyalakan troli        → LCD: "Scan untuk mulai"       ☐ Pass
2. Scan barcode pertama  → LCD: nama + harga, state=FOLLOWING  ☐ Pass
3. Jalan ke "rak"        → Troli mengikuti               ☐ Pass
4. Scan Indomie          → LCD: "Indomie Goreng Rp 3.500" ☐ Pass
5. Masukkan ke keranjang → Beep! "OK!", total update      ☐ Pass
6. Scan Aqua             → LCD: "Aqua 600ml Rp 4.000"    ☐ Pass
7. Masukkan ke keranjang → Beep! "OK!", total Rp 7.500    ☐ Pass
8. Belok kiri di sudut   → Troli ikut belok halus        ☐ Pass
9. Scan 3 barang lagi    → Total update setiap kali       ☐ Pass
10. Checkout             → LCD: "TOTAL: Rp xxxxx"        ☐ Pass
```

### Skenario 2: Anti-Theft
```
1. Troli dalam mode FOLLOWING                              ☐ Pass
2. Masukkan barang TANPA scan                              ☐ Pass
3. Berat berubah > 50g                                     ☐ Pass
4. ALERT! Buzzer bunyi, troli berhenti                     ☐ Pass
5. Scan barang untuk clear alert                           ☐ Pass
6. Kembali ke FOLLOWING                                    ☐ Pass
```

### Skenario 3: Timeout
```
1. Scan barcode Chitato                                    ☐ Pass
2. State berubah ke SCANNING                               ☐ Pass
3. JANGAN masukkan barang                                  ☐ Pass
4. Tunggu 30 detik...                                      ☐ Pass
5. LCD: "Timeout! Item dibatalkan"                         ☐ Pass
6. Total berkurang (harga Chitato dikembalikan)            ☐ Pass
7. Kembali ke FOLLOWING                                    ☐ Pass
```

### Skenario 4: Obstacle
```
1. Troli sedang mengikuti                                  ☐ Pass
2. Letakkan benda di depan (< 30cm)                        ☐ Pass
3. Troli BERHENTI total                                    ☐ Pass
4. Singkirkan benda                                        ☐ Pass
5. Troli lanjut mengikuti                                  ☐ Pass
6. Dekatkan benda dari samping (< 25cm)                    ☐ Pass
7. Troli menyingkir ke arah berlawanan                     ☐ Pass
```

### Skenario 5: Multiple Items (Stress)
```
1. Scan dan masukkan 20 barang berturut-turut              ☐ Pass
2. Total di LCD selalu benar                               ☐ Pass
3. Serial Monitor: free memory > 1000 bytes                ☐ Pass
4. Tidak ada hang atau crash                               ☐ Pass
5. LCD tidak "glitch" atau blank                           ☐ Pass
```

---

## Stress Test Checklist

| Test | Durasi | Target | Pass? |
|---|---|---|---|
| Follow di lorong lurus 10m | 30 detik | Tidak tersesat | ☐ |
| Follow belok kiri-kanan berulang | 2 menit | Tidak cutting corner | ☐ |
| Follow + scan bersamaan | 5 menit | Tetap follow saat menunggu barang | ☐ |
| 20 transaksi berturut | 15 menit | Semua berhasil, total benar | ☐ |
| Operasi 1 jam nonstop | 60 menit | Tidak hang | ☐ |
| Battery drain test | 2+ jam | Catat waktu sampai low | ☐ |

---

## Bug Tracking

| # | Bug | Severity | Status | Fix |
|---|---|---|---|---|
| 1 | | | | |
| 2 | | | | |
| 3 | | | | |
| 4 | | | | |
| 5 | | | | |

> Catat semua bug yang ditemukan, fix di W12 sebelum lanjut ke Bulan 4.

---

*Selanjutnya: [09-bulan4-elektrikal.md](09-bulan4-elektrikal.md)*
