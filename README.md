# Lwin Moe Htun & Myo MarLar — Wedding Website

မင်္ဂလာပွဲအခမ်းအနားများ၊ တည်နေရာလမ်းညွှန်၊ ဓာတ်ပုံပြခန်း၊ RSVP နှင့် ဧည့်သည်ဆုတောင်းစာများအတွက် တည်ဆောက်ထားသော မင်္ဂလာဝဘ်ဆိုက်ဖြစ်ပါသည်။ မြန်မာနှင့် အင်္ဂလိပ်ဘာသာနှစ်မျိုးကို ပံ့ပိုးထားပြီး Yangon နှင့် Mawlamyinegyun အခမ်းအနားစာမျက်နှာများ ပါဝင်ပါသည်။

A bilingual wedding website for Lwin Moe Htun and Myo MarLar, featuring event information, venue directions, a photo gallery, guest RSVPs, and wedding wishes. The site includes separate pages for the Yangon ceremony and the Mawlamyinegyun reception.

## Features

- မြန်မာ / အင်္ဂလိပ် ဘာသာစကားပြောင်းလဲအသုံးပြုနိုင်ခြင်း — Burmese and English language switching
- Yangon မင်္ဂလာအခမ်းအနားနှင့် Mawlamyinegyun ဧည့်ခံပွဲအတွက် သီးခြားစာမျက်နှာများ — Separate ceremony and reception pages
- အခမ်းအနားရက်စွဲ၊ အချိန်၊ နေရာနှင့် မြေပုံလမ်းညွှန် — Event dates, times, venue details, and map links
- ဓာတ်ပုံပြခန်းနှင့် CMS မှတစ်ဆင့် စီမံနိုင်သော ပုံများ — Photo gallery managed through the CMS
- RSVP နှင့် ဧည့်သည်ဆုတောင်းစာများကို PostgreSQL တွင် သိမ်းဆည်းခြင်း — RSVP responses and wedding wishes stored in PostgreSQL
- ဧည့်သည်တုံ့ပြန်မှုများနှင့် ဆုတောင်းစာများကို စီမံရန် moderation စာမျက်နှာ — Moderation page for managing RSVPs and wedding wishes

## Pages

| Path | Description |
| --- | --- |
| `/` | ပင်မစာမျက်နှာ / Home page |
| `/yangon` | ရန်ကုန်မင်္ဂလာအခမ်းအနား / Yangon ceremony |
| `/mawlamyinekyun` | မော်လမြိုင်ကျွန်းဧည့်ခံပွဲ / Mawlamyinegyun reception |
| `/moderation` | RSVP နှင့် ဆုတောင်းစာ စီမံခန့်ခွဲမှု / RSVP and wish moderation |

## Tech Stack

- [Next.js](https://nextjs.org/) 16 (App Router)
- React 19, TypeScript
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

Gallery entries are configured in `v0-cms.config.ts`; only published entries appear on the event pages. RSVP and wedding-wish information is stored in the configured PostgreSQL database. Do not commit environment files, credentials, or guest information.
