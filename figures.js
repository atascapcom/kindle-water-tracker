// ---------------------------------------------------------------------------
// 4 insan silueti — SEKILLERIN TEK KAYNAGI.
//
// Bu path'ler yerel-pano.js tarafindan okunup pano.html'e gomulur; cizim
// mantigi (su seviyesi, cizgi kalinligi) orada tarayici JS'i olarak yasar.
// Hepsi 200x420 kutuda, tek kapali path olarak cizilir.
//
// Tek path olmasi onemli: suyu siluetin icine kirpip (clipPath) uzerine ayni
// path'i tekrar cizerek dis hatti koruyoruz. Cok parcali bir sekil olsaydi
// govde/kol birlesimlerinde ic cizgiler gorunurdu.
//
// Yetiskinler daha uzun, cocuklarin kafasi govdeye gore daha buyuk — hepsi
// ayni kutuda ama farkli yukseklikte basliyor, boylece boy farki okunuyor.
// ---------------------------------------------------------------------------

// Erkek — pantolon, genis omuz. Bas: merkez(100,44) r30, ayak 400.
const MAN = 'M 88,71.5 L 88,86 C 70,88 52,98 46,116 L 33,218 C 31,232 49,234 51,220 '
  + 'L 67,136 C 65,174 63,204 63,236 L 61,262 L 57,386 C 56,400 85,400 85,386 '
  + 'L 96,266 L 104,266 L 115,386 C 115,400 144,400 143,386 L 139,262 L 137,236 '
  + 'C 137,204 135,174 133,136 L 149,220 C 151,234 169,232 167,218 L 154,116 '
  + 'C 148,98 130,88 112,86 L 112,71.5 A 30,30 0 1,0 88,71.5 Z';

// Kadin — etek, dar omuz. Bas: merkez(100,40) r28, ayak 400.
const WOMAN = 'M 88,65.3 L 88,82 C 70,84 56,94 50,112 L 38,212 C 36,226 54,228 56,214 '
  + 'L 70,132 C 68,168 67,185 66,200 L 38,292 L 72,292 L 70,386 '
  + 'C 69,399 92,399 91,386 L 92,292 L 108,292 L 109,386 C 108,399 131,399 130,386 '
  + 'L 128,292 L 162,292 L 134,200 C 133,185 132,168 130,132 L 144,214 '
  + 'C 146,228 164,226 162,212 L 150,112 C 144,94 130,84 112,82 L 112,65.3 '
  + 'A 28,28 0 1,0 88,65.3 Z';

// Erkek cocuk — pantolon, buyuk kafa, kisa boy. Bas: merkez(100,80) r32, ayak 400.
const BOY = 'M 86,108.8 L 86,122 C 70,124 58,132 52,148 L 42,238 C 40,251 58,253 59,240 '
  + 'L 70,164 C 69,196 68,224 68,250 L 66,268 L 62,388 C 61,400 86,400 85,388 '
  + 'L 94,272 L 106,272 L 115,388 C 114,400 139,400 138,388 L 134,268 L 132,250 '
  + 'C 132,224 131,196 130,164 L 141,240 C 142,253 160,251 158,238 L 148,148 '
  + 'C 142,132 130,124 114,122 L 114,108.8 A 32,32 0 1,0 86,108.8 Z';

// Kiz cocuk — etek, buyuk kafa, en kisa boy. Bas: merkez(100,96) r30, ayak 400.
const GIRL = 'M 86,122.5 L 86,136 C 72,138 61,146 56,160 L 46,240 C 44,252 60,254 61,242 '
  + 'L 72,176 C 71,200 70,212 70,222 L 46,300 L 76,300 L 74,388 '
  + 'C 73,400 94,400 93,388 L 94,300 L 106,300 L 107,388 C 106,400 127,400 126,388 '
  + 'L 124,300 L 154,300 L 130,222 C 130,212 129,200 128,176 L 139,242 '
  + 'C 140,254 156,252 154,240 L 144,160 C 139,146 128,138 114,136 L 114,122.5 '
  + 'A 30,30 0 1,0 86,122.5 Z';

// topY: siluetin en ust noktasi (bas tepesi), botY: ayak taban.
// Su bu iki deger arasinda yukselir — bos alan sayilmaz.
export const FIGURES = {
  man:   { path: MAN,   topY: 14, botY: 400 },
  woman: { path: WOMAN, topY: 12, botY: 400 },
  boy:   { path: BOY,   topY: 48, botY: 400 },
  girl:  { path: GIRL,  topY: 66, botY: 400 },
};
