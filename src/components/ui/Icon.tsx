import { cn } from "@/lib/cn";

/**
 * Inline icon registry. Stroke-based, 24×24, `currentColor` — no icon
 * dependency and no network request. Content files reference icons by key,
 * so adding an icon here makes it available to every content type.
 */
const paths: Record<string, React.ReactNode> = {
  wrench: <path d="M14.7 6.3a4 4 0 0 0 5 5l-9.4 9.4a2.5 2.5 0 0 1-3.5-3.5Z M14.7 6.3 17.5 3.5a4 4 0 0 1 3 6.8" />,
  hammer: <path d="m15 12-8.5 8.5a2.1 2.1 0 0 1-3-3L12 9 M17.6 6.4 14 10l-3-3 3.6-3.6a2 2 0 0 1 2.8 0l.2.2a2 2 0 0 1 0 2.8Z M14 10l4 4 3-3-4-4" />,
  beaker: <path d="M9 3v6.5L4.2 18a2 2 0 0 0 1.7 3h12.2a2 2 0 0 0 1.7-3L15 9.5V3 M8 3h8 M6.5 15h11" />,
  flask: <path d="M10 3v6L5 19a2 2 0 0 0 1.8 3h10.4A2 2 0 0 0 19 19l-5-10V3 M8.5 3h7 M8 14h8" />,
  cpu: <path d="M6 6h12v12H6z M9 9h6v6H9z M9 2v4 M15 2v4 M9 18v4 M15 18v4 M2 9h4 M2 15h4 M18 9h4 M18 15h4" />,
  zap: <path d="M13 2 4 14h7l-1 8 9-12h-7l1-8Z" />,
  lightbulb: <path d="M9 18h6 M10 22h4 M12 2a7 7 0 0 0-4 12.7V17h8v-2.3A7 7 0 0 0 12 2Z" />,
  sparkles: <path d="m12 3 1.9 5.1L19 10l-5.1 1.9L12 17l-1.9-5.1L5 10l5.1-1.9Z M19 15l.9 2.1L22 18l-2.1.9L19 21l-.9-2.1L16 18l2.1-.9Z" />,
  users: <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2 M9 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8Z M22 21v-2a4 4 0 0 0-3-3.9 M16 3.1a4 4 0 0 1 0 7.8" />,
  user: <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2 M12 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8Z" />,
  presentation: <path d="M2 3h20 M3 3v11a1 1 0 0 0 1 1h16a1 1 0 0 0 1-1V3 M12 15v6 M9 21l3-3 3 3" />,
  school: <path d="M12 2 2 7l10 5 10-5-10-5Z M5 10.5V17c0 1.7 3.1 3 7 3s7-1.3 7-3v-6.5" />,
  building: <path d="M4 22V4a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v18 M16 8h2a2 2 0 0 1 2 2v12 M2 22h20 M8 6h2 M8 10h2 M8 14h2 M8 18h2" />,
  heart: <path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1-1.1a5.5 5.5 0 0 0-7.8 7.8l1.1 1L12 21l7.7-7.6 1.1-1a5.5 5.5 0 0 0 0-7.8Z" />,
  handshake: <path d="m11 17 2 2a1.4 1.4 0 0 0 2-2 M15 17l2.5 2.5a1.4 1.4 0 0 0 2-2L15 13 M3 11l4.5-4.5a2 2 0 0 1 2.8 0L14 10l-2.5 2.5a2 2 0 0 1-2.8 0L7 11 M21 11l-3.5-3.5a2 2 0 0 0-2.8 0L14 8.5 M3 11l-1 1 4 4 1-1" />,
  target: <path d="M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18Z M12 17a5 5 0 1 0 0-10 5 5 0 0 0 0 10Z M12 13a1 1 0 1 0 0-2 1 1 0 0 0 0 2Z" />,
  trophy: <path d="M6 9H4.5a2.5 2.5 0 0 1 0-5H6 M18 9h1.5a2.5 2.5 0 0 0 0-5H18 M6 3h12v6a6 6 0 0 1-12 0V3Z M9 21h6 M12 15v6" />,
  gauge: <path d="m12 14 4-4 M21 12a9 9 0 1 0-18 0 M3 12h2 M19 12h2 M12 5V3" />,
  layers: <path d="m12 2 9 5-9 5-9-5 9-5Z M3 12l9 5 9-5 M3 17l9 5 9-5" />,
  clock: <path d="M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18Z M12 7v5l3 2" />,
  rupee: <path d="M7 4h10 M7 9h10 M15 4c0 4-3 5-6 5h-2l7 10" />,
  shield: <path d="M12 2 4 5v6c0 5 3.4 9.4 8 11 4.6-1.6 8-6 8-11V5l-8-3Z" />,
  "shield-alert": <path d="M12 2 4 5v6c0 5 3.4 9.4 8 11 4.6-1.6 8-6 8-11V5l-8-3Z M12 8v4 M12 16h.01" />,
  alert: <path d="M12 3 2 20h20L12 3Z M12 9v5 M12 18h.01" />,
  info: <path d="M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18Z M12 11v5 M12 8h.01" />,
  check: <path d="m4 12 5 5L20 6" />,
  "check-circle": <path d="M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18Z M8 12l3 3 5-6" />,
  x: <path d="M18 6 6 18 M6 6l12 12" />,
  "x-circle": <path d="M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18Z M15 9l-6 6 M9 9l6 6" />,
  mic: <path d="M12 3a3 3 0 0 1 3 3v5a3 3 0 0 1-6 0V6a3 3 0 0 1 3-3Z M5 11a7 7 0 0 0 14 0 M12 18v3" />,
  menu: <path d="M3 6h18 M3 12h18 M3 18h18" />,
  "chevron-down": <path d="m6 9 6 6 6-6" />,
  "chevron-right": <path d="m9 6 6 6-6 6" />,
  "arrow-right": <path d="M4 12h16 M14 6l6 6-6 6" />,
  "arrow-up-right": <path d="M7 17 17 7 M8 7h9v9" />,
  "external-link": <path d="M14 4h6v6 M20 4 11 13 M18 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h5" />,
  download: <path d="M12 3v12 M7 11l5 5 5-5 M4 20h16" />,
  upload: <path d="M12 17V5 M7 9l5-5 5 5 M4 20h16" />,
  send: <path d="M21 3 3 10l7 3 3 7 8-17Z M10 13l4-4" />,
  play: <path d="M7 4v16l13-8-13-8Z" />,
  video: <path d="M3 6h12a1 1 0 0 1 1 1v10a1 1 0 0 1-1 1H3a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1Z m16 12 4 2V4l-4 2" />,
  image: <path d="M3 4h18a1 1 0 0 1 1 1v14a1 1 0 0 1-1 1H3a1 1 0 0 1-1-1V5a1 1 0 0 1 1-1Z M8 11a2 2 0 1 0 0-4 2 2 0 0 0 0 4Z m2 20 6-7 6 7" />,
  book: <path d="M4 4.5A2.5 2.5 0 0 1 6.5 2H20v18H6.5A2.5 2.5 0 0 0 4 22.5V4.5Z M8 7h8 M8 11h6" />,
  code: <path d="m9 17-6-5 6-5 M15 7l6 5-6 5" />,
  terminal: <path d="m4 6 6 6-6 6 M13 18h7" />,
  file: <path d="M14 2H6a1 1 0 0 0-1 1v18a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1V7l-5-5Z M14 2v5h5" />,
  ruler: <path d="M3 15 15 3l6 6L9 21l-6-6Z M8 10l2 2 M11 7l2 2 M5 13l2 2" />,
  compass: <path d="M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18Z M15 9l-3.5 5.5L9 15l5.5-3.5L15 9Z" />,
  route: <path d="M6 21a3 3 0 1 0 0-6 3 3 0 0 0 0 6Z M18 9a3 3 0 1 0 0-6 3 3 0 0 0 0 6Z M18 9v3a3 3 0 0 1-3 3H9a3 3 0 0 0-3 3" />,
  chart: <path d="M3 21h18 M6 18v-6 M11 18V7 M16 18v-9 M21 18v-3" />,
  "trend-up": <path d="M3 17 9 11l4 4 8-8 M15 7h6v6" />,
  mail: <path d="M3 5h18a1 1 0 0 1 1 1v12a1 1 0 0 1-1 1H3a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1Z m2 6 10 7 10-7" />,
  phone: <path d="M6 2h3l2 5-2.5 1.5a12 12 0 0 0 5 5L15 11l5 2v3a2 2 0 0 1-2.2 2A17 17 0 0 1 4 6.2 2 2 0 0 1 6 4V2Z" />,
  pin: <path d="M12 22s7-6 7-12a7 7 0 1 0-14 0c0 6 7 12 7 12Z M12 12a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5Z" />,
  quote: <path d="M9 6c-3 1.5-4.5 4-4.5 7.5 0 2.5 1.4 4 3.4 4s3.3-1.4 3.3-3.4c0-1.9-1.3-3.2-3-3.2h-.6C8 9 9 7.8 10.5 7L9 6Z M19 6c-3 1.5-4.5 4-4.5 7.5 0 2.5 1.4 4 3.4 4s3.3-1.4 3.3-3.4c0-1.9-1.3-3.2-3-3.2h-.6C18 9 19 7.8 20.5 7L19 6Z" />,
  "graduation-cap": <path d="m12 3 10 5-10 5-10-5 10-5Z M6 10.5V16c0 1.7 2.7 3 6 3s6-1.3 6-3v-5.5 M22 8v6" />,
  puzzle: <path d="M10 3h4a1 1 0 0 1 1 1v2a2 2 0 1 0 4 0h1a1 1 0 0 1 1 1v4a1 1 0 0 1-1 1h-2a2 2 0 1 0 0 4h2a1 1 0 0 1 1 1v3a1 1 0 0 1-1 1h-4v-2a2 2 0 1 0-4 0v2H5a1 1 0 0 1-1-1v-4h2a2 2 0 1 0 0-4H4V7a1 1 0 0 1 1-1h4V4a1 1 0 0 1 1-1Z" />,
  refresh: <path d="M21 12a9 9 0 0 1-15.5 6.2L3 16 M3 12a9 9 0 0 1 15.5-6.2L21 8 M21 4v4h-4 M3 20v-4h4" />,
  search: <path d="M11 19a8 8 0 1 0 0-16 8 8 0 0 0 0 16Z m21 21-4.3-4.3" />,
  filter: <path d="M3 5h18l-7 8v6l-4 2v-8L3 5Z" />,
  globe: <path d="M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18Z M3 12h18 M12 3a14 14 0 0 1 0 18 M12 3a14 14 0 0 0 0 18" />,
  lock: <path d="M5 11h14a1 1 0 0 1 1 1v8a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1v-8a1 1 0 0 1 1-1Z M8 11V7a4 4 0 1 1 8 0v4" />,
  bot: <path d="M5 9h14a1 1 0 0 1 1 1v8a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1v-8a1 1 0 0 1 1-1Z M12 6V3 M9 14h.01 M15 14h.01 M2 13v3 M22 13v3" />,
  thermometer: <path d="M14 14.8V4a2 2 0 1 0-4 0v10.8a4 4 0 1 0 4 0Z" />,
  wind: <path d="M3 8h11a3 3 0 1 0-3-3 M3 13h15a3 3 0 1 1-3 3 M3 18h8a2.5 2.5 0 1 1-2.5 2.5" />,
  recycle: <path d="m7 19-2-3.5 3.5-2 M17 19l2-3.5-3.5-2 M12 3 8 9.5h8L12 3Z M5.5 15.5 9 9.5 M18.5 15.5 15 9.5 M7 19h10" />,
};

export type IconName = keyof typeof paths;

export function Icon({
  name,
  className,
  strokeWidth = 1.6,
  ...props
}: {
  name: string;
  className?: string;
  strokeWidth?: number;
} & React.SVGProps<SVGSVGElement>) {
  const d = paths[name];
  if (!d) return null;
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={cn("size-6 shrink-0", className)}
      {...props}
    >
      {d}
    </svg>
  );
}
