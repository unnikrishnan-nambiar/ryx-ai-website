import Nav from '@/components/Nav';
import Footer from '@/components/Footer';
import PageHero from '@/components/PageHero';
import EarlyAccessForm from '@/components/EarlyAccessForm';
import VoiceDemo from '@/components/visuals/VoiceDemo';
import { mailto, site } from '@/data/site';
import { pageMetadata } from '@/lib/metadata';

export const metadata = pageMetadata(
  '/contact',
  'Contact - RYX AI',
  'Book a free discovery call with RYX AI, the AI consultancy for growing businesses, or request early access to Ferry.'
);

const channels = [
  {
    label: 'Book a discovery call',
    value: 'Ask for a time by email',
    href: mailto('Book a discovery call', "Hi RYX AI, I'd like to book a discovery call. Here's a bit about my business:\n\n"),
  },
  { label: 'Email', value: site.email, href: `mailto:${site.email}` },
  { label: 'WhatsApp', value: 'Message us on WhatsApp', href: site.whatsappUrl, external: true },
  { label: 'Phone', value: 'Call us', href: `tel:${site.phone}` },
];

export default function ContactPage() {
  return (
    <>
      <Nav />
      <main id="main">
        <PageHero
          title="Book a discovery call"
          intro="30 minutes, free. Tell us about your business and we’ll tell you honestly where AI can help, where it can’t, and what we’d do first. We usually reply within one working day."
        />

        <section className="container-content grid gap-12 py-16 sm:py-24 lg:grid-cols-[1fr_1.3fr] lg:gap-20">
          <div>
            <h2 className="font-display text-3xl font-semibold tracking-tight">Reach us directly</h2>
            <ul className="mt-6 divide-y divide-rule border-y border-rule">
              {channels.map((c) => (
                <li key={c.label}>
                  <a
                    href={c.href}
                    {...(c.external && { target: '_blank', rel: 'noopener noreferrer' })}
                    className="group block py-5"
                  >
                    <span className="block text-ink-2">{c.label}</span>
                    <span className="tnum mt-0.5 block font-display text-2xl font-semibold tracking-tight transition-colors group-hover:text-signal-deep">
                      {c.value}
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div id="early-access" className="scroll-mt-24 rounded-2xl border border-rule bg-paper p-6 sm:p-10">
            <h2 className="font-display text-3xl font-semibold tracking-tight">Tell us about your business</h2>
            <p className="mt-2 text-lg text-ink-2">
              Discovery calls, Ferry early access or any question. We reply within one working day.
            </p>
            <div className="mt-8">
              <EarlyAccessForm />
            </div>
          </div>
        </section>

        {/* Voice demo (moved from the home page) */}
        <section className="border-t border-rule bg-paper">
          <div className="container-content py-20 sm:py-24">
            <VoiceDemo />
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
