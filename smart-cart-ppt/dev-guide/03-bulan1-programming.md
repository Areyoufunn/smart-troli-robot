# 💻 Bulan 1 — PROGRAMMING: Motor, Follow, Smart Follow

**Periode:** Minggu 2–4 (8–31 Maret 2026)
**Penanggung Jawab:** Tim Programming
**Tujuan:** 3 milestone kode — motor test, basic follow, smart follow + obstacle stop.

> ⏳ **Mulai di W2** — tunggu wiring dari tim elektrikal selesai.

---

## Milestone Overview

| Minggu | File | Tujuan |
|---|---|---|
| W2 | `motor_test.ino` | Validasi motor maju/mundur/belok |
| W3 | `basic_follow.ino` | Troli mini mengikuti IR beacon |
| W4 | `smart_follow.ino` | Follow halus + obstacle stop |

---

## Minggu 2: `motor_test.ino`

### Tujuan
Validasi bahwa motor bisa dikontrol: maju, mundur, belok kiri, belok kanan, berhenti.

```cpp
// === MILESTONE 1: Motor Control Test ===
// Upload ke Arduino Uno/Nano

#define ENA 5    // Motor Kiri PWM
#define ENB 6    // Motor Kanan PWM
#define IN1 7    // Motor Kiri Dir A
#define IN2 8    // Motor Kiri Dir B
#define IN3 9    // Motor Kanan Dir A
#define IN4 10   // Motor Kanan Dir B

void setup() {
    int pins[] = {ENA, ENB, IN1, IN2, IN3, IN4};
    for (int i = 0; i < 6; i++) pinMode(pins[i], OUTPUT);
    Serial.begin(9600);
    Serial.println("=== Motor Test Ready ===");
}

void loop() {
    Serial.println(">> MAJU (2 detik)");
    maju(150);
    delay(2000);

    Serial.println(">> STOP");
    berhenti();
    delay(1000);

    Serial.println(">> BELOK KIRI (1.5 detik)");
    belokKiri(120);
    delay(1500);

    Serial.println(">> STOP");
    berhenti();
    delay(1000);

    Serial.println(">> BELOK KANAN (1.5 detik)");
    belokKanan(120);
    delay(1500);

    Serial.println(">> STOP");
    berhenti();
    delay(1000);

    Serial.println(">> MUNDUR (2 detik)");
    mundur(150);
    delay(2000);

    Serial.println(">> STOP (3 detik pause)");
    berhenti();
    delay(3000);
}

// === Motor Functions ===
void maju(int spd) {
    digitalWrite(IN1, HIGH); digitalWrite(IN2, LOW);
    digitalWrite(IN3, HIGH); digitalWrite(IN4, LOW);
    analogWrite(ENA, spd); analogWrite(ENB, spd);
}

void mundur(int spd) {
    digitalWrite(IN1, LOW); digitalWrite(IN2, HIGH);
    digitalWrite(IN3, LOW); digitalWrite(IN4, HIGH);
    analogWrite(ENA, spd); analogWrite(ENB, spd);
}

void belokKiri(int spd) {
    digitalWrite(IN1, LOW);  digitalWrite(IN2, LOW);
    digitalWrite(IN3, HIGH); digitalWrite(IN4, LOW);
    analogWrite(ENA, 0); analogWrite(ENB, spd);
}

void belokKanan(int spd) {
    digitalWrite(IN1, HIGH); digitalWrite(IN2, LOW);
    digitalWrite(IN3, LOW);  digitalWrite(IN4, LOW);
    analogWrite(ENA, spd); analogWrite(ENB, 0);
}

void berhenti() {
    analogWrite(ENA, 0); analogWrite(ENB, 0);
}
```

### Checklist
- [ ] Upload → motor berputar sesuai arah ✅
- [ ] Catat **PWM minimum** di mana roda mulai berputar (biasanya ~80-100)
- [ ] Jika troli jalan **tidak lurus** saat maju → catat offset kiri/kanan

---

## Minggu 3: `basic_follow.ino`

### Tujuan
Troli mini mengikuti IR beacon menggunakan weighted average dari 5 sensor.

### Algoritma

```
Setiap 50ms:
  1. Baca sensor IR (A0-A4)
  2. Hitung direction = weighted average (-2 sampai +2)
  3. Hitung steering = KP × direction
  4. Motor Kiri  = BASE_SPEED + steering
  5. Motor Kanan = BASE_SPEED - steering
```

```cpp
// === MILESTONE 2: Basic IR Follow ===

#define IR1 A0  // Kiri jauh
#define IR2 A1  // Kiri
#define IR3 A2  // Tengah
#define IR4 A3  // Kanan
#define IR5 A4  // Kanan jauh

#define ENA 5
#define ENB 6
#define IN1 7
#define IN2 8
#define IN3 9
#define IN4 10

#define BASE_SPEED 130   // Sesuaikan! Mulai rendah
#define KP 2.0           // Sesuaikan! Mulai dari 1.0

void setup() {
    int pins[] = {ENA, ENB, IN1, IN2, IN3, IN4};
    for (int i = 0; i < 6; i++) pinMode(pins[i], OUTPUT);
    Serial.begin(9600);
    Serial.println("=== Basic Follow Ready ===");
}

void loop() {
    // 1. Baca sensor
    int ir[5];
    for (int i = 0; i < 5; i++) ir[i] = analogRead(A0 + i);
    int total = ir[0] + ir[1] + ir[2] + ir[3] + ir[4];

    // Debug output
    Serial.print("IR: ");
    for (int i = 0; i < 5; i++) { Serial.print(ir[i]); Serial.print("\t"); }
    Serial.print("T:"); Serial.print(total);

    // 2. Jika tidak ada signal
    if (total < 100) {
        berhenti();
        Serial.println(" → NO SIGNAL");
        delay(50);
        return;
    }

    // 3. Hitung arah (weighted average)
    float dir = (-2.0*ir[0] - 1.0*ir[1] + 0*ir[2]
                 + 1.0*ir[3] + 2.0*ir[4]) / total;

    // 4. Hitung steering
    int steering = (int)(KP * dir * 100);

    // 5. Apply ke motor
    int L = constrain(BASE_SPEED + steering, 0, 255);
    int R = constrain(BASE_SPEED - steering, 0, 255);

    Serial.print(" Dir:"); Serial.print(dir, 2);
    Serial.print(" L:"); Serial.print(L);
    Serial.print(" R:"); Serial.println(R);

    driveMotor(L, R);
    delay(50);  // 20Hz
}

void driveMotor(int left, int right) {
    digitalWrite(IN1, HIGH); digitalWrite(IN2, LOW);
    digitalWrite(IN3, HIGH); digitalWrite(IN4, LOW);
    analogWrite(ENA, left);
    analogWrite(ENB, right);
}

void berhenti() {
    analogWrite(ENA, 0);
    analogWrite(ENB, 0);
}
```

### Panduan Kalibrasi

| Parameter | Mulai | Jika... | Ubah ke... |
|---|---|---|---|
| `BASE_SPEED` | 130 | Terlalu cepat / tidak terkendali | Turunkan ke 100 |
| `BASE_SPEED` | 130 | Terlalu pelan / tidak bergerak | Naikkan ke 160 |
| `KP` | 2.0 | Troli overshoot / osilasi | Turunkan ke 1.0 |
| `KP` | 2.0 | Troli lambat bereaksi belok | Naikkan ke 3.0 |
| Threshold | 100 | Troli jalan tanpa beacon | Naikkan ke 200 |

### Checklist
- [ ] Pegang beacon di tengah → troli jalan lurus ✅
- [ ] Beacon ke kiri → troli belok kiri ✅
- [ ] Beacon ke kanan → troli belok kanan ✅
- [ ] Beacon jauh → troli berhenti (no signal) ✅
- [ ] Tuning KP dan BASE_SPEED sampai gerakan stabil

---

## Minggu 4: `smart_follow.ino`

### Tujuan
Upgrade ke Smart Follow: steering buffer (halus), adaptive speed (lambat saat belok), obstacle stop.

### Perbedaan dari Basic Follow

| Fitur | Basic | Smart |
|---|---|---|
| Input data | 1 pembacaan langsung | Moving average 10 data |
| Speed | Konstan | Adaptif (lambat saat belok) |
| Obstacle | Tidak ada | Stop jika < 15cm |
| Hasil | Tersentak | Halus |

```cpp
// === MILESTONE 3: Smart Follow + Obstacle ===

#define ENA 5
#define ENB 6
#define IN1 7
#define IN2 8
#define IN3 9
#define IN4 10
#define TRIG 11
#define ECHO 12
#define BUZZ 13

// Tuning parameters
#define BUFFER_SIZE    10    // Jumlah sample smoothing
#define TURN_THRESHOLD 0.3  // Kapan dianggap "belok"
#define NORMAL_SPEED   150  // PWM saat lurus
#define TURN_SPEED     90   // PWM saat belok
#define KP             2.0  // Proportional gain
#define STOP_DIST      15   // cm, stop jika lebih dekat
#define SLOW_DIST      25   // cm, pelan jika lebih dekat

float dirBuffer[BUFFER_SIZE];
int bufIdx = 0;

void setup() {
    int pins[] = {ENA,ENB,IN1,IN2,IN3,IN4,BUZZ};
    for (int i = 0; i < 7; i++) pinMode(pins[i], OUTPUT);
    pinMode(TRIG, OUTPUT);
    pinMode(ECHO, INPUT);

    memset(dirBuffer, 0, sizeof(dirBuffer));
    Serial.begin(9600);
    Serial.println("=== Smart Follow Ready ===");
}

void loop() {
    // 1. SAFETY FIRST: Cek obstacle
    int dist = getDistance();
    if (dist > 0 && dist < STOP_DIST) {
        berhenti();
        tone(BUZZ, 1000, 200);
        Serial.println("!! OBSTACLE STOP !!");
        delay(100);
        return;
    }

    // 2. Baca IR + simpan ke buffer
    float rawDir = calcDirection();
    dirBuffer[bufIdx] = rawDir;
    bufIdx = (bufIdx + 1) % BUFFER_SIZE;

    // 3. Hitung rata-rata (smoothing)
    float smoothDir = 0;
    for (int i = 0; i < BUFFER_SIZE; i++) smoothDir += dirBuffer[i];
    smoothDir /= BUFFER_SIZE;

    // 4. Adaptive speed
    int baseSpeed;
    if (abs(smoothDir) > TURN_THRESHOLD) {
        baseSpeed = TURN_SPEED;   // Belok → pelan
    } else {
        baseSpeed = NORMAL_SPEED; // Lurus → normal
    }

    // Jika dekat obstacle, tambah pelan
    if (dist > 0 && dist < SLOW_DIST) {
        baseSpeed /= 2;
    }

    // 5. Steering
    int steer = (int)(KP * smoothDir * 100);
    int L = constrain(baseSpeed + steer, 0, 255);
    int R = constrain(baseSpeed - steer, 0, 255);

    // 6. Jalankan motor
    driveMotor(L, R);

    // Debug
    Serial.print("Dir:"); Serial.print(smoothDir, 2);
    Serial.print(" Spd:"); Serial.print(baseSpeed);
    Serial.print(" L:"); Serial.print(L);
    Serial.print(" R:"); Serial.print(R);
    Serial.print(" Dist:"); Serial.println(dist);

    delay(50);
}

// === Helper Functions ===
float calcDirection() {
    int ir[5];
    for (int i = 0; i < 5; i++) ir[i] = analogRead(A0 + i);
    int total = ir[0]+ir[1]+ir[2]+ir[3]+ir[4];
    if (total < 100) return 0;
    return (-2.0*ir[0]-1.0*ir[1]+0*ir[2]+1.0*ir[3]+2.0*ir[4]) / total;
}

int getDistance() {
    digitalWrite(TRIG, LOW);  delayMicroseconds(2);
    digitalWrite(TRIG, HIGH); delayMicroseconds(10);
    digitalWrite(TRIG, LOW);
    long dur = pulseIn(ECHO, HIGH, 20000);
    return dur * 0.034 / 2;
}

void driveMotor(int left, int right) {
    digitalWrite(IN1, HIGH); digitalWrite(IN2, LOW);
    digitalWrite(IN3, HIGH); digitalWrite(IN4, LOW);
    analogWrite(ENA, left);
    analogWrite(ENB, right);
}

void berhenti() { analogWrite(ENA, 0); analogWrite(ENB, 0); }
```

### Checklist
- [ ] Follow HALUS (tanpa tersentak) ✅
- [ ] Saat belok → troli melambat otomatis ✅
- [ ] Letakkan tangan di depan (< 15cm) → troli berhenti + beep ✅
- [ ] Tangan di 15-25cm → troli melambat ✅
- [ ] Belok di sudut → tidak cutting corner ✅
- [ ] 📹 Rekam video demo (untuk dokumentasi Gate 3)

---

## Panduan Debug Umum

| Masalah | Cek di Serial Monitor |
|---|---|
| Troli tidak bergerak sama sekali | Apakah ada output di Serial? Jika tidak → cek upload |
| "NO SIGNAL" terus | Cek nilai `total` — apakah sensor bisa baca beacon? |
| Troli jalan tapi tidak berbelok | Cek `Dir` — harusnya berubah saat beacon dipindah |
| Troli belok terus ke satu arah | Urutan sensor terbalik? Swap A0↔A4 |
| Jarak ultrasonic selalu 0 | Cek wiring Trig/Echo — jangan terbalik |

---

*Selanjutnya: [04-bulan2-mekanik.md](04-bulan2-mekanik.md)*
