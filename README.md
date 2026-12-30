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

Set `SITE_URL` to the final public HTTPS domain before creating the production build. The build then writes the canonical URL, `og:url`, `robots.txt`, `sitemap.xml`, and the Hospital JSON-LD URL fields for that domain.

For local preview on PowerShell:

```powershell
$env:SITE_URL = "https://your-real-domain.com"
npm run build
npm run preview
```

You can also copy `.env.example` to `.env.production` and replace the sample domain. Do not deploy while `SITE_URL` is unset; the build will intentionally omit canonical and sitemap URLs rather than publish localhost or a fake domain.

## Contact form email delivery

The contact form uses the official `@emailjs/browser` SDK and sends the `name`, `phone`, `email`, and `message` form fields to the configured EmailJS template. Set these variables in `.env.local` for local development and in the hosting provider's environment settings before a production build:

```env
VITE_EMAILJS_SERVICE_ID=your_service_id
VITE_EMAILJS_TEMPLATE_ID=your_template_id
VITE_EMAILJS_PUBLIC_KEY=your_public_key
```

The EmailJS template must use matching variables (`{{name}}`, `{{phone}}`, `{{email}}`, and `{{message}}`) and set its **To Email** to `rehan3108ali@gmail.com`. The public key is meant for browser use; keep `.env.local` out of Git. Do not put an EmailJS private key in a `VITE_` variable.

The generated site is static and can be hosted by Vercel, Netlify, GitHub Pages, or another static host. A domain and hosting account are required to publish a public production URL.
