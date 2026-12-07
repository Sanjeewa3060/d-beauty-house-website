# D Beauty House - Website

Bridal and beauty studio website for D Beauty House, Nallur, Jaffna.
Built with HTML5, CSS3 and vanilla JavaScript. No frameworks, no backend, no build step.

## Project structure

```
D-Beauty-House-Website/
├── index.html            Main page (entry point)
├── css/style.css         All styles, responsive from 360px to 1440px+
├── js/script.js          Menu, smooth scroll, filters, booking, lightbox, animations
├── assets/
│   ├── logo/logo.png     Brand logo (also used as favicon)
│   └── images/           Photos: hero, bridal, makeup, mehndi
└── README.md
```

## Run locally

1. Download or unzip the project folder.
2. Open `index.html` in a browser (double-click it).

No installation is needed. For the best test, serve the folder with any static server, for example:

```
npx serve .
```

## Deploy to Vercel (via GitHub)

1. Create a new repository on GitHub and upload the contents of this folder
   (the files should sit at the top level of the repository, next to `index.html`).
2. Sign in at https://vercel.com with GitHub.
3. Click **Add New > Project**, choose the repository, and keep the defaults:
   - Framework preset: **Other**
   - Build command: leave empty
   - Output directory: leave empty (Vercel serves `index.html` automatically)
4. Click **Deploy**. Vercel gives you a live link.

No `vercel.json` is required for this site.

## Updating content

| What | Where |
|---|---|
| Services list and durations | `index.html`, section `#pricing` (`.service-row` rows) |
| Phone and WhatsApp number | `index.html` (links with `wa.me/94771294740` and `tel:+94771294740`); booking number in `js/script.js` (`WHATSAPP_NUMBER`) |
| Address and map | `index.html`, section `#visit` |
| Opening hours | `index.html`, section `#visit` (currently "To be confirmed") |
| Photos | Replace files in `assets/images/` (keep the same file names, or update the `src` paths) |
| Colours | `css/style.css`, the `:root` block at the top |

## Link previews

The page uses `assets/logo/logo.png` for Open Graph and Twitter link previews. After
deploying, update `og:image` and `twitter:image` in `index.html` to the full public
HTTPS URL for that image so social platforms can fetch it reliably. Link-preview
caches may need to be refreshed after changing the image.

## Booking

The booking form checks the fields and then opens WhatsApp with the request filled in,
so the shop receives it as a message. No data is stored on the website.

## Items to confirm before launch

- Opening hours
- Prices (the site says prices are confirmed at booking)
- Permission to publish the photos
- Real client reviews to replace the rating link, if wanted
- Email address and social media links, if the shop has them

## Browser support

Modern Chrome, Firefox, Safari and Edge, on desktop and mobile.
