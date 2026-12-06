const USD_TO_RWF = 1300;

export function toRwf(usdPrice) {
  return Math.round(Number(usdPrice) * USD_TO_RWF);
}

export function formatRwf(amount) {
  return `${new Intl.NumberFormat("en-RW", {
    maximumFractionDigits: 0,
  }).format(Math.round(amount))} RWF`;
}