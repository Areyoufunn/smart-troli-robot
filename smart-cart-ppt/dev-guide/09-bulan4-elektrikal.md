# ⚡ Bulan 4 — ELEKTRIKAL: ESP32 Integration

**Periode:** Minggu 13 (1–7 Juni 2026)
**Penanggung Jawab:** Tim Elektrikal
**Tujuan:** Tambahkan ESP32 ke sistem, hubungkan via UART ke Arduino Mega.

---

## BOM Elektrikal Bulan 4

| Komponen | Harga |
|---|---|
| ESP32 DevKit V1 | Rp 65.000 |
| Level Shifter 3.3V ↔ 5V (bidirectional) | Rp 15.000 |
| Kabel jumper | Rp 10.000 |
| **Total** | **~Rp 90.000** |

---

## Wiring ESP32 ↔ Arduino Mega

```
⚠️ PENTING: ESP32 = 3.3V logic, Arduino Mega = 5V logic
   Wajib pakai level shifter! Tanpa ini ESP32 bisa RUSAK.

DIAGRAM:

Arduino Mega                    Level Shifter              ESP32
┌────────────┐              ┌──────────────────┐      ┌──────────┐
│            │              │   HV      LV     │      │          │
│  TX1 (18) ─│──────────────│── HV1     LV1 ──│──────│── RX (16)│
│            │              │                  │      │          │
│  RX1 (19) ─│──────────────│── HV2     LV2 ──│──────│── TX (17)│
│            │              │                  │      │          │
│  5V ───────│──────────────│── HV VCC         │      │          │
│            │              │         LV VCC ──│──────│── 3.3V   │
│  GND ──────│──────────────│── GND     GND ──│──────│── GND    │
│            │              │                  │      │          │
└────────────┘              └──────────────────┘      └──────────┘

Power ESP32:
   Buck Converter #2 (5V) → ESP32 VIN pin
   (atau USB saat development)
```

### Langkah
1. Pasang level shifter di breadboard/PCB
2. HV side → 5V Arduino, LV side → 3.3V ESP32
3. HV1 → Arduino TX1 (18), LV1 → ESP32 RX (GPIO16)
4. HV2 → Arduino RX1 (19), LV2 → ESP32 TX (GPIO17)
5. Common GND!

### Test Komunikasi
```
Arduino kirim:  Serial1.println("HELLO FROM MEGA");
ESP32 terima:   Serial2.readStringUntil('\n');
→ Muncul di Serial Monitor ESP32 ✅

ESP32 kirim:    Serial2.println("HELLO FROM ESP32");
Arduino terima: Serial1.readStringUntil('\n');
→ Muncul di Serial Monitor Arduino ✅
```

### Deliverable
- [ ] ESP32 terwiring via level shifter
- [ ] **✅ Test:** Komunikasi 2 arah berhasil
- [ ] **✅ Test:** ESP32 konek WiFi (print IP address)

---

*Selanjutnya: [10-bulan4-programming.md](10-bulan4-programming.md)*
