# PEPI OFFICIAL

PEPI'nin ana sitesi: haberler, oyunlar, müzik ve YouTube.

## Yayınlama (bir kere)

1. https://github.com/new adresinden yeni repo aç. İsim: `pepi-official`, **Public** seçili olsun.
2. **uploading an existing file** linkine bas, bu klasörün **içindekilerin hepsini** kutuya sürükle (`img` ve `font` klasörleri dahil), **Commit changes** de.
3. **Settings > Pages**: Branch `main`, klasör `/ (root)`, **Save**.
4. Bir iki dakika sonra site https://badi-m.github.io/pepi-official/ adresinde açılır.

Repoya başka isim verirsen site yine çalışır. Sadece link paylaşınca çıkan resim için dört html dosyasındaki `og:image` adresini değiştir.

## Kendiliğinden güncellenenler

- **YouTube:** Kanala yüklenen yeni video ana sayfaya, haberlere ve YouTube sayfasına kendisi gelir.
- **Yama notları:** Arena Game, PMW ve PEPI: Drive GitHub'da güncellenince haber olur. "Add files via upload" gibi hazır başlıklar gösterilmez, yüklerken ne değiştiğini yaz. Notlar yapımcının yazdığı dilde, çoğu zaman İngilizce görünür.
- **Müzik:** Ana sayfadaki kapaklar müzik sitesinin `sarkilar.js` listesinden gelir.

Yeni bilgi en geç yarım saatte görünür. Bağlantı kurulamazsa `haberler.js` içindeki liste gösterilir.

## Haber eklemek

`haberler.js` dosyasını aç, en üstteki bloğu kopyala, içini değiştir, kaydet. Resim koyacaksan `img` klasörüne at, `gorsel` satırına adını yaz. Alanların açıklaması dosyanın başında.

Yazı tipleri: Paytone One ve Alegreya Sans (SIL Open Font License).
