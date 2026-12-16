import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { WhatsAppIcon } from './WhatsAppIcon';
import { AVAILABILITY_MESSAGE, waLink } from '../data/site';

const LINKS = [
  { label: 'Our Stays', href: '#stays' },
  { label: 'Gallery', href: '#gallery' },
  { label: 'Location', href: '#location' },
  { label: 'Contact', href: '#contact' },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled || open
          ? 'bg-cream-50/95 shadow-[0_1px_0_0_rgba(51,48,43,0.08)] backdrop-blur-md'
          : 'bg-transparent'
      }`}
    >
      <nav className="mx-auto flex h-16 max-w-7.5xl items-center justify-between px-5 sm:px-8">
        <a
          href="#top"
          className={`font-serif text-lg font-semibold tracking-wide transition-colors sm:text-xl ${
            scrolled || open ? 'text-forest-800' : 'text-cream-50'
          }`}
        >
          The Hill Aashray
        </a>

        <div className="hidden items-center gap-7 md:flex">
          {LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className={`text-sm font-medium transition-colors hover:text-clay-500 ${
                scrolled ? 'text-charcoal/80' : 'text-cream-50/90'
              }`}
            >
              {link.label}
            </a>
          ))}
          <a
            href={waLink(AVAILABILITY_MESSAGE)}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 rounded-full bg-forest-600 px-4 py-2 text-sm font-semibold text-cream-50 shadow-sm transition-all hover:bg-forest-700 hover:shadow-md"
          >
            <WhatsAppIcon className="h-4 w-4" />
            Book on WhatsApp
          </a>
        </div>

        <button
          type="button"
          aria-label={open ? 'Close menu' : 'Open menu'}
          onClick={() => setOpen((v) => !v)}
          className={`rounded-full p-2 transition-colors md:hidden ${
            scrolled || open ? 'text-forest-800 hover:bg-sand-100' : 'text-cream-50 hover:bg-white/10'
          }`}
        >
          {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </nav>

      {open && (
        <div className="border-t border-sand-200 bg-cream-50 px-5 pb-6 pt-2 md:hidden">
          {LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setOpen(false)}
              className="block rounded-lg px-2 py-3 text-base font-medium text-charcoal transition-colors hover:bg-sand-100"
            >
              {link.label}
            </a>
          ))}
          <a
            href={waLink(AVAILABILITY_MESSAGE)}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-3 flex items-center justify-center gap-2 rounded-full bg-forest-600 px-4 py-3 text-sm font-semibold text-cream-50"
          >
            <WhatsAppIcon className="h-4 w-4" />
            Book on WhatsApp
          </a>
        </div>
      )}
    </header>
  );
}
