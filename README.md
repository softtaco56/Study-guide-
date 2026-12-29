# Kitsap–Mason EMS — PWA starter

This is the first installable web-app foundation for the public Kitsap–Mason EMS study companion.

## Run locally
Use a local web server (service workers do not work from `file://`):
- Python: `python -m http.server 8000`
- Open `http://localhost:8000`

## Publish
Upload the contents of this folder to a static HTTPS host such as GitHub Pages, Cloudflare Pages, or Netlify. HTTPS is required for service workers and installability. Once hosted, open the URL in Chrome on Android and choose **Install app** or **Add to Home screen**.

## Current scope
- Responsive mobile UI
- PWA manifest and app icons
- Service worker cache for app shell / offline startup
- Starter protocol explorer, MedMap, flashcards and scenario practice

## Important content limitations
This is a starter educational build, not an authorized clinical reference. Protocol and medication content is abbreviated. Verify all details against the complete current Northwest Region protocols, county appendices, agency policy, credentialing and medical direction before public release. The app must not be represented as endorsed by Kitsap County, Mason County, Northwest Region EMS & Trauma Care Council, or any EMS agency without written authorization.

## Before public release
- Complete page-by-page source verification and citations
- Confirm current edition and update process
- Add accessible privacy policy and terms
- Conduct clinical review by authorized EMS medical director / protocol authority
- Security and accessibility review
- Add feedback/reporting mechanism and versioned content updates
- Consider Play Store packaging via Trusted Web Activity or a native Android wrapper
