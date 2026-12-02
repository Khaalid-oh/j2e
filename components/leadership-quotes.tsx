import Image from "next/image";
import { leadershipQuotes } from "@/lib/leadership-quotes";

export function LeadershipQuotes() {
  return (
    <section
      id="community-voices"
      aria-labelledby="community-voices-heading"
      className="bg-white text-ink"
    >
      <div className="site-container py-16 md:py-24">
        <div className="rail-layout">
          <p className="eyebrow">
            VOICES FROM
            <br />
            OUR DISTRICT
          </p>
          <h2 id="community-voices-heading" className="display-text">
            Our journey.
            <br />
            Our people.
          </h2>
        </div>
        <div className="mt-10 grid grid-cols-1 gap-12 md:mt-16 lg:grid-cols-3 lg:gap-8">
          {leadershipQuotes.map(({ name, image, quote, accentClassName }) => (
            <figure
              key={name}
              aria-labelledby={`voice-${name.toLowerCase()}`}
              className="grid min-w-0 gap-6 sm:grid-cols-[minmax(0,0.8fr)_minmax(0,1fr)] sm:items-start lg:block"
            >
              <div className="relative aspect-[4/5] w-full overflow-hidden bg-soft">
                <Image
                  src={image}
                  alt={name}
                  fill
                  quality={90}
                  sizes="(max-width: 639px) calc(100vw - 48px), (max-width: 1023px) 42vw, (max-width: 1919px) calc((100vw - 124px) / 3), 599px"
                  className="object-cover object-top"
                />
              </div>
              <figcaption
                className={`border-t-[3px] pt-5 lg:mt-6 ${accentClassName}`}
              >
                <h3
                  id={`voice-${name.toLowerCase()}`}
                  className="text-[28px] leading-tight tracking-[-0.7px]"
                >
                  {name}
                </h3>
                <blockquote className="mt-4 text-[22px] leading-[1.45] tracking-[-0.4px] xl:text-[24px]">
                  <p>“{quote}”</p>
                </blockquote>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
