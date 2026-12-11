/* ==========================================================================
   DGF Build — PROJECTS DATA FILE
   This is the only file you need to edit to add, change or remove projects.

   Each project:
     id       unique short id (no spaces)
     cat      "apps" | "websites" | "brand"
     also     OPTIONAL: other categories this project counts under, e.g. also: ["brand"]
     logo     OPTIONAL: path to the client logo, e.g. "images/projects/faded-logo.png". Shown in the card and case study.
     name     project name
     initial  2–3 letters shown on the placeholder card
     device   "phone" | "browser" | "square"   (shape of the placeholder frame)
     tone     "lime" | "orange" | "cream" | "green"   (card background colour)
     line     one-sentence summary for the card
     summary  short paragraph for the case-study view
     points   list of what we did
     stack    list of technologies (can be empty)
     links    [{ label, url }]  — the first link becomes the card's "Visit" button
     featured OPTIONAL: true shows the project in the "Featured work" row (the first 3 are used)
     challenge OPTIONAL: 1–2 sentences on the problem the client had (shown in the case study)
     result   OPTIONAL: 1–2 sentences on what happened. Only write what is true.
     numbers  OPTIONAL: [{ value: "~10", label: "barbers signed up" }]  real figures only
              Anything left empty shows a dashed placeholder locally and NOTHING on the live site.
     image    OPTIONAL: path to a screenshot, e.g. "images/projects/faded.webp".
              When set, it replaces the placeholder inside the device frame.

   Order here = order on the site.
   ========================================================================== */

window.DGF_PROJECTS = [
  { id: 'faded', cat: 'apps', also: ['brand'], name: 'FADED', initial: 'FD', device: 'phone', tone: 'lime', featured: true,
    image: 'images/projects/faded-bookings.webp', logo: 'images/projects/faded-logo.webp', shots: ['images/projects/faded-dashboard.webp', 'images/projects/faded-schedule.webp', 'images/projects/faded-map.webp'],
    result: 'Live on the App Store and Google Play.',
    numbers: [{ value: '~10', label: 'barbers signed up in Brampton and Belleville' }],
    line: 'Barber booking marketplace. Barbers keep their earnings, zero commission.',
    summary: 'Clients find and book nearby barbers. Barbers keep what they earn, with zero commission. About ten barbers signed up in Brampton and Belleville. We also developed the brand identity, including the logo.',
    points: ['Brand identity and logo', 'Product design and app build', 'Client booking and barber profiles', 'Launch on the App Store and Google Play'],
    stack: ['React', 'Supabase'],
    links: [{ label: 'App Store', url: 'https://apps.apple.com/ca/app/faded-find-your-barber/id6782978371' }, { label: 'Google Play', url: 'https://play.google.com/store/apps/details?id=com.letsgetfaded.app' }, { label: 'Website', url: 'https://www.letsgetfaded.com' }] },
  { id: 'bookx', cat: 'apps', also: ['brand'], name: 'Book Xchange', initial: 'BX', device: 'phone', tone: 'orange', featured: true,
    image: 'images/projects/bookx-browse.webp', logo: 'images/projects/bookx-logo.webp', shots: ['images/projects/bookx-map.webp'],
    result: 'Live on the App Store.',
    line: 'Free neighbourhood book sharing. Borrow and lend books nearby.',
    summary: 'A free app for borrowing and lending books with your neighbours. Live on the App Store. We also developed the brand identity, including the logo.',
    points: ['Brand identity and logo', 'App design and build', 'Lend and borrow flows', 'App Store launch'],
    stack: [],
    links: [{ label: 'App Store', url: 'https://apps.apple.com/us/app/book-xchange-lend-borrow/id6809224168' }, { label: 'Website', url: 'https://www.lendandborrowbooks.com' }] },
  { id: 'tanjore', cat: 'websites', name: 'Tanjore North Indian Cuisine', initial: 'TJ', device: 'browser', tone: 'orange', featured: true,
    image: 'images/projects/tanjore-home.webp', shots: ['images/projects/tanjore-menu.webp'],
    line: 'Website, take-out menu redesign, food photography and Instagram for a Belleville restaurant.',
    summary: 'A website for Tanjore in Belleville, plus a redesigned take-out menu with Hindi and Hinglish headers, original food photography and Instagram management.',
    points: ['Website design and build', 'Take-out menu redesign with Hindi and Hinglish headers', 'Original food photography', 'Instagram management'],
    stack: [],
    links: [{ label: 'Visit', url: 'https://www.tanjore.ca' }] },
  { id: 'jatt', cat: 'websites', name: 'Jatt & Barbers', initial: 'J&B', device: 'browser', tone: 'cream',
    line: 'Logo and website for a premium cut and shave barbershop.',
    summary: 'A logo and website for a premium cut and shave barbershop.',
    points: ['Logo design', 'Website design and build'],
    stack: [], links: [] },
  { id: 'agencyos', cat: 'websites', name: 'Agency OS', initial: 'OS', device: 'browser', tone: 'lime',
    line: 'Our own CRM, quoting, invoicing and project tool.',
    summary: 'The internal tool we run DGF Build on: CRM, quoting, invoicing and project tracking in one place.',
    points: ['CRM and client records', 'Quotes and invoices', 'Project tracking'],
    stack: [], links: [] },
  { id: 'fadedlaunch', cat: 'brand', name: 'FADED Launch', initial: 'FL', device: 'square', tone: 'green',
    line: 'Founding Barbers campaign, print and a Toronto barber expo pop-up.',
    summary: 'Launch marketing for FADED: a Founding Barbers recruitment campaign, a viral fake-news-style concept, print materials, a branded backdrop and a pop-up at a Toronto barber expo.',
    points: ['Founding Barbers recruitment campaign', 'Viral fake-news-style concept', 'Print materials and branded backdrop', 'Pop-up at a Toronto barber expo'],
    stack: [], links: [{ label: 'FADED website', url: 'https://www.letsgetfaded.com' }] }
];
