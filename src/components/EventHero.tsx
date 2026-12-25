'use client';

import { useTranslation } from 'react-i18next';
import Link from 'next/link';
import Image from 'next/image';
import { CalendarDays, MapPin } from 'lucide-react';
import { CHECKIN_CATEGORIES, type CheckinCategoryId } from '@/lib/checkin/categories';
import type { HomepageEvent } from '@/types/special-event';

const TITLE_FONT = '"Noto Serif SC", "Source Han Serif SC", "Songti SC", STSong, SimSun, Georgia, serif';

interface EventHeroProps {
  event: HomepageEvent;
  activeGathering?: CheckinCategoryId | null;
  checkinHref?: string;
}

// The homepage's first screen while a special event is on. Text, poster and
// colours all come from the event's `homepage:` front matter.
export default function EventHero({ event, activeGathering = null, checkinHref = '/checkin' }: EventHeroProps) {
  const { t, i18n } = useTranslation('common');
  const isEn = i18n.language === 'en';
  const gathering = CHECKIN_CATEGORIES.find((c) => c.id === activeGathering);
  const checkinLabel = gathering
    ? t('hero.checkinNow', { name: isEn ? gathering.en : gathering.zh })
    : t('hero.checkin');

  const title = isEn ? event.title_en : event.title_zh;
  const subtitle = isEn ? event.subtitle_en : event.subtitle_zh;
  const otherTitle = isEn ? event.title_zh : event.title_en;
  const when = isEn ? event.when_en : event.when_zh;
  const detailHref = `/special-event/${event.slug}`;
  const mapHref = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(event.place)}`;

  const buttonClass =
    'inline-flex items-center justify-center rounded-full border-2 px-6 py-2.5 md:px-9 md:py-4 text-base md:text-xl font-bold transition-transform hover:scale-105';
  const outline = { borderColor: event.accent, color: event.accent };
  const filled = (color: string) => ({ backgroundColor: color, borderColor: color, color: event.background });

  return (
    <section className="h-full" style={{ backgroundColor: event.background, color: event.text }}>
      <div className="mx-auto flex h-full max-w-7xl flex-col items-center gap-4 px-6 pt-8 pb-24 md:flex-row md:justify-center md:gap-12 md:px-24 lg:gap-20">
        {event.poster && (
          <Link
            href={detailHref}
            className="relative min-h-0 w-full flex-1 md:order-2 md:h-full md:max-h-[42rem]"
          >
            <Image
              src={event.poster}
              alt={`${event.title_zh} ${event.title_en}`}
              fill
              unoptimized
              priority
              className="object-contain"
            />
          </Link>
        )}

        <div className="shrink-0 text-center md:order-1 md:flex-1 md:text-left">
          {/* On phones the poster itself carries the title, so save the space for it. */}
          <div className={event.poster ? 'sr-only md:not-sr-only' : undefined}>
            <h1
              className={`text-balance font-black leading-tight ${
                isEn ? 'text-3xl md:text-5xl lg:text-6xl' : 'text-4xl md:text-6xl lg:text-7xl xl:text-8xl'
              }`}
              style={{ fontFamily: TITLE_FONT }}
            >
              {title}
            </h1>
            {subtitle && (
              <p
                className="mt-1 text-xl font-bold md:mt-4 md:text-3xl lg:text-4xl"
                style={{ color: event.accent, fontFamily: TITLE_FONT }}
              >
                {subtitle}
              </p>
            )}
          </div>
          <p className="mt-3 hidden text-xl md:block">{otherTitle}</p>

          <div className="mt-3 space-y-1.5 text-base md:mt-8 md:space-y-3 md:text-xl">
            <p className="flex items-center justify-center gap-2.5 font-bold md:justify-start">
              <CalendarDays className="h-5 w-5 shrink-0" style={{ color: event.accent }} aria-hidden />
              {when}
            </p>
            <a
              href={mapHref}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-2.5 text-sm underline-offset-4 hover:underline md:justify-start md:text-lg"
            >
              <MapPin className="h-5 w-5 shrink-0" style={{ color: event.accent }} aria-hidden />
              {event.place}
            </a>
          </div>

          <div className="mt-4 flex flex-wrap justify-center gap-3 md:mt-10 md:justify-start md:gap-4">
            <Link href={detailHref} className={buttonClass} style={filled(event.accent)}>
              {t('hero.eventDetails')}
            </Link>
            {/* While a gathering is on, check-in is as prominent as the event. */}
            <Link href={checkinHref} className={buttonClass} style={gathering ? filled(event.text) : outline}>
              {checkinLabel}
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
