function isValidRoutingNumber(rn) {
  // Strip spaces/dashes, assuming its being stored on not a stricter way
  const cleaned = rn.replace(/[\s-]/g, '');

  // 1) Must be exactly 9 digits
  if (!/^\d{9}$/.test(cleaned)) return false;

  // 2) Prefix rules: first two digits in valid ranges
  //    Valid routing numbers must have first two digits in one of these ranges:
  //     - 00–12
  //     - 21–32
  //     - 61–72
  //     - or exactly 80
  //    If the prefix is outside those ranges, it returns false.
  //    This filters out numbers that are structurally impossible as ABA routing numbers.

  const prefix = parseInt(cleaned.slice(0, 2), 10);
  const validPrefix =
    (prefix >= 0 && prefix <= 12) ||
    (prefix >= 21 && prefix <= 32) ||
    (prefix >= 61 && prefix <= 72) ||
    prefix === 80;
  if (!validPrefix) return false;

  // 3) ABA checksum: (3(d1+d4+d7) + 7(d2+d5+d8) + (d3+d6+d9)) % 10 === 0
  // ABA formula groups digits in positions 1–9 (human 1‑based) as:
  //  - Positions 1,4,7 → weight 3
  //  - Positions 2,5,8 → weight 7
  //  - Positions 3,6,9 → weight 1
  // Following this rule checksum=3(d1+d4+d7)+7(d2+d5+d8)+(d3+d6+d9)

  const digits = cleaned.split('').map(d => parseInt(d, 10));
  const checksum =
    3 * (digits[0] + digits[3] + digits[6]) +
    7 * (digits[1] + digits[4] + digits[7]) +
    (digits[2] + digits[5] + digits[8]);

  // A valid routing number must satisfy checksum % 10 === 0 (sum is a multiple of 10).
  // The extra checksum !== 0 ensures it’s not all zeros.
  return checksum !== 0 && checksum % 10 === 0;
}

export { isValidRoutingNumber };
