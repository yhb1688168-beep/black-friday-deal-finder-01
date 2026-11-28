// The verdict: is this really a deal? Computed from the two prices and the
// roundup's own words — never typed in by hand, so the badge always matches
// the numbers on the card.
//
//   NEW LOW      the roundup called it a lowest-ever / record-low price
//   STRONG PRICE 50% or more off list
//   SOLID DEAL   25–49% off list
//   ROUTINE SALE under 25% off — a real cut, but an ordinary one

export function percentOff(d) {
  return Math.round((1 - d.price / d.was) * 100);
}

export function saved(d) {
  return Math.round((d.was - d.price) * 100) / 100;
}

export function verdict(d) {
  const pct = percentOff(d);
  if (d.low) return { label: "NEW LOW", cls: "v-low", rank: 0 };
  if (pct >= 50) return { label: "STRONG PRICE", cls: "v-strong", rank: 1 };
  if (pct >= 25) return { label: "SOLID DEAL", cls: "v-solid", rank: 2 };
  return { label: "ROUTINE SALE", cls: "v-routine", rank: 3 };
}

export function verdictOrder(a, b) {
  const va = verdict(a);
  const vb = verdict(b);
  if (va.rank !== vb.rank) return va.rank - vb.rank;
  return percentOff(b) - percentOff(a);
}
