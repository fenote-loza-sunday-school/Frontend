import { describe, expect, it } from "vitest";
import { screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { HttpResponse } from "msw";
import { ENDPOINTS } from "@/lib/api/endpoints";
import list from "@/tests/fixtures/student-list.json";
import { mockApi } from "@/tests/mocks/api";
import { server } from "@/tests/mocks/node";
import { renderWithProviders } from "@/tests/render";
import { FamilyHome, type FamilyHomeProps } from "./family-home";

const abel = list.items[0]!;
const renderHome = (props: Partial<FamilyHomeProps> = {}, locale: "am" | "en" = "en") =>
  renderWithProviders(
    <FamilyHome name="Meseret Kebede" year={2019} season="bega" studentId={null} {...props} />,
    { locale },
  );
const respondWith = (items: object[]) =>
  server.use(
    ...mockApi.get(ENDPOINTS.students.list, () =>
      HttpResponse.json({ items, total: items.length, page: 1, pageSize: 50 }),
    ),
  );

describe("FamilyHome for a parent", () => {
  it("greets the parent with the school year and a link to add a child", () => {
    renderHome();
    expect(screen.getByRole("heading", { level: 1, name: "Hello, Meseret Kebede" })).toBeVisible();
    expect(screen.getByText("2019 E.C. · Bega (dry) season (Meskerem–Ginbot)")).toBeVisible();
    expect(screen.getByRole("link", { name: "Add another child" })).toHaveAttribute(
      "href",
      "/family/children/new",
    );
  });

  it("shows loading, then a card for each child", async () => {
    renderHome();
    expect(screen.getByRole("status")).toHaveTextContent("Loading…");
    const cards = await screen.findAllByRole("article");
    expect(cards).toHaveLength(2);
    const card = within(cards[0]!);
    expect(card.getByRole("heading", { name: "Abel Kebede" })).toBeVisible();
    expect(card.getByText("School year: 2019 E.C.")).toBeVisible();
    expect(card.getByText("G2 (Age 8)")).toBeVisible();
    expect(card.getByText("G2-2019-0001")).toBeVisible();
    expect(card.getByRole("link", { name: "Details: Abel Kebede" })).toHaveAttribute(
      "href",
      "/students/stu-0001",
    );
    expect(card.getByRole("link", { name: "ID card: Abel Kebede" })).toHaveAttribute(
      "href",
      "/students/stu-0001/id-card",
    );
  });

  it("is in Amharic by default, with the Amharic names", async () => {
    renderHome({ name: "መሰረት ከበደ" }, "am");
    expect(screen.getByRole("heading", { level: 1, name: "ሰላም፣ መሰረት ከበደ" })).toBeVisible();
    expect(screen.getByText("2019 ዓ.ም · የበጋ ወቅት (መስከረም–ግንቦት)")).toBeVisible();
    expect(await screen.findByRole("heading", { name: "አቤል ከበደ" })).toBeVisible();
  });

  it("shows the current class, not the one in the student ID", async () => {
    respondWith([{ ...abel, currentClass: "G4" }]);
    renderHome();
    expect(await screen.findByText("G4 (Age 10)")).toBeVisible();
    expect(screen.getByText("G2-2019-0001")).toBeVisible();
  });

  it("hides what is not known yet: class, student ID and ID card", async () => {
    respondWith([{ ...abel, currentClass: undefined, studentNumber: null }]);
    renderHome();
    expect(await screen.findByText("Not assigned yet")).toBeVisible();
    expect(screen.queryByText(/\(Age/)).not.toBeInTheDocument();
    expect(screen.queryByRole("link", { name: /ID card/ })).not.toBeInTheDocument();
  });

  it("shows the status instead of the school year for a child who left", async () => {
    respondWith([{ ...abel, enrollmentStatus: "withdrawn" }]);
    renderHome();
    expect(await screen.findByText("Withdrawn")).toBeVisible();
    expect(screen.queryByText(/School year/)).not.toBeInTheDocument();
  });

  it("invites a parent without children to register one", async () => {
    respondWith([]);
    renderHome();
    expect(await screen.findByText("No children registered yet")).toBeVisible();
    expect(screen.getByRole("link", { name: "Register a child" })).toHaveAttribute(
      "href",
      "/family/children/new",
    );
  });

  it("shows an error and loads again on retry", async () => {
    server.use(
      ...mockApi.get(ENDPOINTS.students.list, () => new HttpResponse(null, { status: 500 })),
    );
    renderHome();
    expect(await screen.findByRole("alert")).toBeVisible();
    server.resetHandlers();
    await userEvent.click(screen.getByRole("button", { name: "Try again" }));
    expect(await screen.findAllByRole("article")).toHaveLength(2);
  });
});

describe("FamilyHome for a student", () => {
  it("shows only their own card and no way to add a child", async () => {
    renderHome({ name: "Abel Kebede", studentId: "stu-0001" });
    expect(await screen.findByRole("heading", { level: 3, name: "Abel Kebede" })).toBeVisible();
    expect(screen.getAllByRole("article")).toHaveLength(1);
    expect(screen.queryByRole("link", { name: /child/ })).not.toBeInTheDocument();
    expect(screen.queryByText(/Your family's information/)).not.toBeInTheDocument();
  });
});
