import { describe, expect, it } from "vitest";
import { screen, waitFor, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { HttpResponse } from "msw";
import { ENDPOINTS } from "@/lib/api/endpoints";
import list from "@/tests/fixtures/student-list.json";
import { mockApi } from "@/tests/mocks/api";
import { server } from "@/tests/mocks/node";
import { renderWithProviders } from "@/tests/render";
import { StudentList } from "./student-list";

const abel = list.items[0]!;
const renderList = (locale: "am" | "en" = "en") =>
  renderWithProviders(<StudentList currentYear={2019} />, { locale });
// The cards for small screens are also in the DOM here (no CSS), so look inside the table.
// Waits by text because finding a row by its name is slow.
const findInTable = async (name: string) => {
  const cell = await within(screen.getByRole("table")).findByText(new RegExp(name));
  return cell.closest("tr")!;
};
const names = () =>
  within(screen.getByRole("table"))
    .getAllByRole("link")
    .map((link) => link.getAttribute("aria-label"));

describe("StudentList", () => {
  it("shows loading, then a row for each student", async () => {
    renderList();
    expect(screen.getByRole("status")).toHaveTextContent("Loading…");
    const row = within(await findInTable("Abel Kebede"));
    expect(row.getByText("G2-2019-0001")).toBeVisible();
    expect(row.getByText("G2 (8)")).toBeVisible();
    expect(row.getByText("መሰረት ከበደ")).toBeVisible();
    expect(row.getByRole("link", { name: "Open: Abel Kebede" })).toHaveAttribute(
      "href",
      "/admin/students/list?student=stu-0001",
    );
    expect(screen.getByRole("status")).toHaveTextContent("Students found: 2");
  });

  it("has the columns of the design, in Amharic by default", async () => {
    renderList("am");
    expect(screen.getByRole("heading", { level: 1, name: "የተማሪዎች ዝርዝር" })).toBeVisible();
    await findInTable("አቤል ከበደ");
    expect(screen.getAllByRole("columnheader").map((h) => h.textContent)).toEqual([
      "ስም",
      "መለያ ቁጥር",
      "ክፍል",
      "ዕድሜ",
      "ወላጅ",
      "ክፈት",
    ]);
  });

  it("also shows each student as a card for small screens", async () => {
    renderList();
    const cards = await screen.findAllByRole("article");
    expect(cards).toHaveLength(2);
    expect(within(cards[1]!).getByRole("heading", { name: "Hanna Girma" })).toBeVisible();
    expect(within(cards[1]!).getByText("Not added yet")).toBeVisible();
  });

  it("searches by parent name", async () => {
    renderList();
    await findInTable("Hanna");
    await userEvent.type(screen.getByRole("searchbox", { name: /Search by name/ }), "መሰረት");
    await waitFor(() => expect(names()).toEqual(["Open: Abel Kebede"]));
  });

  it("filters by class, and clears the filters when nothing matches", async () => {
    renderList();
    await findInTable("Abel");
    const classFilter = screen.getByRole("combobox", { name: "Class (KG–G5)" });
    await userEvent.selectOptions(classFilter, "KG");
    await waitFor(() => expect(names()).toEqual(["Open: Hanna Girma"]));
    await userEvent.selectOptions(classFilter, "G5");
    expect(await screen.findByText("No matching students")).toBeVisible();
    await userEvent.click(screen.getByRole("button", { name: "Clear filters" }));
    await waitFor(() => expect(names()).toHaveLength(2));
    expect(classFilter).toHaveValue("");
  });

  it("says when a school year has no students", async () => {
    renderList();
    await findInTable("Abel");
    await userEvent.selectOptions(screen.getByRole("combobox", { name: "School year" }), "2018");
    expect(await screen.findByText("No students enrolled in 2018 E.C.")).toBeVisible();
    expect(screen.queryByRole("button", { name: "Clear filters" })).not.toBeInTheDocument();
  });

  it("pages through a long list and goes back to page 1 when a filter changes", async () => {
    const pages: string[] = [];
    server.use(
      ...mockApi.get(ENDPOINTS.students.list, ({ request }) => {
        const page = Number(new URL(request.url).searchParams.get("page"));
        pages.push(String(page));
        const student = { ...abel, id: `p${page}`, firstName: `Page${page}` };
        return HttpResponse.json({ items: [student], total: 30, page, pageSize: 25 });
      }),
    );
    renderList();
    await findInTable("Page1");
    await userEvent.click(screen.getByRole("button", { name: "Next" }));
    await findInTable("Page2");
    await userEvent.selectOptions(screen.getByRole("combobox", { name: "Class (KG–G5)" }), "G2");
    await findInTable("Page1");
    expect(pages).toEqual(["1", "2", "1"]);
  });

  it("marks what is not known yet", async () => {
    server.use(
      ...mockApi.get(ENDPOINTS.students.list, () =>
        HttpResponse.json({
          items: [{ ...abel, studentNumber: null, currentClass: null, guardianName: null }],
          total: 1,
          page: 1,
          pageSize: 25,
        }),
      ),
    );
    renderList();
    const row = within(await findInTable("Abel"));
    expect(row.getByText("Not assigned yet")).toBeVisible();
    expect(row.getAllByText("Not added yet")).toHaveLength(2);
  });

  it("shows an error and loads again on retry", async () => {
    server.use(
      ...mockApi.get(ENDPOINTS.students.list, () => new HttpResponse(null, { status: 500 })),
    );
    renderList();
    expect(await screen.findByRole("alert")).toBeVisible();
    server.resetHandlers();
    await userEvent.click(screen.getByRole("button", { name: "Try again" }));
    expect(await findInTable("Abel")).toBeVisible();
  });
});
