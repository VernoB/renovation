"use client";

import type { AnalyticsEvent } from "@/lib/analytics";
import { trackEvent } from "@/lib/analytics";

export function TrackClick({ event, href, className, children, params }: { event: AnalyticsEvent; href: string; className?: string; children: React.ReactNode; params?: Record<string, string> }) {
  return <a href={href} className={className} onClick={() => trackEvent(event, params)}>{children}</a>;
}
