# Aeroin EduTech Website — Project Change Record

_Updated: 17 December 2026_

This document summarizes the major changes visible in the repository history and the working tree at the time of writing. It is intended as a readable project record, not a line-by-line inventory of every edit. Git history currently reaches back to the initial website commits in September 2026. Some of the latest work is still uncommitted, so it is identified separately below.

## Project at a glance

The project is a Next.js App Router website for Aeroin EduTech. Its work has included building the public site and its program pages, refining payments and navigation, adding program and institutional content, then introducing a broad visual redesign. The current working tree continues that redesign with page-specific content, responsive layout, accessibility, and search metadata updates.

## Major stages of work

### 1. Initial website and mobile improvements — September 2026

- Established the Next.js website and the first public pages.
- Adjusted homepage presentation, image treatment, pricing content, and footer copy.
- Made the homepage more usable on mobile devices.
- Added and refined payment behavior, including a commit specifically addressing payment issues.

### 2. Navigation, programs, and site content — September to October 2026

- Updated redirects and destination routes, including the transition toward the `/programs` area.
- Refined program types and enrollment options, updated program names, and added a Space Robotics payment link.
- Expanded page content and adjusted layouts, hero sections, and Space Lab tabs.
- Updated career, gallery, partner, and other site imagery.

### 3. Site-wide light visual redesign — December 2026

The `820a6d1` commit ports the site to a light redesign. It introduces a shared set of visual components and content data, and updates the site's major routes to use them.

- Added shared components for the navigation, footer, hero, page hero, offering pages, program cards, legal pages, common UI, and home-page sections.
- Reworked the home page, About page, Careers page, Contact page, Programs listing and detail pages, and other offering pages around the shared design.
- Added or expanded shared data for offerings, courses, legal copy, countries, and redesigned page content.
- Added supporting images and logos, including program imagery and gallery assets; renamed a number of image files to consistent paths.
- Updated routing and redirects in the course area.
- Followed the redesign with a small cleanup of ambiguous Tailwind transition-duration utilities (`7317d6b`).

### 4. Current workspace updates — December 2026, uncommitted

The following reflects files currently modified or added in the workspace; these changes have not all been committed.

#### Visual design and page composition

- Extended the light visual system across global styles, the header, footer, hero, home sections, ecosystem/partner display, offering pages, and shared page UI.
- Reworked the About page composition into focused sections for the origin story, teaching areas, audiences, learning approach, opportunities, differentiators, founders, mission and vision, promises, metrics, and events.
- Rebuilt the Careers page with a new hero, team highlights, expandable role descriptions, application instructions, and an open-application call to action.
- Updated the Contact page and its client component, as well as program, internship, boot-camp, workshop, faculty-development, Space Lab, and value-added-program pages.
- Added new learning-path and “Why Aeroin” components, a domain ticker, icons, and a “What We Offer” component. The previous `final-cta.tsx` component is deleted in the current working tree.
- Added About-page assets and styles, careers-page styles, and additional visual assets, including an Open Graph image and team imagery.

#### Programs and shared content

- Expanded course subject categories and revised course/program data used by listings and detail pages.
- Updated pricing data and shared revamp data, including learning-path, organization/partner, and page content used across the redesigned site.
- Updated program listing filters and program detail content and layout.

#### SEO, metadata, and indexing

- Added `lib/seo.ts` helpers for shared site metadata and structured data.
- Added shared site metadata, social cards, and organization JSON-LD in the root layout, plus page-specific metadata across public routes.
- Added course and breadcrumb structured data for program detail pages.
- Added `noindex` handling for admin and payment-result areas and updated crawler rules in `app/robots.ts`.
- Added the social share image at `public/og-image.png`.

#### Responsive layout and accessibility

- Added a shared `.container-shell` layout utility and applied consistent container sizing to redesigned pages and components.
- Adjusted navigation, grids, program filters, and detail-page layouts for narrower screens.
- Updated decorative image accessibility and page heading structure in areas covered by the redesign.

## Main areas of the codebase

| Area | Responsibility |
| --- | --- |
| `app/` | Routes, page composition, metadata, and route-level behavior |
| `components/revamp/` | Shared redesigned navigation, footer, hero, program, offering, and home components |
| `components/about/` | About page sections and styling |
| `lib/` | Shared program, pricing, SEO, and redesigned-site data |
| `public/` | Logos, program and gallery photography, and social share assets |
| `docs/` | Project documentation |

## Key routes

- `/` — Home
- `/about` — About Aeroin EduTech
- `/programs` and `/programs/[slug]` — Program catalog and program details
- `/boot-camps`, `/careers`, `/contact`, `/faculty-development`, `/ideation-workshops`, `/research-internship`, `/space-lab`, and `/value-added-programs` — Public offering and information pages
- `/privacy`, `/terms`, and `/refund` — Legal information
- `/admin` and payment-result routes — Administrative or transaction-related pages with indexing controls

## Verification notes

The earlier version of this document recorded successful type checking, linting, a production build, responsive layout checks, and SEO checks. Those results are historical notes from that earlier documentation pass; they have not been rerun as part of this cumulative record. Re-run the project checks against the current working tree before treating them as confirmation of the latest changes.

## Local development

```bash
npm install
npm run dev
```

The SEO helpers use `NEXT_PUBLIC_SITE_URL` as the canonical site origin and default to `https://aeroinedutech.in` when it is unset.
