export function applyDiscount(amount, percent) {
  return Math.round(amount * (1 - percent / 100));
}
