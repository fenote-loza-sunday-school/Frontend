import { screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { renderWithProviders } from "@/tests/render";
import { useStudents } from "./queries";
import type { StudentListParams } from "./types";

function Names(params: Partial<StudentListParams>) {
  const { data } = useStudents({ page: 1, pageSize: 25, ...params });
  if (!data) return null;
  return <p>{`${data.total}: ${data.items.map((s) => s.firstName).join(", ")}`}</p>;
}

describe("useStudents filters", () => {
  it.each<[string, Partial<StudentListParams>, string]>([
    ["no filter", {}, "2: Abel, Hanna"],
    ["class", { classCode: "KG" }, "1: Hanna"],
    ["school year", { year: 2019 }, "2: Abel, Hanna"],
    ["a year without students", { year: 2018 }, "0:"],
    ["parent name", { search: "መሰረት" }, "1: Abel"],
    ["search and class together", { search: "መሰረት", classCode: "KG" }, "0:"],
    ["second page", { page: 2, pageSize: 1 }, "2: Hanna"],
  ])("%s", async (_name, params, expected) => {
    renderWithProviders(<Names {...params} />);
    expect(await screen.findByText(expected)).toBeInTheDocument();
  });
});
