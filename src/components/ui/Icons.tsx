import type { SVGProps } from "react";

/**
 * Line icons: 2px stroke, round caps, 24px grid — drawn to sit beside the
 * logo's ink weight. Decorative by default; pass `title` to make one
 * meaningful to a screen reader.
 */
type IconProps = SVGProps<SVGSVGElement> & { title?: string };

function Icon({ title, children, ...props }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
      role={title ? "img" : undefined}
      aria-label={title}
      aria-hidden={title ? undefined : true}
      {...props}
    >
      {children}
    </svg>
  );
}

export const BotIcon = (p: IconProps) => (
  <Icon {...p}>
    <rect x="4" y="8" width="16" height="12" rx="3" />
    <path d="M12 4v4M2 13v3M22 13v3" />
    <circle cx="9" cy="14" r="1.2" fill="currentColor" stroke="none" />
    <circle cx="15" cy="14" r="1.2" fill="currentColor" stroke="none" />
  </Icon>
);

export const LayersIcon = (p: IconProps) => (
  <Icon {...p}>
    <path d="M12 3 3 7.5 12 12l9-4.5L12 3Z" />
    <path d="m3 12.5 9 4.5 9-4.5" />
    <path d="m3 17 9 4.5L21 17" />
  </Icon>
);

export const GearIcon = (p: IconProps) => (
  <Icon {...p}>
    <circle cx="12" cy="12" r="3.2" />
    <path d="M12 2.5v2.6M12 18.9v2.6M21.5 12h-2.6M5.1 12H2.5M18.7 5.3l-1.8 1.8M7.1 16.9l-1.8 1.8M18.7 18.7l-1.8-1.8M7.1 7.1 5.3 5.3" />
  </Icon>
);

export const CodeIcon = (p: IconProps) => (
  <Icon {...p}>
    <rect x="2.5" y="4" width="19" height="14" rx="2.5" />
    <path d="m9 9-2.2 2.2L9 13.4M15 9l2.2 2.2L15 13.4M2.5 20.5h19" />
  </Icon>
);

export const CheckIcon = (p: IconProps) => (
  <Icon {...p}>
    <path d="m4 12.5 5 5L20 6.5" />
  </Icon>
);

export const ArrowRightIcon = (p: IconProps) => (
  <Icon {...p}>
    <path d="M4 12h15m0 0-6-6m6 6-6 6" />
  </Icon>
);

export const RisingArrowIcon = (p: IconProps) => (
  <Icon {...p}>
    <path d="M4 18 11 11l3.5 3.5L20 8m0 0h-5m5 0v5" />
  </Icon>
);

export const FlameIcon = (p: IconProps) => (
  <Icon {...p}>
    <path d="M12 3c3 4 6 5.5 6 9a6 6 0 0 1-12 0c0-2 1-3 2-4 .4 1.4 1.2 2 2 2 0-3 1-5 2-7Z" />
  </Icon>
);

export const ShieldIcon = (p: IconProps) => (
  <Icon {...p}>
    <path d="M12 3 4 6.5v5c0 4.5 3.3 8.4 8 9.5 4.7-1.1 8-5 8-9.5v-5L12 3Z" />
  </Icon>
);

export const MenuIcon = (p: IconProps) => (
  <Icon {...p} strokeWidth={2.4}>
    <path d="M4 7h16M4 12h16M4 17h16" />
  </Icon>
);

export const CloseIcon = (p: IconProps) => (
  <Icon {...p} strokeWidth={2.4}>
    <path d="M6 6l12 12M18 6 6 18" />
  </Icon>
);

export const PlayIcon = (p: IconProps) => (
  <Icon {...p} strokeWidth={0}>
    <path d="M8 5.5v13l11-6.5L8 5.5Z" fill="currentColor" />
  </Icon>
);

export const pillarIcons = {
  "genai-fundamentals": BotIcon,
  "build-ai-applications": LayersIcon,
  "automation-agents": GearIcon,
  "real-world-projects": CodeIcon,
} as const;
