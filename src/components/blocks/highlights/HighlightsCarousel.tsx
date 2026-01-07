"use client";

import Image from "next/image";
import Carousel from "components/reuseable/Carousel";

interface Highlight {
  id: number;
  title?: string;
  image?: string | null;
  link?: string;
}

interface HighlightsCarouselProps {
  highlights: Highlight[];
  apiBaseUrl: string;
}

export default function HighlightsCarousel({ highlights, apiBaseUrl }: HighlightsCarouselProps) {
  const getImageUrl = (image: string | null | undefined): string => {
    if (image) {
      if (image.startsWith('http://') || image.startsWith('https://')) {
        return image;
      }
      if (image.startsWith('/')) {
        return `${apiBaseUrl}${image}`;
      }
      return `${apiBaseUrl}/uploads/${image}`;
    }
    return '/img/photos/pp10.jpg';
  };

  return (
    <div className="container-fluid px-md-6">
      <div className="swiper-container blog grid-view mb-17 mb-md-19">
        <Carousel
          grabCursor
          breakpoints={{
            0: { slidesPerView: 1 },
            768: { slidesPerView: 2 },
            992: { slidesPerView: 3 }
          }}
        >
          {highlights
            .filter((highlight) => highlight.image)
            .map((highlight) => {
              const imageUrl = getImageUrl(highlight.image);

              return (
                <figure className="rounded" key={highlight.id}>
                  {highlight.link ? (
                    <a href={highlight.link} target="_blank" rel="noopener noreferrer">
                      <Image
                        src={imageUrl}
                        width={900}
                        height={650}
                        alt={highlight.title || 'À la une'}
                        className="w-100 h-auto"
                      />
                    </a>
                  ) : (
                    <Image
                      src={imageUrl}
                      width={900}
                      height={650}
                      alt={highlight.title || 'Mise en avant'}
                      className="w-100 h-auto"
                    />
                  )}
                </figure>
              );
            })}
        </Carousel>
      </div>
    </div>
  );
}


