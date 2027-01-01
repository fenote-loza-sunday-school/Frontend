import { beforeEach, describe, expect, it, vi } from "vitest";
import { fireEvent, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { ethiopianMonthName, ethiopianToIsoDate } from "@/lib/date/ethiopian";
import { renderWithProviders } from "@/tests/render";
import registration from "@/tests/fixtures/registration-result.json";
import { ChildRegistrationForm } from "./child-registration-form";

const { registerStudent } = vi.hoisted(() => ({ registerStudent: vi.fn() }));
vi.mock("../api", () => ({ registerStudent }));

const PNG = [0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a, 0, 0, 0, 0, 0, 0, 0, 0];
const photo = (name: string) => new File([new Uint8Array(PNG)], name, { type: "image/png" });

function renderForm() {
  renderWithProviders(<ChildRegistrationForm parentName="Dawit Tesfaye" />, { locale: "en" });
}

const group = (name: RegExp) => within(screen.getByRole("group", { name }));

/** Sets a text field in one step (typing every character is slow across this many fields). */
const fill = (label: RegExp, value: string) =>
  fireEvent.change(screen.getByLabelText(label), { target: { value } });

async function fillRequired() {
  const user = userEvent.setup();
  fill(/Full name \(Amharic\)/, "አበበ ከበደ");
  fill(/Baptism name/, "ገብረ ማርያም");
  await user.click(group(/^Gender/).getByLabelText("Female"));
  fill(/choose it from the calendar/, "2019-09-12");
  await user.selectOptions(screen.getByLabelText(/Grade at regular school/), "1ኛ ክፍል");
  fill(/Contact phone/, "+251911456789");
  fill(/Home address/, "Addis Ababa, Bole");
  fill(/Confession father's name/, "አባ ገብረ ሥላሴ");
  await user.click(group(/transport service/).getByLabelText("Yes"));
  fill(/Child's password/, "secret-pass");
  return user;
}

describe("ChildRegistrationForm", () => {
  beforeEach(() => registerStudent.mockReset());

  it("fills the calendar from an Ethiopian day, month and year, and shows the age", async () => {
    renderForm();
    const user = userEvent.setup();
    await user.selectOptions(screen.getByLabelText("Day"), "1");
    await user.selectOptions(screen.getByLabelText("Month"), ethiopianMonthName(1, "en"));
    await user.selectOptions(screen.getByLabelText("Year"), "2012");
    expect(screen.getByLabelText(/choose it from the calendar/)).toHaveValue(
      ethiopianToIsoDate({ year: 2012, month: 1, day: 1 }),
    );
    expect(screen.getByText(/^Age: \d+ years • Expected class:/)).toBeInTheDocument();
  });

  it("fills the Ethiopian day, month and year from the calendar", () => {
    renderForm();
    fireEvent.change(screen.getByLabelText(/choose it from the calendar/), {
      target: { value: "2019-09-12" },
    });
    expect(screen.getByLabelText("Day")).toHaveValue("1");
    expect(screen.getByLabelText("Month")).toHaveValue("1");
    expect(screen.getByLabelText("Year")).toHaveValue("2012");
  });

  it("asks the follow-up questions only after a yes", async () => {
    renderForm();
    const user = userEvent.setup();
    expect(screen.queryByLabelText("Please describe it")).not.toBeInTheDocument();
    await user.click(group(/health condition/).getByLabelText("Yes"));
    expect(screen.getByLabelText("Please describe it")).toBeInTheDocument();

    expect(screen.queryByLabelText("Which Sunday school?")).not.toBeInTheDocument();
    await user.click(group(/another Sunday school/).getByLabelText("Yes"));
    expect(screen.getByLabelText("Which Sunday school?")).toBeInTheDocument();
    expect(screen.getByRole("group", { name: /certificate/ })).toBeInTheDocument();
  });

  it("requires the child's and the parent's photo", async () => {
    renderForm();
    const user = await fillRequired();
    await user.click(screen.getByRole("button", { name: "Submit registration" }));
    expect(await screen.findAllByText("Add a photo.")).toHaveLength(2);
    expect(registerStudent).not.toHaveBeenCalled();
  });

  it("sends the school's fields, both photos, and no unanswered optional fields", async () => {
    registerStudent.mockResolvedValue(registration);
    renderForm();
    const user = await fillRequired();
    await user.upload(screen.getByLabelText(/Child's photo/), photo("child.png"));
    await user.upload(screen.getByLabelText(/Parent or guardian photo/), photo("parent.png"));
    await user.click(screen.getByRole("button", { name: "Submit registration" }));

    expect(await screen.findByText("Registration complete")).toBeInTheDocument();
    const body = registerStudent.mock.calls[0]?.[0] as FormData;
    expect(body.get("dob")).toBe("2019-09-12");
    expect(body.get("confessorName")).toBe("አባ ገብረ ሥላሴ");
    expect(body.get("needsTransport")).toBe("yes");
    expect(body.get("parentName")).toBe("Dawit Tesfaye");
    expect(body.get("photo")).toBeInstanceOf(File);
    expect(body.get("parentPhoto")).toBeInstanceOf(File);
    for (const key of ["englishName", "healthDetails", "otherSchoolName", "relationship"])
      expect(body.has(key), key).toBe(false);
  });
});
