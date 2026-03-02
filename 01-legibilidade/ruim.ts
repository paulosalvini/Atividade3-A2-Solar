function calc(p: any[]): number {
  let t = 0;
  for (let i = 0; i < p.length; i++) {
    t += p[i].v * p[i].q;
  }
  return t;
}

const d = [
  { v: 100, q: 2 },
  { v: 50, q: 1 },
];

console.log(calc(d));