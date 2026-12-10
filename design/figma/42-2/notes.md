# 42:2 — Admin dashboard (1024 frame; content max-width 1024)

## Shell
- Page bg `#faf8f5`. Content offset `padding-left: 260px` (sidebar width **260**).
- **Header** (`42:4`): bg white, bottom border `#e6e2dc`, padding 12/32 (13 bottom) → height ≈ 69px with a 44px control. Left: date "ኅዳር 26 ቀን 2019 ዓ.ም · የበጋ ወቅት" 12/16 `#5f5b55`. Centre: role chip bg `#faf8f5` border `#e6e2dc` pill, 12 Bold `#8a6414` "አስተዳዳሪ (Admin)". Right: language button min-h 44 radius 8 bg `#faf8f5` border `#e5dec9`, icon + "አማ / EN" 12 Bold `#1a1814`.
- **Sidebar** (`42:123`): 260w, bg white, right border `#e6e2dc`, full height, scrollable.
  - Brand row: p 16, bottom border; logo slot 40×40 radius 12 bg `#faf8f5` 2px dashed `#8a6414` @70% ("ሎጎ" placeholder); "ፍኖተ ሎዛ" 14 Bold `#22201c`; "2019 ዓ.ም · የበጋ ወቅት" 12 `#5f5b55`.
  - Nav p 12, group gap 12. Active item: bg **`#233d5b`**, white SemiBold 14/20, radius 8, min-h 44, p 12, icon 20.
  - Group label 12/16 Bold `#8a6414`, px 12 py 4. Items: Medium 14/20 `#22201c`, icon 18, gap 10, min-h 44, radius 8.
  - Groups: **ተማሪዎችና ክፍሎች** (ተማሪዎች, ዓመትና ክፍሎች, የሠራተኞች ምደባ) · **ትምህርት** (የመገኘት ሪፖርት, ፈተናና ውጤት) · **አስተዳደር** (ፋይናንስ, ንብረት, ሪፖርቶች) · **ግንኙነት** (ዝግጅቶች, መልእክቶች, የድረ ገጽ ይዘት).
  - Footer: bg `#faf8f5` top border; user name 14 Bold; role chip white pill 12 Bold `#8a6414`; sign-out button white border radius 8 min-h 44 "ውጣ".
## Main (`42:15`)
- p 32, gap 24. "Page states" demo bar: መደበኛ / በመጫን ላይ / ባዶ / ስህተት / ተሳክቷል (default / loading / empty / error / success). These are the **5 states every screen must support**.
- H1 Noto Serif Ethiopic Bold **30/36** `#22201c`; sub 14/20 `#5f5b55`.
- Stat cards ×4: bg white border `#e6e2dc` radius 12 p 21 gap 4; label 12 SemiBold `#5f5b55`; value 30/36 Bold (`#233d5b` / `#22201c` / success `#166534` / gold `#8a6414`); note 12 (`#b3261e` Bold for alert).
- Quick links: H2 Serif Bold 18/28; 3-col grid gap 16; tile h 74 bg white border radius 12 p 17; icon tile 40 radius 8 tinted bg (`#233d5b1a`, `#b3261e1a`, `#8a64141a`); title 14 Bold, sub 12 `#5f5b55`.

## Colours used
`#233d5b` staff navy · `#22201c` / `#1a1814` text · `#5f5b55` / `#6b6356` muted · `#8a6414` gold text · `#e6e2dc` / `#e5dec9` borders · `#faf8f5` bg · `#166534` success · `#b3261e` danger · `#ffffff`.

## Differences from home (114:2)
- Navy is `#233d5b` here vs `#062b55` on public pages.
- Text is warm `#22201c` here vs cool `#12233a` on public pages.
- Background is `#faf8f5` here vs `#fbf8ef` on public pages.
- Border `#e5dec9` appears next to `#e6e2dc`.
