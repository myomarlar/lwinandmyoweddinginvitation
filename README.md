# Lwin Moe Htun & Myo MarLar — Wedding Website

A bilingual wedding website for Lwin Moe Htun and Myo MarLar, featuring event information, venue directions, a photo gallery, guest RSVPs, and wedding wishes. The site includes separate pages for the Yangon ceremony and the Mawlamyinegyun reception.

## Preview

### Desktop

![Desktop preview of the wedding website](public/readme-homepage-desktop.png)

### Mobile

![Mobile preview of the wedding website](public/readme-homepage.png)

## Features

- Burmese and English language switching
- Separate pages for the Yangon ceremony and Mawlamyinegyun reception
- Event dates, times, venue details, and map directions
- Photo gallery managed through the CMS
- Search and social metadata, including canonical URLs, Open Graph, and Twitter cards
- RSVPs and wedding wishes stored in PostgreSQL
- Moderation page for managing guest responses and wishes

## Pages

| Path | Description |
| --- | --- |
| `/` | Home page |
| `/yangon` | Yangon wedding ceremony |
| `/mawlamyinekyun` | Mawlamyinegyun reception |
| `/moderation` | RSVP and wedding-wish management |

## Tech Stack

- [Next.js](https://nextjs.org/) 16 (App Router)
- React 19 and TypeScript
- Tailwind CSS 4
- PostgreSQL with Drizzle ORM
- [v0-cms](https://www.npmjs.com/package/v0-cms) for gallery content

## Getting Started

### Requirements

- Node.js
- pnpm
- PostgreSQL database

### Install dependencies

```bash
pnpm install
```

### Configure environment

Create `.env.local` in the project root and set the required server-side values:

```env
DATABASE_URL=your_postgresql_connection_string
WEDDING_MODERATION_SECRET=your_long_random_secret
```

Keep secrets out of source control. Make sure the PostgreSQL database has the tables defined in `lib/db/schema.ts` before using RSVP, wedding wishes, or moderation features.

### Start the development server

```bash
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Project Structure

```text
app/                 Next.js routes and API handlers
components/wedding/  Wedding pages and UI components
lib/db/              Database connection and Drizzle schema
lib/                 Wedding content, RSVP, and wish helpers
v0-cms.config.ts     CMS gallery collection configuration
```

## Scripts

| Command | Description |
| --- | --- |
| `pnpm dev` | Start the local development server |
| `pnpm build` | Build the production application |
| `pnpm start` | Start the production server |

## Content and Privacy

Gallery entries are configured in `v0-cms.config.ts`; only published entries appear on the event pages. RSVP responses and wedding wishes are stored in the configured PostgreSQL database. Never commit environment files, credentials, or guest information.
