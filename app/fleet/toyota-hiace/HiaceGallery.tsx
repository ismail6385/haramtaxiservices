'use client';

import { useState } from 'react';
import Image from 'next/image';
import { cn } from '@/lib/utils';

export type GalleryImage = { src: string; alt: string; caption: string };

export default function HiaceGallery({ images }: { images: GalleryImage[] }) {
    const [active, setActive] = useState(0);
    const current = images[active];

    return (
        <figure>
            <div className="relative aspect-[4/3] w-full overflow-hidden rounded-lg bg-gray-100">
                {images.map((img, i) => (
                    <Image
                        key={img.src}
                        src={img.src}
                        alt={img.alt}
                        fill
                        sizes="(min-width: 1024px) 55vw, 100vw"
                        priority={i === 0}
                        className={cn('object-cover motion-safe:transition-opacity motion-safe:duration-300', i === active ? 'opacity-100' : 'opacity-0')}
                        aria-hidden={i !== active}
                    />
                ))}
                <span className="absolute left-3 top-3 rounded bg-white/90 px-2.5 py-1 text-[11px] font-bold uppercase tracking-[0.14em] text-brand-navy">
                    {active + 1} / {images.length}
                </span>
            </div>
            <figcaption className="mt-2 text-xs text-gray-500">{current.caption}</figcaption>
            {images.length > 1 && (
                <div className="mt-3 flex gap-3" role="group" aria-label="Choose image">
                    {images.map((img, i) => (
                        <button
                            key={img.src}
                            type="button"
                            onClick={() => setActive(i)}
                            aria-pressed={i === active}
                            aria-label={`Show image ${i + 1}: ${img.alt}`}
                            className={cn(
                                'relative h-16 w-24 overflow-hidden rounded-md border-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-gold',
                                i === active ? 'border-brand-navy' : 'border-transparent opacity-70 hover:opacity-100',
                            )}
                        >
                            <Image src={img.src} alt="" fill sizes="96px" className="object-cover" />
                        </button>
                    ))}
                </div>
            )}
        </figure>
    );
}
