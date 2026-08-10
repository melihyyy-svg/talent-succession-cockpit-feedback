# Navigation Architecture — Talent & Succession Cockpit

**Durum:** Mimari belge. Kod değişikliği içermez.
**Temel ilke:** Navigasyonun **sunumu** değişir, **rotaları değişmez.**
Mevcut `TABS` dizisindeki `id` değerleri, `activate(id)` sözleşmesi, `location.hash`
davranışı ve deep-link mekanizmaları (`openInDetail`, `openInDetailContext`) korunur.

---

## 1. Mevcut yapı (baz: `e601d80`)

```
index.html
├── header.app-bar          → EKSİM wordmark + "Talent & Succession"
├── nav.app-nav > #tabbar   → yatay sekme şeridi (JS doldurur)
└── .wrap > main#view       → aktif ekran içeriği
```

`js/app.js`:

```js
const TABS = [
  {id:"exec",      label:"Özet",              render:renderExec},
  {id:"heatmap",   label:"Yedekleme Sağlığı", render:renderHeatmap},
  {id:"detail",    label:"Pozisyonlar",       render:renderDetail},
  {id:"talent",    label:"Talent Pool",       render:renderTalent},
  {id:"discovery", label:"Aday Keşfi",        render:renderDiscovery},
  {id:"actions",   label:"Aksiyonlar",        render:renderActions},
];
```

- `activate(id)` → `renderTabs(id)` + ilgili `render(view)` + `history.replaceState('#'+id)`
- `boot()` → `location.hash` geçerliyse o sekme, değilse `exec`
- `renderQuality` **tanımlı ama navigasyonda yok** (teknik kontrol katmanı olarak korunuyor)

---

## 2. Hedef yapı — sol sidebar

```
index.html
├── header.app-bar              → wordmark + ürün adı (ince, tam genişlik)
└── .app-shell                  → grid: [sidebar 212px | içerik minmax(0,1fr)]
    ├── nav.app-sidebar > #tabbar   → dikey menü (JS doldurur — AYNI id)
    └── .wrap > main#view           → aktif ekran içeriği
```

**Kritik:** `#tabbar` id'si ve `renderTabs()` sözleşmesi korunur; yalnız üretilen
işaretleme ve CSS değişir. Böylece `activate()` içindeki `renderTabs(tab.id)` çağrısı
hiç değişmeden çalışır.

---

## 3. Sol menü ana modülleri

| Sıra | Menü etiketi | Route id | Render | Mockup karşılığı | Durum |
|---|---|---|---|---|---|
| 1 | **Ana Sayfa** | `exec` | `renderExec` | Ekran 1 | Etiket `Özet` → `Ana Sayfa` |
| 2 | **Yedekleme Yönetimi** | `heatmap` | `renderHeatmap` | Ekran 2 | Etiket `Yedekleme Sağlığı` → `Yedekleme Yönetimi` |
| 3 | **Kritik Pozisyonlar** | `detail` | `renderDetail` | Ekran 3 | Etiket `Pozisyonlar` → `Kritik Pozisyonlar` |
| 4 | **Yetenek Havuzu** | `talent` | `renderTalent` | Ekran 4 | Etiket `Talent Pool` → `Yetenek Havuzu` |
| 5 | **Aday Keşfi** | `discovery` | `renderDiscovery` | — (mockup'ta yok) | Korunur |
| 6 | **Aksiyonlar** | `actions` | `renderActions` | — (mockup'ta yok) | Korunur |

**Eklenmeyecek menü öğeleri:**

| Mockup öğesi | Karar | Gerekçe |
|---|---|---|
| **Beceriler** | ⛔ Eklenmez | Yetkinlik/DYT/AC verisi yok → boş sekme yasağı |
| **Raporlar** | ⛔ Eklenmez | Rapor/export altyapısı yok |
| **Ayarlar** | ⛔ Eklenmez | Yapılandırma yüzeyi yok (uygulama salt-okunur) |
| **Veri Kalitesi** | ⛔ Menüde yok | Teknik katman olarak korunuyor; yönetici sadeleştirmesinde bilinçli olarak navigasyondan çıkarıldı |

> **Etiket değişikliği ≠ route değişikliği.** Yalnızca `TABS[].label` güncellenir;
> `TABS[].id` **kesinlikle** aynı kalır.

---

## 4. Sayfa içi alt görünümler

Alt görünümler ayrı route **değildir**; ilgili ekranın kendi durumunda yaşar.
Hiçbiri hash'e yazılmaz (mevcut davranış korunur).

| Ekran | Alt görünüm | Mekanizma | Durum |
|---|---|---|---|
| `talent` | **Explorer** ↔ **Kalibrasyon Görünümü** | Mevcut `mode-switch` (`_talentMode`) | Korunur — ana menüye **taşınmaz** |
| `talent` | 9-Box hücre seçimi → Explorer filtresi | `_talentState.cell` | Korunur |
| `exec` | KPI sinyali seçimi + filtreler + satır seçimi | `_wsState` (UI state) | Korunur |
| `heatmap` | Lens seçimi (gap / coverage / nobackup / highrisk) | `_heatState.lens` | Korunur |
| `heatmap` | Hücre → grup listesi drill-down | `openInDetailContext(ctx)` | Korunur |
| `detail` | Firma → Ünvan → Sahip cascade | `renderCascade()` | Korunur |
| `detail` | Hızlı Yedek Kartı (drawer) | `_openDrawer()` / Escape / overlay | Korunur |
| `detail` | Gerekçe/risk açılımları | `<details>` expander | Korunur |

### Mockup #3'teki sekmeler (Kritik Pozisyonlar)

| Sekme | Karar |
|---|---|
| Genel Bakış | ✅ Uygulanır (mevcut Karar Dosyası içeriği) |
| Yedek Adaylar | ✅ Uygulanır (mevcut yedek kartları + karşılaştırma) |
| Geçmiş | ⛔ Eklenmez — tarihsel veri yok |
| Beceriler | ⛔ Eklenmez — yetkinlik verisi yok |
| Gelişim İhtiyacı | ⛔ Eklenmez — gelişim planı verisi yok |

İki sekme kalıyorsa sekme çubuğu yerine **tek sayfa + bölüm başlıkları** tercih edilir
(yapay sekmeleşmeden kaçınmak için). Bu karar Faz 5'te kesinleşir.

---

## 5. Route / hash yapısına etkisi

### Değişmeyenler (sözleşme)

| Öğe | Durum |
|---|---|
| `TABS[].id` (6 değer) | **Değişmez** |
| `#exec`, `#heatmap`, `#detail`, `#talent`, `#discovery`, `#actions` | **Değişmez** |
| `activate(id)` imzası ve davranışı | **Değişmez** |
| `history.replaceState(null,"","#"+id)` | **Değişmez** |
| `boot()` içindeki hash çözümlemesi ve `exec` fallback'i | **Değişmez** |
| `openInDetail(idx)` → `window.__pendingDetail` + `activate("detail")` | **Değişmez** |
| `openInDetailContext(ctx)` → `window.__detailContext` + `activate("detail")` | **Değişmez** |
| `#tabbar` element id'si | **Değişmez** (sidebar da bu id'yi doldurur) |
| Bilinmeyen/eski hash (ör. `#quality`) davranışı | `exec`'e güvenli düşer — **değişmez** |

### Değişenler (yalnız sunum)

| Öğe | Değişiklik |
|---|---|
| `renderTabs()` çıktısı | Yatay `<button>` şeridi → dikey menü öğeleri (ikon + etiket) |
| Aktif durum işareti | Alt çizgi → sol şerit + `--brand-navy-soft` zemin |
| `TABS[].label` | 4 etiket mockup diline uyarlanır (§3) |
| `index.html` iskeleti | `.app-shell` grid sarmalayıcı eklenir |
| Erişilebilirlik | Aktif öğeye `aria-current="page"` eklenir |

### Migration sonrası doğrulama listesi

1. Altı hash de doğrudan adres çubuğundan açılıyor (`…/#talent` vb.).
2. Sekmeler arası geçişte hash güncelleniyor; geri/ileri tuşu uygulamayı bozmuyor.
3. Özet → "Karar dosyasına git" → `detail` ekranı doğru pozisyonla açılıyor.
4. Yedekleme Yönetimi → hücre → `detail` bağlam bandı + breadcrumb görünüyor
   (`Yedekleme Sağlığı → Firma → Seviye → Lens`).
5. Bağlamsız `detail` açılışında breadcrumb **görünmüyor** (mevcut kural).
6. Talent Pool → Kalibrasyon Görünümü alt sekmesi çalışıyor ve ana menüde görünmüyor.
7. `#quality` gibi eski hash konsol hatası üretmeden `exec`'e düşüyor.
8. Sidebar klavye ile gezilebiliyor; aktif öğe `aria-current` taşıyor.

---

## 6. Sidebar davranış detayları

| Konu | Karar |
|---|---|
| Konum | Sol, sabit genişlik `212px`, sayfa boyunca dikey |
| Yapışkanlık | `position: sticky; top: 0` — uzun sayfalarda menü görünür kalır |
| ≤1180px | Daraltılmış mod (yalnız ikon + `title`) **veya** üst yatay şeride dönüş |
| ≤760px | Üstte yatay kaydırmasız menü; sekmeler kontrollü şekilde iki satıra sarabilir |
| Bölümlendirme | 6 öğe tek grup — yapay gruplama yapılmaz |
| Rozet/sayaç | Menüde sayı rozeti **gösterilmez** (yanıltıcı ikinci doğruluk kaynağı yaratır) |

---

## 7. Riskler

| Risk | Azaltım |
|---|---|
| Sidebar geçişinde `#tabbar` id'sinin kaybı → tüm navigasyon kırılır | `renderTabs()` aynı id'yi doldurmaya devam eder; Faz 1 kabul testi zorunlu |
| Etiket değişikliğinin route id'sine sızması | `id` alanları review'da açıkça kontrol edilir |
| Kalibrasyon Görünümü'nün ana menüye taşınması | Yasak: mevcut kural — alt sekme olarak kalır |
| İçerik genişliğinin sidebar nedeniyle daralması | `.wrap` genişliği sidebar'dan **sonraki** alana göre hesaplanır; `minmax(0,1fr)` |
| Mobilde sidebar'ın içeriği ezmesi | ≤760px'de üst şeride dönüş; global yatay scroll yasağı |
