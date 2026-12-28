'use client';

import { FlowMark } from '@/components/art/FlowMark';
import Link from 'next/link';
import { useEffect, useRef } from 'react';
import { ArrowUpRight, Check, FileLock2, Landmark, Banknote, Ticket, Workflow } from 'lucide-react';
const TABS = [
  {
    id: 'payroll',
    label: 'Payroll',
    icon: Banknote,
    href: '/app/payroll',
    title: 'Run payroll for your entire team.',
    body: 'Import your team, review payment amounts and fees, then fund the run from your wallet. Each person receives their own claim link. For multi-person approvals and recurring payroll drafts, use company payroll batches.',
  },
  {
    id: 'cheques',
    label: 'Cheques',
    icon: Ticket,
    href: '/app',
    title: 'Pay a contractor or supplier directly.',
    body: 'Create an individual digital cheque with an amount, memo and expiry. Share the claim link directly with the recipient and track when they claim the payment.',
  },
  {
    id: 'treasury',
    label: 'Treasury',
    icon: Landmark,
    href: '/app/treasury',
    title: 'Know how much you need to fund.',
    body: 'Check your USDC funding wallet, compare exchange rates and plan cash reserves ahead of payroll. Model potential reserve earnings without treating them as guaranteed.',
  },
  {
    id: 'agents',
    label: 'Agents',
    icon: Workflow,
    href: '/app/agents',
    title: 'Delegate an invoice payment with limits.',
    body: 'Approve a recipient, invoice and spending cap. An authorised agent can trigger only the matching invoice payment, with a 15-minute window for your team to stop it.',
  },
  {
    id: 'audit',
    label: 'Audit',
    icon: FileLock2,
    href: '/app/audit',
    title: 'Reconcile payments with your finance team.',
    body: 'Export encrypted payment reports and open them locally with a viewing key. Review company payroll records in the audit workspace and export a CSV for your accountant.',
  },
] as const;

type TabId = (typeof TABS)[number]['id'];

export function PlatformTabs() {
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const host = root.current!;
    const nav = host.querySelector<HTMLElement>('.tab-list')!;
    const header = document.querySelector<HTMLElement>('.business-site .nav-wrap');
    const cards = Array.from(host.querySelectorAll<HTMLElement>('.tab-panel'));
    const links = Array.from(nav.querySelectorAll('a'));
    let current = -1, step = 400, top = 0, pinned = false, frame = 0;

    function select(index: number) {
      if (current === index) return;
      host.dataset.direction = index < current ? 'backward' : 'forward';
      current = index;
      cards.forEach((card, i) => {
        const active = i === index;
        card.dataset.active = String(active);
        card.toggleAttribute('inert', pinned && !active);
        if (pinned && !active) card.setAttribute('aria-hidden', 'true');
        else card.removeAttribute('aria-hidden');
        if (active) links[i].setAttribute('aria-current', 'location');
        else links[i].removeAttribute('aria-current');
      });
    }

    function update() {
      frame = 0;
      const progress = top - host.getBoundingClientRect().top;
      if (pinned) select(Math.max(0, Math.min(cards.length - 1, Math.floor((progress + step * .25) / step))));
      else {
        let index = 0;
        cards.forEach((card, i) => { if (card.getBoundingClientRect().top <= top + 160) index = i; });
        select(index);
      }
    }

    function schedule() {
      if (!frame) frame = requestAnimationFrame(update);
    }

    function measure() {
      top = (header?.offsetHeight ?? 0) + 8;
      step = Math.max(220, Math.min(500, innerHeight * .57));
      host.style.setProperty('--walkthrough-top', top + 'px');
      host.style.setProperty('--walkthrough-travel', (step * (cards.length - .45)) + 'px');
      // Measure the natural height of the tallest panel, even when not pinned.
      const required = nav.offsetHeight + Math.max(...cards.map(card => card.offsetHeight)) + 14;
      const next = required <= innerHeight - top - 12;
      if (pinned !== next || !host.hasAttribute('data-pinned')) {
        pinned = next;
        host.dataset.pinned = String(pinned);
        current = -1;
      }
      update();
    }

    function onLink(event: MouseEvent) {
      const index = links.indexOf(event.currentTarget as HTMLAnchorElement);
      if (!pinned || index < 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      const target = scrollY + host.getBoundingClientRect().top - top + index * step;
      scrollTo({ top: target, behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth' });
    }
    links.forEach(link => link.addEventListener('click', onLink));
    const resize = new ResizeObserver(measure);
    if (header) resize.observe(header);
    resize.observe(nav);
    cards.forEach(card => resize.observe(card));
    measure();
    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', measure);
    return () => {
      resize.disconnect();
      cancelAnimationFrame(frame);
      links.forEach(link => link.removeEventListener('click', onLink));
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', measure);
    };
  }, []);

  return (
    <div className="platform-tabs walkthrough" ref={root}>
      <div className="walkthrough-stage">
        <nav className="tab-list" aria-label="Business features">
          {TABS.map(t => (
            <a key={t.id} className="tab-btn" href={'#panel-' + t.id}
              aria-current={t.id === 'payroll' ? 'location' : undefined}>
              <FlowMark name={t.id} />{t.label}
            </a>
          ))}
        </nav>
        <div className="walkthrough-panels">
          {TABS.map(tab => (
            <article key={tab.id} className="tab-panel" id={'panel-' + tab.id}
              aria-labelledby={'title-' + tab.id} data-active={tab.id === 'payroll'}>
              <div className="tab-panel-copy">
                <h3 id={'title-' + tab.id}>{tab.title}</h3>
                <p>{tab.body}</p>
                <Link href={tab.href} className="link-quiet tab-panel-link">
                  Open {tab.label.toLowerCase()} <ArrowUpRight size={16} aria-hidden />
                </Link>
              </div>
              <div className="tab-mock" aria-hidden><Mock id={tab.id} /></div>
            </article>
          ))}
        </div>
      </div>
      <div className="walkthrough-travel" aria-hidden="true" />
    </div>
  );
}

/* Product mocks: small, calm UI cards in the same paper-and-hairline language as the app. */
function Mock({ id }: { id: TabId }) {
  if (id === 'payroll') {
    const people = [
      ['Ama Owusu', 'Ghana', '$', '1,240.00'],
      ['Tunde Adeyemi', 'Nigeria', '$', '980.00'],
      ['Maya Santos', 'Philippines', '$', '1,150.00'],
      ['Nia Kamau', 'Kenya', '$', '820.00'],
    ];
    return (
      <div className="mock-card">
        <div className="mock-head">
          <span className="mock-title">Team payroll</span>
          <span className="mock-tag">March</span>
        </div>
        <ul className="mock-list">
          {people.map(([name, country, symbol, amount]) => (
            <li key={name} className="mock-row">
              <span className="mock-avatar">{name.charAt(0)}</span>
              <span className="mock-who">
                <strong>{name}</strong>
                <span>{country}</span>
              </span>
              <span className="mock-amount">
                {symbol}
                {amount}
              </span>
              <span className="mock-check">
                <Check size={13} strokeWidth={3} aria-hidden />
              </span>
            </li>
          ))}
        </ul>
        <div className="mock-total">
          <span>4 cheques · fee shown before you confirm</span>
          <strong>$4,190.00</strong>
        </div>
      </div>
    );
  }

  if (id === 'cheques') {
    return (
      <div className="mock-card">
        <div className="mock-cheque">
          <div className="mock-cheque-top">
            <span className="mock-title">sencheq</span>
            <span className="mock-mono">No. CHQ-7K2M9P</span>
          </div>
          <p className="mock-cheque-label">Pay to the order of</p>
          <p className="mock-cheque-payee">Kojo Mensah</p>
          <div className="mock-cheque-amount">GHS 4,200.00</div>
          <p className="mock-cheque-words">Four thousand two hundred cedis only</p>
          <div className="mock-cheque-sign">A. Owusu</div>
        </div>
        <div className="mock-link">
          <span className="mock-mono">sencheq.app/c/…7K2M</span>
          <span className="mock-copy">Copy link</span>
        </div>
      </div>
    );
  }

  if (id === 'treasury') {
    return (
      <div className="mock-card">
        <div className="mock-balance">
          <span className="mock-label">Funding wallet</span>
          <strong className="mock-big">12,480.00 USDC</strong>
          <span className="mock-sub">Stellar · test network</span>
        </div>
        <ul className="mock-list">
          {[
            ['Ghana', 'GHS', '15.10'],
            ['Nigeria', 'NGN', '1,480.25'],
            ['United States', 'USD', '1.00'],
          ].map(([name, code, rate]) => (
            <li key={code} className="mock-row mock-row-flat">
              <span className="mock-who">
                <strong>{name}</strong>
                <span>{code} per USDC</span>
              </span>
              <span className="mock-amount">{rate}</span>
            </li>
          ))}
        </ul>
        <div className="mock-total">
          <span>Estimated reserve earnings · 30 days</span>
          <strong>—</strong>
        </div>
      </div>
    );
  }

  if (id === 'agents') {
    return (
      <div className="mock-card">
        <div className="mock-head">
          <span className="mock-title">Invoice queue</span>
          <span className="mock-tag">2 waiting</span>
        </div>
        <ul className="mock-list">
          {[
            ['Invoice 204', 'Studio Kente · design', '₵ 2,800.00', 'Approve'],
            ['Invoice 205', 'Ama Owusu · contract', '₵ 4,200.00', 'Approve'],
            ['Invoice 203', 'Kofi Boateng · travel', '₵ 610.00', 'Queued'],
          ].map(([title, who, amount, state]) => (
            <li key={title} className="mock-row">
              <span className="mock-who">
                <strong>{title}</strong>
                <span>{who}</span>
              </span>
              <span className="mock-amount">{amount}</span>
              <span className={`mock-state ${state === 'Queued' ? 'is-on' : ''}`}>{state}</span>
            </li>
          ))}
        </ul>
        <div className="mock-total">
          <span>Next pay run</span>
          <strong>Friday</strong>
        </div>
      </div>
    );
  }

  return (
    <div className="mock-card">
      <div className="mock-head">
        <span className="mock-title">Payroll report</span>
        <span className="mock-tag">Encrypted</span>
      </div>
      <div className="mock-file">
        <FileLock2 size={20} aria-hidden />
        <span>
          <strong>run-march.sencheq</strong>
          <span>42 cheques · opens on your device</span>
        </span>
      </div>
      <label className="mock-label" htmlFor="mock-key">
        Viewing key
      </label>
      <div className="mock-key" id="mock-key">
        ••••••••••••••••
      </div>
      <div className="mock-total">
        <span>Status</span>
        <strong>Ready to open</strong>
      </div>
    </div>
  );
}
