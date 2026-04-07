# 🛡️ Risk Management & Gate Review

---

## 10 Gate Review (4 Bulan)

| Gate | Minggu | Kriteria Pass | Jika GAGAL |
|---|---|---|---|
| **G1** | W2 | Motor maju/mundur/belok | Cek wiring, ganti motor/driver |
| **G2** ⚠️ | W3 | Troli mini follow beacon | **STOP!** Debug IR. Jangan lanjut. |
| **G3** | W4 | Smart follow + obstacle | Boleh lanjut, fix di W5 |
| **G4** | W6 | Full-size semua sensor baca | Test per sensor, isolasi masalah |
| **G5** | W8 | Full wiring stress test OK | Debug sebelum masuk software |
| **G6** ⚠️ | W10 | Scan + verify + follow bersamaan | **STOP!** Fix sebelum W11. Kritis. |
| **G7** | W12 | Full scenario + 20 barang | Lanjut, fix bugs di W13 |
| **G8** | W13 | ESP32 UART komunikasi OK | Jalankan standalone (tanpa ESP32) |
| **G9** | W15 | Endurance 4 jam pass | Fix software/power issues |
| **G10** | W16 | Demo ready | Presentasi as-is + video backup |

> **Gate 2 dan Gate 6 paling kritis.** Gate 2: jika follow mini gagal, jangan investasi troli. Gate 6: jika software FSM gagal, jangan mulai ESP32.

---

## Risk Register

| # | Risiko | Prob | Dampak | Mitigasi |
|---|---|---|---|---|
| R1 | IR terganggu cahaya | Sedang | Tinggi | Shield tube hitam, test di dalam ruangan |
| R2 | Motor torque kurang | Rendah | Tinggi | Gearbox 1:100+, backup motor lebih kuat |
| R3 | Load cell drift | Sedang | Sedang | `tare()` setiap idle, kalibrasi tiap boot |
| R4 | WiFi tidak stabil | Sedang | Rendah | Fallback local DB, jangan depend 100% cloud |
| R5 | Baterai habis cepat | Rendah | Sedang | Monitor voltage A5, sleep mode saat idle |
| R6 | 3D print patah | Rendah | Rendah | Cadangan 2x, infill 50%+ |
| R7 | Barcode sulit terbaca | Rendah | Sedang | Jarak 5-15cm, bersihkan lensa |
| R8 | Arduino kehabisan RAM | Rendah | Tinggi | Hindari `String`, gunakan `char[]`, cek `freeMemory()` |
| R9 | Troli menabrak | Sedang | Tinggi | Obstacle check = priority #1, jangan skip |
| R10 | Timeline molor | Sedang | Sedang | Buffer 1 minggu/bulan, scope cut jika perlu |

---

## Strategi Anti-Gagal

### 1. Incremental Build
Setiap minggu = deliverable fungsional. Tidak ada "big bang" di akhir.

### 2. Test First, Build Next
Fitur sebelumnya harus stabil sebelum tambah fitur baru.

### 3. Fallback Plan

| Jika... | Maka... |
|---|---|
| Follow gagal total | Mode manual push + scan-only |
| ESP32 bermasalah | Standalone tanpa WiFi/BLE |
| Load cell bermasalah | Scan-only tanpa weight verify |
| Demo live gagal | Putar video backup |

### 4. Scope Cut (jika waktu tidak cukup)

| Prioritas | Fitur | Bisa potong? |
|---|---|---|
| 🔴 Wajib | Auto-Follow | Tidak |
| 🔴 Wajib | Self-Scan | Tidak |
| 🟡 Penting | Weight Verify | Bisa simplify (toleransi lebih besar) |
| 🟡 Penting | LCD Display | Bisa pakai Serial Monitor |
| 🟢 Bonus | ESP32 WiFi | **Bisa skip** |
| 🟢 Bonus | BLE App | **Bisa skip** |
| 🟢 Bonus | Cloud API | **Bisa skip** |

### 5. Keuntungan 4 Bulan

```
Setelah Bulan 3 → SUDAH BISA DEMO (standalone)
Bulan 4 = bonus polish + konektivitas

Jika deadline mepet → presentasi setelah Bulan 3
                      (follow + scan + verify sudah jalan)
```

---

*Kembali ke: [00-overview.md](00-overview.md)*
