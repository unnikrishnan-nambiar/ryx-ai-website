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
  { label: 'Talk to our AI assistant', value: 'Call the voice AI', href: `tel:${site.aiAssistantPhone}` },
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
            <h2 className="font-display text-3xl font-bold tracking-tight">Reach us directly</h2>
            <ul className="mt-6 divide-y divide-rule border-y border-rule">
              {channels.map((c) => (
                <li key={c.label}>
                  <a
                    href={c.href}
                    {...(c.external && { target: '_blank', rel: 'noopener noreferrer' })}
                    className="group block py-5"
                  >
                    <span className="block text-ink-2">{c.label}</span>
                    <span className="tnum mt-0.5 block font-display text-2xl font-bold tracking-tight transition-colors group-hover:text-signal-deep">
                      {c.value}
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div id="early-access" className="scroll-mt-24 rounded-[24px] bg-card p-6 sm:p-10">
            <h2 className="font-display text-3xl font-bold tracking-tight">Tell us about your business</h2>
            <p className="mt-2 text-lg text-ink-2">
              Ferry early access is open, with pricing on request. Premium is coming soon.
            </p>
            <div className="mt-8">
              <EarlyAccessForm />
            </div>
          </div>
        </section>
                {/* Live voice demo (moved from the home page) */}
        <section className="relative overflow-hidden bg-[#070A1F] text-white">
            <div aria-hidden className="absolute inset-0 bg-[radial-gradient(50%_60%_at_80%_50%,rgba(140,156,255,0.25),transparent_70%)]" />
            <div className="container-content relative py-24 sm:py-32">
                <VoiceDemo />
            </div>
        </section>

      </main>
      <Footer />
    </>
  );
}
