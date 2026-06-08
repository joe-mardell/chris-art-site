import { site } from '../config/site.config';

export function enquireOrderLink(title: string): string {
  const subject = `Order enquiry: ${title}`;
  const body = `Hi Chris,

I came across "${title}" on your website and I'd like to order one.

A bit about what I have in mind:
- Size / scale:
- Finish preference (rustic patina / hot-blue / other):
- Indoor or outdoor:
- Rough budget:
- My location (for shipping):
- Timeline:

Looking forward to hearing from you.`;
  return `mailto:${site.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}

export function enquireOriginalLink(title: string): string {
  const subject = `Enquiry: ${title} (original)`;
  const body = `Hi Chris,

I'm interested in the original "${title}" that's listed on your website.

My location (for shipping):
Any questions / notes:

Thanks`;
  return `mailto:${site.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}

export function commissionLink(): string {
  const subject = 'Commission enquiry';
  const body = `Hi Chris,

I'd like to discuss a commission.

Type of piece (sculpture / garden art / painting):
Rough size:
Indoor or outdoor:
Rough budget:
Desired timeline:
My location (for shipping):

Any other details: `;
  return `mailto:${site.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}

export function generalEnquiryLink(): string {
  const subject = 'Enquiry';
  const body = `Hi Chris,\n\n`;
  return `mailto:${site.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}
