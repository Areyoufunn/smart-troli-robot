# 💻 Bulan 3 — PROGRAMMING: Main System FSM

**Periode:** Minggu 9–12 (1–31 Mei 2026)
**Penanggung Jawab:** Tim Programming
**Tujuan:** Kode utama smart cart: State Machine + Follow + Scan + Weight Verify + Anti-theft.

> 📌 Bulan ini **100% fokus programming**. Hardware sudah selesai dari Bulan 2. Ambil parameter kalibrasi dari data Bulan 2.

---

## State Machine (FSM)

```
┌──────┐    Pairing      ┌──────────┐
│ IDLE │────────────────►│FOLLOWING │◄──────────────┐
└──────┘                 └────┬─────┘               │
                              │                      │
                         Scan barcode               │
                              │                      │
                              ▼                      │
                        ┌──────────┐                │
                        │SCANNING  │  Weight OK     │
                        │(tunggu   │────────────────┘
                        │ barang)  │
                        └────┬─────┘
                             │
                      Timeout│Weight mismatch
                      30 dtk │tanpa scan
                             │
                             ▼
                        ┌──────────┐    Staff fix
                        │  ALERT   │────────────┐
                        └──────────┘            │
                                                ▼
                                           Back to
                                           FOLLOWING
```

---

## Minggu 9 (1–7 Mei): Kode Dasar FSM

### `smart_cart_main.ino`

```cpp
// =============================================
// SMART CART v2.0 — Full System
// Target: Arduino Mega 2560
// =============================================

#include <Wire.h>
#include <LiquidCrystal_I2C.h>
#include <HX711.h>

// ===== PIN DEFINITIONS =====
// Motor
#define ENA 6
#define IN1 7
#define IN2 8
#define ENB 9
#define IN3 10
#define IN4 11

// Ultrasonic ×3
#define TRIG_F 22
#define ECHO_F 23
#define TRIG_L 24
#define ECHO_L 25
#define TRIG_R 26
#define ECHO_R 27

// Load Cell
#define HX_DT  40
#define HX_SCK 41

// Misc
#define BUZZER 30
#define LED    31

// ===== OBJECTS =====
LiquidCrystal_I2C lcd(0x27, 16, 2);
HX711 scale;

// ===== STATE MACHINE =====
enum State { IDLE, FOLLOWING, SCANNING, ALERT, CHECKOUT };
State state = IDLE;
const char* stateNames[] = {"IDLE","FOLLOWING","SCANNING","ALERT","CHECKOUT"};

// ===== FOLLOW CONFIG =====
#define BUFFER_SIZE    10
#define TURN_THRESHOLD 0.3
#define NORMAL_SPEED   180
#define TURN_SPEED     100
#define KP             2.0

float dirBuffer[BUFFER_SIZE];
int bufIdx = 0;

// ===== WEIGHT / SCAN =====
float lastWeight = 0;
float expectedWeight = 0;
bool waitingForItem = false;
unsigned long scanTime = 0;
#define SCAN_TIMEOUT 30000  // 30 detik

// ===== CART DATA =====
int itemCount = 0;
long totalPrice = 0;
String lastItemName = "";
long lastItemPrice = 0;

// ===== PRODUCT DATABASE =====
struct Product {
    const char* barcode;
    const char* name;
    long price;
    float weight;  // gram
};

const Product products[] = {
    {"8992761136192",  "Indomie Goreng",   3500,   85},
    {"8998009010118",  "Aqua 600ml",       4000,  620},
    {"8886008101053",  "Teh Pucuk 350ml",  4500,  370},
    {"8992696422100",  "Ultra Milk 250ml", 5500,  265},
    {"089686010947",   "Chitato 68g",     11000,   75},
    {"8886008101060",  "Pocari 350ml",     6000,  370},
    {"8992761222222",  "Indomie Rebus",    3000,   90},
    {"8998866200318",  "GoodDay 250ml",    5000,  270},
    {"8991102311106",  "Oreo 133g",        9500,  145},
    {"8993189211003",  "Beng-Beng 20g",    3000,   25},
};
const int PRODUCT_COUNT = sizeof(products) / sizeof(products[0]);

// ===========================================
//                  SETUP
// ===========================================
void setup() {
    Serial.begin(9600);
    Serial2.begin(9600);  // Barcode Scanner

    // Motor pins
    int pins[] = {ENA,IN1,IN2,ENB,IN3,IN4,BUZZER,LED};
    for (int i = 0; i < 8; i++) pinMode(pins[i], OUTPUT);

    // Ultrasonic
    int trigs[] = {TRIG_F, TRIG_L, TRIG_R};
    int echos[] = {ECHO_F, ECHO_L, ECHO_R};
    for (int i = 0; i < 3; i++) {
        pinMode(trigs[i], OUTPUT);
        pinMode(echos[i], INPUT);
    }

    // LCD
    lcd.init();
    lcd.backlight();

    // Load Cell — GANTI calibration_factor dari hasil kalibrasi Bulan 2!
    scale.begin(HX_DT, HX_SCK);
    scale.set_scale(2280.0);  // ← UBAH SESUAI KALIBRASI
    scale.tare();

    // Buffer
    memset(dirBuffer, 0, sizeof(dirBuffer));

    // Ready
    lcd.print("Smart Cart v2.0");
    lcd.setCursor(0, 1);
    lcd.print("Scan untuk mulai");
    beep(2);
    Serial.println("=== SMART CART v2.0 READY ===");
}

// ===========================================
//                 MAIN LOOP
// ===========================================
void loop() {
    // Debug: print state
    static State prevState = IDLE;
    if (state != prevState) {
        Serial.print(">> STATE: ");
        Serial.println(stateNames[state]);
        prevState = state;
    }

    switch (state) {
        case IDLE:      loopIdle();      break;
        case FOLLOWING: loopFollowing(); break;
        case SCANNING:  loopScanning();  break;
        case ALERT:     loopAlert();     break;
        case CHECKOUT:  loopCheckout();  break;
    }
    delay(50);
}

// ===========================================
//              STATE: IDLE
// ===========================================
void loopIdle() {
    if (Serial2.available()) {
        String code = Serial2.readStringUntil('\n');
        code.trim();
        if (code.length() > 0) {
            state = FOLLOWING;
            lcd.clear();
            lcd.print("Selamat belanja!");
            beep(2);
            delay(1500);
            updateLCD();
        }
    }
}

// ===========================================
//            STATE: FOLLOWING
// ===========================================
void loopFollowing() {
    smartFollow();
    checkBarcode();
    monitorWeight();
}

// ===========================================
//            STATE: SCANNING
// ===========================================
void loopScanning() {
    smartFollow();  // Tetap follow saat menunggu barang

    if (!waitingForItem) return;

    // Cek berat bertambah
    float current = scale.get_units(3);
    float diff = current - lastWeight;
    float tol = max(expectedWeight * 0.2, 15.0);

    if (diff > 10 && abs(diff - expectedWeight) < tol) {
        // ✅ Berat cocok!
        waitingForItem = false;
        lastWeight = current;
        beep(1);
        state = FOLLOWING;
        lcd.clear();
        lcd.print("OK! " + lastItemName.substring(0, 10));
        lcd.setCursor(0, 1);
        lcd.print("Rp " + String(totalPrice));
        delay(1500);
        updateLCD();
        Serial.println(">> Weight MATCH: " + lastItemName);
    }

    // ⏰ Timeout 30 detik
    if (millis() - scanTime > SCAN_TIMEOUT) {
        waitingForItem = false;
        itemCount--;
        totalPrice -= lastItemPrice;
        state = FOLLOWING;
        lcd.clear();
        lcd.print("Timeout!");
        lcd.setCursor(0, 1);
        lcd.print("Item dibatalkan");
        beepError();
        delay(2000);
        updateLCD();
        Serial.println(">> Timeout, cancelled: " + lastItemName);
    }
}

// ===========================================
//            STATE: ALERT
// ===========================================
void loopAlert() {
    stopMotors();
    // LED blink
    digitalWrite(LED, (millis() / 500) % 2);

    // Tunggu scan untuk clear alert
    if (Serial2.available()) {
        String code = Serial2.readStringUntil('\n');
        code.trim();
        noTone(BUZZER);
        digitalWrite(LED, LOW);
        state = FOLLOWING;
        updateLCD();
        Serial.println(">> Alert cleared");
    }
}

// ===========================================
//            STATE: CHECKOUT
// ===========================================
void loopCheckout() {
    stopMotors();
    lcd.clear();
    lcd.print("TOTAL BELANJA:");
    lcd.setCursor(0, 1);
    lcd.print("Rp " + String(totalPrice));
}

// ===========================================
//          SMART FOLLOW (dari Bulan 1)
// ===========================================
void smartFollow() {
    int dF = getDist(TRIG_F, ECHO_F);
    int dL = getDist(TRIG_L, ECHO_L);
    int dR = getDist(TRIG_R, ECHO_R);

    // STOP zone
    if (dF > 0 && dF < 30) { stopMotors(); return; }

    // IR direction + buffer smoothing
    float raw = calcDir();
    dirBuffer[bufIdx] = raw;
    bufIdx = (bufIdx + 1) % BUFFER_SIZE;

    float smooth = 0;
    for (int i = 0; i < BUFFER_SIZE; i++) smooth += dirBuffer[i];
    smooth /= BUFFER_SIZE;

    // Adaptive speed
    int spd = (abs(smooth) > TURN_THRESHOLD) ? TURN_SPEED : NORMAL_SPEED;
    if (dF > 0 && dF < 50) spd /= 2;  // Slow zone

    // Side obstacle avoidance
    if (dL > 0 && dL < 25) smooth += 0.3;
    if (dR > 0 && dR < 25) smooth -= 0.3;

    int steer = (int)(KP * smooth * 100);
    drive(spd + steer, spd - steer);
}

// ===========================================
//          BARCODE CHECK
// ===========================================
void checkBarcode() {
    if (!Serial2.available()) return;
    String code = Serial2.readStringUntil('\n');
    code.trim();
    if (code.length() < 3) return;

    for (int i = 0; i < PRODUCT_COUNT; i++) {
        if (code.equals(products[i].barcode)) {
            lastItemName = products[i].name;
            lastItemPrice = products[i].price;
            totalPrice += products[i].price;
            itemCount++;
            expectedWeight = products[i].weight;
            lastWeight = scale.get_units(5);
            waitingForItem = true;
            scanTime = millis();
            state = SCANNING;

            lcd.clear();
            lcd.print(String(products[i].name).substring(0, 16));
            lcd.setCursor(0, 1);
            lcd.print("Rp " + String(products[i].price));

            Serial.print(">> Scanned: ");
            Serial.println(products[i].name);
            return;
        }
    }

    lcd.clear();
    lcd.print("Tidak ditemukan!");
    beepError();
    delay(1500);
    updateLCD();
}

// ===========================================
//        WEIGHT ANOMALY (anti-theft)
// ===========================================
void monitorWeight() {
    static unsigned long lastCheck = 0;
    static float prevWeight = -1;

    if (millis() - lastCheck < 2000) return;
    lastCheck = millis();

    float current = scale.get_units(3);
    if (prevWeight < 0) { prevWeight = current; return; }

    if (!waitingForItem && (current - prevWeight) > 50) {
        state = ALERT;
        lcd.clear();
        lcd.print("!! ALERT !!");
        lcd.setCursor(0, 1);
        lcd.print("Scan barang!");
        tone(BUZZER, 2000, 5000);
        stopMotors();
        Serial.println("!! WEIGHT ANOMALY !!");
    }
    prevWeight = current;
}

// ===========================================
//              HELPERS
// ===========================================
void updateLCD() {
    lcd.clear();
    lcd.print("Items: " + String(itemCount));
    lcd.setCursor(0, 1);
    lcd.print("Rp " + String(totalPrice));
}

float calcDir() {
    int ir[5];
    for (int i = 0; i < 5; i++) ir[i] = analogRead(A0 + i);
    int total = ir[0]+ir[1]+ir[2]+ir[3]+ir[4];
    if (total < 100) return 0;
    return (-2.0*ir[0]-ir[1]+0*ir[2]+ir[3]+2.0*ir[4]) / total;
}

int getDist(int trig, int echo) {
    digitalWrite(trig, LOW); delayMicroseconds(2);
    digitalWrite(trig, HIGH); delayMicroseconds(10);
    digitalWrite(trig, LOW);
    return pulseIn(echo, HIGH, 25000) * 0.034 / 2;
}

void drive(int L, int R) {
    L = constrain(L, 0, 255);
    R = constrain(R, 0, 255);
    digitalWrite(IN1, HIGH); digitalWrite(IN2, LOW); analogWrite(ENA, L);
    digitalWrite(IN3, HIGH); digitalWrite(IN4, LOW); analogWrite(ENB, R);
}

void stopMotors() { analogWrite(ENA, 0); analogWrite(ENB, 0); }
void beep(int n) { for(int i=0;i<n;i++){tone(BUZZER,1000,100);delay(200);} }
void beepError() { tone(BUZZER, 400, 500); }
```

---

## Checklist Per Minggu

### W9: Kode FSM + Follow
- [ ] Upload kode → compile tanpa error
- [ ] State machine berpindah state dengan benar (cek Serial Monitor)
- [ ] Follow system bekerja di troli full-size ✅
- [ ] Obstacle stop (depan < 30cm) ✅

### W10: Scan + Weight Verify
- [ ] Scan barcode → LCD tampilkan produk ✅
- [ ] Masukkan barang → weight verified → "OK!" ✅
- [ ] Scan → timeout 30 detik → auto-cancel ✅
- [ ] Anti-theft: masukkan tanpa scan → ALERT ✅

### W11: Full Scenario
- [ ] Full flow: activate → follow → scan 5 barang → checkout ✅
- [ ] Side obstacle avoidance kiri/kanan ✅
- [ ] LCD konsisten update total sepanjang sesi
- [ ] Test di lorong simulasi (kursi/meja sebagai rak)

### W12: Bug Fix + Optimization
- [ ] Stress test: 20+ barang dalam 1 sesi
- [ ] Cek memory leak: `freeMemory()` stabil setelah 50 transaksi
- [ ] Fix semua bug dari W11
- [ ] 📹 Rekam video demo standalone (tanpa ESP32)

> ✅ **Setelah Bulan 3:** Troli sudah bisa demo! Follow + scan + verify. ESP32 = bonus di Bulan 4.

---

*Selanjutnya: [08-bulan3-testing.md](08-bulan3-testing.md)*
