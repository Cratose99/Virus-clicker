import { formatNumber, formatRate } from "./format";

describe("formatNumber", () => {
  it("keeps small integers readable", () => {
    expect(formatNumber(0)).toBe("0");
    expect(formatNumber(42)).toBe("42");
  });

  it("uses compact suffixes", () => {
    expect(formatNumber(1500)).toBe("1.50K");
    expect(formatNumber(1200000)).toBe("1.20M");
    expect(formatNumber(3400000000)).toBe("3.40B");
  });
});

describe("formatRate", () => {
  it("describes idle spread", () => {
    expect(formatRate(0)).toBe("0 / sec");
    expect(formatRate(12.5)).toBe("12.5 / sec");
  });
});
