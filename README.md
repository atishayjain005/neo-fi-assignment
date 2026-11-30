# NeoFi INR conversion demo

A React portfolio assignment that converts an INR amount to an estimated token quantity using **fixed illustrative prices**, retained from the original assignment. These are not live quotes. Fees, purchases, wallet connections, and trading are not implemented. Original token labels are retained; this is not a current asset directory.

## Run and verify

Use Node.js 22 and Yarn Classic 1.22.22:

```sh
yarn install --frozen-lockfile
yarn dev --host 127.0.0.1
```

```sh
yarn test
yarn lint
yarn build
yarn playwright install chromium
yarn test:browser
```

Browser tests serve the production build; run `yarn build` first. No API key, account, environment variable, database, or paid service is required. There is no separate TypeScript checker. The stack is React, Emotion, React Bootstrap, and Vite.

## Behavior

- Token quantity is INR divided by the selected token's demo INR unit price.
- Changing tokens retains the original amount; clearing the amount gives zero.
- Negative, non-finite, and amounts above JavaScript's maximum safe integer are rejected. Fractional INR is supported. Results use JavaScript floating-point arithmetic, not settlement-grade decimal accounting.
- Inputs have accessible labels. The mobile menu supports Enter, Escape, and focus restoration. Unimplemented navigation, purchase, and wallet actions are visibly unavailable.
- Narrow layouts wrap prices and keep input values scrollable within their controls.

## Deployment and remaining work

Existing Netlify site: https://strong-dodol-30854e.netlify.app/

Build command: `yarn build`; publish directory: `dist`. Use only the existing free hosting setup. A successful local build or PR does not prove deployment. After a preview or production deployment, verify the served converter, token switching, validation, keyboard menu, and 320px layout. This branch has not been merged into production.

`netlify.toml` pins Node 22 and Yarn 1.22.22 to match CI. The previous hosting default selected Node 16.20.2, which failed dependency installation because Playwright requires Node 18 or newer. Keep the repository runtime configuration aligned with CI when updating tooling.

Compatible dependency updates reduced the November 30, 2026 Yarn audit from 97 findings (including two critical) to 13 (two high, eight moderate, three low). Remaining findings concern the legacy Vite/esbuild development toolchain. Keep development/preview servers on loopback; a supported toolchain migration remains release work. Do not use force updates without checking compatibility.

See [the improvement record](docs/improvement-log.md) for ideas, status, risk, and release follow-up.
