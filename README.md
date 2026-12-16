# PoE2 Rehber

Path of Exile 2 (1.0) için Türkçe, etkileşimli rehber. Oyundaki Türkçe adları kullanır.

- 9 sınıf/yükseliş için aşama aşama minyon build'leri
- Oyundaki simgeli, Türkçe açıklamalı pasif ağaç ve ilerleme takibi
- Tıklanabilir 6 perdelik kampanya haritası ve kalıcı ödül listesi
- Endgame atlas yolu, Waystone kademeleri ve harita mekanikleri

İlerleme yalnızca tarayıcında (localStorage) saklanır. Hesap, çerez ya da takip yok.

## Yayınlama (GitHub Pages)

1. Bu klasörün içeriğini yeni bir GitHub deposuna yükle (`index.html` deponun kökünde olmalı).
2. Depoda **Settings → Pages → Build and deployment → Source: Deploy from a branch** seç, dal olarak `main`, klasör olarak `/ (root)`.
3. Birkaç dakika sonra site `https://KULLANICI.github.io/DEPO/` adresinde açılır.

`.nojekyll` dosyası GitHub'ın dosyaları işlemeden olduğu gibi sunmasını sağlar; silme.

## Bağış ve hata bildirimi

Sayfanın altındaki "Bu rehbere destek ol" kartı `data/site.json` dosyasından gelir. Alan boşsa o düğme görünmez:

```json
{
  "repo": "kullanici/depo",
  "github_sponsors": "kullanici",
  "kreosus": "kullanici",
  "patreon": ""
}
```

- `repo` doluysa "Hata bildir" linki depoda hazır bir hata kaydı açar.
- Deponun üstündeki "Sponsor" düğmesi için `.github/FUNDING.yml` dosyasını düzenle.
- GitHub Sponsors için önce https://github.com/sponsors adresinden başvurman gerekir.

Bağış gönüllüdür; hiçbir içerik bağışa bağlanmamalı.

## Güncelleme (tools klasörü)

Sayfa `tools/` içindeki dosyalardan üretilir. Node.js 18+ gerekir.

| Dosya | İçerik |
|---|---|
| `template.html` | Sayfa iskeleti, stiller, build verisi (`const B={...}`) |
| `head.js`, `tail.js` | Sayfanın çalışan kodu |
| `campaign.js` | Kampanya bölgeleri, bosslar, görevler, ödüller |
| `atlas.js` | Endgame atlas, Waystone kademeleri, mekanikler |
| `extraX.js`, `extraB.js` | Yeni sınıfların build ve "son hal" verisi (template'e zaten eklendi) |
| `builds.json` | Her build'in ağaçta hedeflediği önemli düğümler |
| `trpages/*.json` | İngilizce → Türkçe oyun adları (PoE2DB'den) |
| `treedata/` | Hazır ağaç verisi ve simgeleri |

Değişiklikten sonra sayfayı yeniden üretmek için:

```
cd tools
node assemble2.js ..
```

Yerelde denemek için: `node serve.js ..` ve tarayıcıda http://127.0.0.1:8765

Ağacı yeni bir yamadan baştan üretmek için PoE2DB'nin ağaç verisini (`data_us.json` ve `data_tr.json`) `tools/treedata/tree_us.json` ve `tree_tr.json` olarak indirip `node tree2.js builds.json treedata/compact2.json` çalıştır. Simgeler `treedata/treeicons.json` içinde tek dosyada durur.

## Kaynaklar ve hukuki not

Bu site hayranlar tarafından hazırlanmış, resmi olmayan bir rehberdir; Grinding Gear Games ile bağlantısı yoktur. Path of Exile ve ilgili adlar, görseller Grinding Gear Games'in mülküdür. Oyun simgeleri ve veriler [PoE2DB](https://poe2db.tw/tr/) üzerinden alınmıştır. Build ve endgame bilgileri Maxroll, Mobalytics, Output Lag, ConquestCapped, 9SKY ve allthings.how rehberlerinden derlenmiştir; kaynak listesi sayfanın en altındadır.
