# 114:2 — Home (desktop, 1280 max-width container, 24px side padding)

## Structure
1. **Header** (`114:4`) — bg `#062b55`, bottom border 2px `#d6a83a` @50%, shadow `0 4px 6px -1px #0000001a, 0 2px 4px -2px #0000001a`, padding 12/24.
   - Logo slot 44×44, radius 12, bg `#0b4c87`, 2px dashed `#d6a83a` @80%, text "ሎጎ" → **placeholder; no logo in Figma**.
   - School name "ፍኖተ ሎዛ ሰንበት ትምህርት ቤት": Noto Serif Ethiopic SemiBold 18/22.5 white. Sub "2019 ዓ.ም · የትምህርት ዘመን": Noto Sans Ethiopic Medium 12/15 `#d6a83a`.
   - Nav pills (min-h 44, px 16, radius full, 14/23.1): active bg `#d6a83a` text `#12233a` Bold; inactive white Medium. Items: **መነሻ · ገጾች · መመሪያ · ክፍሎች · አድራሻ** (differs from the brief's nav list).
   - Language switch: track bg `#0b4c87`, 1px white @20%, p 5, radius full; active "አማ" bg `#d6a83a` text `#12233a` 12px Bold, min-h 36; "EN" white SemiBold.
   - "ግባ": outline 1px white @30%, pill. "ተመዝገብ": bg `#d6a83a` text `#12233a` Bold, pill.
   - EOTC crest button 40×40 bg `#0b4c87` border `#d6a83a` @50%; icon `assets/871e9c9339cfda1e.svg` (generic building/church icon, fill `#D6A83A`, not the logo).
2. **Hero** (`114:40`) — `linear-gradient(134.74deg, #062b55 0%, #0b4c87 100%)` + radial gold glow `rgba(214,168,58,.16)`; bottom border 4px `#d6a83a`; 12-col grid, gap 32, py 48.
   - Date chip: bg white @10%, border `#d6a83a` @40%, pill, 12/19.2 white: "ሰኞ · ኀዳር 28 ቀን 2019 ዓ.ም · የምዝገባ ወቅት".
   - H1: Noto Serif Ethiopic Bold **40/56** white.
   - Lead: Noto Sans Ethiopic Regular 16/26.4 `#e2e8f0`.
   - Primary CTA: bg `#d6a83a`, text `#12233a` Bold 16, min-h 48, px 24, radius 12, shadow `0 10px 15px -3px #0000001a, 0 4px 6px -4px #0000001a`.
   - Secondary CTA: bg white @10%, border white @30%, text white SemiBold 16, radius 12.
   - Photo card: border 2px `#d6a83a` @50%, radius 16, shadow `0 25px 50px -12px #00000040`, h 340, photo `assets/ff6ae2a7b4e66440.png`; overlay gradient `#062b55` f0→8c→26; verse box bg `#062b55` @90%, border `#d6a83a` @40%, radius 12; calendar tile header bg `#b3261e`.
3. **Portal hub** (`114:80`) — eyebrow 12/19.2 Medium `#8a6414` tracking .3px; H2 Noto Serif Ethiopic Bold **30/42** `#062b55`.
   - 4 cards: bg white, border 1px `#e6e2dc` (featured: 2px `#d6a83a`), radius 16, p 25–26, drop-shadow `0 1px 1px #0000000d`, gap 20.
   - Card icon tile 48×48 radius 12 (featured bg `#062b55`; others bg `#fbf8ef` + border `#d6a83a` @40%).
   - Card H3 Noto Serif Ethiopic SemiBold 18/27 `#062b55`; body 14/23.1 `#5f5b55`.
   - Card buttons min-h 44 radius 12: featured bg `#062b55` white Bold; others bg `#fbf8ef` border `#e6e2dc` text `#062b55`.
4. **5-step guide** (`114:147`) — section bg white, border-y `#e6e2dc`; tabs min-h 48 radius 12 (active bg `#062b55` white; idle bg `#fbf8ef` border `#e6e2dc` text `#062b55`); panel bg `#fbf8ef` border `#e6e2dc` radius 16 p 33; panel H3 Serif SemiBold 24/34.8; subtitle SemiBold 14 `#8a6414`; checklist rows bg white border `#e6e2dc` radius 12 text `#12233a`; church photo `assets/aefaf0d2781c3d9f.png`; help lines **0905097955 · 0977308676**.
5. **Classes** (`114:219`) — 6 cards bg white border `#e6e2dc` radius 12 p 17, gap 16; badge bg `#062b55` white 12 Bold pill; title Serif Bold 16/26.4 `#062b55`; age 12 Medium `#5f5b55`. KG 4–6, G1 7, G2 8, G3 9, G4 10, G5 11+.
6. **Footer** (`114:273`) — bg `#062b55`, top border 2px `#d6a83a` @50%, pt 26 pb 24; left 14 `#e2e8f0`; right phones 14 SemiBold `#d6a83a`.

Page background: `#fbf8ef`.

## Colours used
`#062b55` navy · `#0b4c87` royal blue · `#d6a83a` gold · `#8a6414` dark gold (text) · `#12233a` ink · `#5f5b55` muted · `#e6e2dc` border · `#fbf8ef` cream · `#ffffff` · `#e2e8f0` on-dark muted · `#b3261e` red.

## Fonts
Noto Sans Ethiopic (Regular/Medium/SemiBold/Bold), Noto Serif Ethiopic (SemiBold/Bold) for headings. Line-height ratio ≈ 1.4–1.65 (14→23.1, 16→26.4, 12→19.2, 30→42, 40→56).
