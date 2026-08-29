import { CalcService } from "./calc.service"

describe("CalcService", () => {
  it("should multiply two numbers", () => {
    const calc = new CalcService();
    const result = calc.multiply(4,6);
    expect(result).toBe(24);
  })
})