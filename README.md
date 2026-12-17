# Aevora Atelier — frontend demo

An editorial, frontend-only Next.js App Router presentation for a luxury textiles brand. All fabric details and inquiry interactions are static client-side demo data; the inquiry form does not transmit or persist information. Cormorant Garamond and Plus Jakarta Sans are bundled locally.

## Run locally

```bash
npm install
npm run dev
```

Use `npm run typecheck` to validate TypeScript and `npm run build` for a production build.

## Client-approved integration points

- Replace the sample collection in `data/fabrics.ts` with a CMS-backed source when the client chooses a platform. Keep the existing `Fabric` shape or adapt the collection component and technical table together.
- Heritage milestones and the sustainability ledger are maintained in `data/company.ts`.
- Replace `InquiryForm`'s local confirmation state with the approved contact endpoint or CRM integration. Add server-side validation, consent language and a privacy notice before collecting real submissions. Swatch selection currently uses a local browser event to prefill the inquiry form; it is not a network request.
- Local image assets live in `public/images/`. Replace the SVG studies with approved photography while keeping the same paths or updating each `image` field in `data/fabrics.ts`.
- Confirm technical values, origin details, minimums, certifications and brand copy with the client before publication.

This concept intentionally contains no backend, API, database, authentication or ordering flow.
