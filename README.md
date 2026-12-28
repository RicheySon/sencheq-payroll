<p align="center">
  <img src="frontend/public/brand/og.jpg" alt="sencheq: if you can send a message, you can send money" width="720">
</p>

# sencheq

**If you can send a message, you can send money.**

sencheq is a cross-border digital cheque. You write a cheque for someone in another country, get a link, and send it on WhatsApp, Telegram, Instagram, SMS or email. Whoever holds the link opens it, sees the cheque, and chooses where the money goes. They need no app and no account. If nobody claims it in time, it comes back to you.

**Works in any country.** The money is paid out as USDC, so anyone with a Stellar, Base or Solana wallet can claim it, wherever they live. Senders write the cheque in Ghanaian cedis (GHS), Nigerian naira (NGN) or US dollars (USD) today. Local cash-out (mobile money and bank transfer) is coming soon, starting with Ghana, Nigeria and the United States.

> **Status: early build.** Money moves in USDC on test networks. Wallet payouts work from anywhere; local cash-out is being connected and is not live yet. Regulatory approval for holding and paying out customer funds is still open, so settle it before any real money moves.

## How it works

1. **Write.** Enter the recipient's name and the amount in their currency. Add an optional note, your signature, and an expiry (24 hours, 48 hours or 7 days). The fee is shown before you confirm.
2. **Send the link.** Share it in any chat. Only send it to the person it is for: whoever holds the link can claim.
3. **They open it.** They see the cheque, confirm their email with a 6-digit code if you added one, and paste a wallet address. We recognise the network from the address.
4. **It arrives.** The money lands in their wallet, usually in under a minute. You both see it marked paid.
5. **Or it comes back.** Cancel any time before it is claimed. If it expires unclaimed, it returns to you automatically.

Behind the scenes, every cheque is held safely by a program on Stellar as USDC until it is claimed or sent back. Payouts to Base and Solana go through Circle's service for moving USDC from one network to another. None of this is shown on screen: people see a cheque, a link and a wallet.

## The look

<p>
  <img src="frontend/public/brand/illustrations/feature-send-money.svg" alt="" width="160">
  <img src="frontend/public/brand/illustrations/state-success-sent.svg" alt="" width="160">
  <img src="frontend/public/brand/illustrations/feature-secure.svg" alt="" width="160">
</p>

Bold, blunt, human money. Dark forest green and cream, one electric lime for every action, huge condensed Anton headlines with a single pink marker word, and DM Sans for everything else. The cheque is always the hero, drawn as a real landscape cheque with a PAID stamp. Success rains banknotes.

The full system (colours, parts, screens, motion, voice and accessibility rules) is in **[docs/DESIGN.md](docs/DESIGN.md)**. Brand art lives in `frontend/public/brand/`.

## Principles

- **The user sees a cheque, not a blockchain.** The networks and the holding and paying out of money stay out of the interface.
- **The sender says who. The recipient says where.**
- **Money is locked once and leaves once.** A cheque can be used only one time, and the program on Stellar makes sure of that.
- **Nothing is silently lost.** Every state change is recorded, and unclaimed money goes back.
- **Payout partners can be swapped.** The part that pays out the money is kept separate, so a different partner can be plugged in.

## What was built during Dec 14–29, 2026 (Stellar Hacks: Full Orbit)

Under Section 4.3 of the Stellar Hacks: Full Orbit rules, only work built during **Dec 14–29, 2026** is scored. The original sencheq digital cheque (the program in `contract/cheque`) and the payouts to Base and Solana were built before Dec 14, and they live on the `main` branch of the original `dcablorh/cheque` repository. This repository (`RicheySon/sencheq-payroll`) was created on Dec 27, 2026 from a clean copy of the [`sen_2` branch of `dcablorh/cheque`](https://github.com/dcablorh/cheque/tree/sen_2), taken at that branch's last save from Dec 26, 2026. The full step-by-step history of the payroll work, **70+ saves made between Dec 18 and Dec 26, 2026**, lives on that `sen_2` branch, not in the short history of this repository. That work adds a full **private payroll system for businesses** on top of sencheq. Everything below in this section is part of that new payroll work.

- **Live payroll app:** [https://sencheq-orbit.vercel.app](https://sencheq-orbit.vercel.app)
- **New payroll safe on Stellar (`contract/payroll`):** Each salary is stored on the public record only as a sealed fingerprint, so the amount is not shown there. A one-time code stops the same salary being claimed twice. Each payroll run is paid into its own funded safe, and the employer can get back any money left unclaimed after the deadline. It is live on the Stellar test network (a practice copy of Stellar with no real money) at **[`CDG5MXVNJKNVFYG4VXQCIYRLUZGW52FWTWE3DMTZMMSJE56Q7PL7RFYI`](https://lab.stellar.org/r/testnet/contract/CDG5MXVNJKNVFYG4VXQCIYRLUZGW52FWTWE3DMTZMMSJE56Q7PL7RFYI)**, set up with Circle's test USDC token `CBIELTK6YBZJU5UP2WWQEUCYKLPU6AUNZ2BQ4WWFEIE3USCIHMXQDAMA`.
- **Checked on the Stellar test network (Dec 26, 2026):**
  - Creating a payroll run (`create_batch`, 2 people, 2.00 USDC): [`78ca6f9b98aa0056c06560b84fd5b41337b3febe1e1d0ffcb828d8d72b75d936`](https://stellar.expert/explorer/testnet/tx/78ca6f9b98aa0056c06560b84fd5b41337b3febe1e1d0ffcb828d8d72b75d936) (block `6445269`, network fee 0.0390564 XLM, Stellar's coin)
  - An employee claiming directly (`claim`, 1.00 USDC): [`16dad76f5d927cb41ec8932ecbe78f7e8a6e24d3b644ca008590c94dc2ecb31a`](https://stellar.expert/explorer/testnet/tx/16dad76f5d927cb41ec8932ecbe78f7e8a6e24d3b644ca008590c94dc2ecb31a) (block `6445270`, network fee 0.0096653 XLM)
  - An employee claiming with the network fee paid for them by our service (`claim`, 1.00 USDC): [`2806a5fb66b3456e48e40a5163c67847b91b9ccb793e356d4656ef58059faf06`](https://stellar.expert/explorer/testnet/tx/2806a5fb66b3456e48e40a5163c67847b91b9ccb793e356d4656ef58059faf06) (block `6445271`, network fee 0.0096753 XLM)
  - A reader that copies payroll records from Stellar into our database and can pick up where it left off (the `ledger-sync` server action): it read all 3 records (1 funding + 2 claims = 2.00 USDC), and when run again it did not count any record twice.
- **New server and database parts:** company workspaces, staff roles, invitations, approval rules where a set number of approvers must agree (for example 2 of 3), a block on approving your own payroll, a locked (encrypted) list of people to pay that can be loaded from a spreadsheet file, funding requests, the payroll record reader, repeat payrolls that only create drafts, a capped service that pays claim fees, a self-service area for employees, and limits on how often payroll pages can be called.
- **New website screens:** `/app/organization`, `/app/recipients`, `/app/batches`, `/app/employee`, `/app/audit` (an accountant unlocks the real numbers inside their own browser with a read-only key, checks them, and downloads a spreadsheet file), and `/payroll/claim/[token]`.
- **New security, operations and checking files:** `docs/THREAT_MODEL.md`, `docs/RUNBOOK.md`, `docs/ARCHITECTURE.md`, `docs/DEMO.md`, `docs/CONTRACTS.md`, and `scripts/e2e-payroll-vault.ts`. (The automatic checks on GitHub that were set up on `sen_2` were not copied into this repository.)

## Private payroll for businesses

sencheq now has company workspaces for running payroll:

- **Company workspace** (`/app/organization`): companies, invitations, roles (owner, admin, finance, approver, auditor, employee), approval rules, and a history of every action.
- **People to pay** (`/app/recipients`): load a spreadsheet file, with mistakes shown row by row. Their details are locked (encrypted) when stored (`PAYROLL_DATA_KEY`).
- **Payroll runs** (`/app/batches`): draft, then submit, then approval by the required number of approvers, then a funding request, then confirmed funding. Repeat payrolls only create drafts. Each person gets a claim link. The app checks payments against Stellar using the record reader, which can pick up where it left off.
- **Claim page** (`/payroll/claim/[token]`): the employee signs with their wallet and can claim only once. Our service can pay the network fee up to a set limit, and if that is not available the employee can send the claim directly.
- **Accountant view** (`/app/audit`): read-only. The accountant unlocks the records inside their own browser with a secret read-only key that only the accountant holds, checks the sealed fingerprints on their own computer, and downloads a spreadsheet file ready for tax.

**How private is it:** Individual salaries are hidden from the public record, but not everything is hidden. The sealed fingerprints and the totals are public. A claim is a public payment on Stellar, so it shows the amount that was claimed. Stronger ways of hiding the numbers are on hold until the newer Stellar tools they need (from Stellar's Protocol 30 update) are checked and proven to work. See `docs/STELLAR_2026.md`.

**Picking this up? Start with `docs/HANDOFF.md`.** See also `docs/ARCHITECTURE.md`, `docs/DEMO.md`, `docs/BUILD_STATUS.md`, `docs/INTEGRATION_MAP.md`, `docs/CONTRACTS.md`, `docs/THREAT_MODEL.md`, `docs/RUNBOOK.md` and `docs/RELEASE_CHECKLIST.md`.

## Repository layout

| Path | What it is |
|---|---|
| `frontend/` | The website: landing page (`/`), sender app (`/app`), payroll screens (`/app/...`) and claim pages (`/c/[token]` and `/payroll/claim/[token]`) |
| `api/` | The server: cheques, claims, sign-in, settings, company and payroll-run actions, and a background sender for emails and notices |
| `packages/core` | The main rules: how a cheque moves from one step to the next, money, country routes, records, the outgoing message queue, and database updates |
| `packages/chain` | Talks to Stellar and its programs, signs transactions, and makes sure the same action is never done twice |
| `packages/notify` | Sends email (Brevo), email designs, sign-in codes, and sign-in passes |
| `packages/shared` | Reads settings and writes logs |
| `contract/cheque` | The program on Stellar that holds cheque money until it is claimed or sent back (Rust) |
| `contract/payroll` | The payroll safe program on the Stellar test network used for this hackathon: holds each payroll run's money, lets each employee claim once, and lets the employer take back unclaimed money after the deadline (Rust) |
| `scripts/` | Setting up test network accounts, putting programs on the test network, and full test runs |
| `docs/` | Product, design, deployment and contract documentation |

## Documentation

| Doc | What it covers |
|---|---|
| [docs/DESIGN.md](docs/DESIGN.md) | Brand and design system: colour, type, components, screens, motion, voice |
| [docs/BRAND_PROMPTS.md](docs/BRAND_PROMPTS.md) | Briefs for generating new brand assets that match the system |
| [docs/SETUP.md](docs/SETUP.md) | Local setup: environment, database, email |
| [docs/DEPLOY.md](docs/DEPLOY.md) | Older deployment guide written for Render. The live payroll server and its database now run on Railway instead (see Deploying below) |
| [docs/TECHNICAL.md](docs/TECHNICAL.md) | How the parts of the system fit together |
| [docs/CONTRACT.md](docs/CONTRACT.md) | How the program that holds cheque money on Stellar works |
| [docs/NETWORK.md](docs/NETWORK.md) | Test network program IDs, USDC addresses and recorded payments |
| [docs/SPEC.md](docs/SPEC.md) | Core product specification |
| [docs/PRD.md](docs/PRD.md) | Product requirements (source: `docs/sendcheq_PRD_v4.docx`) |
| [docs/cheque.md](docs/cheque.md) | Build plan for sending to Ghana |
| [docs/moropay.md](docs/moropay.md) | Guide to connecting MoraPay for cashing out and adding money |
| [docs/morapay/](docs/morapay/README.md) | Mirrored MoraPay developer documentation |

## Quick start

Requirements: Node 20+, pnpm 10, Docker (to run the database and the fast memory store used for limits and queues). Rust and its `wasm32v1-none` build option are only needed to build the Stellar programs.

```bash
# 1. install dependencies
pnpm install

# 2. start the database (Postgres) and the memory store (Redis)
docker compose up -d

# 3. create your env file and fill in the blanks
cp .env.example .env

# 4. create test network accounts and fund them (writes the public keys to .env.local)
pnpm bootstrap:testnet

# 5. run the server (port 3001) and the web app (port 3100)
pnpm dev
```

Open http://localhost:3100 and sign in with your email. The server sets up its database tables on start. Without an email service key, sign-in codes are printed to the server console.

### Useful commands

| Command | Does |
|---|---|
| `pnpm dev` | Runs the server and the web app together |
| `pnpm test` | Runs the unit tests in every package |
| `pnpm build` | Builds all packages and the website |
| `pnpm build:contract` | Builds the cheque program for Stellar |
| `pnpm deploy:contract` | Puts the cheque program on the test network |
| `pnpm e2e:contract` | Runs the full cheque flow on the program |
| `pnpm e2e:wallet` | Runs the wallet funding flow end to end |
| `pnpm e2e:cctp` | Creates a test network cheque and claims it to Base or Solana |

## Configuration

All settings live in `.env`. See `.env.example` for the full list with comments. The main groups:

- **Database and fast memory store:** `DATABASE_URL`, `REDIS_URL`
- **Stellar:** `STELLAR_NETWORK`, the addresses of the Stellar servers the app talks to, the USDC issuer, `CHEQUE_CONTRACT_ID`, and the test network account keys
- **Email:** the Brevo email service key (`EMAIL_API_KEY`) for sign-in codes, claim verification and cheque notifications. Set `NEXT_PUBLIC_APP_URL` on the server too, so emails can load their images.
- **Pricing:** `ENABLED_CORRIDORS`, exchange rate settings for each country route, and `FEE_BPS` (130 = 1.3%, default) and `FEE_TREASURY_ADDRESS`
- **Security:** `JWT_SECRET` and `OTP_SALT`. Change both before any shared deployment.
- **Site URL (website):** `NEXT_PUBLIC_APP_URL`, used for link previews. On Vercel it falls back to the production domain if unset.
- **Wallets (website):** `NEXT_PUBLIC_WALLETCONNECT_PROJECT_ID`, a free Reown (WalletConnect) Cloud project id from https://cloud.reown.com. Phone browsers have no wallet extensions, so mobile wallet apps (LOBSTR, Freighter, xBull…) can only connect through WalletConnect. Add your site's domain to the project's allowed domains. It is public and inlined at build time, so rebuild after changing it.

Never commit secret keys. The `.env` files are ignored by git.

## Deploying

The website runs on Vercel, and it is live at [https://sencheq-orbit.vercel.app](https://sencheq-orbit.vercel.app). The server (`api/`) and its database run on Railway, and the server is live at [https://sencheq-payroll-api-production.up.railway.app](https://sencheq-payroll-api-production.up.railway.app) (health check: [/api/health](https://sencheq-payroll-api-production.up.railway.app/api/health)). The payroll screens and the accountant view (which unlocks records inside the browser) work on the website on their own. Company and payroll-run actions that need the server only work when the server and its database are running too. [docs/DEPLOY.md](docs/DEPLOY.md) is an older guide written for Render, so follow the hosting named here instead. Changes to the server (including email designs) need the server put online again, not just the website.

## Status and known limits

- Funding and payouts run on test networks (Stellar test network, Base Sepolia, Solana Devnet), which use practice money only.
- Mobile money (MTN, Telecel, AirtelTigo) and bank payouts go through a plug-in for payout partners, and so far that plug-in is only a pretend version. The claim page shows them as "Coming soon".
- Exchange rates fall back to placeholder values when the rate service cannot be reached. Use live rates before launch.
- The test network program IDs and payment records are listed in [docs/NETWORK.md](docs/NETWORK.md).

## Contributing

Work on a branch, open a pull request into `main`, and keep changes focused. Run `pnpm test` and `pnpm build` before you push. For anything visual, follow [docs/DESIGN.md](docs/DESIGN.md) and check it at phone width.
