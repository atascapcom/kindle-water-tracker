// ---------------------------------------------------------------------------
// TEK duzenlenecek dosya / the ONLY file you need to edit.
//
// Degistirdikten sonra / after editing:  node yerel-pano.js
// Kindle'a kopyalanacak pano.html yeniden uretilir / rebuilds pano.html.
//
// En fazla 4 kisi (2x2 duzen) / up to 4 people (2x2 grid).
// figure: 'man' | 'woman' | 'boy' | 'girl'
// Miktarlar ornektir, saglik onerisi degildir / amounts are examples only.
// ---------------------------------------------------------------------------

export const PEOPLE = [
  { id: 'kisi1', role: 'BABA',  name: 'Ali',  figure: 'man',   bottleMl: 500, goalMl: 4000 },
  { id: 'kisi2', role: 'ANNE',  name: 'Ayşe', figure: 'woman', bottleMl: 250, goalMl: 2000 },
  { id: 'kisi3', role: 'ABİ',   name: 'Can',  figure: 'boy',   bottleMl: 350, goalMl: 1050 },
  { id: 'kisi4', role: 'BEBEK', name: 'Elif', figure: 'girl',  bottleMl: 350, goalMl:  700 },
];
