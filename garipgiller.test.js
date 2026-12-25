'use strict';
// Çalıştırma: node --test
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const { createHash } = require('node:crypto');

const html = fs.readFileSync(path.join(__dirname, 'index.html'), 'utf8');
const betik = html.match(/<script>([\s\S]*)<\/script>/)[1];
const saf = betik.slice(0, betik.indexOf("const $ = id =>"));   // sayfaya dokunan bölüm dışarıda
const U = new Function(saf + '\nreturn { tohumYap, adiYaz, cinsAdi, metinYap, levhaCiz, hayvanCiz, olcekCiz, kucukCiz, AILE, kokTohum, karma, sade, genislik, puntoBul, satirla, GOVDELER, METINLER, EK };')();
const levha = ad => U.levhaCiz(ad, U.metinYap(ad)).svg;

const HECE = ['al', 'be', 'can', 'de', 'el', 'fa', 'gül', 'ha', 'ış', 'İl', 'ka', 'le', 'mer', 'nur', 'öz', 'pı', 'ra', 'sel', 'şe', 'tu', 'ü', 'ya', 'zey', 'ğan'];
const { floor } = Math;
const adlar = n => Array.from({ length: n }, (_, i) => HECE[i % 24] + HECE[floor(i / 24) % 24] + (i % 3 ? HECE[(i * 7) % 24] : ''));

test('aynı ad aynı levhayı verir; boşluk ve harf büyüklüğü fark etmez', () => {
  for (const grup of [['Deniz', 'deniz', 'DENİZ', '  Deniz  ', 'DeNiz'], ['Işık', 'ışık', 'IŞIK'], ['İnci', 'inci', 'İNCİ', 'i\u0307nci'], ['Ali Rıza', 'ALİ   RIZA'], ['Çağla', 'C\u0327ag\u0306la']]) {
    const ilk = levha(grup[0]);
    for (const ad of grup) assert.equal(levha(ad), ilk, ad);
  }
  assert.notEqual(levha('Deniz'), levha('Denis'));
  assert.notEqual(U.tohumYap('Işık'), U.tohumYap('İşik'));
});

test('ad Latinceleşir ve okunur bir ek alır', () => {
  const beklenen = {
    Deniz: 'Denizus', Çağla: 'Caglavius', Işık: 'Isikus', İpek: 'Ipekus', Ömer: 'Omerus', Tuğçe: 'Tugcevius', Şükrü: 'Sukruvius',
    Baran: 'Baranius', Yunus: 'Yunus', Enes: 'Enesius', 'Ali Rıza': 'Alirizavius', "Ayşe-Nur": 'Aysenurus', José: 'Josevius', 'Юлия': 'Anonimus'
  };
  for (const [ad, cins] of Object.entries(beklenen)) assert.equal(U.cinsAdi(ad), cins);
  for (const ad of adlar(576)) {
    assert.match(U.metinYap(ad).latince, /^[A-Z][a-z]+ [a-z]+$/);
    assert.doesNotMatch(U.cinsAdi(ad), /usus$/);
  }
});

test('ad levhaya kaçışlanarak girer, denetim karakterleri atılır', () => {
  const svg = levha('<img src=x onerror="a">&\'');
  assert.doesNotMatch(svg, /<img/i);
  assert.match(svg, /&#60;/);
  assert.doesNotMatch(svg, /&(?!#\d+;)/);
  assert.equal(levha('De\u0000n\u200Biz'), levha('Deniz'));
  assert.equal(U.tohumYap('ali\uD83D'), 'ali');
});

test('576 ad hatasız çizilir, NaN yok, bütün gövdeler dengeli çıkar', () => {
  const sayi = {};
  for (const ad of adlar(576)) {
    const L = U.levhaCiz(ad, U.metinYap(ad));
    assert.doesNotMatch(L.svg, /NaN|Infinity|undefined|null/, ad);
    assert.ok(L.hayvan.cisim[3] - L.hayvan.cisim[1] > 50, ad);
    sayi[L.hayvan.govde] = (sayi[L.hayvan.govde] || 0) + 1;
  }
  assert.equal(Object.keys(sayi).length, 9);
  for (const [g, n] of Object.entries(sayi)) assert.ok(n > 35 && n < 100, g + ': ' + n);
});

test('metin seçimleri birbirinden bağımsız dağılır', () => {
  const N = 6000, alanlar = ['yasam', 'beslenme'], cift = new Set(), sayi = {};
  for (let i = 0; i < N; i++) {
    const m = U.metinYap('ad' + i);
    cift.add(alanlar.map(a => m[a]).join('|'));
    sayi[m.yasam] = (sayi[m.yasam] || 0) + 1;
  }
  assert.ok(cift.size > 24 * 24 * .98, String(cift.size));
  for (const n of Object.values(sayi)) assert.ok(n > 170 && n < 335, String(n));
});

// Tek dış bağlantı yapanın imzası; kendiliğinden bir şey yüklemez
const IMZA = '<a href="https://github.com/wynfirdolf" target="_blank" rel="noopener">github.com/wynfirdolf</a>';
test('sayfa ağa çıkamaz ve veri saklamaz', () => {
  assert.equal(html.split(IMZA).length, 2);
  assert.match(html, /default-src 'none'/);
  assert.doesNotMatch(html.replace(IMZA, ''), /connect-src|localStorage|sessionStorage|fetch\(|XMLHttpRequest|(src|href)="https?:/);
});

// Yayından sonra bir adın hayvanı değişmemeli. Bu test kırılırsa zar sırası, liste uzunluğu
// ya da çizim değişmiştir: özetleri güncelleme, değişikliği geri al.
const DONUK = {
  'Rüzgar': 'yuvarlak e81cebee6d2ca879',
  'İpek': 'dikduran be4584e92170545d',
  'Tuğçe': 'yilansi 914f6cf07e7f4122',
  'Zeynep': 'cokbacakli 920e2e3ad48cee23',
  'Merve': 'kus b95fa9996b8e659b',
  'Mehmet': 'canli d9fff43062a3743c',
  'Elif': 'balik b086bcee15e23cde',
  'Can': 'kabuklu 8838745f1ba4d698',
  'Deniz': 'uzunboyun 9c975c16b333e232',
  'Emre': 'dikduran 9ddad0cd5858b22c',
  'Ayşe': 'yilansi b1424cd0a7f7f97d',
  'Ali Rıza': 'canli 727b1d51fcfeddd9',
  'Derya': 'yilansi 5ca1b7927f318e41',   // sarılı yılan, kahverengi kalan
  'Aytaç': 'yilansi 1d824232db6a35ac',   // sarılı yılan, rengi kayan
  'Pınar': 'kus e1c3db9dfbde75c0'
};
const ozet = ad => {
  const tohum = U.tohumYap(ad), h = U.hayvanCiz(tohum), o = U.olcekCiz(tohum, h, 540, 1000, 220);
  return h.govde + ' ' + createHash('sha256').update(JSON.stringify([h.ic, h.siluet, h.renk, h.ters, o.nesne, o.cm, U.metinYap(ad)])).digest('hex').slice(0, 16);
};
test('yayınlanan adların hayvanı ve metni değişmez', () => {
  for (const [ad, beklenen] of Object.entries(DONUK)) assert.equal(ozet(ad), beklenen, ad);
  assert.equal(new Set(Object.values(DONUK).map(o => o.split(' ')[0])).size, 9);   // her gövdeden en az bir ad
});

test('sayfadaki aile dokuz gövdeyi gösterir', () => {
  const govdeler = U.AILE.map(g => new Set(g.map(ad => U.hayvanCiz(U.kokTohum(ad)).govde)));
  assert.ok(govdeler.every(g => g.size === 1));
  assert.equal(new Set(govdeler.map(g => [...g][0])).size, 9);
  for (const ad of U.AILE.flat()) {
    assert.ok(!U.EK.s.some(s => U.metinYap(ad).yakistirma.endsWith(s)), ad);
    assert.ok(!U.EK.t[U.karma(U.sade(ad))], ad);
    assert.doesNotMatch(U.kucukCiz(ad, 'A'), /NaN|undefined/);
  }
  assert.equal(new Set(U.AILE.flat()).size, 36);
});

test('metin verisi değişmez', () => {
  assert.equal(createHash('sha256').update(JSON.stringify([U.METINLER, U.EK])).digest('hex').slice(0, 16), '61382cf8c0342eda');
});
