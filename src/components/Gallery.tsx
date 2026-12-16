import { useState } from 'react';
import { GALLERY_IMAGES, type GalleryCategory } from '../data/site';

type Filter = 'all' | GalleryCategory;

const FILTERS: { value: Filter; label: string }[] = [
  { value: 'all', label: 'All' },
  { value: 'hill-aashray', label: 'The Hill Aashray' },
  { value: 'nivas', label: 'The Nivas' },
  { value: 'views', label: 'Views' },
];

export function Gallery() {
  const [filter, setFilter] = useState<Filter>('all');

  const visible =
    filter === 'all' ? GALLERY_IMAGES : GALLERY_IMAGES.filter((img) => img.category === filter);

  return (
    <section id="gallery" className="scroll-mt-20 bg-cream-50 py-16 sm:py-24">
      <div className="mx-auto max-w-7.5xl px-5 sm:px-8">
        <div className="mb-8 max-w-2xl sm:mb-10">
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-clay-500">Gallery</p>
          <h2 className="mt-3 font-serif text-3xl font-medium leading-tight text-forest-800 sm:text-4xl">
            Moments from the mountains
          </h2>
        </div>

        <div className="mb-8 flex gap-2 overflow-x-auto pb-1 sm:flex-wrap sm:overflow-visible">
          {FILTERS.map((f) => (
            <button
              key={f.value}
              type="button"
              onClick={() => setFilter(f.value)}
              className={`shrink-0 rounded-full px-4 py-2 text-sm font-medium transition-all ${
                filter === f.value
                  ? 'bg-forest-700 text-cream-50 shadow-sm'
                  : 'bg-sand-100 text-charcoal/70 hover:bg-sand-200'
              }`}
            >
              {f.label}
            </button>
          ))}
        </div>

        <div className="columns-2 gap-3 sm:gap-4 md:columns-3 lg:columns-4 [column-fill:balance]">
          {visible.map((img) => (
            <figure
              key={img.src}
              className="group relative mb-3 overflow-hidden rounded-2xl bg-sand-100 sm:mb-4"
            >
              <img
                src={img.src}
                alt={img.alt}
                loading="lazy"
                className={`w-full object-cover transition-transform duration-700 group-hover:scale-105 ${
                  img.tall ? 'aspect-[3/4]' : 'aspect-[4/3]'
                }`}
              />
              <figcaption className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-forest-900/70 to-transparent p-4 text-xs text-cream-50 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                {img.alt}
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
