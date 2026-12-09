import { useState } from 'react';

interface ResilientImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackLabel?: string;
}

export function ResilientImage({
  src,
  alt,
  className = '',
  fallbackLabel = 'TechPro Shop Floor Documentation',
}: ResilientImageProps) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center bg-[#0B1220] blueprint-grid text-slate-300 p-6 ${className}`}
      >
        <svg
          width="48"
          height="48"
          viewBox="0 0 48 48"
          fill="none"
          aria-hidden="true"
          className="mb-3 text-slate-400"
        >
          <rect x="6" y="6" width="36" height="36" stroke="currentColor" strokeWidth="1.25" />
          <circle cx="24" cy="24" r="10" stroke="currentColor" strokeWidth="1.25" />
          <line x1="24" y1="2" x2="24" y2="46" stroke="currentColor" strokeWidth="0.75" strokeDasharray="3 3" />
          <line x1="2" y1="24" x2="46" y2="24" stroke="currentColor" strokeWidth="0.75" strokeDasharray="3 3" />
        </svg>
        <span className="font-mono text-xs text-slate-300 text-center">{fallbackLabel}</span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={className}
    />
  );
}
