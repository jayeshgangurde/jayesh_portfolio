import { useEffect, useRef, useState } from 'react';
import type { CSSProperties, FormEvent } from 'react';
import { contactEmail, contactHref, createGmailDraft } from './contact';

const copyMessages = {
  idle: '',
  copied: 'Email address copied.',
  selected: 'Copy the selected email address.',
  manual: 'Select and copy the email address above.',
};

export default function Contact() {
  const emailLink = useRef<HTMLAnchorElement>(null);
  const copyReset = useRef<number | undefined>(undefined);
  const [copyStatus, setCopyStatus] = useState<keyof typeof copyMessages>('idle');
  const emailCopied = copyStatus === 'copied';

  useEffect(() => () => window.clearTimeout(copyReset.current), []);

  async function copyEmailAddress() {
    try {
      await navigator.clipboard.writeText(contactEmail);
      window.clearTimeout(copyReset.current);
      setCopyStatus('copied');
      copyReset.current = window.setTimeout(() => setCopyStatus('idle'), 1800);
    } catch {
      window.clearTimeout(copyReset.current);
      const selection = window.getSelection();
      if (emailLink.current && selection) {
        const range = document.createRange();
        range.selectNodeContents(emailLink.current);
        selection.removeAllRanges();
        selection.addRange(range);
        setCopyStatus('selected');
      } else {
        setCopyStatus('manual');
      }
    }
  }

  return (
    <section className="band contact" id="contact">
      <div className="wrap two-col">
        <div data-reveal="">
          <p className="kicker">Contact</p>
          <h2 className="section-title">Let’s <em>talk.</em></h2>
          <p className="contact-intro">I’m open to React and frontend developer roles in Pune, Mumbai, Bengaluru, and on remote teams.</p>
          <ul className="contact-links">
            <li>
              <div className="contact-email-row">
                <a ref={emailLink} className="text-link" id="contact-email" href={contactHref}>{contactEmail}</a>
                <button
                  className="icon-button copy-email"
                  type="button"
                  aria-label="Copy email"
                  data-copied={emailCopied ? '' : undefined}
                  onClick={copyEmailAddress}
                >
                  <svg className="copy-email-symbol" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden="true">
                    <rect x="8" y="8" width="12" height="12" rx="2" />
                    <path d="M16 8V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h2" />
                  </svg>
                  <svg className="copy-email-check" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="m5 12 4.5 4.5L19 7" />
                  </svg>
                  <span className="copy-email-tooltip" aria-hidden="true">Copy email</span>
                </button>
              </div>
              <p className={emailCopied ? 'visually-hidden' : 'meta'} role="status">{copyMessages[copyStatus]}</p>
            </li>
            <li><a className="text-link" href="tel:+918999700271">+91 89997 00271</a></li>
            <li><a className="text-link" href="https://linkedin.com/in/jayeshgangurde" target="_blank" rel="noopener">Connect on LinkedIn <span className="arrow" aria-hidden="true">↗</span></a></li>
          </ul>
        </div>
        <ContactForm />
      </div>
    </section>
  );
}

export function ContactForm({ popup = false }: { popup?: boolean }) {
  const prefix = popup ? 'popup-' : '';
  const [draftUrl, setDraftUrl] = useState('');

  function openGmailDraft(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const fields = new FormData(event.currentTarget);
    const name = String(fields.get('name') ?? '');
    const email = String(fields.get('email') ?? '');
    const message = String(fields.get('message') ?? '');

    const url = createGmailDraft(name, email, message);
    setDraftUrl(url);
    window.open(url, '_blank', 'noopener,noreferrer');
  }

  return (
    <form
      className="contact-form"
      id={prefix + "contact-form"}
      method="post"
      data-reveal={popup ? undefined : ""}
      style={{ '--delay': '.08s' } as CSSProperties}
      onSubmit={openGmailDraft}
    >
      <div className="form-row">
        <label htmlFor={prefix + "name"}>Your name
          <input id={prefix + "name"} name="name" autoComplete="name" required />
        </label>
        <label htmlFor={prefix + "email"}>Your email
          <input id={prefix + "email"} name="email" type="email" autoComplete="email" required />
        </label>
      </div>
      <label htmlFor={prefix + "message"}>Message
        <textarea id={prefix + "message"} name="message" rows={5} required />
      </label>
      <button className="button" type="submit">Open Gmail Draft <span className="arrow" aria-hidden="true">↗</span></button>
      <p className="meta" id={prefix + "form-status"} role="status" hidden={!draftUrl}>
        Review and send your draft in Gmail. {draftUrl && <a className="text-link" href={draftUrl} rel="noreferrer">Open it in this tab</a>}
      </p>
    </form>
  );
}
