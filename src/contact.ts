export const contactEmail = 'jayeshgangurde2012@gmail.com';
export const contactHref = `mailto:${contactEmail}`;

export function createGmailDraft(name: string, email: string, message: string): string {
  const draft = new URL('https://mail.google.com/mail/');
  draft.search = new URLSearchParams({
    view: 'cm',
    fs: '1',
    to: contactEmail,
    su: `Portfolio inquiry from ${name}`,
    body: `${message}\r\n\r\n${name} (${email})`,
  }).toString();

  return draft.href;
}
