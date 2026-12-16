# Project memory

## Product intent & audience

- Two-property boutique stay brand in Nainital, Uttarakhand: "The Hill Aashray" (3BHK boutique stay; couples/small families) and sister property "The Nivas (एक पहाड़ी ठिकाना)" (4BHK boutique property / glasshouse; families & groups).
- Marketing site goals: fast, mobile-first, production-ready; primary conversion is WhatsApp booking with property name pre-filled per card.
- Target guests: travelers seeking peaceful Himalayan retreats, workationers, families/groups wanting curated local experiences.

## Brand personality & voice

- Warm, tranquil, earthy Himalayan boutique feel; hospitable and personal (home-cooked Kumaoni meals, Kumaoni hospitality).
- Hindi subtitle "एक पहाड़ी ठिकाना" is part of The Nivas branding — keep bilingual touch.

## Visual design & UX direction

- Palette: off-white/cream background, warm taupe/sand cards, deep forest green (accent bands, buttons) or charcoal typography, subtle glass/wood accents.
- Typography: serif headings paired with crisp sans-serif body.
- Layout patterns established: sticky navbar fading transparent → cream on scroll (with mobile menu), full-screen scenic hero, two side-by-side property cards (stacked on mobile), filterable masonry-style gallery (All / The Hill Aashray / The Nivas / Views), icon amenities strip on forest-green band, Getting Here section with embedded Google Map, footer with Instagram (@thehillaashray), phone/WhatsApp, registered-stay badge.
- Hero uses the client-supplied PDF artwork as background; hero copy is offset on larger screens to avoid covering The Nivas logo baked into the artwork; mobile stays responsive.
- Remaining site imagery still uses Unsplash mountain/cabin placeholders, intended to be swapped for real photos.

## Decisions, constraints & rationale

- Property size labels corrected per client: The Hill Aashray = 3BHK, The Nivas = 4BHK boutique property — applied consistently across hero copy, property cards, feature wording, and WhatsApp booking messages.
- Single shared settings/data module (`src/data` style) centralizes WhatsApp number, property info, gallery data — real number/photos are swapped in one place.
- WhatsApp links use `https://wa.me/…?text=` with property name pre-filled.
- Client hero artwork arrived as PDF; first page used directly as hero background (local rasterization tools unavailable).
- Build and type check verified passing (vite-react + Tailwind, Lucide icons, `@/` alias per `.bolt/prompt`); no extra UI/theme/icon packages installed.

## Open questions & assumptions

- Real WhatsApp/phone number pending (placeholder in shared settings file).
- Real property photos pending; Unsplash placeholders in use.
- Hero artwork is a PDF — a web-optimized image version may be preferable for performance; confirm with client.
- Other copy details (amenities specifics, registration details for GST/registered-stay badge) not yet confirmed.