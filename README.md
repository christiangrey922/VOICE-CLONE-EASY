# VoiceStack Store

A clean, responsive static storefront for presenting Voice AI API credit packages and premium account options.

> **Important:** This repository is an independent storefront template. It is not affiliated with, endorsed by, or sponsored by ElevenLabs or Deepgram. Only sell, transfer, resell, provision, or manage services where permitted by each provider's current terms.

## Catalog

### ElevenLabs API

| Package | Price |
|---|---:|
| 50K credits | $7 / month |
| 500K credits | $65 / month |
| 1,000,000 credits | $120 / month |

### Account options

| Product | Price |
|---|---:|
| ElevenLabs Pro Plan | $499 / year |
| Deepgram Account | $99 |
| Deepgram included credit | Up to $200 where eligible |

## Features

- Responsive landing/storefront page
- API pricing cards
- Premium account cards
- Order CTA
- FAQ and compliance disclaimer
- No framework or build step required
- GitHub Pages ready
- Product catalog is editable in `app.js`
- Contact information is easy to replace

## Quick start

Clone the repository:

```bash
git clone https://github.com/YOUR_USERNAME/voice-ai-storefront.git
cd voice-ai-storefront
```

Run a local server:

```bash
python -m http.server 8000
```

Then open:

```text
http://localhost:8000
```

## Customize

### 1. Change products and prices

Edit the `catalog` object in:

```text
app.js
```

### 2. Change Telegram

Current Telegram contact:

```text
https://t.me/christiangrey922
```

To change it later, edit the Telegram URL in `index.html`.

### 3. Change email

Replace:

```text
sales@example.com
```

in both `index.html` and `app.js`.

### 4. Rename the store

Search for:

```text
VoiceStack Store
```

and replace it with your preferred brand.

## Deploy on GitHub Pages

This repository includes a GitHub Actions workflow.

1. Push all files to GitHub.
2. Open **Settings → Pages**.
3. Under **Build and deployment → Source**, select **GitHub Actions**.
4. Push to `main`.
5. The workflow will publish the static site.

## Structure

```text
voice-ai-storefront/
├── .github/
│   └── workflows/
│       └── pages.yml
├── assets/
│   └── favicon.svg
├── .gitignore
├── LICENSE
├── README.md
├── app.js
├── index.html
└── styles.css
```

## Compliance notes

Provider policies can change. Before accepting an order, verify that the planned provisioning/resale/account-transfer method is allowed by the relevant provider.

A safer operating model, when required by provider terms, is to sell setup/support/managed-service work while the customer owns the underlying provider account or API key.

## License

MIT License for the storefront source code.
