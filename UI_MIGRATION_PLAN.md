# UI Migration Plan — Talent & Succession Cockpit

**Durum:** Uygulama sürüyor — Faz 0, 1, 2, 3 ve 5 tamamlandı; Faz 3b, 4 ve 6 bekliyor.
**Baz alınan sürüm:** `e601d80` (Özet ekranı master–detail workspace olarak yeniden kuruldu).

## Faz durum tablosu

| Faz | Ekran | Durum | Commit / not |
|---|---|---|---|
| 0 | Design system temeli | ✅ Tamamlandı | `cf3e1cc` — token'lar + ortak bileşenler (`.pg-*`, `.fbar-*`, `.card`, `.chip`) |
| 1 | Sidebar kabuğu | ✅ Tamamlandı | `cf3e1cc`, kabul düzeltmesi `8611077` |
| 2 | Yedekleme Yönetimi (`heatmap`) — pilot | ✅ Tamamlandı | `cf3e1cc`, kabul düzeltmesi `8611077` |
| 3 | Ana Sayfa (`exec`) | ✅ Tamamlandı | Ortak page header / filter bar / card diline taşındı; KPI'lara oran satırı; trend yok |
| 3b | Ana Sayfa — Yetenek Havuzu Özeti + 9-Box kartları | ⏳ Bekliyor | `talent_pool.json` agregasyonu; yeni saf hesap gerekirse oracle testiyle |
| 4 | Yetenek Havuzu & 9-Box (`talent`) | ⏳ Bekliyor | Bilinen sorun: 1440px'te ~84px sayfa düzeyi yatay taşma (Faz 3 öncesinden) |
| 5 | Kritik Pozisyonlar (`detail`) | ✅ Tamamlandı | `58d4aa8` — plan sırasından önce uygulandı |
| 6 | Aday Keşfi / Aksiyonlar | ⏳ Bekliyor | Yalnız sınıf/sunum hizalaması |

> **Sıra sapması:** Faz 5, Faz 3–4'ten önce tamamlandı. Faz 4 ve 6'da ortak sınıflara
> (`.pg-*`, `.card`, `.section-head`) dokunulurken Kritik Pozisyonlar ekranı da regresyon
> kontrolüne dahil edilmelidir.
**Mockup kaynağı:** 7 ekranlık tasarım seti. **Not:** `design-references/talent-management-mockup/`
dizini mevcuttur ancak yalnızca README içerir; PNG görseller henüz repoya eklenmemiştir.

Bu çalışma **sıfırdan yeniden yazım değildir.** Mevcut veri modeli, hesaplama mantığı,
mutabakat kontrolleri, Ready Now allowlist'i, drill-down akışları ve iş kuralları
**değişmeden** yeni bir UI design system'e taşınır.

---

## 1. Mevcut ekran → Mockup ekran eşleştirmesi

| # | Mockup ekranı | Mevcut ekran (route id) | Render dosyası | Örtüşme | Karar |
|---|---|---|---|---|---|
| 1 | **Ana Sayfa** — Kritik Yedekleme Durumu | Özet (`exec`) | `js/views/exec.js` | Yüksek (yapı), Orta (bileşen) | Kısmi migration — trend grafikleri hariç |
| 2 | **Yedekleme Yönetimi** — Firma×Seviye açık matrisi | Yedekleme Sağlığı (`heatmap`) | `js/views/heatmap.js` | **Çok yüksek** | **Pilot ekran** |
| 3 | **Kritik Pozisyonlar** — pozisyon karar dosyası | Pozisyonlar (`detail`) | `js/views/detail.js` | Orta–Yüksek | Faz 3 — sekme yapısı kısmen |
| 4 | **Yetenek Havuzu & 9-Box Explorer** | Talent Pool (`talent`) | `js/views/talent.js` | Yüksek | Faz 4 |
| 5 | **Beceri Genel Bakış** | — (karşılığı yok) | — | Yok | **Uygulanmayacak** (veri yok) |
| 6 | **DYT (Durumsal Yargı Testi)** | — (karşılığı yok) | — | Yok | **Uygulanmayacak** (veri yok) |
| 7 | **Manager AC / Manager Plus AC** | — (karşılığı yok) | — | Yok | **Uygulanmayacak** (veri yok) |
| — | (mockup'ta yok) | Aday Keşfi (`discovery`) | `js/views/discovery.js` | — | Korunur, design system'e uyarlanır |
| — | (mockup'ta yok) | Aksiyonlar (`actions`) | `js/views/actions.js` | — | Korunur, design system'e uyarlanır |
| — | (mockup'ta yok) | Veri Kalitesi (`quality`) | `js/views/quality.js` | — | Navigasyon dışı teknik katman olarak kalır |

### Eşleştirme notları
- **Mockup #1 (Ana Sayfa):** İki "Aylık" trend grafiği (Oca'24–Haz'24 serileri) mockup'ın
  merkezinde. Kaynakta **tarihsel/zaman serisi veri yoktur** (`meta.generated_at` tek bir
  üretim tarihidir). Bu iki grafik **uygulanmayacaktır** — bkz. `DATA_CAPABILITY_MATRIX.md`.
- **Mockup #2 (Yedekleme Yönetimi):** Firma satırları × Seviye sütunları, hücrede "N kritik
  açık / %oran / M pozisyonu içerir" ve boş grup için "Kayıp risk" nötr durumu. Bu, mevcut
  `heatmap.js` lens mantığının (gap / coverage / nobackup / highrisk) birebir görsel
  karşılığıdır ve `recon.js → heatmapReconChecks()` tarafından zaten mutabakatla korunur.
- **Mockup #3 (Kritik Pozisyonlar):** Üst sekmeler (Genel Bakış / Geçmiş / Beceriler / Yedek
  Adaylar / Gelişim İhtiyacı) — bunlardan **Geçmiş, Beceriler, Gelişim İhtiyacı** için veri
  yoktur; boş sekme eklenmeyecektir. "Genel Bakış" ve "Yedek Adaylar" mevcut Karar Dosyası
  içeriğiyle karşılanır.
- **Mockup #4 (Yetenek Havuzu):** 9-Box matrisi, KPI kartları, "Açık Yedekleme Riskleri"
  şeridi ve sayfalanmış explorer tablosu — büyük bölümü mevcut `talent.js` ile karşılanır.

---

## 2. Uygulama sırası

Sıra, **risk × bağımlılık** üzerine kuruludur: önce ortak kabuk ve token'lar, sonra veri
uyumu en yüksek ekran, en son en karmaşık ekran.

### Faz 0 — Design system temeli — ✅ tamamlandı
- `css/styles.css` içinde token katmanının netleştirilmesi (mevcut `--brand-navy`,
  `--surface`, `--border-subtle`, `--text-primary`, `--text-muted` genişletilir).
- Ortak bileşen sınıfları: page header, filter bar, card, table, status chip, info banner.
- **Yeni framework/bağımlılık eklenmez.** Vanilla JS + tek CSS dosyası mimarisi korunur.
- Çıktı: `DESIGN_SYSTEM_SPEC.md` uygulanmış hâli.

### Faz 1 — Uygulama kabuğu: sol sidebar navigasyon — ✅ tamamlandı
- `index.html` + `js/app.js`: üst yatay sekme şeridi → sol dikey sidebar.
- **Route id'leri ve hash davranışı değişmez** (`#exec`, `#heatmap`, `#detail`, `#talent`,
  `#discovery`, `#actions`). Yalnızca sunum değişir.
- `activate()`, `openInDetail()`, `openInDetailContext()` imzaları korunur.
- Detaylar: `NAVIGATION_ARCHITECTURE.md`.

### Faz 2 — **PİLOT: Yedekleme Yönetimi** (mockup #2 → `heatmap`) — ✅ tamamlandı
- Filter bar, matris tablosu, hücre durum renkleri, boş durum ("Kayıp risk"), info banner.
- Mevcut lens seçimi, drill-down (`openInDetailContext`) ve grup listesi korunur.
- Kabul kriteri: `heatmapReconChecks()` 6/6 tutarlı kalır.

### Faz 3 — Ana Sayfa (mockup #1 → `exec`) — ✅ tamamlandı
- `e601d80` ile gelen master–detail yapısı **korunur**; yalnızca design system'e uyarlanır.
- KPI şeridi → mockup'taki kompakt liste + sayı/oran biçimine yaklaştırılır.
- Trend grafikleri **eklenmez**.
- "Yetenek Havuzu Özeti" ve "9-Box matrisi" kartları: mevcut `talent_pool.json`
  agregasyonlarından türetilebilir (bkz. matris belgesi) — Faz 3b olarak ayrılır.

### Faz 4 — Yetenek Havuzu & 9-Box Explorer (mockup #4 → `talent`)
- 9-Box matrisi görsel yenileme, KPI kartları, explorer tablosunda sayfalama.
- Mevcut hücre seçimi → Explorer filtreleme davranışı korunur.
- Kalibrasyon Görünümü alt sekmesi korunur.

### Faz 5 — Kritik Pozisyonlar (mockup #3 → `detail`) — ✅ tamamlandı (plan sırasından önce)
- En karmaşık ekran; en son. Risk Özeti tablosu, yedek karşılaştırma kartları, "Hızlı Bilgiler".
- Yalnızca veri karşılığı olan sekmeler açılır.
- Mevcut drawer (Hızlı Yedek Kartı), breadcrumb ve deep-link davranışları korunur.

### Faz 6 — İkincil ekranların uyumu
- `discovery` ve `actions` ekranlarının yeni design system'e hizalanması (yapısal değişiklik yok).

**Beceriler / DYT / Manager AC (mockup #5–#7): kapsam dışıdır.** Kaynakta yetkinlik skoru,
test sonucu veya AC değerlendirmesi bulunmamaktadır.

---

## 3. Etkilenecek dosyalar

| Dosya | Faz | Değişiklik türü | Risk |
|---|---|---|---|
| `css/styles.css` | 0–6 | Token katmanı + yeni bileşen sınıfları; ölü kural temizliği | **Orta** — global selector sızıntısı |
| `index.html` | 1 | Sidebar iskeleti, asset cache-bust | Düşük |
| `js/app.js` | 1 | `renderTabs()` sidebar render'ı; TABS **id'leri değişmez** | **Orta** — navigasyon regresyonu |
| `js/views/heatmap.js` | 2 | Filter bar + matris sunumu; lens/metric mantığı **değişmez** | Orta |
| `js/views/exec.js` | 3 | Design system uyumu; master–detail korunur | Düşük–Orta |
| `js/views/talent.js` | 4 | Kart/tablo sunumu + sayfalama | Orta |
| `js/views/detail.js` | 5 | Sekmeli düzen + kart yenileme | **Yüksek** — drawer/breadcrumb/drill-down |
| `js/views/discovery.js` | 6 | Yalnızca sınıf/sunum hizalaması | Düşük |
| `js/views/actions.js` | 6 | Yalnızca sınıf/sunum hizalaması | Düşük |

**Dokunulmayacak dosyalar (kesin):**
`js/calc.js`, `js/recon.js`, `js/data.js`, `data/*.json`, `tools/*.py`,
`../talent_succession_cockpit_mvp/` (Streamlit MVP), kaynak Excel dosyaları.

> İstisna: `js/calc.js` yalnızca **additive saf yardımcı** gerekirse (ör. yeni bir agregasyon)
> ve **yanına `tools/test_v11.py` oracle testi eklenerek** değiştirilebilir. Mevcut fonksiyon
> ve sabitler değiştirilmez.

---

## 4. Regresyon riskleri ve azaltımları

| # | Risk | Etki | Azaltım |
|---|---|---|---|
| R1 | **Route/hash kırılması** — sidebar geçişinde tab id'lerinin değişmesi | Yüksek: deep-link, `openInDetail`, breadcrumb bozulur | TABS `id` alanları sabit; yalnız `label`/sunum değişir. Faz 1 sonrası 6 rotanın da hash ile açılması test edilir |
| R2 | **Mutabakat sapması** — sunum değişirken yanlış alan/agregasyon kullanılması | Yüksek: 9/9 · 6/6 · 7/7 bozulur | `recon.js` dokunulmaz; her faz sonunda Veri Kalitesi ekranındaki 3 mutabakat bloğu kontrol edilir |
| R3 | **Global CSS sızıntısı** — yeni ortak sınıfların diğer ekranları bozması | Orta–Yüksek | Namespace disiplini (`.ws-*`, `.hm-*`, `.tp-*`); global `table.data` kuralı körlemesine değiştirilmez |
| R4 | **CSS specificity çakışması** — ID-scoped eski kuralların yeni class kurallarını ezmesi | Orta | Bu repoda **daha önce yaşandı** (mobil kart düzeltmesi). Yeni kurallar aynı veya daha yüksek specificity ile yazılır |
| R5 | **Drawer / breadcrumb / cascade kaybı** (Faz 5) | Yüksek | `_renderDetailBody`, `_currentRow/_currentBackups`, `openInDetailContext` sözleşmeleri korunur; Faz 5 ayrı ve son |
| R6 | **Event listener duplication** — sekmeler arası gidip gelirken çift bağlama | Orta | `onclick`/`onchange` ataması (addEventListener değil) kuralı sürdürülür |
| R7 | **Mockup verisinin sızması** — 128/38/52/27, 2.450, %86,5 gibi örnek sayıların hardcode edilmesi | **Kritik** | Hiçbir mockup sayısı/ismi koda girmez; tüm değerler mevcut hesaplardan üretilir. Kod incelemesinde açık kontrol maddesi |
| R8 | **Uydurma readiness kademeleri** ("1–3 yıl", "3+ yıl") | **Kritik** | Kaynakta yok; üretilmez. Yalnızca Ready Now allowlist ikili ayrımı kullanılır |
| R9 | **Trend/tarih üretimi** — aylık seri uydurulması | **Kritik** | Tarihsel veri yok; trend bileşeni hiç render edilmez |
| R10 | **Mobil regresyon** — yeni tablo/kart yapılarında harf-harf kırılma | Orta | `mobileCard` + `data-label` deseni ve `≤760px` kart dönüşümü sürdürülür |
| R11 | **Cache** — GitHub Pages / WhatsApp in-app browser eski asset servis etmesi | Orta | Değişen her asset için `?v=` sürüm artırımı (mevcut uygulama sürdürülür) |

### Faz kabul kontrol listesi (her faz sonunda)
1. `python tools/test_v11.py` → tüm testler geçiyor.
2. Veri Kalitesi ekranı: Kaynak↔Cockpit **9/9**, Yedekleme Sağlığı Agregasyon **6/6**,
   Göreve Hazır İlişki Bütünlüğü **7/7**.
3. Çekirdek sayılar değişmemiş: 177 / 470 / 216 pozisyon-yedek-yetenek; ACİL 6, YÜKSEK 43,
   yedeksiz 16, kritik açık 43, tek yedek bağımlılığı 53, açık riskli kuyruk 87,
   Ready Now kapsamı 36/177, Ready Now kaydı 59.
4. 6 rotanın hash ile doğrudan açılması ve sekme geçişleri çalışıyor.
5. Konsol hatası yok; 1366×768 / 1440×900 / 1920×1080 ve mobilde yatay taşma yok.
6. `git diff` yalnızca o fazın hedef dosyalarını gösteriyor.

---

## 5. Pilot ekran kararı

**Pilot: Faz 1 (sidebar kabuğu) + Faz 2 — "Yedekleme Yönetimi" (`heatmap`).**
Gerekçe için bkz. bu belgenin sonundaki özet ve `NAVIGATION_ARCHITECTURE.md`.
