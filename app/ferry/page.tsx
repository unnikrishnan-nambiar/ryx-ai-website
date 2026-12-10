import Nav from '@/components/Nav';
import Footer from '@/components/Footer';
import CtaBand from '@/components/CtaBand';
import Faq from '@/components/Faq';
import FerryDemo from '@/components/FerryDemo';
import FerryPricing from '@/components/FerryPricing';
import JsonLd from '@/components/JsonLd';
import Button from '@/components/ui/Button';
import BrowserFerry from '@/components/visuals/BrowserFerry';
import LeadsDashboard from '@/components/visuals/LeadsDashboard';
import SolutionScene from '@/components/animations/SolutionScene';
import Reveal from '@/components/motion/Reveal';
import LostRevenueCalculator from '@/components/LostRevenueCalculator';
import { ferryAnalytics, ferryFaq, ferryFeatures, ferryPlans, ferryPriceNote, ferrySteps } from '@/data/ferry';
import { pageMetadata } from '@/lib/metadata';
import { ferryFaqLd, ferryLd } from '@/lib/structuredData';

export const metadata = pageMetadata(
    '/ferry',
    'Ferry - AI Website Sales Agent by RYX AI',
    'Ferry is an AI sales agent built from your own website. It answers visitors, qualifies leads and books meetings around the clock. Early access open.'
);

const problems = [
    { title: 'Unanswered questions', body: 'Visitors leave without what they came for.' },
    { title: 'Slow responses', body: 'Interest cools before anyone replies.' },
    { title: 'No engineering time', body: 'Building a custom AI agent is out of reach.' }
];

// Raw <video> src isn't rewritten by Next, so prefix the Pages basePath.
const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? '';

export default function FerryPage() {
    return (
        <>
            <JsonLd data={ferryLd} />
            <JsonLd data={ferryFaqLd} />
            <Nav />
            <main id="main">
                {/* Hero: the product, working */}
                <section className="border-b border-rule bg-white">
                    <div className="container-content grid items-center gap-14 pb-20 pt-12 sm:pt-20 lg:grid-cols-[1.1fr_1fr] lg:pb-24">
                        <div className="hero-in">
                            <p className="text-sm font-semibold text-gold-deep">By RYX AI · Launching soon · Early access open</p>
                            <h1 className="headline mt-4 text-[44px] sm:text-[64px] lg:text-[72px]">Ferry, the AI sales agent for your website</h1>
                            <p className="lede mt-6 max-w-[540px] text-ink-2">
                                Built from your own website. It answers visitors, qualifies leads and books meetings, around the clock. Try a conversation
                                on the right.
                            </p>
                            <div className="mt-9 flex flex-wrap gap-3">
                                <Button href="/contact?interest=ferry#early-access">Get early access</Button>
                                <Button href="#pricing" variant="outline">
                                    See plans
                                </Button>
                            </div>
                            <p className="mt-5 text-ink-3">{ferryPlans[0].price ? `Starter from ${ferryPlans[0].price} a month.` : ferryPriceNote + '.'} Live in a day.</p>
                        </div>
                        <div className="hero-in flex lg:justify-end" style={{ animationDelay: '150ms' }}>
                            <FerryDemo />
                        </div>
                    </div>
                </section>

                {/* Problem */}
                <section className="container-content grid gap-10 py-24 sm:py-28 lg:grid-cols-[1fr_1.1fr] lg:gap-20">
                    <div>
                        <h2 className="headline text-[34px] sm:text-[48px]">You already paid to bring those visitors in.</h2>
                        <p className="lede mt-6 max-w-[480px] text-ink-2">
                            Hiring a team to answer every visitor in real time isn’t economical for a small business. So most questions go unanswered, and the
                            visitor leaves.
                        </p>
                    </div>
                    <dl className="divide-y divide-rule self-end border-y border-rule">
                        {problems.map((p) => (
                            <div key={p.title} className="py-6">
                                <dt className="font-display text-2xl font-semibold tracking-tight">{p.title}</dt>
                                <dd className="mt-1 text-lg text-ink-2">{p.body}</dd>
                            </div>
                        ))}
                    </dl>
                </section>

                {/* How it works: a real sequence */}
                <section className="border-t border-rule bg-white">
                    <div className="container-content py-24 sm:py-28">
                        <h2 className="headline max-w-[760px] text-[34px] sm:text-[48px]">A sales agent that builds itself from your website</h2>
                        <ol className="mt-14 grid gap-10 lg:grid-cols-3">
                            {ferrySteps.map((s, i) => (
                                <li key={s.title} className="border-t border-ink pt-5">
                                    <p className="text-sm text-ink-3">Step {i + 1}</p>
                                    <h3 className="mt-1 font-display text-2xl font-semibold tracking-tight">{s.title}</h3>
                                    <p className="mt-2 text-lg leading-relaxed text-ink-2">{s.body}</p>
                                </li>
                            ))}
                        </ol>
                        <p className="mt-10 text-lg text-ink-2">Go live with one script tag or the WordPress plugin. No developer needed.</p>
                        <figure className="mt-14">
                            <video
                                controls
                                preload="none"
                                playsInline
                                poster={`${basePath}/ferry-explainer-poster.jpg`}
                                className="aspect-video w-full rounded-[24px] bg-night shadow-[0_30px_80px_-40px_rgba(5,8,30,0.6)]"
                            >
                                <source src={`${basePath}/ferry-explainer.mp4`} type="video/mp4" />
                            </video>
                            <figcaption className="mt-3 text-ink-2">Ferry in 30 seconds: from your URL to a live agent.</figcaption>
                        </figure>
                    </div>
                </section>

                {/* Product shot */}
                <section className="border-y border-rule bg-paper">
                    <div className="container-content grid items-center gap-14 py-20 sm:py-28 lg:grid-cols-[1fr_1.2fr]">
                        <Reveal>
                            <h2 className="headline text-[34px] sm:text-[48px]">It lives on your site and talks like your best salesperson</h2>
                            <p className="lede mt-5 max-w-[520px] text-ink-2">
                                Ferry opens at the right moment, answers from your own pages, asks for a name and number when it fits, and books the visit. Your
                                visitors never wait.
                            </p>
                            <div className="mt-10 rounded-2xl border border-rule bg-white p-4">
                                <SolutionScene name="ferry" steps={['Visit', 'Chat', 'Details', 'Book or buy']} compact />
                            </div>
                        </Reveal>
                        <Reveal delay={150}>
                            <BrowserFerry />
                        </Reveal>
                    </div>
                </section>

                {/* Features */}
                <section className="container-content py-24 sm:py-28">
                    <h2 className="headline max-w-[760px] text-[34px] sm:text-[48px]">Everything in the box</h2>
                    <dl className="mt-12 grid gap-x-12 border-t border-rule md:grid-cols-2">
                        {ferryFeatures.map((f) => (
                            <div key={f.title} className="border-b border-rule py-7">
                                <dt className="font-display text-2xl font-semibold tracking-tight">{f.title}</dt>
                                <dd className="mt-2 text-lg leading-relaxed text-ink-2">{f.body}</dd>
                            </div>
                        ))}
                        <div className="border-b border-rule py-7">
                            <dt className="font-display text-2xl font-semibold tracking-tight text-signal-deep">Voice agents</dt>
                            <dd className="mt-2 text-lg leading-relaxed text-ink-2">Coming soon to Ferry.</dd>
                        </div>
                    </dl>
                </section>

                {/* Analytics */}
                <section className="border-y border-rule bg-paper">
                    <div className="container-content py-24 sm:py-28">
                        <h2 className="headline max-w-[820px] text-[34px] sm:text-[48px]">See how your agent and your website are doing, in one place</h2>
                        <div className="mt-14 grid items-start gap-14 lg:grid-cols-[1fr_1.2fr]">
                            <dl className="grid gap-10">
                                {ferryAnalytics.map((a) => (
                                    <div key={a.title} className="border-t border-ink pt-5">
                                        <dt className="font-display text-2xl font-semibold tracking-tight">{a.question}</dt>
                                        <dd className="mt-3 text-lg leading-relaxed text-ink-2">{a.body}</dd>
                                    </div>
                                ))}
                            </dl>
                            <Reveal>
                                <LeadsDashboard />
                            </Reveal>
                        </div>
                    </div>
                </section>

                {/* Calculator (moved from the home page) */}
                <section className="bg-white">
                    <div className="container-content py-20 sm:py-28">
                        <h2 className="headline max-w-[700px] text-[34px] sm:text-[48px]">What do slow replies cost you?</h2>
                        <p className="lede mt-5 max-w-[560px] text-ink-2">
                            Move the sliders to match your business. The answer is your own numbers multiplied together.
                        </p>
                        <div className="mt-12">
                            <LostRevenueCalculator />
                        </div>
                    </div>
                </section>

                {/* Pricing */}
                <section id="pricing" className="scroll-mt-20 border-t border-rule bg-paper">
                    <div className="container-content py-24 sm:py-28">
                        <h2 className="headline max-w-[760px] text-[34px] sm:text-[48px]">Two simple monthly plans</h2>
                        <p className="lede mt-5 max-w-[560px] text-ink-2">Ferry is launching soon. Ask for early access and we’ll set you up first and confirm your price.</p>
                        <div className="mt-12">
                            <FerryPricing />
                        </div>
                    </div>
                </section>

                {/* FAQ */}
                <section className="border-t border-rule">
                    <div className="container-content grid gap-10 py-24 sm:py-28 lg:grid-cols-[1fr_1.5fr] lg:gap-20">
                        <h2 className="headline text-[34px] sm:text-[48px]">Before you ask</h2>
                        <Faq items={ferryFaq} />
                    </div>
                </section>

                <CtaBand
                    title="Put Ferry on your website and be first in line."
                    body="Early access is open. Tell us about your business and your website, and we’ll get your agent live."
                />
            </main>
            <Footer />
        </>
    );
}
