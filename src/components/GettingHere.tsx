import { Train, Plane, Clock, LogIn, LogOut, MapPin } from 'lucide-react';

const TRAVEL = [
  {
    icon: Train,
    title: 'By Train',
    text: 'Kathgodam Railway Station — approx. 35 km, about a 1 to 1.5 hour drive through the hills.',
  },
  {
    icon: Plane,
    title: 'By Air',
    text: 'Pantnagar Airport — approx. 70 km. Taxis are easily available for the scenic ride up.',
  },
  {
    icon: MapPin,
    title: 'From Nainital',
    text: 'A short drive from Nainital town, away from the crowds yet close enough for a lake day.',
  },
];

export function GettingHere() {
  return (
    <section id="location" className="scroll-mt-20 bg-cream-100 py-16 sm:py-24">
      <div className="mx-auto max-w-7.5xl px-5 sm:px-8">
        <div className="mb-10 max-w-2xl sm:mb-12">
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-clay-500">
            Getting Here
          </p>
          <h2 className="mt-3 font-serif text-3xl font-medium leading-tight text-forest-800 sm:text-4xl">
            The hills are closer than you think
          </h2>
        </div>

        <div className="grid gap-8 lg:grid-cols-2">
          <div className="space-y-4">
            {TRAVEL.map(({ icon: Icon, title, text }) => (
              <div
                key={title}
                className="flex items-start gap-4 rounded-2xl bg-sand-100 p-5 ring-1 ring-sand-200"
              >
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-cream-200 text-forest-700">
                  <Icon className="h-5 w-5" />
                </span>
                <div>
                  <h3 className="font-semibold text-forest-800">{title}</h3>
                  <p className="mt-1 text-sm leading-relaxed text-charcoal/75">{text}</p>
                </div>
              </div>
            ))}

            <div className="rounded-2xl bg-forest-800 p-5 text-cream-50">
              <h3 className="flex items-center gap-2 font-semibold">
                <Clock className="h-5 w-5 text-sand-300" />
                Check-in & Check-out
              </h3>
              <div className="mt-3 grid grid-cols-2 gap-4 text-sm">
                <p className="flex items-center gap-2 text-cream-100/90">
                  <LogIn className="h-4 w-4 text-sand-300" />
                  Check-in: 1:00 PM
                </p>
                <p className="flex items-center gap-2 text-cream-100/90">
                  <LogOut className="h-4 w-4 text-sand-300" />
                  Check-out: 11:00 AM
                </p>
              </div>
              <p className="mt-3 text-xs leading-relaxed text-cream-100/70">
                Early check-in or late check-out on request, subject to availability. Please carry a
                valid government photo ID for all guests.
              </p>
            </div>
          </div>

          <div className="overflow-hidden rounded-3xl ring-1 ring-sand-200">
            <iframe
              title="Map — The Hill Aashray, Nainital"
              src="https://www.google.com/maps?q=Nainital,Uttarakhand&output=embed"
              className="h-full min-h-[22rem] w-full"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
            />
          </div>
        </div>
      </div>
    </section>
  );
}
