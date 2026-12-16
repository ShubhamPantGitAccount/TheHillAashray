import { ChevronDown, MapPin } from 'lucide-react';
import { AVAILABILITY_MESSAGE, waLink } from '../data/site';

const HERO_DOCUMENT =
  '/Untitled_design_(1).pdf#toolbar=0&navpanes=0&scrollbar=0&view=FitH';

export function Hero() {
  return (
    <section id="top" className="relative flex min-h-[100svh] items-end overflow-hidden">
      <iframe
        title="The Nivas mountain view"
        src={HERO_DOCUMENT}
        className="pointer-events-none absolute inset-0 h-full w-full border-0"
        aria-hidden="true"
      />
      <div className="absolute inset-0 bg-gradient-to-b from-forest-900/45 via-transparent to-forest-900/70" />

      <div className="relative mx-auto w-full max-w-7.5xl px-5 pb-16 pt-32 sm:px-8 sm:pb-24 md:flex md:justify-end">
        <div className="max-w-2xl md:text-right">
        <p className="mb-4 flex items-center gap-2 text-sm font-medium uppercase tracking-[0.2em] text-cream-100/90 md:justify-end">
          <MapPin className="h-4 w-4" />
          Nainital, Uttarakhand
        </p>
        <h1 className="max-w-3xl font-serif text-4xl font-medium leading-[1.15] text-cream-50 sm:text-5xl md:text-6xl">
          Your Peaceful Himalayan Retreat in Nainital
        </h1>
        <p className="mt-5 max-w-2xl text-base leading-relaxed text-cream-100/90 sm:text-lg">
          Two boutique stays, one mountain heart — The Hill Aashray, our 3BHK boutique stay, for peaceful
          family escapes and workations, and The Nivas, our 4BHK boutique property, for families and groups. Home-cooked
          Kumaoni meals, big skies and warm pahadi hospitality.
        </p>
        <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:gap-4">
          <a
            href="#stays"
            className="inline-flex items-center justify-center rounded-full bg-forest-600 px-7 py-3.5 text-sm font-semibold text-cream-50 shadow-lg transition-all hover:bg-forest-700 hover:shadow-xl"
          >
            Explore Our Stays
          </a>
          <a
            href={waLink(AVAILABILITY_MESSAGE)}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center rounded-full border border-cream-100/60 bg-cream-50/10 px-7 py-3.5 text-sm font-semibold text-cream-50 backdrop-blur-sm transition-all hover:bg-cream-50/20"
          >
            Check Availability
          </a>
        </div>
        </div>
      </div>

      <a
        href="#stays"
        aria-label="Scroll to our stays"
        className="absolute bottom-6 left-1/2 hidden -translate-x-1/2 animate-bounce text-cream-100/80 sm:block"
      >
        <ChevronDown className="h-7 w-7" />
      </a>
    </section>
  );
}
