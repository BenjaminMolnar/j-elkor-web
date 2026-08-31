# J-ELKOR-web

Company website for J-ELKOR, s.r.o. — a family-owned electrical contracting business based in Rožňava, Slovakia (30+ years in business).

## About

A simple, single-page (scroll-down) presentational website. The primary goal is to get customers to call or email the company — no e-shop, no login, no CMS backend. Content is managed directly in code/git.

The site also serves as a portfolio piece for the developer (dockerization, CI/CD).

Detailed project context (client info, design source, open questions) is kept in [docs/project-context.md](docs/project-context.md) (Slovak).

## Site structure

- **Home** — a single scroll page: Navbar → Hero → Services grid (6 services) → About us → Gallery → Footer
- **Service pages** (`/sluzby/:slug`) — a dedicated page for each of the 6 services (Electrical installations, Lightning protection, Security systems, Intercoms, Excavation works, Low-voltage connections)

## Tech stack

| Layer | Choice |
|---|---|
| Frontend | React + Vite |
| Routing | React Router |
| Styling | Tailwind CSS |
| Backend | none — static frontend |
| Hosting | Cloudflare Pages (git-connected deploy) |

## Project status

Early stage, pre-implementation. The Figma design is complete for the Home page and the Electrical installations service page; the remaining 5 service pages are still awaiting design/copy.

Next step: scaffold the base project and routing (React + Vite + Tailwind).
