# Design System Spec — Talent & Succession Cockpit

**Durum:** Spesifikasyon belgesi. Kod/CSS değişikliği içermez.
**Kapsam:** Mockup setinin görsel dilinin, mevcut tek dosyalı CSS mimarisine (`css/styles.css`)
uyarlanması. Yeni framework, CSS kütüphanesi, harici font veya CDN **eklenmez**
(mevcut kural: harici font/CSS/CDN yok — yalnızca sistem fontları ve yerel stiller).

**Yaklaşım:** Mevcut token seti korunur ve **genişletilir**; tüm CSS baştan yazılmaz.
Mevcut `--brand-navy`, `--surface`, `--border-subtle`, `--text-primary`, `--text-muted`
token'ları bu spesifikasyonun çekirdeğidir.

---

## 1. Renk tokenları

### 1.1 Marka (Eksim laciverti)

| Token | Değer | Kullanım |
|---|---|---|
| `--brand-navy` | `#1E2A6B` | Sidebar aktif durum, primary buton, aktif sekme çizgisi, odak halkası |
| `--brand-navy-dark` | `#16204F` | Primary buton hover, sidebar üst bandı |
| `--brand-navy-soft` | `#EAEEF8` | Seçili satır zemini, aktif KPI zemini, chip zemini |

> **Mor/eflatun kullanılmaz.** `--brand-2` daha önce mor (`#5B3FA8`) idi ve laciverte
> çekildi; bu karar korunur.

### 1.2 Yüzey ve kenarlık

| Token | Değer | Kullanım |
|---|---|---|
| `--bg` | `#F4F5FB` | Sayfa zemini (açık soğuk gri) |
| `--surface` | `#FFFFFF` | Kart, panel, tablo gövdesi |
| `--surface-muted` / `--bg-alt` | `#EEF0F8` | Tablo başlığı, ikincil kutu, hover zemini |
| `--border-subtle` / `--border` | `#E6E8F0` | Tüm kenarlıklar ve ayırıcılar |

### 1.3 Metin

| Token | Değer | Kullanım |
|---|---|---|
| `--text-primary` / `--text` | `#1F2440` | Başlık, birincil değer |
| `--text-muted` / `--text-2` | `#5A6072` | Etiket, açıklama, ikincil bilgi |

### 1.4 Durum renkleri (mevcut ton sistemi korunur)

| Token | Çizgi/metin | Zemin | Anlam |
|---|---|---|---|
| `--danger` | `#DC2626` | `--danger-bg` `#FCECEC` | Kritik / ACİL / Göreve Hazır Yedek açığı |
| `--warning` | `#B45309` | `--warning-bg` `#FCF1E1` | Uyarı / tanımlı yedek yok / tek yedek bağımlılığı |
| `--success` | `#0F9D8C` | `--success-bg` `#E5F5F3` | Göreve Hazır / korunaklı / tutarlı |
| `--info` | `#2563EB` | `--info-bg` `#E8EFFE` | Bilgi banner'ı, nötr vurgu |
| `--neutral` | `#5A6072` | `--neutral-bg` `#EEF0F8` | Kayıt yok / kapsam dışı |

**Kural:** Renk tek başına anlam taşımaz. Her durum rengi bir **metin etiketi veya sayı**
ile birlikte gösterilir (mevcut `badge()` deseni: nokta + metin).

### 1.5 Eklenecek yardımcı token'lar

| Token | Önerilen değer | Gerekçe |
|---|---|---|
| `--sidebar-bg` | `#FFFFFF` | Mockup'ta sidebar açık zeminli |
| `--sidebar-active-bg` | `var(--brand-navy-soft)` | Aktif menü öğesi |
| `--sidebar-w` | `212px` | Sabit sidebar genişliği |
| `--shadow-sm` | `0 1px 2px rgba(20,24,60,.05)` | Kart (mevcut `--shadow`'dan daha hafif) |
| `--shadow-md` | `0 3px 10px rgba(20,24,60,.10)` | Hover / açılır panel |

---

## 2. Tipografi

Mevcut sistem font yığını korunur:
`-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif`

| Rol | Boyut | Ağırlık | Renk |
|---|---|---|---|
| Sayfa başlığı (H1/H2) | `1.5rem` | 800 | `--text-primary` |
| Eyebrow (üst etiket) | `0.72rem` | 700, `letter-spacing:.1em`, uppercase | `--text-muted` |
| Sayfa alt açıklaması | `0.9rem` | 400 | `--text-muted` |
| Panel başlığı (H3) | `1.02rem` | 750 | `--text-primary` |
| Blok başlığı (H4) | `0.8rem` | 700, uppercase, `letter-spacing:.04em` | `--text-muted` |
| KPI sayısı | `1.7rem` (mobil `1.5rem`) | 800, `tabular-nums` | Duruma göre |
| Tablo başlığı | `0.74rem` | 700 | `--text-muted` |
| Tablo hücresi | `0.86rem` | 400/650 | `--text-primary` |
| Etiket / caption | `0.74–0.78rem` | 600/400 | `--text-muted` |

Gövde varsayılanı: `15px` / `line-height:1.45` (mevcut). Sayısal alanlarda
`font-variant-numeric: tabular-nums` zorunludur (kolon hizası).

---

## 3. Spacing

4px tabanlı ölçek. Mevcut kullanımla uyumludur.

| Adım | Değer | Tipik kullanım |
|---|---|---|
| `xs` | 4px | Rozet iç boşluğu, satır içi ayrım |
| `sm` | 8px | Chip, ikon-metin arası |
| `md` | 12px | Kart içi dikey ritim, grid gap |
| `lg` | 16px | Panel arası, ana grid gap |
| `xl` | 24px | Bölüm arası |
| `2xl` | 32px | Sayfa üst/alt nefes |

Kart iç dolgusu: `16px 18px` (mevcut `.panel`). Kompakt kart: `12px 14px`.
Tablo hücresi: `10px 12px`; kompakt tablo: `6px 10px`.

---

## 4. Grid

| Bağlam | Kural |
|---|---|
| İçerik genişliği | `width: min(calc(100% - 48px), 1680px)`; mobilde `calc(100% - 24px)` (mevcut `.wrap`) |
| Sayfa iskeleti | `sidebar (212px) + içerik (minmax(0,1fr))` |
| Master–detail | `minmax(0,1.9fr) + minmax(0,1fr)`, gap `16px`, `align-items:start` |
| KPI şeridi | `repeat(5, minmax(0,1fr))` → 1180px altı 3 → 760px altı 2 → 420px altı 1 |
| Filtre barı | `flex` + `flex-wrap`, alan genişliği `flex:0 1 190px` |
| Kart ızgarası | `repeat(auto-fit, minmax(160px,1fr))` |

**Zorunlu:** Tüm grid/flex çocuklarında `min-width:0` — aksi hâlde uzun metin
grid blowout üretir (bu repoda daha önce yaşandı).

---

## 5. Sidebar

| Özellik | Değer |
|---|---|
| Genişlik | `212px` (sabit); ≤1180px'de ikon+metin korunarak `72px`'e daraltılabilir veya üst şeride döner |
| Zemin | `--sidebar-bg` (beyaz), sağda `1px solid var(--border-subtle)` |
| Öğe yüksekliği | ~40px, dolgu `10px 14px`, radius `10px`, öğeler arası `2px` |
| İkon | Satır içi SVG veya metin işareti; **harici ikon kütüphanesi eklenmez** |
| Varsayılan durum | Metin `--text-muted`, ikon `--text-muted` |
| Hover | Zemin `--surface-muted` |
| **Aktif** | Zemin `--brand-navy-soft`, metin+ikon `--brand-navy`, solda `3px` lacivert şerit, `aria-current="page"` |
| Odak | `outline: 2px solid var(--brand-navy); outline-offset: 2px` |
| Alt alan | Marka mottosu/görseli **opsiyonel** ve dekoratiftir; eklenirse `aria-hidden="true"` |

Mockup'taki "Beceriler" ve "Ayarlar" öğeleri **eklenmez** (veri/işlev yok → boş menü yasağı).

---

## 6. Page header

Yapı (soldan sağa, dikey hizalı):

```
[eyebrow]                                    [metadata pill'leri]
[H1 sayfa başlığı]
[tek satır açıklama]
```

| Öğe | Kural |
|---|---|
| Eyebrow | Uppercase, `0.72rem`, opsiyonel |
| Başlık | `1.5rem`, 800 |
| Açıklama | Tek satır, `0.9rem`, `--text-muted` |
| Metadata pill | `--surface` zemin, `1px` kenarlık, `999px` radius, `5px 12px`, `0.76rem` |
| Yerleşim | `display:flex; justify-content:space-between; align-items:flex-end; flex-wrap:wrap` |

Pill'lerde yalnız **gerçek** veri gösterilir (ör. `177 pozisyon`, `Veri tarihi: …`).
Dekoratif/uydurma etiket (ör. "IT pozisyonu") kullanılmaz.

---

## 7. Filter bar

| Özellik | Kural |
|---|---|
| Yerleşim | `flex` + `wrap`, `gap:12px`, `align-items:flex-end` |
| Alan | Üstte `0.74rem` etiket, altta kontrol; `flex:0 1 190px` |
| Kontrol | `padding:7px 10px`, `radius:8px`, `1px solid var(--border-subtle)`, `background:#fff` |
| Varsayılan seçenek | `"Tümü"` |
| Odak | `outline:2px solid var(--brand-navy)` |
| Temizleme | "Filtreleri temizle" — **yalnız** aktif filtre varsa etkin |
| Aktif filtre chip'leri | Filtre barının altında ayrı satır (bkz. §10) |

Arama alanı: `type="search"`, tam genişlik (`flex:1 1 240px`), görünmez etiket
(`.sr-only`) ile erişilebilir.

---

## 8. Cards

Üç varyant:

**A. Panel (temel yüzey)** — `--surface`, `1px solid var(--border-subtle)`,
`radius:12px`, `padding:16px 18px`, `--shadow-sm`.

**B. Metric / KPI kartı (kompakt)** — `radius:10px`, `padding:12px 14px`,
solda `3px` durum rengi şeridi, içerik: sayı → başlık → kısa açıklama.
Tıklanabilirse `<button>`, `aria-pressed`, seçiliyken `--brand-navy-soft` zemin +
iç kenarlık ve **metinle** ("Filtre aktif") desteklenen durum.

**C. Liste kartı (satır)** — kart yığını yerine ince ayırıcılı satır tercih edilir;
gölge yok, `border-bottom: 1px solid var(--border-subtle)`, hover'da `--surface-muted`.

Köşe yarıçapı bandı: **8–12px**. Aşırı yuvarlak (pill) yalnız chip/rozet için.

---

## 9. Tables

| Özellik | Kural |
|---|---|
| Sarmalayıcı | `1px` kenarlık + `radius:10px` + `overflow:hidden` |
| Başlık | `--surface-muted` zemin, `0.74rem`, 700, `--text-muted`, `white-space:nowrap` |
| Hücre | `padding:10px 12px`, `vertical-align:top`, `overflow-wrap:break-word`, `word-break:normal` |
| Satır ayırıcı | `1px solid var(--border-subtle)`; son satırda yok |
| Hover | `--surface-muted` |
| **Seçili satır** | `--brand-navy-soft` zemin + `inset 3px 0 0 var(--brand-navy)` |
| Tıklanabilir satır | `role="button"`, `tabindex="0"`, Enter/Space desteği, `aria-pressed` |
| Sayısal kolon | `tabular-nums`, sağa hizalı değil — sol hizalı ve dar sabit genişlik |
| Genişlik stratejisi | Yoğun tablolarda `table-layout:fixed` + yüzdesel kolonlar; seyrek tablolarda `auto` |

**Mobil (≤760px):** Tablo satır-başına-karta dönüşür — `thead` gizlenir, `td` `display:grid`
(`minmax(96px,36%) 1fr`) ve etiket `::before { content: attr(data-label) }` ile gösterilir.
Etiketler **kolon sırasına bağımlı `nth-of-type` ile değil**, `data-label` attribute'u ile
taşınır (bu repoda kanıtlanmış çözüm). `word-break: normal; overflow-wrap: break-word`
zorunludur — `anywhere` kullanılmaz (harf-harf kırılmaya yol açar).

---

## 10. Status chips (rozet ve filtre chip'i)

**Durum rozeti** (mevcut `badge()` fonksiyonu korunur):
`display:inline-flex`, `radius:999px`, `padding:2px 10px`, `0.78rem`, 600;
başta `7px` nokta + metin. Tonlar: `t-danger` / `t-warning` / `t-success` /
`t-info` / `t-neutral` → §1.4 tablosundaki zemin/metin çiftleri.

**Filtre chip'i:** `--brand-navy-soft` zemin, `--brand-navy` metin, `1px solid #D3DAEE`,
`radius:999px`, `padding:3px 9px`, sonda `✕`. Ekran okuyucu için
`<span class="sr-only">filtreyi kaldır</span>`.

**Sayfa/kapsam rozeti:** nötr, `--surface` zemin + ince kenarlık.

---

## 11. Info banners

Mevcut `note(kind, html)` yapısı korunur:

| Tür | Zemin | Kenarlık | Kullanım |
|---|---|---|---|
| `info` | `--info-bg` | `#cdddfb` | Yöntem/kapsam açıklaması ("gizli skor üretilmez") |
| `warn` | `--warning-bg` | `#f0dcb8` | Dikkat çeken ama engelleyici olmayan durum |
| `ok` | `--success-bg` | `#bfe6df` | Tutarlılık/başarı bildirimi |
| `err` | `--danger-bg` | `#f3c9c9` | Hata / mutabakat sapması |

Biçim: `radius:12px`, `padding:12px 16px`, `0.88rem`. Sayfa başına **en fazla bir**
birincil info banner; tekrarlayan açıklamalar `caption` olarak küçültülür.

**Boş durum (empty state):** `--surface-muted` zemin, `radius:8px`, `padding:9px 11px`,
`0.82rem`, `--text-muted`. Metin dürüst ve spesifik olmalı:
`Kayıt bulunmuyor` · `Veri eksik` · `Kalibrasyon tarihi yok` ·
`Tanımlı yedek bulunmuyor.` · `Seçili filtrelerle eşleşen pozisyon yok.`

---

## 12. Responsive davranış

| Kırılım | Davranış |
|---|---|
| **≥1340px** | Sidebar açık (212px) · master–detail 2 kolon · KPI 5 kolon · detay paneli `sticky` |
| **1181–1339px** | Sidebar açık · master–detail 2 kolon (daralır) · KPI 5→3 kolon |
| **761–1180px** | Sidebar daraltılmış veya üst şeride döner · master–detail **tek kolon** (detay listenin altına) · KPI 3→2 kolon |
| **≤760px** | Sidebar üstte yatay/menü · tüm paneller tek kolon · tablolar **kart listesine** dönüşür · filtreler tam genişlik alt alta |
| **≤420px** | KPI tek kolon; sayı boyutu `1.5rem` |

**Değişmez kurallar:**
- Global yatay scroll **yasak**; kaydırma yalnızca ilgili container içinde kalabilir.
- İçerik `overflow:hidden` ile **kırpılmaz**, font okunamaz seviyeye küçültülmez.
- Uzun metin doğal kelime sınırında sarılır; satır gerektiğinde dikey büyür.
- Odak görünürlüğü (`:focus-visible`) her kırılımda korunur.

---

## 13. Erişilebilirlik kuralları (bağlayıcı)

1. Tıklanabilir kart/satır **semantik buton** davranışı taşır (`role="button"`,
   `tabindex="0"`, Enter/Space).
2. Aç/kapa filtre kartlarında `aria-pressed`; aktif sayfa öğesinde `aria-current="page"`.
3. Renk tek başına anlam taşımaz — her durumda metin etiketi bulunur.
4. Dekoratif öğeler `aria-hidden="true"`; görünmez etiketler `.sr-only`.
5. Metin/zemin kontrastı en az **4.5:1** (gövde), büyük başlıklarda **3:1**.
6. Kısaltma veya sıkışık gösterimlerde `title` ile açıklama sağlanır (ör. hazırlık noktaları).

---

## 14. CSS mimari kuralları

- Tek dosya (`css/styles.css`) korunur; inline `style` **kullanılmaz**
  (istisna: hesaplanan bar genişliği gibi dinamik değerler).
- Ekran bazlı namespace zorunlu: `.ws-*` (Özet), `.hm-*` (Yedekleme Sağlığı),
  `.tp-*` (Talent Pool), `.epr-*`/`.bk-*` (Pozisyonlar).
- Global `table.data` kuralı körlemesine değiştirilmez; ekran bazlı override
  **ID veya namespace scope**'unda yazılır.
- **Specificity disiplini:** Mevcut ID-scoped kurallar (`#discovery_table …`) sonradan
  gelen class kurallarını ezer. Yeni kurallar eşit/daha yüksek specificity ile yazılır —
  aksi hâlde media query içinde bile etkisiz kalır (bu repoda yaşanmış hatadır).
- Ölü kurallar migration sırasında temizlenir; kullanılmayan sınıf bırakılmaz.
- Değişen her asset için `index.html` içinde `?v=` sürümü artırılır (cache-bust).
