import { describe, expect, it } from "vitest";
import { minutesToTimeString, timeStringToMinutes } from "../lib/time.js";

describe("time helpers", () => {
  it("converts time string to minutes", () => {
    expect(timeStringToMinutes("09:30")).toBe(570);
  });

  it("converts minutes to time string", () => {
    expect(minutesToTimeString(570)).toBe("09:30");
  });
});