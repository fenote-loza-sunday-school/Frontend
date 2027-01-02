# Figma cache (reference only — never imported by app code)

File: `Fenote-loza-new-designs` · key `6QloY7o3ZsCOmgHuQtAf9t` (Starter plan — tiny MCP quota, so fetch once and cache here).

| Folder | Node | Frame | Fetched | Contents |
|---|---|---|---|---|
| `114-2/` | `114:2` | Home — "መነሻ (Redesigned Hybrid)" 1280w | 2026-12-10 | `screenshot.png`, `assets/` (2 photos + 14 icon SVGs), `notes.md` |
| `42-2/` | `42:2` | Admin dashboard 1024w | 2026-12-10 | `screenshot.png`, `assets/` (20 icon SVGs), `notes.md` |
| `12-2474/` | `12:2474` | Family: Add a child (phone-width export) | 2027-01-01 | `screenshot.png` (manual export), `notes.md` |

Calls used in Phase 1: `create_session`, `get_variable_defs(114:2)` → `{}` (file has no variables, as expected), `get_design_context(114:2)`, `get_design_context(42:2)`.

Not fetched (to save quota): `get_interaction_context(42:2)` (the response says the frame has prototype interactions), and every other screen.

The raw React+Tailwind reference code is not stored verbatim. The values that matter (colours, type, spacing, radii, layout sizes, structure) are copied into each `notes.md`. Figma's asset URLs expire after 7 days, so the assets were downloaded here instead.

## All frames (layer tree read 2027-01-02)

One `get_metadata` call on Page 1 returned the layer tree of every frame, so each folder now has an `outline.md`: named layers, sizes, and the wording that appears in layer names. It is generated and has no colours or fonts, and many text layers have no wording. **Use it to plan; still check the screenshot before building.** The Starter plan's call limit ran out before any screenshot could be exported.

To add a missing screenshot: select the frame in Figma, Export, PNG 1x, and save it as `<node>/screenshot.png`. Several frames can be selected and exported together.

| Node | Frame | Route | Size | Outline | Screenshot |
|---|---|---|---|---|---|
| `12:2` | መነሻ - ሰንበት ትምህርት ቤት (Home) | not in `routes.ts` | 1280×2767 | [outline](12-2/outline.md) | **missing** |
| `12:291` | ስለ እኛ - ሰንበት ትምህርት ቤት (About Us) | `/about` | 1280×3436 | [outline](12-291/outline.md) | **missing** |
| `12:512` | ትምህርቶች - ሰንበት ትምህርት ቤት (Curriculum) | `/curriculum` | 1280×2293 | [outline](12-512/outline.md) | **missing** |
| `12:788` | መዝሙራት - ሰንበት ትምህርት ቤት (Hymns) | `/hymns` | 1280×2856 | [outline](12-788/outline.md) | **missing** |
| `12:1506` | ዜናና መርሐ ግብር - ሰንበት ትምህርት ቤት (News & Events) | `/news-events` | 1280×1351 | [outline](12-1506/outline.md) | **missing** |
| `12:1677` | አድራሻ - ፍኖተ ሎዛ ሰንበት ትምህርት ቤት | `/contact` | 1280×1730 | [outline](12-1677/outline.md) | **missing** |
| `12:1878` | ዜና - ፍኖተ ሎዛ ሰንበት ትምህርት ቤት | `/news` | 1280×1067 | [outline](12-1878/outline.md) | **missing** |
| `12:1984` | የዜና ዝርዝር - ፍኖተ ሎዛ ሰንበት ትምህርት ቤት | `/news/[slug]` | 1280×1184 | [outline](12-1984/outline.md) | **missing** |
| `12:2055` | የፎቶ ማዕከል - ፍኖተ ሎዛ ሰንበት ትምህርት ቤት | `/gallery` | 1280×1241 | [outline](12-2055/outline.md) | **missing** |
| `12:2164` | ግባ - ፍኖተ ሎዛ ሰንበት ትምህርት ቤት | `/login` | 390×938 | [outline](12-2164/outline.md) | **missing** |
| `12:2243` | ተመዝገብ - ፍኖተ ሎዛ ሰንበት ትምህርት ቤት | `/register` | 390×1046 | [outline](12-2243/outline.md) | **missing** |
| `12:2352` | የቤተሰብ ገጽ - ፍኖተ ሎዛ ሰንበት ትምህርት ቤት | `/family` | 1280×1025 | [outline](12-2352/outline.md) | [screenshot](12-2352/screenshot.png) |
| `12:2474` | ሌላ ልጅ ጨምር - ፍኖተ ሎዛ ሰንበት ትምህርት ቤት | `/family/children/new` | 390×1064 | [outline](12-2474/outline.md) | [screenshot](12-2474/screenshot.png) |
| `12:2587` | የተማሪ ገጽ - ፍኖተ ሎዛ ሰንበት ትምህርት ቤት | `/students/[studentId]` | 1280×1025 | [outline](12-2587/outline.md) | [screenshot](12-2587/screenshot.png) |
| `12:2731` | የይለፍ ቃል ረሱ (ቤተሰብ) - ፍኖተ ሎዛ ሰንበት ትምህርት ቤት | `/forgot-password/family` | 390×884 | [outline](12-2731/outline.md) | **missing** |
| `12:2805` | የይለፍ ቃል ረሱ (ሠራተኞች) - ፍኖተ ሎዛ ሰንበት ትምህርት ቤት | `/forgot-password/staff` | 390×884 | [outline](12-2805/outline.md) | **missing** |
| `12:2882` | Staff Sidebar (4 Role Variants) | not in `routes.ts` | 1280×946 | [outline](12-2882/outline.md) | **missing** |
| `12:3126` | የተማሪ ዝርዝር - ፍኖተ ሎዛ ሰንበት ትምህርት ቤት አስተዳደር | `/admin/students/list` | 1280×1024 | [outline](12-3126/outline.md) | **missing** |
| `12:3300` | የሠራተኞች ምደባ - ፍኖተ ሎዛ ሰንበት ትምህርት ቤት አስተዳደር | `/admin/staff-assignment` | 1280×1024 | [outline](12-3300/outline.md) | **missing** |
| `12:3574` | ሠራተኞችና ሚናዎች (ዋና አስተዳዳሪ) - ፍኖተ ሎዛ ሰንበት ትምህርት ቤት | `/super-admin/staff-roles` | 1280×1024 | [outline](12-3574/outline.md) | **missing** |
| `12:3768` | የእኔ ክፍሎች (መምህር) - ፍኖተ ሎዛ ሰንበት ትምህርት ቤት | `/teacher/classes` | 1280×1024 | [outline](12-3768/outline.md) | **missing** |
| `12:3950` | ዳሽቦርድ (መምህር) - ፍኖተ ሎዛ ሰንበት ትምህርት ቤት | `/teacher` | 1280×1024 | [outline](12-3950/outline.md) | **missing** |
| `12:4101` | ዳሽቦርድ (አስተባባሪ) - ፍኖተ ሎዛ ሰንበት ትምህርት ቤት | `/coordinator` | 1280×1024 | [outline](12-4101/outline.md) | **missing** |
| `12:4265` | ዳሽቦርድ (ዋና አስተዳዳሪ) - ፍኖተ ሎዛ ሰንበት ትምህርት ቤት | `/super-admin` | 1280×1024 | [outline](12-4265/outline.md) | **missing** |
| `12:4401` | ወርሐዊ ሪፖርት አስገባ (አስተባባሪ) - ፍኖተ ሎዛ | `/coordinator/monthly-report` | 1280×1024 | [outline](12-4401/outline.md) | **missing** |
| `12:4503` | የመምህራን ግምገማ (አስተባባሪ) - ፍኖተ ሎዛ | `/coordinator/teacher-evaluation` | 1280×1024 | [outline](12-4503/outline.md) | **missing** |
| `12:4659` | የእንቅስቃሴ መዝገብ (ዋና አስተዳዳሪ) - ፍኖተ ሎዛ | `/super-admin/activity-log` | 1280×1024 | [outline](12-4659/outline.md) | **missing** |
| `12:4776` | የድረ ገጽ ይዘት (CMS) - ፍኖተ ሎዛ ሰንበት ትምህርት ቤት | `/admin/cms` | 1280×1024 | [outline](12-4776/outline.md) | **missing** |
| `12:4892` | የተማሪ መታወቂያ ካርድ (QR) - ፍኖተ ሎዛ ሰንበት ትምህርት ቤት | `/students/[studentId]/id-card` | 1280×1024 | [outline](12-4892/outline.md) | **missing** |
| `42:2` | ዳሽቦርድ - ፍኖተ ሎዛ ሰንበት ትምህርት ቤት አስተዳደር | `/admin` | 1280×1024 | [outline](42-2/outline.md) | [screenshot](42-2/screenshot.png) |
| `42:217` | ተማሪዎች - ፍኖተ ሎዛ ሰንበት ትምህርት ቤት አስተዳደር | `/admin/students` | 1280×1024 | [outline](42-217/outline.md) | **missing** |
| `42:493` | ፈተናና ውጤት - ፍኖተ ሎዛ ሰንበት ትምህርት ቤት አስተዳደር | `/teacher/exams` | 1280×1024 | [outline](42-493/outline.md) | **missing** |
| `42:673` | መምህራንና አገልጋዮች - ፍኖተ ሎዛ ሰንበት ትምህርት ቤት አስተዳደር | `/admin/teachers` | 1280×1750 | [outline](42-673/outline.md) | **missing** |
| `42:1409` | የመገኘት መቆጣጠሪያ - ፍኖተ ሎዛ ሰንበት ትምህርት ቤት አስተዳደር | `/admin/attendance` | 1280×1024 | [outline](42-1409/outline.md) | **missing** |
| `42:1616` | የወላጆች መልእክትና ማስታወቂያ - ፍኖተ ሎዛ ሰንበት ትምህርት ቤት አስተዳደር | `/admin/messages` | 1280×1024 | [outline](42-1616/outline.md) | **missing** |
| `42:1730` | ፋይናንስና በጀት - ፍኖተ ሎዛ ሰንበት ትምህርት ቤት አስተዳደር | `/admin/finance` | 1280×1024 | [outline](42-1730/outline.md) | **missing** |
| `42:1859` | መርሐ ግብራትና በዓላት - ፍኖተ ሎዛ ሰንበት ትምህርት ቤት አስተዳደር | `/admin/schedules` | 1280×1024 | [outline](42-1859/outline.md) | **missing** |
| `42:2011` | ንብረት አስተዳደር - ፍኖተ ሎዛ ሰንበት ትምህርት ቤት አስተዳደር | `/admin/property` | 1280×1024 | [outline](42-2011/outline.md) | **missing** |
| `42:2139` | ክፍሎችና ትምህርት - ፍኖተ ሎዛ ሰንበት ትምህርት ቤት አስተዳደር | `/admin/classes` | 1280×1025 | [outline](42-2139/outline.md) | **missing** |
| `42:2381` | ሪፖርቶችና ዳታ - ፍኖተ ሎዛ ሰንበት ትምህርት ቤት አስተዳደር | `/admin/reports` | 1280×1024 | [outline](42-2381/outline.md) | **missing** |
| `42:2481` | ማስተካከያና ፈቃዶች - ፍኖተ ሎዛ ሰንበት ትምህርት ቤት አስተዳደር | `/super-admin/settings` | 1280×1024 | [outline](42-2481/outline.md) | **missing** |
| `42:2588` | የመገኘት መቆጣጠሪያ - ፍኖተ ሎዛ ሰንበት ትምህርት ቤት (Mobile) | `/m/attendance` | 390×884 | [outline](42-2588/outline.md) | **missing** |
| `42:2646` | ዳሽቦርድ - ፍኖተ ሎዛ ሰንበት ትምህርት ቤት (Mobile) | `/m/dashboard` | 390×1941 | [outline](42-2646/outline.md) | **missing** |
| `42:2950` | ተማሪዎችና መረጃ - ፍኖተ ሎዛ ሰንበት ትምህርት ቤት (Mobile) | `/m/students` | 390×1867 | [outline](42-2950/outline.md) | **missing** |
| `114:2` | መነሻ (Redesigned Hybrid) - ፍኖተ ሎዛ | `/` | 1280×1921 | [outline](114-2/outline.md) | [screenshot](114-2/screenshot.png) |
| `114:279` | መነሻ (Redesigned Hybrid Mobile) - ፍኖተ ሎዛ | `/` | 390×1172 | [outline](114-279/outline.md) | **missing** |

### Findings

- All 44 nodes in `src/config/routes.ts` exist in the file.
- Frames that are not in `routes.ts`: `12:2` (the earlier home page; `routes.ts` uses `114:2`) and `12:2882` (the staff sidebar for teacher, coordinator, admin and super admin; it is a component, not a screen).
- The file has no comments (read 2027-01-02).
- `12:2164`, `12:2243`, `12:2474`, `12:2731` and `12:2805` are 390 px wide, although `routes.ts` lists them as desktop frames. They have no desktop version.
- **Class ages disagree.** `12:1984` says KG 4–5, G1 6–7, G2 8–10, G3 11–12, G4 13–14, G5 15–18, and `12:2352`, `12:2587`, `12:3126`, `12:3768`, `12:4503` and `42:493` also show G2 as 8–10. The redesigned home (`114:2`) and `src/config/classes.ts` use KG 4–6, G1 7, G2 8, G3 9, G4 10, G5 11+. The school needs to confirm which is right.
- The "Color Palette" page (`125:2`) is compared with `src/styles/tokens.css` in [125-2/notes.md](125-2/notes.md): 19 of 29 colours match exactly, 3 blues are replaced on purpose by the brand blue `#10509b`, and 7 light colours have a close token.
