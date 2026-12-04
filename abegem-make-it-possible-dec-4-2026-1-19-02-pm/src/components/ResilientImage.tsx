import { useState } from 'react';
import { ImageOff } from 'lucide-react';

interface ResilientImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackTitle?: string;
}

export function ResilientImage({
  src,
  alt,
  className = '',
  fallbackTitle = 'ABEGEM',
}: ResilientImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError || !src) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-[#0B1633] via-[#060D1E] to-[#03060E] text-slate-300 p-6 text-center ${className}`}
      >
        <div className="w-11 h-11 rounded-full border border-[#D4AF37]/40 flex items-center justify-center mb-3 text-[#D4AF37]">
          <ImageOff className="w-5 h-5" aria-hidden="true" />
        </div>
        <p className="font-display text-sm font-semibold tracking-wide text-white">
          {fallbackTitle}
        </p>
        <p className="text-xs text-slate-400 mt-1 max-w-xs">{alt}</p>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      loading="lazy"
      onError={() => setHasError(true)}
      className={className}
    />
  );
}
