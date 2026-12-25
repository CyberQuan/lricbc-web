export interface SpecialEventScheduleItem {
  date: string;
  leader: string;
}

// Everything the homepage's event first screen needs. Comes from the optional
// `homepage:` block in an event's front matter.
export interface HomepageEvent {
  slug: string;
  start: string; // YYYY-MM-DD, church time, inclusive
  end: string; // YYYY-MM-DD, church time, inclusive
  poster?: string;
  title_en: string;
  title_zh: string;
  subtitle_en?: string;
  subtitle_zh?: string;
  when_en: string;
  when_zh: string;
  place: string;
  background: string;
  text: string;
  accent: string;
}

export interface SpecialEvent {
  id: string;
  slug: string;
  title_en: string;
  title_zh: string;
  subtitle_en?: string;
  subtitle_zh?: string;
  theme_en?: string;
  theme_zh?: string;
  dateRange: string;
  highlight: string;
  detail: string;
  published_at: string;
  is_active: boolean; // Latest/active event
  
  // Dynamic fields for specific event types (like prayer meetings)
  renewalTitle?: string;
  renewalTheme?: string;
  renewalIntro?: string;
  usPrayer?: string;
  usTiming?: string;
  cnPrayer?: string;
  cnTiming?: string;
  schedule?: SpecialEventScheduleItem[];
  zoomNote?: string;
  zoomDetail?: string;
  renewalFooter?: string;
  contentHtml?: string;
  homepage?: HomepageEvent;
  attachments?: { label_en: string; label_zh: string; filename: string }[];
}
