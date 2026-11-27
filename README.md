# Ringline

A responsive calling and messaging interface for an Asterisk-backed line. It is designed around a US number by default and can switch dialing formats for the Philippines, Canada, the UK, Australia, India, Singapore, and the UAE.

> **Demo status:** calls and messages in this preview are simulated. No Asterisk server, SIP trunk, real number, or live telephony connection is included. Ads do not make carrier calls or texts free. A VPN changes your IP address, not your carrier's coverage, pricing, or terms.

## What works now

- US-first dial pad with country selection and international number formatting
- Simulated call screen with mute, speaker, keypad, and end-call controls
- Message threads with sending and search
- Contacts with quick call and message actions
- Connection guide showing what a real line still requires
- Responsive desktop sidebar and mobile bottom navigation
- Installable web app manifest and icon

## Run locally

This project is plain HTML, CSS, and JavaScript with no build step.

```bash
npx wrangler dev
```

Or serve the `public` folder with any static file server:

```bash
npx serve public
```

## Deploy

The project is configured for Cloudflare Workers static assets. Push this repository to GitHub, then connect it to Cloudflare Workers.

### Publish with GitHub Pages

The repository includes a Pages workflow that publishes the `public` folder on every push to `main`.

1. Create a public repository on GitHub and upload this project as-is.
2. Open **Settings → Pages** and set **Source** to **GitHub Actions**.
3. Push to `main`. GitHub publishes the site and shows the link in the workflow run.

The app uses relative asset paths, so it works from a repository subfolder.

## Connecting a real line

Live calls and texts require all of the following:

1. An Asterisk server reachable over a secure SIP/WebRTC endpoint.
2. A carrier or SIP trunk that supports the number, calls, and messaging you need.
3. A backend that handles authentication and call signalling.

Check the provider's terms and local regulations before using free-number services or a VPN. TextNow and Google Voice numbers are not a substitute for a carrier-grade trunk, and automated use of their free numbers is not supported by this project.

## Structure

| Path | Purpose |
| --- | --- |
| `public/index.html` | App shell and metadata |
| `public/style.css` | Responsive visual system |
| `public/app.js` | Views, dialing, messages, contacts, and region selection |
| `public/manifest.webmanifest` | Installable app metadata |
| `public/icon.svg` | App icon |
| `wrangler.jsonc` | Cloudflare Worker static asset config |
