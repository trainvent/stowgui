# StowGUI website

Source of [stowgui.com](https://stowgui.com): the product page, downloads and purchase flow for StowGUI, a desktop app for GNU Stow. The app itself is developed in a separate private repository.

The homepage canonical and language-alternate metadata, the localized demo presentation, app purchase-entry pages, dependency maintenance notes, StowGUI distribution license and Flathub screenshot selection were created or revised with AI assistance from OpenAI.

- `app/`, `dictionaries/`, `lib/` – the Next.js site (static export, English and German), styled with [Arcubic](https://github.com/trainvent/arcubic)
- `worker/` – Cloudflare Worker that turns Stripe payments into license keys and emails them

## Demo

[![StowGUI demo: linked packages alongside the home and Stow folders](public/screenshots/showcase.png)](https://youtu.be/F5KQw3rt2rY)

[Watch the 58-second demo on YouTube](https://youtu.be/F5KQw3rt2rY): scripts, links,
working copies and settings, demonstrated with isolated example files.

## Develop

Requires Node 24.

```sh
npm ci
npm run dev        # http://localhost:3000
npm run build      # static site in out/
```

For the complete local purchase test, run `npm run dev:checkout`. It starts the
website, Stripe test-checkout forwarding, a separate local license database and
an email/PDF preview. See [local checkout testing](docs/dev/local-checkout.md)
for test cards, activation and refunds. No real charge or email is sent.

Use `.env.example` only when configuring the website separately.

Worker:

```sh
cd worker
npm ci
npm test
```

See [docs/dev/deploy.md](docs/dev/deploy.md) for hosting and [docs/dev/selling.md](docs/dev/selling.md) for the payment and license setup.

## License

Website code: MIT. StowGUI itself is commercial software.
