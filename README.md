# Titled Solar: frontend

Next.js 14 (App Router), TypeScript, Tailwind CSS. The API is a separate codebase, `titled-solar-api` (see its README for setup and deployment).

## Run
Requires Node 18.17+ and internet access (packages and Google Fonts).

```bash
npm install
cp .env.example .env.local   # uses the live backend; empty NEXT_PUBLIC_API_URL = demo mode
npm run dev                  # http://localhost:3000, admin at /admin/login
npm run typecheck && npm run build
```

**Not yet verified:** this code was written where packages could not be installed, so `npm install`, `next build` and a full type check have not been run. Run them first. Then run `npm audit`.

## Structure
```
src/app          routes: (site) public pages, admin/(panel) dashboard
src/components   ui, layout, views, admin
src/services     the only data access layer (REST or mock)
src/mocks        all demo data
src/hooks, store, lib, types, config
public           logo crops, photos, videos
```

## Demo mode
- Admin edits are saved in that browser only. Visitors do not see them.
- **Login is not security.** Any valid email plus 8+ characters works.
- **Enquiries are not delivered.** Visitors are asked to send them on WhatsApp.
- Large images are shrunk on upload. Uploaded videos last until the page reloads.

## Check before going live
- Product names and specs were read from photo labels. Confirm them and add prices and stock.
- Project titles and descriptions were written from the photos. Add real locations and dates.
- About, mission, vision, service and "Why choose us" text is draft copy. "Why choose us" is in `components/sections.tsx`.
- Dashboard views and analytics are sample numbers. Delete the sample messages.
- The Facebook link is a search for "Titled Solar". Set the real page URL in Content.
- Confirm you have permission to publish the photos and videos, including people and property shown.

## No cart
The brief both asked for a cart page/cart state and forbade a cart. The no-cart rule was followed: `/cart` only explains the enquiry process. Zustand holds auth, toast and site content state.

## Backend
Uses `https://titledsolar.onrender.com` by default through the `/api` proxy. Override with `BACKEND_URL`. For local development against the live API, add `http://localhost:3000` to the API's `CLIENT_ORIGIN`, or sign-in and forms will be refused. New products use generic page metadata until `generateMetadata` is switched to the API.
