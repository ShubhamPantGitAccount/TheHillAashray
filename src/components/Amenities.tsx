import { Wifi, HeartHandshake, Mountain, Footprints, Route } from 'lucide-react';

const AMENITIES = [
  { icon: Wifi, title: 'High-Speed Wi-Fi', text: 'Stay connected — perfect for workations.' },
  { icon: HeartHandshake, title: 'Kumaoni Hospitality', text: 'Warm pahadi care, like family.' },
  { icon: Mountain, title: 'Scenic Views', text: 'Big skies and ridge lines from every window.' },
  { icon: Footprints, title: 'Guided Local Walks', text: 'Village trails and forest paths nearby.' },
  { icon: Route, title: 'Easy Road Access', text: 'Smooth drive from Kathgodam and Haldwani.' },
];

export function Amenities() {
  return (
    <section className="bg-forest-800 py-14 sm:py-20">
      <div className="mx-auto max-w-7.5xl px-5 sm:px-8">
        <h2 className="text-center font-serif text-3xl font-medium text-cream-50 sm:text-4xl">
          Everything for a slow mountain stay
        </h2>
        <div className="mt-10 grid grid-cols-2 gap-x-4 gap-y-8 sm:mt-12 sm:grid-cols-3 lg:grid-cols-5">
          {AMENITIES.map(({ icon: Icon, title, text }) => (
            <div key={title} className="flex flex-col items-center text-center">
              <span className="flex h-14 w-14 items-center justify-center rounded-full bg-forest-700 text-sand-300 ring-1 ring-forest-600">
                <Icon className="h-6 w-6" />
              </span>
              <h3 className="mt-4 text-sm font-semibold text-cream-50 sm:text-base">{title}</h3>
              <p className="mt-1.5 max-w-[16rem] text-xs leading-relaxed text-cream-100/70 sm:text-sm">
                {text}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
