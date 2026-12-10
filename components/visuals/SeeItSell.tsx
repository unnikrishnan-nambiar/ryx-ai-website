// Two short Ferry conversations from the Ferry product sheet: one selling a
// product (add to cart), one selling a service (book a time). Illustration.

function Bubble({ from, children }: { from: 'visitor' | 'agent'; children: React.ReactNode }) {
  return (
    <p
      className={`w-fit max-w-[88%] rounded-2xl px-4 py-2.5 text-[15px] leading-snug ${
        from === 'visitor' ? 'ms-auto rounded-br-md bg-signal text-white' : 'rounded-bl-md bg-paper text-ink'
      }`}
    >
      {children}
    </p>
  );
}

function Card({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <figure className="flex flex-col overflow-hidden rounded-2xl bg-card text-ink shadow-[0_30px_80px_-40px_rgba(5,8,30,0.6)]">
      <figcaption className="flex items-center justify-between border-b border-rule px-5 py-3.5">
        <span className="text-sm font-semibold uppercase tracking-[0.12em] text-ink-3">{label}</span>
        <span className="flex items-center gap-2 text-sm text-ink-2">
          <span className="h-2 w-2 rounded-full bg-whatsapp" aria-hidden />
          Ferry
        </span>
      </figcaption>
      <div className="flex flex-1 flex-col gap-3 p-5">{children}</div>
    </figure>
  );
}

const slots = [
  { day: 'Thu', date: 12, time: '9:30' },
  { day: 'Fri', date: 13, time: '11:30', picked: true },
  { day: 'Mon', date: 16, time: '14:00' },
  { day: 'Tue', date: 17, time: '16:30' },
];

export default function SeeItSell() {
  return (
    <div className="grid gap-6 lg:grid-cols-2">
      <Card label="Selling a product">
        <Bubble from="visitor">Do you have running shoes for flat feet?</Bubble>
        <Bubble from="agent">Yes. The Stride Pro has extra arch support.</Bubble>
        <div className="flex items-center gap-4 rounded-2xl border border-rule p-3">
          <div aria-hidden className="h-16 w-20 shrink-0 rounded-xl bg-gradient-to-br from-[#c9d3ff] to-[#7d8fe8]" />
          <div className="min-w-0 flex-1">
            <p className="font-semibold">Stride Pro</p>
            <p className="text-sm text-ink-3">Arch support · In stock</p>
          </div>
          <span className="shrink-0 rounded-full bg-ink px-4 py-2 text-sm font-semibold text-white">Add to cart</span>
        </div>
        <Bubble from="agent">Added to your cart. Ready to check out?</Bubble>
      </Card>

      <Card label="Selling a service">
        <Bubble from="visitor">Can I book a whitening consultation?</Bubble>
        <Bubble from="agent">Of course. Pick a time that suits you.</Bubble>
        <ul className="grid grid-cols-4 gap-2" aria-label="Open slots">
          {slots.map((s) => (
            <li
              key={s.date}
              className={`rounded-xl border px-2 py-2.5 text-center ${
                s.picked ? 'border-signal bg-signal text-white' : 'border-rule text-ink'
              }`}
            >
              <span className={`block text-xs ${s.picked ? 'text-white/80' : 'text-ink-3'}`}>{s.day}</span>
              <span className="block font-display text-xl font-bold">{s.date}</span>
              <span className={`mt-1 block text-xs ${s.picked ? 'text-white' : 'text-ink-2'}`}>{s.time}</span>
            </li>
          ))}
        </ul>
        <Bubble from="agent">Booked for Friday at 11:30. Confirmation sent.</Bubble>
      </Card>
    </div>
  );
}
