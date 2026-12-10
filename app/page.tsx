import Link from 'next/link';
import Nav from '@/components/Nav';
import Footer from '@/components/Footer';
import CtaBand from '@/components/CtaBand';
import Faq from '@/components/Faq';
import Button from '@/components/ui/Button';
import Reveal from '@/components/motion/Reveal';
import BrowserFerry from '@/components/visuals/BrowserFerry';
import LeadsDashboard from '@/components/visuals/LeadsDashboard';
import { useCases } from '@/data/useCases';
import { method, pillars } from '@/data/services';

// The home page is kept short on purpose: what we do, proof it works, how we
// engage, and the questions buyers ask. Detail lives on the inner pages
// (calculator and video on /ferry, the voice demo on /contact, all twelve
// use cases on /solutions).

const pillarItems: Record<string, string[]> = {
    train: ['Hands-on training for every team', 'AI opportunity audit and roadmap', 'Prompt libraries and team assistants'],
    build: ['A 30-day pilot on one real problem', 'Connected to your CRM, WhatsApp and phone', 'Run and improved by us, every week'],
    solutions: ['Ferry, the AI salesperson for websites', 'Instant lead callbacks and follow-ups', 'Booking reminders and daily reports'],
    grow: ['Social media posts, every week', 'Branding your AI follows', 'Ad campaigns on Meta and Google']
};

const facts = [
    ['30 days', 'from first call to a live pilot'],
    ['3 channels', 'website, WhatsApp and phone'],
    ['Weekly', 'reviews of results and fixes to the AI']
];

const featured = ['chatbot-crm', 'instant-lead-callback', 'whatsapp-enquiry-assistant', 'booking-reminders', 'document-extraction', 'owner-daily-brief'];

const homeFaq = [
    {
        q: 'What happens on the discovery call?',
        a: 'It’s 30 minutes with the people who would do the work. We ask how leads reach you, where your team loses time and what you measure. You leave with two or three places AI could pay off, or an honest answer that it can’t yet.'
    },
    {
        q: 'How much does it cost?',
        a: 'Training and audits are a fixed fee. A pilot has a fixed scope and price agreed before we start. Build and run is a monthly fee. You get a written quote after the discovery call, before any work begins.'
    },
    {
        q: 'How soon will we see results?',
        a: 'A pilot goes live on one real problem within 30 days, measured against where you started. You decide whether to scale it once you have seen the numbers.'
    },
    {
        q: 'Do we need a technical team?',
        a: 'No. We set up, connect and run everything. Your team only needs to tell us how the business works and review what the AI does in the first weeks.'
    },
    {
        q: 'What happens to our data?',
        a: 'We connect only the tools a job needs, and our agents answer only from content you approve. Every agent is tested on real scenarios before your customers see it.'
    }
];

export default function Home() {
    const picks = featured.map((slug) => useCases.find((u) => u.slug === slug)!).filter(Boolean);

    return (
        <>
            <Nav />
            <main id="main">
                {/* Hero */}
                <section className="bg-white">
                    <div className="container-content grid items-center gap-14 pb-20 pt-12 sm:pt-20 lg:grid-cols-[1.05fr_1fr] lg:gap-16 lg:pb-28">
                        <div>
                            <h1 className="hero-in headline max-w-[640px] text-[44px] sm:text-[64px] lg:text-[72px]">AI that does real work in your business.</h1>
                            <p className="hero-in lede mt-6 max-w-[540px] text-ink-2" style={{ animationDelay: '100ms' }}>
                                RYX AI is an AI consultancy. We train your team, build AI into your sales, marketing and operations, and run it for you.
                            </p>
                            <div className="hero-in mt-9 flex flex-wrap gap-3" style={{ animationDelay: '180ms' }}>
                                <Button href="/contact?interest=discovery#early-access">Book a discovery call</Button>
                                <Button href="/services" variant="outline">
                                    See our services
                                </Button>
                            </div>
                            <dl className="hero-in mt-14 grid max-w-[600px] grid-cols-3 gap-6 border-t border-rule pt-6" style={{ animationDelay: '260ms' }}>
                                {facts.map(([k, v]) => (
                                    <div key={k}>
                                        <dt className="font-display text-xl font-semibold tracking-tight sm:text-2xl">{k}</dt>
                                        <dd className="mt-1 text-sm leading-snug text-ink-3">{v}</dd>
                                    </div>
                                ))}
                            </dl>
                        </div>
                        <div className="hero-in" style={{ animationDelay: '200ms' }}>
                            <BrowserFerry />
                        </div>
                    </div>
                </section>

                {/* What we do */}
                <section className="border-y border-rule bg-paper">
                    <div className="container-content py-20 sm:py-28">
                        <Reveal className="grid gap-6 lg:grid-cols-[1fr_1fr] lg:items-end">
                            <h2 className="headline max-w-[560px] text-[34px] sm:text-[48px]">Four ways we put AI to work for you</h2>
                            <p className="lede max-w-[520px] text-ink-2 lg:justify-self-end">
                                Start wherever you are. Most clients begin with training or a pilot and grow from there once it has paid off.
                            </p>
                        </Reveal>
                        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
                            {pillars.map((p, i) => (
                                <Reveal key={p.id} delay={i * 80}>
                                    <article className="flex h-full flex-col rounded-2xl border border-rule bg-white p-6">
                                        <h3 className="font-display text-xl font-semibold tracking-tight">{p.title}</h3>
                                        <p className="mt-3 leading-relaxed text-ink-2">{p.promise}</p>
                                        <ul className="mt-5 space-y-2 text-[15px] text-ink-2">
                                            {pillarItems[p.id].map((item) => (
                                                <li key={item} className="flex gap-2.5">
                                                    <span aria-hidden className="mt-[9px] h-1 w-1 shrink-0 rounded-full bg-signal" />
                                                    {item}
                                                </li>
                                            ))}
                                        </ul>
                                        <Link
                                            href={`/services#${p.id}`}
                                            className="mt-auto pt-6 text-[15px] font-semibold text-signal-deep hover:text-ink"
                                        >
                                            Learn more <span aria-hidden>→</span>
                                        </Link>
                                    </article>
                                </Reveal>
                            ))}
                        </div>
                    </div>
                </section>

                {/* Proof: the product */}
                <section className="bg-white">
                    <div className="container-content grid items-center gap-14 py-20 sm:py-28 lg:grid-cols-[1fr_1.15fr] lg:gap-20">
                        <Reveal>
                            <h2 className="headline text-[34px] sm:text-[48px]">Every conversation becomes a lead you can see</h2>
                            <p className="lede mt-5 max-w-[500px] text-ink-2">
                                Our agents answer customers on your website, WhatsApp and phone, then hand your team a clear picture of who asked, what they
                                want and what happens next.
                            </p>
                            <ul className="mt-8 divide-y divide-rule border-y border-rule">
                                {[
                                    ['Answered in seconds', 'Day or night, from your own content.'],
                                    ['Qualified for you', 'Budget, need and timeline, asked naturally.'],
                                    ['Booked and logged', 'Meetings in your calendar, contacts in your CRM.']
                                ].map(([t, b]) => (
                                    <li key={t} className="grid gap-1 py-4 sm:grid-cols-[200px_1fr]">
                                        <span className="font-semibold">{t}</span>
                                        <span className="text-ink-2">{b}</span>
                                    </li>
                                ))}
                            </ul>
                        </Reveal>
                        <Reveal delay={120}>
                            <LeadsDashboard />
                        </Reveal>
                    </div>
                </section>

                {/* Use cases */}
                <section className="border-y border-rule bg-paper">
                    <div className="container-content py-20 sm:py-28">
                        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
                            <div>
                                <h2 className="headline max-w-[640px] text-[34px] sm:text-[48px]">Jobs our AI already does</h2>
                                <p className="lede mt-4 max-w-[520px] text-ink-2">Six of the twelve we set up most often.</p>
                            </div>
                            <Button href="/solutions" variant="outline">
                                See all twelve
                            </Button>
                        </div>
                        <ul className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                            {picks.map((u, i) => (
                                <Reveal as="li" key={u.slug} delay={(i % 3) * 80}>
                                    <Link
                                        href={`/solutions/${u.slug}`}
                                        className="group flex h-full flex-col rounded-2xl border border-rule bg-white p-6 transition-colors hover:border-ink/30"
                                    >
                                        <span className="text-sm text-ink-3">{u.category}</span>
                                        <span className="mt-2 font-display text-xl font-semibold tracking-tight group-hover:text-signal-deep">{u.title}</span>
                                        <span className="mt-2 leading-relaxed text-ink-2">{u.tagline}</span>
                                        <span className="mt-auto pt-5 text-sm text-ink-3">{u.channels.join(' · ')}</span>
                                    </Link>
                                </Reveal>
                            ))}
                        </ul>
                    </div>
                </section>

                {/* How we work */}
                <section className="bg-white">
                    <div className="container-content py-20 sm:py-28">
                        <Reveal>
                            <h2 className="headline max-w-[640px] text-[34px] sm:text-[48px]">How every engagement runs</h2>
                        </Reveal>
                        <ol className="mt-14 grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-5">
                            {method.map((step, i) => (
                                <Reveal as="li" key={step.title} delay={i * 70} className="border-t border-ink pt-5">
                                    <p className="text-sm text-ink-3">Step {i + 1}</p>
                                    <h3 className="mt-1 font-display text-xl font-semibold tracking-tight">{step.title}</h3>
                                    <p className="mt-2 leading-relaxed text-ink-2">{step.body}</p>
                                </Reveal>
                            ))}
                        </ol>
                    </div>
                </section>

                {/* Ferry */}
                <section className="border-y border-rule bg-paper">
                    <div className="container-content grid gap-8 py-16 sm:py-20 lg:grid-cols-[1fr_auto] lg:items-center">
                        <div>
                            <p className="text-sm font-semibold text-gold-deep">Our product · Early access open</p>
                            <h2 className="headline mt-3 text-[34px] sm:text-[44px]">Ferry, the AI salesperson for your website</h2>
                            <p className="lede mt-4 max-w-[620px] text-ink-2">
                                Give it your URL. It learns your pages and PDFs, answers visitors, qualifies the serious ones and books the meeting. Live in a
                                day with one script tag.
                            </p>
                        </div>
                        <div className="flex flex-wrap gap-3">
                            <Button href="/ferry">Try the Ferry demo</Button>
                            <Button href="/contact?interest=ferry#early-access" variant="outline">
                                Get early access
                            </Button>
                        </div>
                    </div>
                </section>

                {/* FAQ */}
                <section className="bg-white">
                    <div className="container-content grid gap-10 py-20 sm:py-28 lg:grid-cols-[1fr_1.6fr] lg:gap-20">
                        <div>
                            <h2 className="headline text-[34px] sm:text-[48px]">Questions buyers ask us</h2>
                            <p className="mt-4 text-ink-2">
                                Something else?{' '}
                                <Link href="/contact" className="font-semibold text-signal-deep underline underline-offset-4">
                                    Ask us directly
                                </Link>
                                .
                            </p>
                        </div>
                        <Faq items={homeFaq} />
                    </div>
                </section>

                <CtaBand />
            </main>
            <Footer />
        </>
    );
}
