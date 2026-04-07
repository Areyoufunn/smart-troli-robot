# 🔗 Bulan 4 — INTEGRATION: Housing, Endurance, Demo Day

**Periode:** Minggu 15–16 (15–30 Juni 2026)
**Penanggung Jawab:** Semua Tim
**Tujuan:** Finishing — housing rapi, endurance test, dan demo day.

---

## Minggu 15 (15–21 Juni): Housing + Polish

### Tim Mekanik 🔧
- [ ] Housing akrilik/kayu untuk panel elektronik
- [ ] Tutup rapi (bisa dibuka untuk maintenance)
- [ ] Ventilasi untuk L298N (bisa panas)
- [ ] Kabel management: zip tie, spiral wrap, label
- [ ] Branding: sticker "Smart Cart v2.0" + logo
- [ ] Charging port mudah diakses

### Tim Elektrikal ⚡
- [ ] Cek semua koneksi — no loose wires
- [ ] Saklar ON/OFF yang mudah dijangkau
- [ ] LED indikator (hijau = on, merah = low battery)
- [ ] Test charging LiPo → balance charger OK

### Tim Programming 💻
- [ ] Battery monitor di LCD (persentase)
- [ ] Low battery warning (beep + LCD)
- [ ] Auto-sleep jika idle 5 menit
- [ ] **Endurance test: 4+ jam nonstop**
- [ ] Memory test: free RAM stabil setelah 100 transaksi

### Deliverable W15
- [ ] Housing tertutup rapi, troli terlihat profesional ✅
- [ ] **✅ Test:** 4 jam operasi tanpa hang ✅
- [ ] **✅ Test:** Low battery warning bekerja ✅

---

## Minggu 16 (22–30 Juni): DEMO DAY

### Final Stress Test

| Test | Target | Pass? |
|---|---|---|
| Follow lorong lurus 10m | Mengikuti tanpa tersesat | ☐ |
| Follow belok kiri-kanan | Halus, no cutting corner | ☐ |
| Follow lorong sempit 60cm | Side avoidance bekerja | ☐ |
| Scan 10 produk | Semua tampil di LCD | ☐ |
| Weight verify 10 produk | Semua match | ☐ |
| Anti-theft detection | Alert berbunyi | ☐ |
| Timeout 30 detik | Auto-cancel | ☐ |
| WiFi disconnect → reconnect | Fallback → recover | ☐ |
| BLE ke HP | Cart data muncul | ☐ |
| 50 transaksi / hari | Tidak hang | ☐ |
| Baterai 4+ jam | Low warning muncul | ☐ |
| Emergency obstacle stop | Berhenti instant | ☐ |

### Persiapan Demo
- [ ] 5-10 produk asli dengan barcode
- [ ] IR beacon fully charged
- [ ] Baterai troli fully charged
- [ ] Video backup (jika demo live gagal)
- [ ] Slide presentasi (`index.html`) ready
- [ ] 3× latihan run-through

### Skenario Demo (3 menit)

```
T=0:00  Nyalakan troli → LCD: "Siap!"
T=0:15  Scan untuk pairing → aktif
T=0:30  Jalan ke "rak" → troli mengikuti
T=0:45  Belok → troli ikut halus
T=1:00  Scan produk #1 → "Indomie Rp 3.500"
T=1:15  Masukkan → "OK!" (berat match)
T=1:30  Scan produk #2 → "Aqua Rp 4.000"
T=1:45  Masukkan → "OK!"
T=2:00  Demo anti-theft: masukkan tanpa scan → ALARM!
T=2:15  Demo obstacle: tangan di depan → STOP
T=2:30  Checkout → "Total: Rp 7.500"
T=2:45  Closing + Q&A
```

### Deliverable FINAL 🎉
- [ ] Semua stress test PASS ✅
- [ ] Video demo direkam (2-3 menit) ✅
- [ ] Demo live sukses ✅

---

*Kembali ke: [00-overview.md](00-overview.md) | Risk: [12-risk-gate-review.md](12-risk-gate-review.md)*
