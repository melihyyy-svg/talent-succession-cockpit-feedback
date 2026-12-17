# Talent Management Mockup — Tasarım Referansları

Bu dizin, UI migration çalışmasının **kalıcı görsel referansını** tutar.

## Beklenen dosyalar

| Dosya | Ekran | Migration durumu |
|---|---|---|
| `01-home.png` | Ana Sayfa — Kritik Yedekleme Durumu | **Faz 3 — uygulandı** (3b: Yetenek Havuzu Özeti / 9-Box kartları bekliyor) |
| `02-succession-health.png` | Yedekleme Yönetimi (Firma × Seviye açık matrisi) | **Faz 2 — uygulandı** |
| `03-critical-position.png` | Kritik Pozisyonlar | **Faz 5 — uygulandı** |
| `04-talent-pool.png` | Yetenek Havuzu & 9-Box Explorer | Faz 4 — bekliyor |
| `05-skills-overview.png` | Beceri Genel Bakış | **Uygulanmayacak** — veri yok |
| `06-dyt.png` | DYT (Durumsal Yargı Testi) | **Uygulanmayacak** — veri yok |
| `07-manager-ac.png` | Manager AC / Manager Plus AC | **Uygulanmayacak** — veri yok |

## Durum

Görseller bu dizine **henüz eklenmemiştir.** Mockup'lar tasarım oturumuna ek olarak
sağlanmış olup dosya olarak repoya aktarılmamıştır. Yukarıdaki adlarla eklendiğinde bu
bölüm güncellenmelidir.

Referans belgeler dosyalar eklenmeden de geçerlidir:
[`UI_MIGRATION_PLAN.md`](../../UI_MIGRATION_PLAN.md) ·
[`DATA_CAPABILITY_MATRIX.md`](../../DATA_CAPABILITY_MATRIX.md) ·
[`DESIGN_SYSTEM_SPEC.md`](../../DESIGN_SYSTEM_SPEC.md) ·
[`NAVIGATION_ARCHITECTURE.md`](../../NAVIGATION_ARCHITECTURE.md)

## Kullanım kuralı

Mockup'lar **görsel dil** referansıdır; **veri referansı değildir.** Mockup'lardaki örnek
sayılar, kişi/pozisyon adları, tarihler ve oranlar uygulamaya **hardcode edilmez**. Her
değer mevcut `data/*.json` üzerinden mevcut hesap fonksiyonlarıyla üretilir. Kaynakta
karşılığı olmayan bileşenler (aylık trendler, 1–3 yıl / 3+ yıl hazırlık kademeleri,
beceri/DYT/AC skorları) uygulanmaz — ayrıntı için `DATA_CAPABILITY_MATRIX.md`.
