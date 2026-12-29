// ---------------------------------------------------------------------------
// The only file you need to edit. Afterwards run:  node build.js
// ---------------------------------------------------------------------------

// Up to 4 people (2x2 grid).
// id:     any unique key, used to store the counter
// figure: 'man' | 'woman' | 'boy' | 'girl'
// Amounts are examples, not health advice.
export const PEOPLE = [
  { id: 'p1', role: 'DAD',     name: 'Sam',  figure: 'man',   bottleMl: 500, goalMl: 4000 },
  { id: 'p2', role: 'MOM',     name: 'Anna', figure: 'woman', bottleMl: 250, goalMl: 2000 },
  { id: 'p3', role: 'BROTHER', name: 'Leo',  figure: 'boy',   bottleMl: 350, goalMl: 1050 },
  { id: 'p4', role: 'BABY',    name: 'Mia',  figure: 'girl',  bottleMl: 350, goalMl:  700 },
];

// Words on the panel. Turkish example:
//   { lang: 'tr', title: 'Su Panosu', bottle: 'şişe', bottles: 'şişe', decimal: ',' }
export const TEXT = { lang: 'en', title: 'Water Tracker', bottle: 'bottle', bottles: 'bottles', decimal: '.' };
