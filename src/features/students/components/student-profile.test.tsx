import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { HttpResponse } from "msw";
import { ENDPOINTS } from "@/lib/api/endpoints";
import list from "@/tests/fixtures/student-list.json";
import { mockApi } from "@/tests/mocks/api";
import { server } from "@/tests/mocks/node";
import { renderWithProviders } from "@/tests/render";
import { StudentProfile, type StudentProfileProps } from "./student-profile";

const abel = list.items[0]!;
const DETAIL = `${ENDPOINTS.students.list}/:id`;
const ANNOUNCEMENTS = `${DETAIL}/announcements`;
const renderPage = (props: Partial<StudentProfileProps> = {}, locale: "am" | "en" = "en") =>
  renderWithProviders(
    <StudentProfile studentId="stu-0001" year={2019} season="bega" isOwnPage {...props} />,
    { locale },
  );

describe("StudentProfile", () => {
  // The age on the page depends on today's date. Only Date is faked, so requests still run.
  beforeEach(() => void vi.useFakeTimers({ toFake: ["Date"], now: new Date("2027-01-02T09:00Z") }));
  afterEach(() => void vi.useRealTimers());

  it("shows loading, then the student's details", async () => {
    renderPage();
    expect(screen.getByRole("status")).toHaveTextContent("Loading…");
    expect(await screen.findByRole("heading", { level: 1, name: "Abel Kebede" })).toBeVisible();
    expect(screen.getByText("G2-2019-0001")).toBeVisible();

    const schoolClass = within(screen.getByRole("region", { name: "My class" }));
    expect(schoolClass.getByText("G2 (Age 8)")).toBeVisible();
    expect(schoolClass.getByText("ሳሙኤል ታደሰ")).toBeVisible();
    expect(schoolClass.getByText("2019 E.C. · Bega (dry) season")).toBeVisible();

    const personal = within(screen.getByRole("region", { name: "Personal information" }));
    expect(personal.getByText("Megabit 5, 2010 E.C.")).toBeVisible();
    expect(personal.getByText("8 years • Male")).toBeVisible();
    expect(personal.getByText("መሰረት ከበደ")).toBeVisible();
  });

  it("tells a student how to correct their details, without a link to the family home", async () => {
    renderPage();
    expect(await screen.findByText(/ask your parent to change them/)).toBeVisible();
    expect(screen.queryByRole("link", { name: "Back to family home" })).not.toBeInTheDocument();
  });

  it("uses neutral headings and a back link for a parent", async () => {
    renderPage({ isOwnPage: false });
    expect(screen.getByRole("link", { name: "Back to family home" })).toHaveAttribute(
      "href",
      "/family",
    );
    expect(await screen.findByRole("region", { name: "Class" })).toBeVisible();
    expect(screen.queryByText(/ask your parent/)).not.toBeInTheDocument();
  });

  it("is in Amharic by default, with the Amharic name", async () => {
    renderPage({}, "am");
    expect(await screen.findByRole("heading", { level: 1, name: "አቤል ከበደ" })).toBeVisible();
    expect(screen.getByRole("region", { name: "የእኔ ክፍል" })).toBeVisible();
    expect(screen.getByText("መጋቢት 5, 2010 ዓ.ም")).toBeVisible();
  });

  it("says what is not added yet", async () => {
    server.use(
      ...mockApi.get(DETAIL, () =>
        HttpResponse.json({
          ...abel,
          studentNumber: null,
          gender: null,
          currentClass: undefined,
          teacherName: undefined,
          classTime: null,
          guardianName: undefined,
        }),
      ),
    );
    renderPage();
    expect(await screen.findByText("Not assigned yet")).toBeVisible();
    expect(screen.getAllByText("Not added yet")).toHaveLength(4);
    expect(screen.getByText("8 years")).toBeVisible();
  });

  it("lists announcements with Ethiopian dates", async () => {
    renderPage();
    expect(await screen.findByRole("heading", { name: "የG2 ክፍል የመዝሙር ልምምድ" })).toBeVisible();
    expect(screen.getByText("Hidar 24, 2019 E.C.")).toBeVisible();
  });

  it("says when there are no announcements", async () => {
    renderPage({ studentId: "stu-0002" });
    expect(await screen.findByText("No announcements yet")).toBeVisible();
  });

  it("keeps the details when announcements fail, and retries them", async () => {
    server.use(...mockApi.get(ANNOUNCEMENTS, () => new HttpResponse(null, { status: 500 })));
    renderPage();
    expect(await screen.findByRole("alert")).toBeVisible();
    expect(screen.getByRole("heading", { level: 1, name: "Abel Kebede" })).toBeVisible();
    server.resetHandlers();
    await userEvent.click(screen.getByRole("button", { name: "Try again" }));
    expect(await screen.findByRole("heading", { name: "የG2 ክፍል የመዝሙር ልምምድ" })).toBeVisible();
  });

  it("shows an error for a student that cannot be found", async () => {
    renderPage({ studentId: "nope" });
    expect(await screen.findByRole("alert")).toBeVisible();
    expect(screen.queryByRole("heading", { level: 1 })).not.toBeInTheDocument();
  });
});
