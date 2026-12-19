# cobbllc.net

Static website for Cobb Strategic Leadership & Behavior Services LLC.

## Files

- `index.html` - home page
- `services.html` - services overview
- `about.html` - team and bio pages
- `booking.html` - booking inquiry form
- `contact.html` - contact form
- `thank-you.html` - page shown after a form is sent
- Training pages: `leadership-development.html`, `executive-coaching.html`, `team-development.html`, `behavior-management.html`, `custom-training.html`, `fine-arts.html`, `special-populations.html`, `fine-arts-integration.html`
- `styles.css`, `script.js`, `favicon.svg`
- `assets/` - logo (`cobb-logo.svg`) and photos
- `sitemap.xml`, `robots.txt`

All pages are plain HTML, CSS, and JavaScript with relative links. There is no build step.

## Deploy with Cloudflare Pages

1. Push this repository to GitHub.
2. In Cloudflare, open Workers & Pages and create a Pages project.
3. Connect the GitHub repository.
4. Use framework preset None, no build command, and leave the output directory at the repo root.
5. Add `cobbllc.net` and `www.cobbllc.net` as custom domains.

## Forms

Both forms send through FormSubmit to `bransoncobb@cobbllc.net`. The address must stay activated in FormSubmit. The form sends the visitor to `thank-you.html` after a successful submission.

## Notes

- Keep the Google Workspace mail records when moving DNS to Cloudflare: MX `smtp.google.com` and the SPF TXT record. Add any DKIM and DMARC records too.
- `thank-you.html` is set to `noindex` and is excluded from the sitemap.
