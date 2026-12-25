# Garipgiller

Adını yaz, adından doğan hayvanı gör: **https://garip.wynfirdolf.com/**

Garipgiller, yazdığın addan hayali bir hayvan çıkarır ve onu eski bir doğa kitabının levhası gibi çizer. "İndir" düğmesi levhayı PNG olarak kaydeder. Sayfa her açılışta aileden rastgele birkaç üyeyle karşılar, tıklayınca levhaları açılır.

![Garipgiller sonuç ekranı: Rüzgar adından doğan hayvanın çizimi, Latince adı ve özellikleriyle levhası, yanında aileden dokuz küçük hayvan](ekran-goruntusu.png)

## Örnek

"Rüzgar" yazınca şu tür çıkar:

> ***Ruzgarus fincantasirus***
>
> Selamlı dolapaçan
>
> **Beslenme:** Menemen ve soğanı hakkındaki tartışmalar

Levhada yaşam alanı, davranışı ve boyu da yazar.

## Nasıl açılır?

Yukarıdaki bağlantıdan aç. İnternetsiz kullanmak için repoyu indir, `index.html` dosyasına çift tıkla. Kurulum gerekmez.

Şimdiye kadar yalnızca Chrome'da denendi. Safari, Firefox ve gerçek telefonda denenmedi.

## Nasıl çalışır?

Ad 32 bitlik bir sayıya çevrilir; bütün seçimler bu sayıdan türeyen zarlarla yapılır. 9 gövdeden biri, 8 renk takımından biri, 1 ile 5 arasında göz, sonra kafa, kuyruk, desen ve yazılar seçilir. Çizim o anda kodla yapılır, hazır resim ya da yapay zekâ yoktur.

Aynı ad hep aynı hayvanı verir. Büyük-küçük harf Türkçe kurala göre eşleşir: YİĞİT ile yiğit aynıdır, ama DAVID "davıd" diye okunur.

## Gizlilik

Yazdığın ad cihazından çıkmaz ve kaydedilmez. İndirdiğin levhanın üstünde ve dosya adında adın yazar, paylaşırken aklında olsun.

## Sınırlar

- Adaşlar aynı hayvanı alır. Bütün Denizler tek türdür.
- En fazla yaklaşık 4,3 milyar farklı hayvan çıkabilir, ama çoğu birbirinin küçük farklı hâlidir.
- Adda en az bir harf olmalı, uzunluğu 24 karakteri geçemez.

## Testler

Node.js yalnızca testler için gerekir. Proje klasöründe:

```
node --test
```

## Katkı

Çizim kodundaki seçimlerin sırasını değiştirirsen eski adların hayvanı da değişir; bunu bilerek yap.

## Yapan

[github.com/wynfirdolf](https://github.com/wynfirdolf)

## Lisans

[MIT](LICENSE)
