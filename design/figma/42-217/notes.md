# 42:217: Admin Students page (`/admin/students`)

Source: a manual PNG export shared by the team (2027-01-02), 1280 wide at 2x.

## Structure (top to bottom)

- **Title row**: serif H1 "የተማሪዎች ዝርዝር", a line of help text, and a navy button with a person-plus icon,
  "አዲስ ተማሪ መዝግብ" (register a new student).
- **Filter card**: search by name, ID number or parent name (wide), class "ሁሉም ክፍሎች" and school year
  "2019 ዓ.ም" (both selects).
- **Table**: ስም (name, bold), መለያ ቁጥር (ID, blue), ክፍል (class, gold pill "G2 (8–10)"), ዕድሜ (age),
  ወላጅ (parent, muted), ክፈት (an outlined "ክፈት ›" button, right-aligned).
- **States bar** (default, loading, no match, error): a design preview tool, not part of the page.

## To note when building (#17)

- There is no pagination, sorting or class transfer in the frame.
- A layer name mentions mobile cards, but they are not drawn.
- The class ages (KG 4–5, G1 6–7, G2 8–10 …) differ from the code. See the question on #3.
- Nothing in the app lets an admin register a student yet, so the button has no destination.
