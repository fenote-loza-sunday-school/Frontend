# 12:2474 — Family: Add a child (`/family/children/new`)

Source: a manual PNG export shared by the team (2027-01-01), not the MCP, so there are no exact
values. The export is phone width (390 at 2x) although `routes.ts` lists it as the desktop frame.

## Structure (top to bottom)

- **Header** (portal layout): dashed "ሎጎ" logo slot, school name "ፍኖተ ሎዛ ሰንበት ትምህርት ቤት",
  Ethiopian date "ኅዳር 26 ቀን 2019 ዓ.ም", and an "አማ | EN" segmented language switch.
- **Back link**: arrow-left + "ወደ ቤተሰብ ገጽ ተመለስ" (Back to family home), link colour, bold.
- **Registered parent card** (rounded, bordered, tinted background):
  - label "የተመዘገበ የወላጅ መለያ" (Registered parent account), small bold link colour;
  - parent name "አቶ ዳዊት ተስፋዬ", bold;
  - phone "+251 911 456 789", muted;
  - pill badge on the right: check-badge icon + "ተመዝግቧል" (Registered), success colour.
- **Form card** (white, rounded, bordered):
  - H1 serif bold "ሌላ ልጅ ጨምር" (Add another child);
  - subtitle "ክፍል የሚመደበው በልጁ ዕድሜ መሠረት ነው (KG–G5)።" (The class is assigned by the child's age);
  - "የልጅ ስም" child's name, placeholder "የልጅ የመጀመሪያ ስም";
  - "የአባት ስም (አማራጭ)" father's name, optional, prefilled with the parent's first name;
  - "የትውልድ ቀን (በኢትዮጵያ ዘመን አቆጣጠር)" date of birth as three selects: ቀን / ወር / ዓመት
    (day / Ethiopian month / Ethiopian year);
  - info box (graduation-cap icon): "ዕድሜ፡ 6 ዓመት • የተመደበበት ክፍል፡ G1 (ከ6–7 ዓመት)" (age and class);
  - "ጾታ" gender as two card-style radios ወንድ / ሴት (selected card has an action-colour border);
  - "ተጨማሪ ማስታወሻ (አማራጭ)" optional notes textarea, placeholder about health or special needs;
  - full-width primary button "ልጁን መዝግብ" (Register the child).
- **Footer**: "© 2019 ዓ.ም ፍኖተ ሎዛ ሰንበት ትምህርት ቤት" and "[አድራሻ ይገባል] • [ስልክ ቁጥር ይገባል]".

## States

Only the default state is in the export. No error, loading or success frames were shared.

## Differences from `ChildRegistrationForm` (used by `/register`)

The frame's form has fewer fields than `POST /registrations` requires. The form still asks for a
photo, student password, baptism name, Amharic and English names, secular grade, relationship,
address, confessor and service. It does not have "notes" or the Ethiopian day/month/year selects.
See issue #14 for what was agreed.
