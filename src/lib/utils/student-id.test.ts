import { describe, expect, it } from "vitest";
import { formatStudentId, isValidStudentId, parseStudentId } from "./student-id";
import { classForAge } from "@/config/classes";
import { isValidPhoneNumber, normalizePhoneNumber } from "./phone";

describe("student ID", () => {
  it("accepts CLASS-YEAR-SEQ", () => {
    expect(isValidStudentId("G2-2019-0001")).toBe(true);
    expect(isValidStudentId(" kg-2019-12345 ")).toBe(true);
  });
  it.each(["G6-2019-0001", "G2-19-0001", "G2-2019-001", "X-2019-0001", "G2_2019_0001"])(
    "rejects %s",
    (id) => {
      expect(isValidStudentId(id)).toBe(false);
    },
  );
  it("parses and formats", () => {
    expect(parseStudentId("g3-2018-0042")).toEqual({ classCode: "G3", year: 2018, sequence: 42 });
    expect(formatStudentId({ classCode: "KG", year: 2019, sequence: 7 })).toBe("KG-2019-0007");
    expect(parseStudentId("nope")).toBeNull();
  });
});

describe("classes", () => {
  it.each([
    [4, "KG"],
    [6, "KG"],
    [7, "G1"],
    [10, "G4"],
    [11, "G5"],
    [15, "G5"],
  ])("age %i → %s", (age, code) => {
    expect(classForAge(age)?.code).toBe(code);
  });
  it("has no class under 4", () => expect(classForAge(3)).toBeNull());
});

describe("phone", () => {
  it.each([
    ["0905097955", "+251905097955"],
    ["905097955", "+251905097955"],
    ["+251 977 308 676", "+251977308676"],
    ["00251977308676", "+251977308676"],
  ])("%s → %s", (input, expected) => {
    const normalized = normalizePhoneNumber(input);
    expect(normalized).toBe(expected);
    expect(isValidPhoneNumber(normalized)).toBe(true);
  });
});
