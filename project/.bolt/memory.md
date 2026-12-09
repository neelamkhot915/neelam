# Project memory

## Product intent & audience

- One-page premium marketing site for **Rambhakt Tex**, a waterjet weaving / yarn-to-fabric job work unit in Sachin, Surat, Gujarat.
- Audience: B2B buyers — textile traders, saree/dress-material/garment manufacturers, exporters, processing houses.
- Goal: enquiries via WhatsApp-prefilled contact form; luxury-brand feel, not a generic corporate template. Theme: **"Threads in Motion"** — water, loom, colourful Surat fabric.

## Brand personality & voice

- Vibrant, luxury-textile tone; confident and precise without being flashy.
- Copy limited to verified facts: waterjet weaving, yarn-to-fabric job work, 96 looms, Sachin Surat location. No invented stats, certifications, testimonials, clients, or years.
- All copy centralized in `src/data/content.ts` (includes phone/WhatsApp/email/address placeholders).

## Visual design & UX direction

- Palette (no blue): deep aubergine `#2B0A2F`, rani pink `#E6196E`, marigold `#FFA41B`, peacock green `#00897B`, coral `#FF5A4E`, ivory `#FFF7EC`. Rich gradients; alternating dark-plum and ivory sections.
- Type: Playfair Display (headings), Manrope (body).
- Hero: full-screen canvas of coloured warp threads that sway and bend away from mouse/touch while weft strokes weave fabric between them; text stays readable over it.
- Signature interactions: thread-weaving preloader; glowing thread scroll-progress bar with marigold needle dot; infinite marquee ribbon (Saree • Dress Material • Shirting • Garment Fabrics); fabric-wave section dividers; bento highlights with large count-up "96"; scroll-drawn multicoloured thread timeline (Yarn → Preparation → Waterjet Weaving → Inspection → Fabric); 4 tall product cards in accent colours with wavy textures + 3D tilt hover; colourful interactive customer tiles; glowing button hovers; water-ripple clicks; scroll reveals.
- Desktop: wide immersive layouts, hover effects; mobile: clean stacked layouts, touch interactions. Fully responsive, no overlap or horizontal scroll; readable contrast; all motion gated behind `prefers-reduced-motion`, lightweight for mobile performance.

## Decisions, constraints & rationale

- Stack: Vite + React + TypeScript + Tailwind + Framer Motion + lucide-react only; `@/` alias to `src/` per `.bolt/prompt`.
- Retired earlier blue-palette loom hero, quality section, and glance section during the "Threads in Motion" retheme.
- Contact form validates then opens WhatsApp with prefilled enquiry; contact details clearly marked as on-page placeholders from the single data file.
- SEO via title, meta description, alt text.

## Open questions & assumptions

- Actual phone, WhatsApp number, email, and street address are unconfirmed placeholders awaiting client values.
- Map/product imagery from prior iteration may need refreshing to match the new palette once real assets arrive.