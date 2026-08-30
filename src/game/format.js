export function formatNumber(value) {
  const amount = Number(value) || 0;
  const abs = Math.abs(amount);

  if (abs < 1000) {
    return Number.isInteger(amount) ? String(amount) : amount.toFixed(1);
  }

  const units = [
    { size: 1e15, suffix: "Q" },
    { size: 1e12, suffix: "T" },
    { size: 1e9, suffix: "B" },
    { size: 1e6, suffix: "M" },
    { size: 1e3, suffix: "K" },
  ];

  const unit = units.find((entry) => abs >= entry.size);
  const scaled = amount / unit.size;
  const digits = scaled >= 100 ? 0 : scaled >= 10 ? 1 : 2;
  return `${scaled.toFixed(digits)}${unit.suffix}`;
}

export function formatRate(value) {
  const amount = Number(value) || 0;
  if (amount <= 0) {
    return "0 / sec";
  }
  return `${formatNumber(amount)} / sec`;
}
