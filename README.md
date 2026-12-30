# Sharma Hospital & Clinic landing page

React + Vite single-page site for the Mansarovar, Jaipur hospital.

## Start locally

```sh
npm install
npm run dev
```

## Production build

```sh
npm run build
npm run preview
```

## Production SEO and deployment

The production build writes the canonical URL, `og:url`, `robots.txt`, `sitemap.xml`, and Hospital JSON-LD URL fields for `https://sharma-hospital-eight.vercel.app`. Set `SITE_URL` to a custom public HTTPS domain in the hosting environment if you later connect one.

For local preview on PowerShell:

```powershell
$env:SITE_URL = "https://your-real-domain.com"
npm run build
npm run preview
```

For a local preview, set `SITE_URL` to the intended public URL before running the build. The live Vercel domain is used by default when no override is present.

## Contact form email delivery

The contact form uses the official `@emailjs/browser` SDK and sends the `name`, `phone`, `email`, and `message` form fields to the configured EmailJS template. Set these variables in `.env.local` for local development and in the hosting provider's environment settings before a production build:

```env
VITE_EMAILJS_SERVICE_ID=your_service_id
VITE_EMAILJS_TEMPLATE_ID=your_template_id
VITE_EMAILJS_PUBLIC_KEY=your_public_key
```

The EmailJS template must use matching variables (`{{name}}`, `{{phone}}`, `{{email}}`, and `{{message}}`) and set its **To Email** to `rehan3108ali@gmail.com`. The public key is meant for browser use; keep `.env.local` out of Git. Do not put an EmailJS private key in a `VITE_` variable.

The generated site is static and can be hosted by Vercel, Netlify, GitHub Pages, or another static host. A domain and hosting account are required to publish a public production URL.
