# MIANS Website

Marketing site for MIANS, a full-stack product development studio, at
https://www.miansofficial.com. It is aimed at founders and teams who need a
real application built (MVPs, SaaS, booking systems, dashboards, APIs).

This file is for everyone working on the site, people and AI assistants alike.

## Follow the current official documentation

All code must follow the **latest official documentation** for the framework
and packages this project uses. Don't write code from memory or old tutorials:
APIs change, and patterns that were right two versions ago may now be
deprecated or insecure.

- **Check the installed version first.** Look in `package.json`, then read the
  docs for *that* version. For example, the site runs Next.js 14 (App Router),
  so use the Next.js 14 docs (https://nextjs.org/docs/14) until the project is
  upgraded. Some Next.js 15/16 APIs, such as async `params`, don't apply yet.
- **Use the documented approach.** If the official docs give a recommended way
  to do something (routing, metadata, MDX, fonts, images, scripts), use it
  rather than a workaround or an unofficial package.
- **Adding a package:** install the latest stable version that supports the
  installed framework version, and follow that package's own docs. Prefer
  official packages, such as `@next/mdx`, over third-party alternatives.
- **Upgrading:** follow the official upgrade or migration guide step by step,
  run `npm run build`, and check the pages in a browser before committing.
- **Deprecations:** if the build, the linter or the docs mark something as
  deprecated, replace it with the documented alternative. Don't suppress the
  warning.

Key docs for the versions installed now (update these links when you upgrade):

| Package | Docs |
|---|---|
| Next.js 14 (App Router) | https://nextjs.org/docs/14 |
| Next.js 14 static export | https://nextjs.org/docs/14/app/building-your-application/deploying/static-exports |
| Next.js 14 + MDX | https://nextjs.org/docs/14/app/building-your-application/configuring/mdx |
| MDX | https://mdxjs.com/docs/ |
| React | https://react.dev |
| Tailwind CSS 3 | https://v3.tailwindcss.com/docs |
| Framer Motion | https://motion.dev/docs |
| next-themes | https://github.com/pacocoursey/next-themes |
| TypeScript | https://www.typescriptlang.org/docs/ |

## Commands

```bash
npm install       # install dependencies
npm run dev       # dev server at http://localhost:3000
npm run build     # production build → static files in out/
npm run lint      # lint
```

Always run `npm run build` before pushing. It is the only check that catches
broken MDX, type errors and static-export problems.

## How the site works

- **Next.js 14 App Router, static export** (`output: "export"` in
  `next.config.mjs`). There is no server at runtime: no API routes, no server
  actions, no request-time rendering. Everything is generated at build time.
- **Hosting:** GitHub Pages. Pushing to `master` runs
  `.github/workflows/deploy.yml`, which builds the site and publishes `out/`.
- **Styling:** Tailwind CSS plus theme variables in `app/globals.css`, such as
  `var(--text-primary)` and `var(--bg-card)`. Use the variables for colours so
  light and dark mode keep working. Fonts: Poppins for headings
  (`font-poppins`), Hind for body text (`font-hind`).
- **Tailwind only sees files listed in `content` in `tailwind.config.ts`.** If
  you add a new folder with components or content, add it there, or its
  classes won't be generated.

### Folders

```
app/                 pages (App Router)
  blog/              blog index and post page (reads content/blog)
  case-studies/      case studies; the data is in data.ts
components/          shared components; components/sections = home page sections
content/blog/        blog posts as .mdx files
lib/blog.ts          loads blog posts and their metadata
lib/site-config.ts   public settings (form key, booking link, WhatsApp, analytics)
mdx-components.tsx   how Markdown elements in posts are styled
public/              static files (images, PDFs, icons)
```

### Settings (environment variables)

All settings are public and read at build time (`NEXT_PUBLIC_*`). Set them as
**repository variables** in GitHub (Settings → Secrets and variables → Actions
→ Variables) and in `.env.local` for local development. See `.env.example`.

| Variable | What it does |
|---|---|
| `NEXT_PUBLIC_WEB3FORMS_KEY` | Sends contact-form messages by email through Web3Forms. Without it, the form opens the visitor's email app instead. |
| `NEXT_PUBLIC_BOOKING_URL` | Calendly or Cal.com link. Shows a "Book a call" button on the contact page. |
| `NEXT_PUBLIC_WHATSAPP_NUMBER` | WhatsApp number, digits only, with country code. |
| `NEXT_PUBLIC_GA_ID` | Google Analytics 4 measurement ID. Analytics is off without it. |

Never put secrets in these. Everything here ends up in the browser.

## Publishing a blog post

Each post is one MDX file in `content/blog/`. MDX is Markdown that can also
contain React components. The file name becomes the URL.

### 1. Create the file

Create `content/blog/your-post-slug.mdx`. Use lowercase words joined by
hyphens, describing the topic:

```
content/blog/how-much-does-an-mvp-cost.mdx  →  /blog/how-much-does-an-mvp-cost
```

Don't rename a file after it's published. That changes its URL and breaks
existing links and search rankings.

### 2. Add the metadata at the top

```mdx
export const metadata = {
  title: "How Much Does an MVP Cost in 2027?",
  excerpt:
    "One or two sentences shown on the blog page, in Google results and when the post is shared.",
  date: "2027-02-01",
  category: "Product Development",
  author: "MIANS Team",
  caseStudy: "shei-hoise", // optional
  draft: true, // optional: remove when the post is ready
};
```

| Field | Required | Notes |
|---|---|---|
| `title` | yes | Shown as the page heading and browser title. Aim for under 70 characters. |
| `excerpt` | yes | Used for the blog card and the search description. Aim for 120 to 160 characters. |
| `date` | yes | `YYYY-MM-DD`. Posts dated in the future are hidden until a build runs on or after that date. |
| `category` | yes | Reuse an existing one if possible: Engineering, E-Commerce, DevOps, Booking Systems, Development, Design. |
| `author` | yes | Usually `MIANS Team`. |
| `caseStudy` | no | A slug from `app/case-studies/data.ts`. Adds a "Related case study" card under the post. |
| `draft` | no | `true` keeps the post off the site. |

You don't need to add read time, the URL or a sitemap entry. They're generated
automatically.

### 3. Write the post in Markdown

````mdx
Opening paragraph that says what the post is about.

## A section heading

Normal paragraph text, with **bold** and a [link to a page](/contact).

- A bullet point
- Another bullet point

1. A numbered step
2. Another step

> A quote or callout.

Inline `code`, and code blocks:

```sql
select * from orders;
```
````

- Use `##` for section headings and `###` for sub-headings. Don't use `#`: the
  page already shows the title as the main heading.
- Links starting with `/` stay on the site. Other links open in a new tab.
- Styles for all of these are in `mdx-components.tsx`. Don't add inline styles
  or colours in posts.
- MDX treats `{`, `}` and `<` as code. To show them as text, put them in
  backticks or escape them (`\{`, `\<`).

### 4. Check it

```bash
npm run dev
```

Open http://localhost:3000/blog/your-post-slug and check the post on desktop
and mobile, in both light and dark mode. Then run `npm run build` and make
sure it passes.

### 5. Publish

Remove `draft: true` if you added it, then commit and push to `master`. The
GitHub Action builds and deploys the site. The post appears on `/blog` and in
`sitemap.xml` a few minutes later.

### Writing guidelines

Posts exist to bring in potential clients (founders, small businesses) and to
show that we've really built these things.

- **Answer a question someone would actually search for**, such as "what does
  a marketplace cost" or "how do I take bookings online", not general
  opinions.
- **Use real projects as proof.** Link to the related case study and set
  `caseStudy` in the metadata.
- **Only state facts you can back up.** Never invent client numbers, results,
  quotes or prices. If you have a real metric, use it. If you don't, describe
  what was built.
- **Don't name clients** unless they've agreed to it. Use the names already
  shown in the case studies.
- **Write plainly.** Short paragraphs, clear headings, and explain any
  technical term the first time it appears.
- **End with a clear next step**, usually a link to `/contact`.
- **Don't copy a case study into a post.** Take an angle on it (a how-to, a
  checklist, lessons learned) and link back. Identical text on two pages hurts
  search rankings.

## Other content

- **Case studies:** `app/case-studies/data.ts`. Add new slugs to the
  `caseStudySlugs` list in `app/sitemap.ts` too.
- **Testimonials:** `components/sections/TestimonialsSection.tsx`. Use real
  quotes only, with the person's permission.
