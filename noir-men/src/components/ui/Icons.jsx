import React from 'react';

const base = {
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 1.5,
  strokeLinecap: 'round',
  strokeLinejoin: 'round',
  'aria-hidden': true,
};

export function BrandLogo({ height = 22, className = '' }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 22.86 6.78"
      height={height}
      className={className}
      fill="currentColor"
      role="img"
      aria-label="BASE - بيز"
      style={{ display: 'block', width: 'auto' }}
    >
      <path d="M4.63,3.76c-.11-.23-.29-.38-.55-.48.22-.09.38-.25.49-.46.1-.21.15-.55.15-1.01,0-.67-.11-1.14-.32-1.41-.22-.26-.57-.4-1.04-.4H0v6.78h3.43c.49,0,.84-.14,1.05-.42.21-.27.32-.77.32-1.49,0-.51-.06-.88-.17-1.11ZM.93.84h2.32c.2,0,.35.07.42.2.07.13.11.4.11.82s-.04.7-.11.82c-.07.13-.22.2-.42.2H.93V.84ZM3.75,5.72c-.08.15-.22.22-.42.22H.93v-2.25h2.4c.2,0,.34.07.42.21.07.15.11.45.11.91s-.04.77-.11.91Z" />
      <path d="M9.11,0h-1.21l-2.35,6.78h.97l.62-1.85.28-.85,1.06-3.16,1.06,3.16.28.85.62,1.85h1.01L9.11,0Z" />
      <path d="M16.65,2.9c-.23-.16-.58-.27-1.05-.36l-1.87-.34c-.2-.04-.35-.1-.44-.16-.08-.07-.13-.19-.13-.35v-.58c0-.16.04-.26.12-.33.08-.07.22-.1.41-.1h1.76c.19,0,.33.03.41.1s.12.17.12.33v.56h.91v-.55c0-.74-.45-1.11-1.36-1.11h-1.94c-.9,0-1.36.37-1.36,1.11v.67c0,.36.12.61.35.77.23.16.58.28,1.05.36l1.87.34c.2.04.35.1.44.17.08.07.13.19.13.35v.66c0,.16-.04.27-.12.34-.08.07-.22.1-.42.1h-1.87c-.19,0-.32-.03-.41-.1-.08-.07-.12-.18-.12-.34v-.61h-.92v.6c0,.74.46,1.11,1.36,1.11h2.07c.9,0,1.36-.37,1.36-1.1v-.76c0-.36-.12-.62-.35-.78Z" />
      <path d="M22.86.85v-.85h-4.37v6.78h4.37v-.85h-3.44v-2.19h2.87v-.85h-2.87V.85h3.44Z" />
      <path d="M12.21,5.93v.85h4.79v-.85h-4.79Z" />
    </svg>
  );
}

export function IconSearch({ size = 18 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" {...base}>
      <circle cx="11" cy="11" r="7" />
      <path d="m20 20-3.5-3.5" />
    </svg>
  );
}

export function IconHeart({ size = 18, filled = false }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      {...base}
      fill={filled ? 'currentColor' : 'none'}
    >
      <path d="M12 20.5s-7.5-4.8-9.5-9.2C1 8 2.8 4.5 6.4 4.5c2 0 3.7 1 4.6 2.5.9-1.5 2.6-2.5 4.6-2.5 3.6 0 5.4 3.5 3.9 6.8-2 4.4-7.5 9.2-7.5 9.2Z" />
    </svg>
  );
}

export function IconUser({ size = 18 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" {...base}>
      <circle cx="12" cy="8" r="4" />
      <path d="M4.5 20a7.5 7.5 0 0 1 15 0" />
    </svg>
  );
}

export function IconBag({ size = 18 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" {...base}>
      <path d="M5 8h14l1 12H4L5 8Z" />
      <path d="M9 8V6a3 3 0 0 1 6 0v2" />
    </svg>
  );
}

export function IconMenu({ size = 20 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" {...base}>
      <path d="M4 7h16M4 12h16M4 17h16" />
    </svg>
  );
}

export function IconClose({ size = 18 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" {...base}>
      <path d="M18 6 6 18M6 6l12 12" />
    </svg>
  );
}

export function IconArrowRight({ size = 16 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" {...base}>
      <path d="M5 12h14M13 6l6 6-6 6" />
    </svg>
  );
}

export function IconArrowLeft({ size = 16 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" {...base}>
      <path d="M19 12H5M11 6l-6 6 6 6" />
    </svg>
  );
}

export function IconCheck({ size = 16 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" {...base}>
      <path d="M5 12.5 9.5 17 19 7" />
    </svg>
  );
}

export function IconTruck({ size = 20 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" {...base}>
      <path d="M2 6h12v10H2zM14 9h4l3 3v4h-7V9Z" />
      <circle cx="6.5" cy="18" r="2" />
      <circle cx="17.5" cy="18" r="2" />
    </svg>
  );
}

export function IconRefresh({ size = 20 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" {...base}>
      <path d="M3 12a9 9 0 0 1 15.3-6.4L21 8M21 3v5h-5" />
      <path d="M21 12a9 9 0 0 1-15.3 6.4L3 16M3 21v-5h5" />
    </svg>
  );
}

export function IconShield({ size = 20 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" {...base}>
      <path d="M12 3 4 6.5v5.5c0 5 3.4 8.5 8 10 4.6-1.5 8-5 8-10V6.5L12 3Z" />
      <path d="m9 12 2 2 4-4" />
    </svg>
  );
}

export function IconSpark({ size = 20 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" {...base}>
      <path d="M12 3v4M12 17v4M3 12h4M17 12h4M5.6 5.6l2.8 2.8M15.6 15.6l2.8 2.8M18.4 5.6l-2.8 2.8M8.4 15.6l-2.8 2.8" />
    </svg>
  );
}

export function IconSliders({ size = 16 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" {...base}>
      <path d="M4 7h16M4 17h16M9 4v6M15 14v6" />
    </svg>
  );
}

export function IconEye({ size = 16 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" {...base}>
      <path d="M2 12s3.8-6.5 10-6.5S22 12 22 12s-3.8 6.5-10 6.5S2 12 2 12Z" />
      <circle cx="12" cy="12" r="2.8" />
    </svg>
  );
}

export function IconRuler({ size = 16 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" {...base}>
      <path d="M4 8h16v8H4zM8 8v3M12 8v4M16 8v3" />
    </svg>
  );
}

export function IconMail({ size = 18 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" {...base}>
      <rect x="3" y="5" width="18" height="14" rx="1.5" />
      <path d="m4 7 8 6 8-6" />
    </svg>
  );
}

export function IconPhone({ size = 18 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" {...base}>
      <path d="M6.5 4h3l1.5 4-2 1.5a12 12 0 0 0 5.5 5.5L16 13l4 1.5v3a2 2 0 0 1-2.2 2A15.5 15.5 0 0 1 4.5 6.2 2 2 0 0 1 6.5 4Z" />
    </svg>
  );
}

export function IconPin({ size = 18 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" {...base}>
      <path d="M12 21s6.5-5.8 6.5-11a6.5 6.5 0 1 0-13 0c0 5.2 6.5 11 6.5 11Z" />
      <circle cx="12" cy="10" r="2.2" />
    </svg>
  );
}

export function IconClock({ size = 18 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" {...base}>
      <circle cx="12" cy="12" r="9" />
      <path d="M12 7v5l3.5 2" />
    </svg>
  );
}

export function IconLock({ size = 15 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" {...base}>
      <rect x="5" y="11" width="14" height="9" rx="1.5" />
      <path d="M8 11V7.5a4 4 0 0 1 8 0V11" />
    </svg>
  );
}

export function IconEdit({ size = 14 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" {...base}>
      <path d="M14.5 4.5 19.5 9.5 8 21H3v-5L14.5 4.5Z" />
    </svg>
  );
}

export function IconPlus({ size = 16 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" {...base}>
      <path d="M12 5v14M5 12h14" />
    </svg>
  );
}

export function IconGrid({ size = 16, cols = 4 }) {
  if (cols === 3) {
    return (
      <svg width={size} height={size} viewBox="0 0 24 24" {...base}>
        <rect x="3" y="4" width="4.5" height="16" />
        <rect x="9.75" y="4" width="4.5" height="16" />
        <rect x="16.5" y="4" width="4.5" height="16" />
      </svg>
    );
  }
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" {...base}>
      <rect x="3" y="4" width="3" height="16" />
      <rect x="8" y="4" width="3" height="16" />
      <rect x="13" y="4" width="3" height="16" />
      <rect x="18" y="4" width="3" height="16" />
    </svg>
  );
}
