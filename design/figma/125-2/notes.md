# 125:2: Color Palette, compared with `src/styles/tokens.css`

Source: a manual PNG export shared by the team (2027-01-02). The page lists 29 colours.

**Decision (2027-01-02): keep the brand blue `#10509b`.** It comes from the logo and replaces the
blues on this page. Do not change it to match Figma.

## Replaced on purpose by the brand blue

| Figma colour | Figma use | In the code |
|---|---|---|
| Deep blue `#0D4D97` | Public and family navigation, actions, links | `#10509b` (`--palette-accent-500`) |
| Slate navy `#233D5B` | Staff actions, headings, icons | `#10509b` (`--palette-primary-800`) for actions; staff headings use `#22201c` |
| Royal navy `#062B55` | Home headers, footers, headings | `#10509b` (`--palette-primary-800`) |

## Not in the tokens (7 light supporting colours)

| Figma colour | Figma use | Closest token |
|---|---|---|
| Powder blue `#D6E3F3` | Supporting text on deep blue | `--palette-primary-100` `#d7e4f4` |
| Sky blue `#9EC1EA` | Icons and small accents | `--palette-accent-300` `#a7c0de` |
| Sand border `#E5DEC9` | Selected control borders (staff) | `--palette-neutral-200` `#e6e2dc` |
| Light slate `#E2E8F0` | Supporting text (home) | `--palette-primary-100` `#d7e4f4` |
| Error blush `#FDF3F2` | Error backgrounds | `--palette-danger-50` `#fdf0ef` |
| Soft stone `#F5F3EE` | Hymns player and search surfaces | `--palette-neutral-100` `#f3f0eb` |
| Stone divider `#EFECE7` | Hymns playlist dividers | `--palette-neutral-100` `#f3f0eb` |

**Decision (2027-01-02): use the closest token above and add no new ones.** One question is left for the
Hymns page (#9): Soft stone and Stone divider map to the same token, so decide there whether the
dividers need a different one.

## Exact matches (19)

Ice blue, Pale blue, Blue-gray, Warm ivory, Muted gold, Warm gray border, Deep charcoal, Gold,
Cream, Accent blue, Ink navy, White, Warm charcoal, Warm gray, Success green, Error red,
Verse parchment, Sand, Ochre.
