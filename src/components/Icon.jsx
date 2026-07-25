

const stroke = '#1f2023';

export function StepIcon({ name, className = 'w-6 h-6' }) {
  switch (name) {
    case 'camera':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className}>
          <rect x="3" y="6" width="18" height="13" rx="3" stroke={stroke} strokeWidth="1.6" />
          <circle cx="12" cy="12.5" r="4" stroke={stroke} strokeWidth="1.6" />
          <circle cx="12" cy="12.5" r="1.3" fill={stroke} />
          <path d="M8 6L9.2 3.6h5.6L16 6" stroke={stroke} strokeWidth="1.6" strokeLinejoin="round" />
        </svg>
      );
    case 'shield':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className}>
          <path
            d="M12 3l7 2.7v5.4c0 4.6-3 8.7-7 9.9-4-1.2-7-5.3-7-9.9V5.7L12 3z"
            stroke={stroke}
            strokeWidth="1.6"
            strokeLinejoin="round"
          />
          <path d="M9 12l2.2 2.2L15.5 9.6" stroke={stroke} strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case 'sensor':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className}>
          <circle cx="12" cy="16" r="1.6" fill={stroke} />
          <path d="M8 13.2a5.6 5.6 0 0 1 8 0" stroke={stroke} strokeWidth="1.6" strokeLinecap="round" />
          <path d="M5.2 10.4a9.6 9.6 0 0 1 13.6 0" stroke={stroke} strokeWidth="1.6" strokeLinecap="round" />
          <path d="M2.4 7.6a13.6 13.6 0 0 1 19.2 0" stroke={stroke} strokeWidth="1.6" strokeLinecap="round" />
        </svg>
      );
    case 'grid':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className}>
          {[4.5, 9.5, 14.5, 19.5].flatMap((cy) =>
            [4.5, 9.5, 14.5, 19.5].map((cx) => (
              <circle key={`${cx}-${cy}`} cx={cx} cy={cy} r="1.6" fill={stroke} />
            ))
          )}
        </svg>
      );
    case 'chevron-up':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className}>
          <path d="M6 15l6-6 6 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case 'chevron-down':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className}>
          <path d="M6 9l6 6 6-6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case 'truck':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className}>
          <rect x="2" y="7" width="12" height="9" rx="1.5" stroke="#1a9e6b" strokeWidth="1.6" />
          <path d="M14 10h4l3 3v3h-7v-6z" stroke="#1a9e6b" strokeWidth="1.6" strokeLinejoin="round" />
          <circle cx="7" cy="18" r="1.7" stroke="#1a9e6b" strokeWidth="1.6" />
          <circle cx="17.5" cy="18" r="1.7" stroke="#1a9e6b" strokeWidth="1.6" />
        </svg>
      );
    default:
      return null;
  }
}

function IconFrame({ children, bg = '#f2f3fb' }) {
  return (
    <div
      className="w-full h-full flex items-center justify-center rounded-[10px]"
      style={{ background: bg }}
    >
      {children}
    </div>
  );
}

export function ProductImage({ src, alt, className = 'w-full h-full', bg = '#fff' }) {
  return (
    <div className="w-full h-full flex items-center justify-center rounded-[10px]" style={{ background: bg }}>
      <img src={src} alt={alt} className={`${className} object-contain`} />
    </div>
  );
}


export function ProductArt({ art, className = 'w-full h-full' }) {
  switch (art) {
    case 'cam-bullet':
      return (
        <IconFrame>
          <svg viewBox="0 0 64 64" className={className}>
            <rect x="16" y="10" width="26" height="8" rx="3" fill="#e7e8f2" />
            <rect x="14" y="16" width="30" height="26" rx="8" fill="#fff" stroke="#d7d9ea" strokeWidth="1.5" />
            <circle cx="29" cy="29" r="10" fill="#1f2023" />
            <circle cx="26" cy="26" r="3" fill="#4b5563" />
            <rect x="21" y="44" width="16" height="5" rx="2" fill="#d7d9ea" />
          </svg>
        </IconFrame>
      );
    case 'cam-pan':
      return (
        <IconFrame>
          <svg viewBox="0 0 64 64" className={className}>
            <ellipse cx="32" cy="46" rx="14" ry="5" fill="#e7e8f2" />
            <rect x="24" y="30" width="16" height="16" rx="6" fill="#fff" stroke="#d7d9ea" strokeWidth="1.5" />
            <rect x="18" y="14" width="28" height="20" rx="9" fill="#fff" stroke="#d7d9ea" strokeWidth="1.5" />
            <circle cx="32" cy="24" r="7" fill="#1f2023" />
            <circle cx="29.5" cy="21.5" r="2" fill="#4b5563" />
          </svg>
        </IconFrame>
      );
    case 'floodlight':
      return (
        <IconFrame>
          <svg viewBox="0 0 64 64" className={className}>
            <rect x="12" y="10" width="14" height="12" rx="2" fill="#f4f4f6" stroke="#d7d9ea" strokeWidth="1.5" />
            <rect x="38" y="10" width="14" height="12" rx="2" fill="#f4f4f6" stroke="#d7d9ea" strokeWidth="1.5" />
            <rect x="27" y="26" width="10" height="14" rx="4" fill="#fff" stroke="#d7d9ea" strokeWidth="1.5" />
            <circle cx="32" cy="32" r="4" fill="#1f2023" />
            <rect x="30" y="40" width="4" height="12" rx="2" fill="#d7d9ea" />
          </svg>
        </IconFrame>
      );
    case 'doorbell':
      return (
        <IconFrame>
          <svg viewBox="0 0 64 64" className={className}>
            <rect x="22" y="8" width="20" height="42" rx="7" fill="#1f2023" />
            <circle cx="32" cy="24" r="6" stroke="#5d5ce8" strokeWidth="2" />
            <circle cx="32" cy="24" r="2" fill="#5d5ce8" />
            <rect x="27" y="36" width="10" height="10" rx="5" fill="#3a3b40" />
          </svg>
        </IconFrame>
      );
    case 'battery-cam':
      return (
        <IconFrame>
          <svg viewBox="0 0 64 64" className={className}>
            <path d="M22 14 A14 14 0 0 1 42 26" stroke="#c7cef7" strokeWidth="2" fill="none" />
            <rect x="24" y="18" width="18" height="30" rx="9" fill="#fff" stroke="#d7d9ea" strokeWidth="1.5" />
            <circle cx="33" cy="29" r="6" fill="#1f2023" />
            <circle cx="31" cy="27" r="1.8" fill="#4b5563" />
          </svg>
        </IconFrame>
      );
    case 'plan-shield':
      return (
        <IconFrame bg="#eef1fd">
          <svg viewBox="0 0 64 64" className={className}>
            <path d="M32 10l16 6v13c0 12-8 19-16 21-8-2-16-9-16-21V16l16-6z" fill="#5d5ce8" />
            <path d="M24 32l6 6 12-13" stroke="#fff" strokeWidth="3" fill="none" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </IconFrame>
      );
    case 'plan-basic':
      return (
        <IconFrame>
          <svg viewBox="0 0 64 64" className={className}>
            <path d="M32 10l16 6v13c0 12-8 19-16 21-8-2-16-9-16-21V16l16-6z" stroke="#9ca3af" strokeWidth="2" fill="none" />
          </svg>
        </IconFrame>
      );
    case 'sensor-motion':
      return (
        <IconFrame>
          <svg viewBox="0 0 64 64" className={className}>
            <rect x="16" y="16" width="32" height="32" rx="8" fill="#fff" stroke="#d7d9ea" strokeWidth="1.5" />
            <circle cx="32" cy="32" r="6" fill="#eef1fd" stroke="#5d5ce8" strokeWidth="1.5" />
            <circle cx="32" cy="32" r="2" fill="#5d5ce8" />
          </svg>
        </IconFrame>
      );
    case 'sensor-door':
      return (
        <IconFrame>
          <svg viewBox="0 0 64 64" className={className}>
            <rect x="14" y="20" width="16" height="24" rx="4" fill="#fff" stroke="#d7d9ea" strokeWidth="1.5" />
            <rect x="34" y="20" width="16" height="24" rx="4" fill="#fff" stroke="#d7d9ea" strokeWidth="1.5" />
            <circle cx="22" cy="32" r="1.6" fill="#5d5ce8" />
            <circle cx="42" cy="32" r="1.6" fill="#5d5ce8" />
          </svg>
        </IconFrame>
      );
    case 'hub':
      return (
        <IconFrame>
          <svg viewBox="0 0 64 64" className={className}>
            <rect x="12" y="24" width="40" height="18" rx="5" fill="#fff" stroke="#d7d9ea" strokeWidth="1.5" />
            <circle cx="20" cy="33" r="2" fill="#9ca3af" />
            <rect x="27" y="31" width="18" height="4" rx="2" fill="#e7e8f2" />
            <path d="M22 24c0-6 4-10 10-10s10 4 10 10" stroke="#c7cef7" strokeWidth="2" fill="none" />
          </svg>
        </IconFrame>
      );
    case 'microsd':
      return (
        <IconFrame bg="#1f2023">
          <svg viewBox="0 0 64 64" className={className}>
            <path d="M20 10h18l8 8v36a2 2 0 0 1-2 2H20a2 2 0 0 1-2-2V12a2 2 0 0 1 2-2z" fill="#fff" />
            <rect x="24" y="16" width="4" height="10" fill="#5d5ce8" />
            <rect x="30" y="16" width="4" height="10" fill="#5d5ce8" />
            <rect x="36" y="16" width="4" height="10" fill="#5d5ce8" />
            <rect x="22" y="34" width="20" height="4" rx="1" fill="#d7d9ea" />
            <rect x="22" y="41" width="14" height="4" rx="1" fill="#d7d9ea" />
          </svg>
        </IconFrame>
      );
    case 'mount':
      return (
        <IconFrame>
          <svg viewBox="0 0 64 64" className={className}>
            <rect x="10" y="28" width="10" height="10" rx="2" fill="#e7e8f2" />
            <path d="M20 33h14" stroke="#9ca3af" strokeWidth="3" strokeLinecap="round" />
            <circle cx="40" cy="33" r="9" fill="#fff" stroke="#d7d9ea" strokeWidth="1.5" />
            <circle cx="40" cy="33" r="3" fill="#1f2023" />
          </svg>
        </IconFrame>
      );
    default:
      return (
        <IconFrame>
          <div className="w-6 h-6 rounded bg-slate-200" />
        </IconFrame>
      );
  }
}
