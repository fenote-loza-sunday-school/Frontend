# 12:2587: Student page (`/students/[studentId]`)

Source: a manual PNG export shared by the team (2027-01-02), 1280 wide at 2x. Sizes are in `outline.md`.

## Structure (top to bottom)

- **Header** and **footer**: the same as the family home (12:2352).
- **Profile card**: round avatar with the first letter of the name; serif H1 name; class pill
  "G2 (ከ8–10 ዓመት)"; "የተማሪ መለያ ቁጥር፡ G2-2019-0001"; on the right a pill with a calendar icon,
  "2019 ዓ.ም · የበጋ ወቅት".
- **Two cards side by side**, each a list of label and value rows with dividers:
  - "የእኔ ክፍል" (My class), graduation-cap icon, solid "G2" badge: ክፍል (class), መምህር (teacher, a
    placeholder), ዓመት እና ወቅት (year and season), የክፍል ሰዓት (class time, a placeholder);
  - "የግል መረጃ" (Personal information), person icon: ሙሉ ስም (full name), የትውልድ ቀን (date of birth),
    ዕድሜ እና ጾታ (age and gender), ወላጅ / አሳዳጊ (parent or guardian), then an info box:
    "መረጃዎን ወይም የይለፍ ቃልዎን ለማስተካከል ወላጅዎን ከቤተሰብ ገጽ እንዲቀይሩልዎት ይጠይቁ።"
- **Announcements card** "ማስታወቂያዎች", megaphone icon: two tinted cards with a date, serif title and text.

## States

The "ማስታወቂያዎች (2)" and "ባዶ ሁኔታ (Empty)" buttons switch the design preview; they are not part of the
page. Only the filled state is drawn.

## To note when building (#15)

- It is written for the student ("My class"). The parent's view is not drawn.
- It shows no exam results or attendance, and has no link to the ID card or back to the family home.
- Teacher, class time, parent and announcements have no agreed API.
