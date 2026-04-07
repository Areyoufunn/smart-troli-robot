# 💻 Bulan 4 — PROGRAMMING: ESP32 Firmware + Cloud + BLE

**Periode:** Minggu 13–14 (1–14 Juni 2026)
**Penanggung Jawab:** Tim Programming
**Tujuan:** ESP32 firmware untuk WiFi product lookup, cloud sync, dan BLE ke HP.

> 📌 Punya **2 minggu penuh** untuk ESP32 (bukan 1 seperti timeline 3 bulan). Cukup waktu untuk debug.

---

## Protokol UART (Arduino ↔ ESP32)

| Dari | Ke | Format | Contoh |
|---|---|---|---|
| Arduino | ESP32 | `LOOKUP:<barcode>\n` | `LOOKUP:8992761136192\n` |
| ESP32 | Arduino | `PRODUCT:<json>\n` | `PRODUCT:{"n":"Indomie","p":3500,"w":85}\n` |
| ESP32 | Arduino | `ERR:<kode>\n` | `ERR:NOT_FOUND\n` |
| Arduino | ESP32 | `CART:<json>\n` | `CART:{"items":3,"total":12000}\n` |

---

## Minggu 13: `esp32_firmware.ino`

```cpp
// =============================================
// ESP32 FIRMWARE — WiFi + BLE Bridge
// Upload ke: ESP32 DevKit V1
// =============================================

#include <WiFi.h>
#include <HTTPClient.h>
#include <BLEDevice.h>
#include <BLEServer.h>
#include <BLEUtils.h>
#include <BLE2902.h>

// === Config ===
const char* WIFI_SSID = "SmartCart_Network";
const char* WIFI_PASS = "smartcart2026";

#define RXD2 16
#define TXD2 17

// === BLE ===
BLEServer* pServer = NULL;
BLECharacteristic* pCartChar = NULL;
bool bleConnected = false;

#define SERVICE_UUID   "12345678-1234-1234-1234-123456789012"
#define CART_CHAR_UUID "12345678-1234-1234-1234-123456789013"

// === Fallback Local DB ===
struct Product {
    const char* barcode;
    const char* name;
    int price;
    int weight;
};

const Product localDB[] = {
    {"8992761136192",  "Indomie Goreng",   3500,  85},
    {"8998009010118",  "Aqua 600ml",       4000, 620},
    {"8886008101053",  "Teh Pucuk 350ml",  4500, 370},
    {"8992696422100",  "Ultra Milk 250ml", 5500, 265},
    {"089686010947",   "Chitato 68g",     11000,  75},
    {"8886008101060",  "Pocari 350ml",     6000, 370},
    {"8992761222222",  "Indomie Rebus",    3000,  90},
    {"8998866200318",  "GoodDay 250ml",    5000, 270},
    {"8991102311106",  "Oreo 133g",        9500, 145},
    {"8993189211003",  "Beng-Beng 20g",    3000,  25},
};
const int DB_COUNT = sizeof(localDB) / sizeof(localDB[0]);

// === BLE Callbacks ===
class ServerCB : public BLEServerCallbacks {
    void onConnect(BLEServer* s)    { bleConnected = true;  Serial.println("BLE: connected"); }
    void onDisconnect(BLEServer* s) { bleConnected = false; Serial.println("BLE: disconnected"); }
};

void setup() {
    Serial.begin(115200);
    Serial2.begin(9600, SERIAL_8N1, RXD2, TXD2);

    // WiFi (non-blocking, max 10 detik)
    Serial.print("WiFi connecting");
    WiFi.begin(WIFI_SSID, WIFI_PASS);
    int tries = 0;
    while (WiFi.status() != WL_CONNECTED && tries < 20) {
        delay(500); Serial.print("."); tries++;
    }
    if (WiFi.status() == WL_CONNECTED) {
        Serial.println("\nWiFi OK: " + WiFi.localIP().toString());
    } else {
        Serial.println("\nWiFi FAIL — fallback to local DB");
    }

    // BLE
    BLEDevice::init("SmartCart-001");
    pServer = BLEDevice::createServer();
    pServer->setCallbacks(new ServerCB());
    BLEService* svc = pServer->createService(SERVICE_UUID);
    pCartChar = svc->createCharacteristic(
        CART_CHAR_UUID,
        BLECharacteristic::PROPERTY_READ | BLECharacteristic::PROPERTY_NOTIFY
    );
    pCartChar->addDescriptor(new BLE2902());
    svc->start();
    BLEDevice::getAdvertising()->addServiceUUID(SERVICE_UUID);
    BLEDevice::getAdvertising()->start();
    Serial.println("BLE: SmartCart-001 advertising");
}

void loop() {
    if (!Serial2.available()) return;

    String cmd = Serial2.readStringUntil('\n');
    cmd.trim();

    if (cmd.startsWith("LOOKUP:")) {
        String barcode = cmd.substring(7);
        handleLookup(barcode);
    }
    else if (cmd.startsWith("CART:")) {
        String data = cmd.substring(5);
        handleCartSync(data);
    }
}

void handleLookup(String barcode) {
    Serial.println(">> Lookup: " + barcode);

    // Coba cloud dulu
    if (WiFi.status() == WL_CONNECTED && lookupCloud(barcode)) return;

    // Fallback local
    for (int i = 0; i < DB_COUNT; i++) {
        if (barcode.equals(localDB[i].barcode)) {
            String json = "{\"n\":\"" + String(localDB[i].name) +
                          "\",\"p\":" + String(localDB[i].price) +
                          ",\"w\":" + String(localDB[i].weight) + "}";
            Serial2.println("PRODUCT:" + json);
            Serial.println("Local: " + json);
            return;
        }
    }
    Serial2.println("ERR:NOT_FOUND");
}

bool lookupCloud(String barcode) {
    HTTPClient http;
    http.begin("https://api.smartcart.id/product/" + barcode);
    http.setTimeout(3000);
    int code = http.GET();
    if (code == 200) {
        Serial2.println("PRODUCT:" + http.getString());
        http.end();
        return true;
    }
    http.end();
    return false;
}

void handleCartSync(String data) {
    // Push ke BLE
    if (bleConnected && pCartChar) {
        pCartChar->setValue(data.c_str());
        pCartChar->notify();
        Serial.println("BLE sent: " + data);
    }
    // Push ke cloud
    if (WiFi.status() == WL_CONNECTED) {
        HTTPClient http;
        http.begin("https://api.smartcart.id/cart/sync");
        http.addHeader("Content-Type", "application/json");
        http.POST(data);
        http.end();
    }
}
```

---

## Minggu 14: Modifikasi Arduino + BLE App

### Tambahan di Arduino (`smart_cart_main.ino`)

```cpp
// Di setup(), tambah:
Serial1.begin(9600);  // UART ke ESP32

// Setiap kali cart berubah, kirim ke ESP32:
void syncToESP32() {
    String json = "{\"items\":" + String(itemCount) +
                  ",\"total\":" + String(totalPrice) + "}";
    Serial1.println("CART:" + json);
}
// Panggil syncToESP32() setelah setiap addItem, removeItem, checkout
```

### Simple Web Dashboard (Minggu 14)

Buat halaman sederhana di HP untuk melihat cart via BLE. Bisa pakai:
- **nRF Connect app** (Android) — langsung baca BLE tanpa coding
- Atau buat web app sederhana dengan **Web Bluetooth API**

### Checklist

**W13:**
- [ ] ESP32 firmware ter-upload
- [ ] UART Arduino ↔ ESP32 dua arah ✅
- [ ] Lookup barcode via ESP32 → response kembali ✅
- [ ] Fallback ke local DB jika WiFi mati ✅

**W14:**
- [ ] Arduino mengirim cart data ke ESP32 setiap transaksi ✅
- [ ] BLE muncul di HP (nRF Connect) ✅
- [ ] Cart data bisa dibaca di HP via BLE ✅
- [ ] WiFi reconnect otomatis setelah disconnect ✅

---

*Selanjutnya: [11-bulan4-integration.md](11-bulan4-integration.md)*
