import Button from './ui/Button';
import { site } from '@/data/site';

// Closing call to action, shared by every page. Sits on ink and runs
// straight into the footer.
export default function CtaBand({
  title = 'Start with a free discovery call',
  body = '30 minutes with the people who would do the work. We map where AI can win you leads or save your team time, and we tell you plainly if it can’t.',
}: {
  title?: string;
  body?: string;
}) {
  return (
    <section className="bg-night text-white">
      <div className="container-content grid gap-10 border-b border-rule-night py-20 sm:py-24 lg:grid-cols-[1.4fr_1fr] lg:items-end">
        <div>
          <h2 className="headline max-w-[760px] text-[36px] sm:text-[52px]">{title}</h2>
          <p className="lede mt-5 max-w-[560px] text-white/75">{body}</p>
        </div>
        <div className="flex flex-wrap gap-3 lg:justify-end">
          <Button href="/contact" variant="light">
            Book a discovery call
          </Button>
          <Button href={site.whatsappUrl} variant="outline-night" target="_blank" rel="noopener noreferrer">
            Message us on WhatsApp
          </Button>
        </div>
      </div>
    </section>
  );
}
