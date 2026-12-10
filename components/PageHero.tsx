// Header for inner pages: plain and light, with an optional visual on the right.
export default function PageHero({
  title,
  intro,
  children,
  aside,
  eyebrow,
}: {
  title: React.ReactNode;
  intro?: React.ReactNode;
  children?: React.ReactNode;
  aside?: React.ReactNode;
  eyebrow?: React.ReactNode;
}) {
  return (
    <section className="border-b border-rule bg-white">
      <div className={`container-content grid items-center gap-12 pb-16 pt-12 sm:pb-24 sm:pt-20 ${aside ? 'lg:grid-cols-[1.1fr_1fr]' : ''}`}>
        <div className="flex flex-col">
          {eyebrow && <div className="hero-in mb-6 text-ink-2">{eyebrow}</div>}
          <h1 className="hero-in headline max-w-[860px] text-[34px] sm:text-[48px] lg:text-[64px]">{title}</h1>
          {intro && (
            <p className="hero-in lede mt-6 max-w-[640px] text-ink-2" style={{ animationDelay: '100ms' }}>
              {intro}
            </p>
          )}
          {children}
        </div>
        {aside && (
          <div className="hero-in" style={{ animationDelay: '180ms' }}>
            {aside}
          </div>
        )}
      </div>
    </section>
  );
}
