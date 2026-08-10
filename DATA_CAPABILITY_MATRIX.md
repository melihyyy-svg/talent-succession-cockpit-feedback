# Data Capability Matrix — Mockup Bileşenleri × Mevcut Veri

**Amaç:** 7 mockup ekranındaki her görsel bileşenin mevcut veri modeliyle karşılanıp
karşılanamayacağını tek tek sınıflandırmak. Bu belge, "mockup'ta var" ile "bizde veri var"
arasındaki farkı görünür kılar ve **uydurma veri üretimini engeller.**

**Veri kaynağı gerçeği (doğrulanmış):**
`data/positions.json` (177) · `data/backups.json` (470) · `data/talent_pool.json` (216) ·
`data/quality.json` · `data/meta.json` (9-Box referansı + `generated_at`).
Tüm dosyalar salt-okunur; `tools/generate_data.py` kaynak Excel'den üretir.

## Statü tanımları

| Statü | Anlamı |
|---|---|
| ✅ **Şimdi uygulanabilir** | Mevcut alan/hesapla birebir karşılanır; yeni veri gerekmez |
| 🔄 **Mevcut veriye uyarlanmalı** | Bileşen alınır, ancak etiket/ölçek/tanım mevcut veriye göre değiştirilir |
| ⏳ **Faz 2 veri gerektirir** | Kaynağa yeni alan eklenmeden yapılamaz; tasarımda yer tutulmaz |
| ⛔ **Gösterilmemeli** | Veri yok; türetilmesi uydurma olur — hiç render edilmez |

---

## Ekran 1 — Ana Sayfa (Kritik Yedekleme Durumu)

| Bileşen | Statü | Dayanak / Karar |
|---|---|---|
| Sol sidebar navigasyon | ✅ | Mevcut 6 route; sunum değişir |
| Sayfa başlığı + alt açıklama | ✅ | Statik metin |
| "Veri tarihi" chip'i | ✅ | `DATA.meta.generated_at` |
| "IT pozisyonu" chip'i | ⛔ | Kaynakta fonksiyon/departman bazlı böyle bir kırılım tanımı yok |
| Filtre: Şirket | ✅ | `positions.Firma` |
| Filtre: "Direktör" | 🔄 | Kaynakta ayrı "Direktör" alanı yok. Mockup'ta seçili değer `Başkan / GM` → aslında **Seviye**. Etiket **"Seviye"** olarak uyarlanır |
| Filtre: Risk | ✅ | `Aciliyet_Final` (ACİL/YÜKSEK/ORTA/DÜŞÜK) |
| Filtre: Yedek Durumu | ✅ | `positionHasReady` / `lookupBackups().length` üçlü kovası |
| KPI: Acil Pozisyon | ✅ | `calculateSummary().acil` |
| KPI: Göreve Hazır Yedek Açığı | ✅ | `readyNowStats().gap` |
| KPI: **Zamanı Vadesi Yakın** | ⛔ | Emeklilik/sözleşme/vade alanı **yoktur**. Mockup'taki 16 sayısı yedeksiz sayısıyla çakışıyor olsa da **anlamı farklıdır**; üretilmez |
| KPI: Tek Yedek Bağımlılığı | ✅ | `SUCCESSION_RISK_FLAGS.single` |
| KPI: Yüksek Risk | ✅ | `calculateSummary().high_risk_count` |
| KPI yanındaki oran (%) | ✅ | Sayı ÷ 177 (mevcut toplam) |
| **"Kritik Pozisyon Dağılımı (Aylık)" trend çizgisi** | ⛔ | **Tarihsel/zaman serisi veri yoktur.** `generated_at` tek bir üretim tarihidir. Trend üretmek uydurmadır |
| **"Kritik Risk Pozisyon Oranı (Aylık)" trend çizgisi** | ⛔ | Aynı gerekçe |
| Kesişim uyarı metni ("sayılar toplanmaz") | ✅ | Mevcut metin korunur |
| Öncelikli Pozisyonlar tablosu | ✅ | `openSuccessionRiskList()` + mevcut kuyruk sırası |
| Tablo: Sıra / Pozisyon / Şirket-Seviye / Riskler | ✅ | Mevcut alanlar |
| Tablo: "Yedek Hazırlığı" nokta göstergesi | 🔄 | `benchStrength()` **ikili** ayrım (Göreve Hazır / diğer aday). Mockup'taki 3 renkli kademe **yapılmaz** |
| Arama + aktif filtre chip'leri | ✅ | İstemci tarafı filtre |
| Detay paneli: pozisyon başlığı, firma/seviye | ✅ | Mevcut alanlar |
| Detay: Risk Özeti (Toplam Risk) | ✅ | `Toplam_Risk` |
| Detay: "Sürekli alarm" / "Vadesi hastalık" etiketleri | ⛔ | Kaynakta böyle bir durum alanı yok |
| Detay: Yedek Hazırlığı (Göreve Hazır / Diğer / Toplam) | ✅ | `benchStrength()` |
| Detay: "Oryantasyon zaman bazlı hazırlık kademeleri (1-2 yıl / 3+ yıl)" | ⛔ | **Kaynakta yoktur**; mevcut uygulamada zaten dürüst not olarak belirtiliyor |
| Detay: Yedek Adayları listesi | ✅ | `lookupBackups()` + `isReadyBackup()` |
| Detay: Açık Aksiyonlar | ⏳ | Aksiyon sahibi/termin/durum ve doğrulanmış aday↔aksiyon anahtarı yok → dürüst boş durum |
| Detay: Son Kalibrasyon | ⏳ | Kalibrasyon tarihi alanı yok → "Kalibrasyon tarihi yok" |
| "Karar dosyasına git" aksiyonu | ✅ | `openInDetail()` |
| Yetenek Havuzu Özeti: Toplam Yetenek | ✅ | `DATA.talent.length` (216) |
| Yetenek Havuzu Özeti: Yüksek Potansiyel | ✅ | `Potansiyel == "Yüksek"` sayımı |
| Yetenek Havuzu Özeti: **Gelişim Planda** | 🔄 | Doğrudan alan yok; `Önerilen Aksiyon` dolu kayıt sayısı olarak **yeniden tanımlanabilir** (etiket dürüstçe değiştirilir) |
| Yetenek Havuzu Özeti: **Hazır Yedek** | 🔄 | Talent Pool ↔ Yedek kişi-bazlı join **yasaktır**. `Succession` alanındaki "… Hazır" değerlerinden sayım yapılabilir; etiket buna göre yazılır |
| "Potansiyele Göre Dağılım" | ✅ | `distribution(talent, "Potansiyel")` |
| "Hazırlık Kademesine Göre Dağılım" (0-1y/1-2y/2-3y/3+y donut) | ⛔ | Zaman kademesi verisi yok |
| "Başlıca Yetenekler" (Liderlik 32, Stratejik Düşünme 28…) | ⛔ | Yetkinlik/beceri verisi **hiç yok** |
| 9-Box Yetenek Matrisi (sayı + %) | ✅ | `nineboxMatrix()` + `meta.ninebox` |
| Alt info banner | ✅ | Statik açıklama |

---

## Ekran 2 — Yedekleme Yönetimi *(pilot)*

| Bileşen | Statü | Dayanak / Karar |
|---|---|---|
| Sayfa başlığı + açıklama | ✅ | Statik metin |
| "Veri tarihi" chip'i | ✅ | `meta.generated_at` |
| Filtre: **Hazırlık Seviyesi** (Hazır Şimdi 0-1 / Yakında 1-3 / Gelecekte 3+) | ⛔ | **Zaman kademesi yok.** Yerine mevcut ikili ayrım (Göreve Hazır / değil) kullanılır |
| Filtre: Firma | ✅ | `positions.Firma` |
| Filtre: Başkan/GM · Direktör/GMY · Müdür (ayrı 3 dropdown) | 🔄 | Bunlar **Seviye değerleridir**; tek "Seviye" filtresi olarak uyarlanır (mevcut heatmap davranışı) |
| "Filtreleri temizle" | ✅ | Mevcut `heat_reset` |
| Info banner (gizli skor üretilmez / N+1 gösterilmez) | ✅ | Mevcut metin |
| Bölüm başlığı: "Kritik Göreve Hazır Yedek Açığı" | ✅ | Mevcut `gap` lensi |
| Renk legend (4 durum) | 🔄 | Mevcut 3 kademeli ton eşlemesi (`_cellTone`) + "kayıt yok" ile hizalanır; **yeni eşik uydurulmaz** |
| Matris: Firma satırı × Seviye sütunu | ✅ | Mevcut `_group(firma, seviye)` |
| Hücre: "N kritik açık" | ✅ | `_cellStat().count` |
| Hücre: "%oran" | ✅ | `_cellStat().ratio` |
| Hücre: "M pozisyonu içerir" | ✅ | `_cellStat().total` |
| Hücre boş durumu ("Kayıp risk") | 🔄 | Mevcut "Kayıt yok" metni korunur (daha doğru); görsel nötr stil alınır |
| Hücreden drill-down | ✅ | Mevcut `openInDetailContext()` |
| Öncelikli İncelenecek Alanlar listesi | ✅ | Mevcut (mockup'ta yok, korunur) |

---

## Ekran 3 — Kritik Pozisyonlar

| Bileşen | Statü | Dayanak / Karar |
|---|---|---|
| Cascade filtreler (Firma → Unvan → Mevcut Sahip) | ✅ | Mevcut `renderCascade()` |
| Sekme: **Genel Bakış** | ✅ | Mevcut Karar Dosyası içeriği |
| Sekme: **Geçmiş** | ⛔ | Tarihsel kayıt yok |
| Sekme: **Beceriler** | ⛔ | Yetkinlik verisi yok |
| Sekme: **Yedek Adaylar** | ✅ | `lookupBackups()` + Yedek Karşılaştırması |
| Sekme: **Gelişim İhtiyacı** | ⛔ | Gelişim planı verisi yok |
| Avatar (baş harfler, ör. "CB") | 🔄 | Mevcut `İsim` alanından **görsel türetim**; yeni veri değildir. Foto ⛔ |
| "Kritik Açık" durum rozeti | ✅ | `_positionStatus()` |
| Mevcut sahip / Firma / Seviye / Lokasyon | ✅ | `İsim`, `Firma`, `Seviye`, `Şehir` |
| "Bölüm" alanı | ⛔ | Kaynakta departman alanı yok |
| "Raporlanan Kişi Sayısı" | ✅ | `Direkt_Ast` |
| Pozisyon Riski skoru (71 / Yüksek Risk) | ✅ | `Toplam_Risk` + `Aciliyet_Final` |
| Risk açıklama cümlesi | ✅ | Mevcut karar başlığı özeti |
| Potansiyel yedek açık / Hazır yedek / Diğer aday / Toplam aday | ✅ | `benchStrength()` |
| "Kritik Görevler" (7) | ⛔ | Görev/sorumluluk envanteri yok |
| "Görev Etkisi: Yüksek" | 🔄 | `F3: Etki Alanı` metni var; **kategori olarak yeniden etiketlenmez**, mevcut açıklama gösterilir |
| "Olası Etki: Yüksek" | 🔄 | `Bilgi_Etkisi` sayısal; mevcut biçimde gösterilir |
| "Açık Kalma Süresi Riski: 3–6 Ay" | ⛔ | Süre tahmini verisi yok; tahmin üretilmez |
| Hazırlık Seviyesi Dağılımı (0-1 / 1-3 / 3+ yıl) | ⛔ | Zaman kademesi yok |
| "Son Güncelleme" tarihi | ⛔ | Kayıt bazlı güncelleme tarihi yok |
| "Güncelleyen: İK Yöneticisi" | ⛔ | Kullanıcı/rol verisi yok |
| **Risk Özeti tablosu** (Kategori/Kriter/Değer/Seviye/Açıklama) | ✅ | `riskComponentRows()` — F1–F5 puan + açıklama zaten mevcut |
| "Neden Kritik? / Bugünkü Risk / Risk ve İş Etkisi" grupları | ✅ | Mevcut `_whyCritical()` / `_todayRisk()` |
| Alt rozetler (Y. Yedek Durumu 15, P. Performans 25 …) | ✅ | F1–F5 puanları |
| Tanımlı yedekler karşılaştırması | ✅ | `successorComparisonRows()` |
| Yedek kartı: 9-Box / Assessment / Performans / Fonksiyonel uyum | ✅ | Yedek alanları (boşsa "Kaynakta belirtilmedi") |
| Yedek kartı: "Aylık etki", "Liderlik etkisi: 8" | ⛔ | Böyle alanlar yok |
| "Aksiyonlarım" paneli | ⏳ | Aksiyon nesnesi (sahip/termin/durum) yok |
| "Hızlı Bilgiler": Pozisyon Açık mı? | ✅ | Durum mantığından türetilir |
| "Hızlı Bilgiler": Göreve Hazır Yedek / Toplam Yedek Aday / Son Risk Skoru | ✅ | `benchStrength()`, `Toplam_Risk` |
| "Hızlı Bilgiler": Hazır Yakında / Hazır Gelecekte | ⛔ | Zaman kademesi yok |

---

## Ekran 4 — Yetenek Havuzu & 9-Box Explorer

| Bileşen | Statü | Dayanak / Karar |
|---|---|---|
| 9-Box matrisi (etiket + sayı) | ✅ | `nineboxMatrix()` |
| Hücre tıklama → Explorer filtresi | ✅ | Mevcut davranış |
| "Toplam Kişi" kartı | ✅ | `DATA.talent.length` |
| "Gözden Geçen Kişi" (160, %74 hedef) | ⛔ | Gözden geçirme durumu ve **hedef** verisi yok |
| "Açık Göreve Hazır Kişi" (43, %19,9) | 🔄 | Mockup'taki tanım belirsiz. Mevcut karşılık: Ready Now **pozisyon** kapsamı (36/177) veya Ready Now **kayıt** (59) — hangisi gösterilirse etiketi açıkça yazılır |
| "Yedeklenemez Kritik Rol" (16) | ✅ | `coverage_absent` (tanımlı yedeği olmayan pozisyon) |
| Açık Yedekleme Riskleri kartları | ✅ | `openSuccessionRiskList()` ilk N |
| "Tüm riskleri görüntüle" | ✅ | Mevcut navigasyon |
| Explorer tablosu | ✅ | Mevcut 9 kolon |
| Kolon: Ad Soyad / Seviye / Birim / Unvan | ✅ | `Ad-Soyad`, `Seviye`, `Ana Firma`, `Unvan` |
| Kolon: 9-Box / Succession / Potansiyel | ✅ | Mevcut alanlar |
| Kolon: "Talent Kapma" | 🔄 | `Talent Kararı` alanının karşılığı; **mevcut etiket korunur** |
| Kolon: "Atanma Tipi" | 🔄 | `Assessment Tipi` (DYT/AC) karşılığı; etiket netleştirilir |
| Sayfalama (216 kayıt / 44 sayfa) | ✅ | İstemci tarafı sayfalama |
| "Filtrele" / "Filtreleri Temizle" | ✅ | Mevcut filtreler |
| Yönetim Akışı (4 adım) | ✅ | Mevcut panel |
| "Raporu İndir" / tarih aralığı seçici ("Mayıs 2024") | ⛔ | Export altyapısı ve dönem verisi yok |

---

## Ekran 5–7 — Beceriler / DYT / Manager AC

| Bileşen grubu | Statü | Gerekçe |
|---|---|---|
| Beceri Genel Bakış (yetkinlik skorları, trend, dağılım) | ⛔ | Yetkinlik skoru verisi **hiç yok** |
| DYT (Durumsal Yargı Testi) skorları ve dağılımları | ⛔ | Test sonucu verisi yok |
| Manager AC / Manager Plus AC (Ready Now/Soon/Later, AC skorları) | ⛔ | AC değerlendirme verisi yok. `talent_pool.Assessment` tek bir sayıdır; kademe/aralık üretimi uydurma olur |
| "Toplam Çalışan 2.450" gibi popülasyon metrikleri | ⛔ | Kapsam Talent Pool (216) ve pozisyonlar (177) ile sınırlıdır |
| "AC sonrası eklenen aday +41", "havuzdan çıkan 8" | ⛔ | Akış/geçiş (flow) verisi yok |

**Karar: Bu üç ekran uygulanmaz.** Sidebar'da "Beceriler" menü öğesi **eklenmez**
(işlevsiz/boş sekme yasağı).

---

## Özet sayım

| Statü | Yaklaşık bileşen sayısı | Not |
|---|---|---|
| ✅ Şimdi uygulanabilir | ~45 | Migration'ın omurgası |
| 🔄 Mevcut veriye uyarlanmalı | ~12 | Etiket/ölçek dürüstçe değiştirilir |
| ⏳ Faz 2 veri gerektirir | ~3 | Aksiyon nesnesi, kalibrasyon tarihi |
| ⛔ Gösterilmemeli | ~28 | Trendler, zaman kademeleri, beceri/DYT/AC, süre tahminleri |

## Faz 2'de kaynağa eklenmesi gereken alanlar (öneri, bu çalışmanın kapsamı dışında)

1. **Aksiyon nesnesi:** aksiyon adı, sorumlu, termin, durum + pozisyon/aday anahtarı.
2. **Kalibrasyon kaydı:** tarih, katılımcı/karar veren, sonraki gözden geçirme.
3. **Zaman bazlı hazırlık:** yedek başına "hazır olma ufku" (0–1 / 1–3 / 3+ yıl).
4. **Zaman serisi anlık görüntüleri:** trend grafikleri için dönemsel snapshot.
5. **Benzersiz kişi anahtarı (Sicil No)** pozisyon ve yedek tablolarında → Talent Pool ↔ Yedek
   join'inin güvenli hâle gelmesi.
