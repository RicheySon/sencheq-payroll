import Link from 'next/link';
import { ArrowRight, ArrowUpRight, FileCheck2, Fingerprint, KeyRound, ShieldCheck, Users, ClipboardCheck, ReceiptText } from 'lucide-react';
import { Logo } from '@/components/ui';
import { LandingNav } from '@/components/landing/LandingNav';
import { PlatformTabs } from '@/components/landing/PlatformTabs';
import { SettlementMap } from '@/components/landing/SettlementMap';
import { PaydayMotion } from '@/components/landing/PaydayMotion';
import './landing.css';
import './business.css';

const answers = [
  ['Who can my business pay with Sencheq?', 'Pay employees, freelancers, contractors or suppliers using payroll runs and individual digital cheques. Your recipients claim USDC to a supported wallet using their own payment link.'],
  ['How do my team’s payroll approvals work?', 'Set up a company workspace, invite finance staff and approvers, then define who must approve a payroll batch. Recurring payroll creates drafts for review — it does not send money automatically.'],
  ['Where can recipients receive their money?', 'A recipient opens their claim link and enters a supported wallet address. For individual cheques, Stellar pays out in USDC; Base and Solana are available when cross-chain settlement is enabled. Company payroll batch claims settle on Stellar.'],
  ['What is USDC?', 'USDC is a digital currency designed to track the US dollar. The current preview uses test USDC, which has no monetary value.'],
  ['Can we pay into bank accounts or mobile money?', 'Not yet. Sencheq currently supports testnet wallet payouts. You can quote payments in GHS, NGN or USD, but recipients receive USDC, not local currency in a bank or mobile money account.'],
  ['What happens to unclaimed payments?', 'Set an expiry when issuing a cheque. Cancel an eligible unclaimed cheque or refund funds after expiry. For company payroll batches, funds remaining after the deadline can be refunded. Track payment status in the workspace.'],
  ['Can we pay a contractor or supplier without running payroll?', 'Yes. Write an individual digital cheque with an amount, memo, expiry and claim link. Share it directly with the recipient and track whether they have claimed it.'],
  ['Can we use Sencheq with real money today?', 'The workspace is currently on testnet, a practice network using test USDC with no monetary value. Real-money payments are not available in this preview.'],
];

export default function Home() {
  return <PaydayMotion>
    <LandingNav />
    <main>
      <section className="business-hero">
        <div className="business-shell hero-editorial">
          <p className="section-label">Business payroll &amp; payments · Testnet</p>
          <h1>Pay your team.<br/><em>Across borders.</em></h1>
          <div className="hero-detail">
            <p className="business-lead">Run payroll, pay contractors and suppliers, and track approvals and payment status in one place. Recipients claim USDC to their own digital wallets.</p>
            <div className="business-actions"><Link className="btn-primary" href="/app/payroll">Try payroll with test money <ArrowRight size={17} /></Link><a href="#platform">See what you can do ↓</a></div>
          </div>
          <div className="hero-poster">
            <img src="/brand/redesign/payday-poster.webp" alt="Illustrated network of businesses connected by a winding river and a digital cheque" />
            <div className="poster-stamp"><ShieldCheck size={28}/><span>APPROVE.<br/>PAY.</span></div>
          </div>
        </div>
      </section>

      <section id="how-it-works" className="business-shell business-section">
        <div className="business-heading"><p className="section-label">How payroll works</p><h2>From your payroll list<br />to your team’s wallets.</h2></div>
        <div className="pay-stages">
          <article><Users className="stage-icon" aria-hidden/><h3>Add the people you pay</h3><p>Import your employees and contractors from a CSV or enter them individually. Keep a recipient directory and prepare recurring payroll drafts.</p></article>
          <article><ClipboardCheck className="stage-icon" aria-hidden/><h3>Review and approve</h3><p>Set payment amounts, review fees and funding totals, and configure approval rules in your company workspace before signing with your wallet.</p></article>
          <article><ReceiptText className="stage-icon" aria-hidden/><h3>Send and track</h3><p>Share individual claim links. See which payments have been claimed, track refunds and export records for your finance team.</p></article>
        </div>
      </section>

      <section className="business-shell feature-spread" id="security">
        <article className="feature-panel private-panel">
          <p className="section-label">Payroll privacy</p><h2>Keep salary records private.</h2>
          <p>Give employees individual claim links rather than sharing a salary list. Company payroll protects recipient records and hides individual salary amounts in the batch record. When funds are claimed on Stellar, the transfer amount is public.</p>
          <div className="record-art" aria-label="Illustrative encrypted payroll report"><div><FileCheck2 /><strong>Payroll report</strong><span>Encrypted</span></div><div><span>Recipient amount</span><b aria-label="hidden">••••••</b></div><div><KeyRound /><span>Opens with a viewing key</span></div></div>
          <Link href="/app/batches">See payroll batches <ArrowUpRight size={16} /></Link>
        </article>
        <article className="feature-panel agent-panel">
          <p className="section-label">Automated invoice payments</p><h2>Approve invoices before an agent pays.</h2>
          <p>Set a recipient and spending limit for an invoice. An authorised agent can trigger the payment only with that matching invoice, and your team has 15 minutes to stop it before release.</p>
          <div className="record-art" aria-label="Example agent payment"><div><FileCheck2 /><strong>Invoice 024</strong><span>Example</span></div><div><span>Approved cap · before fees</span><b>250 USD</b></div><div><ShieldCheck /><span>15-minute veto window</span></div></div>
          <Link href="/app/agents">Explore invoice automation <ArrowUpRight size={16} /></Link>
        </article>
      </section>

      <section className="treasury-band"><div className="business-shell business-split"><div><p className="section-label">Treasury</p><h2>Plan your payroll funding.</h2></div><div><p>Check your USDC wallet balance, estimate how much your next payroll needs and compare exchange rates. Model potential reserve earnings; a configured testnet pool also lets you supply or withdraw test USDC.</p><Link href="/app/treasury">Open treasury <ArrowUpRight size={16} /></Link></div></div></section>

      <section id="platform" className="platform-band"><div className="business-shell business-section"><div className="business-heading"><p className="section-label">Product walkthrough · Illustrative data</p><h2>What your business<br/>can do with Sencheq.</h2></div><PlatformTabs /></div></section>

      <section className="control-section"><div className="business-shell business-split"><div><p className="section-label">Payment controls</p><h2>Your team stays in control of every payment.</h2></div><div className="control-list">
        <article><Fingerprint /><div><h3>Company approval rules</h3><p>Invite finance staff and approvers. Require the right people to approve company payroll batches before funding. Sign with your funding wallet.</p></div></article>
        <article><ShieldCheck /><div><h3>Recover unclaimed funds</h3><p>Individual cheques hold funds until they are claimed or refunded. Cancel eligible unclaimed cheques and refund remaining funds after expiry.</p></div></article>
        <article><KeyRound /><div><h3>Records for your accountant</h3><p>Share encrypted reports with a reviewer using a viewing key. Your accountant can review payroll records and export a CSV without payment authority.</p></div></article>
      </div></div></section>

      <section id="corridors" className="business-shell business-section"><div className="business-split corridor-intro"><div className="business-heading"><p className="section-label">Currencies and payout networks</p><h2>Set pay in familiar currencies.</h2></div><figure className="settlement-figure"><figcaption><span>Settlement routes</span><span>USDC</span></figcaption><SettlementMap /><p>USDC wallet payouts · Network availability varies</p></figure></div><div className="pay-stages">
        <article><h3>Set the amount</h3><p>Quote individual cheques and standard pay runs in Ghanaian cedis, Nigerian naira or US dollars. Review the USDC equivalent before funding.</p></article>
        <article><h3>Recipients claim in USDC</h3><p>Recipients claim from their own link. Company payroll uses Stellar; standard cheques can also support Base or Solana when enabled.</p></article>
        <article><h3>Track payment status</h3><p>Recipients can check their payment status and receipt. Finance teams can track outstanding and completed payments from the dashboard.</p></article>
      </div></section>

      <section id="questions" className="business-shell business-section faq-grid"><div><p className="section-label">Questions</p><h2>Questions businesses ask</h2></div><div className="faq-list">{answers.map(([q,a]) => <details key={q}><summary>{q}<span className="faq-plus" aria-hidden /></summary><p>{a}</p></details>)}</div></section>
      <section className="business-end"><div className="business-shell"><h2>Run your next payroll with Sencheq.</h2><Link href="/app/payroll" className="btn-primary">Try payroll with test money <ArrowRight size={17} /></Link></div></section>
    </main>
    <footer className="business-shell business-footer"><Logo /><span>Business payroll &amp; payments · Testnet</span><Link href="/app/payroll">Payroll</Link><Link href="/app">One-off payments</Link><Link href="/app/agents">Agents</Link><Link href="/app/treasury">Treasury</Link><Link href="/app/audit">Audit</Link></footer>
  </PaydayMotion>;
}
