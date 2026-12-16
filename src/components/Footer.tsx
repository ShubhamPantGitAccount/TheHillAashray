import { Instagram, Phone, BadgeCheck } from 'lucide-react';
import { WhatsAppIcon } from './WhatsAppIcon';
import { INSTAGRAM_URL, PHONE_DISPLAY, waLink } from '../data/site';

export function Footer() {
  return (
    <footer id="contact" className="scroll-mt-20 bg-forest-900 text-cream-100">
      <div className="mx-auto max-w-7.5xl px-5 py-14 sm:px-8 sm:py-16">
        <div className="grid gap-10 md:grid-cols-3">
          <div>
            <h3 className="font-serif text-2xl font-semibold text-cream-50">The Hill Aashray</h3>
            <p className="mt-1 font-serif text-sm italic text-sand-300">
              एक पहाड़ी ठिकाना — a Himalayan home
            </p>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-cream-100/75">
              Two boutique stays in the hills of Nainital, Uttarakhand — The Hill Aashray and The
              Nivas. Home-cooked Kumaoni meals, warm hospitality and views that slow time down.
            </p>
          </div>

          <div>
            <h4 className="text-sm font-semibold uppercase tracking-[0.15em] text-sand-300">
              Reach Us
            </h4>
            <ul className="mt-4 space-y-3 text-sm">
              <li>
                <a
                  href={INSTAGRAM_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 transition-colors hover:text-sand-300"
                >
                  <Instagram className="h-4 w-4" />
                  @thehillaashray
                </a>
              </li>
              <li>
                <a
                  href={waLink("Hello! I'd like to enquire about a stay.")}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 transition-colors hover:text-sand-300"
                >
                  <WhatsAppIcon className="h-4 w-4" />
                  WhatsApp: {PHONE_DISPLAY}
                </a>
              </li>
              <li>
                <a
                  href={`tel:+${'919634895056'}`}
                  className="inline-flex items-center gap-2 transition-colors hover:text-sand-300"
                >
                  <Phone className="h-4 w-4" />
                  {PHONE_DISPLAY}
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-sm font-semibold uppercase tracking-[0.15em] text-sand-300">
              Good to Know
            </h4>
            <ul className="mt-4 space-y-3 text-sm text-cream-100/75">
              <li className="flex items-center gap-2">
                <BadgeCheck className="h-4 w-4 text-sand-300" />
                Registered homestay — GST compliant
              </li>
              <li>Check-in 1:00 PM · Check-out 11:00 AM</li>
              <li>Nainital, Uttarakhand, India</li>
            </ul>
          </div>
        </div>

        <div className="mt-12 border-t border-forest-800 pt-6 text-center text-xs text-cream-100/50">
          © {new Date().getFullYear()} The Hill Aashray · The Nivas (एक पहाड़ी ठिकाना) · All rights
          reserved
        </div>
      </div>
    </footer>
  );
}
