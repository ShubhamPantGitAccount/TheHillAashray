import { BedDouble, Users, Mountain, UtensilsCrossed, Wifi, Car, Flame, Building2, Trees } from 'lucide-react';
import { WhatsAppIcon } from './WhatsAppIcon';
import { waLink } from '../data/site';

interface Property {
  name: string;
  tagline: string;
  rooms: string;
  idealFor: string;
  image: string;
  imageAlt: string;
  highlights: { icon: typeof Mountain; label: string }[];
  message: string;
}

const PROPERTIES: Property[] = [
  {
    name: 'The Hill Aashray',
    tagline: 'A cozy hideaway on the hillside',
    rooms: '3BHK Boutique Stay',
    idealFor: 'Ideal for couples & small families',
    image:
      'https://images.pexels.com/photos/17399352/pexels-photo-17399352.jpeg?auto=compress&cs=tinysrgb&w=1200',
    imageAlt: 'Warm bedroom with wooden walls and a scenic view at The Hill Aashray',
    highlights: [
      { icon: Mountain, label: 'Wake up to mountain views' },
      { icon: UtensilsCrossed, label: 'Home-cooked Kumaoni meals' },
      { icon: Wifi, label: 'Wi-Fi & workation friendly' },
      { icon: Car, label: 'On-site parking' },
    ],
    message:
      "Hello! I'd like to check availability at The Hill Aashray (3BHK Boutique Stay), Nainital.",
  },
  {
    name: 'The Nivas',
    tagline: 'एक पहाड़ी ठिकाना — by The Hill Aashray',
    rooms: '4BHK Boutique Property',
    idealFor: 'Ideal for families & groups',
    image:
      'https://images.pexels.com/photos/5271922/pexels-photo-5271922.jpeg?auto=compress&cs=tinysrgb&w=1200',
    imageAlt: 'Bright boutique interior overlooking the mountains at The Nivas',
    highlights: [
      { icon: Building2, label: 'Panoramic mountain views' },
      { icon: Trees, label: 'Private terrace & sit-out' },
      { icon: Flame, label: 'Bonfire on request' },
      { icon: Users, label: 'Curated local experiences' },
    ],
    message:
      "Hello! I'd like to check availability at The Nivas (4BHK Boutique Property) by The Hill Aashray, Nainital.",
  },
];

function PropertyCard({ property, reversed }: { property: Property; reversed: boolean }) {
  return (
    <article
      className={`group overflow-hidden rounded-3xl bg-sand-100 shadow-sm ring-1 ring-sand-200 transition-shadow hover:shadow-xl md:flex ${
        reversed ? 'md:flex-row-reverse' : ''
      }`}
    >
      <div className="relative h-60 overflow-hidden sm:h-72 md:h-auto md:w-1/2 lg:w-[55%]">
        <img
          src={property.image}
          alt={property.imageAlt}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
        />
        <span className="absolute left-4 top-4 rounded-full bg-cream-50/90 px-3 py-1 text-xs font-semibold text-forest-800 backdrop-blur-sm">
          {property.rooms}
        </span>
      </div>

      <div className="flex flex-col p-6 sm:p-8 md:w-1/2 lg:w-[45%]">
        <h3 className="font-serif text-2xl font-semibold text-forest-800 sm:text-3xl">
          {property.name}
        </h3>
        <p className="mt-1 font-serif text-sm italic text-clay-500">{property.tagline}</p>
        <p className="mt-3 flex items-center gap-2 text-sm font-medium text-charcoal/80">
          <Users className="h-4 w-4 text-forest-600" />
          {property.idealFor}
        </p>

        <ul className="mt-5 space-y-2.5">
          {property.highlights.map(({ icon: Icon, label }) => (
            <li key={label} className="flex items-center gap-3 text-sm text-charcoal/90">
              <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-cream-200 text-forest-700">
                <Icon className="h-4 w-4" />
              </span>
              {label}
            </li>
          ))}
        </ul>

        <a
          href={waLink(property.message)}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-6 inline-flex items-center justify-center gap-2 rounded-full bg-forest-600 px-6 py-3 text-sm font-semibold text-cream-50 shadow-sm transition-all hover:bg-forest-700 hover:shadow-md md:mt-auto"
        >
          <BedDouble className="h-4 w-4" />
          <WhatsAppIcon className="h-4 w-4" />
          Check Availability on WhatsApp
        </a>
      </div>
    </article>
  );
}

export function PropertyShowcase() {
  return (
    <section id="stays" className="scroll-mt-20 bg-cream-100 py-16 sm:py-24">
      <div className="mx-auto max-w-7.5xl px-5 sm:px-8">
        <div className="mb-10 max-w-2xl sm:mb-14">
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-clay-500">Our Stays</p>
          <h2 className="mt-3 font-serif text-3xl font-medium leading-tight text-forest-800 sm:text-4xl">
            Two stays, one unhurried mountain rhythm
          </h2>
          <p className="mt-4 text-base leading-relaxed text-charcoal/75">
            Whether it's a quiet couple's escape or a full-house family reunion, pick the space that
            fits your kind of mountain holiday.
          </p>
        </div>

        <div className="space-y-8 sm:space-y-12">
          {PROPERTIES.map((property, i) => (
            <PropertyCard key={property.name} property={property} reversed={i % 2 === 1} />
          ))}
        </div>
      </div>
    </section>
  );
}
