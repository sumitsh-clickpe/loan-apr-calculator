// APR of an instalment loan: the yearly rate at which the instalments equal the money that reached the borrower.
// Monthly rate x 12, the method in Annex B of RBI's Key Facts Statement circular (RBI/2024-25/18).
export function emi(principal, yearlyRate, months) {
  const r = yearlyRate / 1200;
  return r === 0 ? principal / months : (principal * r) / (1 - (1 + r) ** -months);
}

/** APR in percent, or null when the instalments do not repay what was received. */
export function apr(received, instalment, months) {
  if (!(received > 0 && instalment > 0 && months > 0) || instalment * months < received) return null;
  let lo = 0, hi = 10; // monthly rate, up to 1,000% a month
  for (let i = 0; i < 200; i++) {
    const r = (lo + hi) / 2;
    const value = r === 0 ? instalment * months : (instalment * (1 - (1 + r) ** -months)) / r;
    if (value > received) lo = r; else hi = r;
  }
  return ((lo + hi) / 2) * 1200;
}
