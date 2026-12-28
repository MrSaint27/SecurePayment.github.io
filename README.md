# Secure Payment Web Page

A minimal, responsive web checkout page powered by a PayPal Hosted Button (`GBP`).

## Features
- Clean, centered payment card with a **Secure Payment** heading
- Embedded PayPal Hosted Button (`PB3YR9C5ZJR7S`)
- Loading spinner and fallback error state
- Subtle SSL and PayPal security badges
- Zero build tools or frameworks required

## Project Structure
- `index.html` — Page markup and PayPal SDK script
- `styles.css` — Layout, typography, and responsive styling
- `script.js` — Initializes the PayPal Hosted Button and handles loading/error states

## Local Preview
Open `index.html` directly in your browser, or run a lightweight local server:
```bash
npx serve .
```

## Deployment
### GitHub Pages
1. Push these files to a GitHub repository.
2. Go to **Settings** → **Pages**.
3. Under **Source**, select your main branch (`main` / `root`) and click **Save**.
4. Your live payment page will be available at `https://<your-username>.github.io/<repo-name>/`.
