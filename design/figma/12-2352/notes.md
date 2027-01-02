# 12:2352: Family home (`/family`)

Source: a manual PNG export shared by the team (2027-01-02), 1280 wide at 2x. Sizes are in `outline.md`.

## Structure (top to bottom)

- **Header** (portal layout): logo slot, school name, Ethiopian date "ኅዳር 26 ቀን 2019 ዓ.ም",
  "አማ | EN" language switch, and a sign-out button "ውጣ" with an icon.
- **Greeting card** (white, bordered, rounded):
  - pill with a calendar icon: "2019 ዓ.ም · የበጋ ወቅት (መስከረም–ግንቦት)" (school year and season);
  - serif H1 "ሰላም፣ አቶ ዳዊት ተስፋዬ" (greeting with the parent's name);
  - muted text "የተመዘገቡ ልጆችዎን መረጃ፣ የተማሪ መለያ ቁጥር እና የክፍል ሁኔታ እዚህ ይከታተሉ።";
  - primary button on the right, add-person icon: "ሌላ ልጅ ጨምር" (Add another child).
- **Success banner** (green tint, check icon): "የቤተሰብዎ መረጃ በትክክል ተዘምኗል። ሁሉም የተመዘገቡ ልጆች ከዚህ በታች ይታያሉ።"
- **Child cards**, two columns. Each has:
  - serif H2 child's name, and "የትምህርት ዘመን፡ 2019 ዓ.ም" (school year) below it;
  - class pill on the right, for example "G2 (ከ8–10 ዓመት)";
  - tinted row "የተማሪ መለያ ቁጥር" (student ID number) with the ID, for example "G2-2019-0001";
  - two equal buttons: "ዝርዝር" (Details, outline, eye icon) and "መታወቂያ ካርድ" (ID card, primary).
- **Footer**: copyright, address and phone placeholders, and links "የግላዊነት ፖሊሲ" (Privacy policy)
  and "የአገልግሎት ውሎች" (Terms of service).

## States

The "የገጽ ሁኔታ (States)" bar is a design preview tool, not part of the page. It names four states:
Success, Loading, Empty and Error. Only Success is drawn.

## To note when building (#13)

- The frame shows no results, attendance or payments, although the issue says the home page design
  promises them here.
- It shows the parent's view only. The student's view is not drawn (students can also open `/family`).
- There is no phone-width version.
- The class ages (G2 8–10, KG 4–5) differ from `src/config/classes.ts`. See the findings in
  `../README.md`.
- The blue `#0D4D97` is the brand blue `#10509b` in the code.
