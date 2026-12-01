import { type CSSProperties, useEffect, useState } from 'react';

interface ResilientImageProps {
  src: string;
  alt: string;
  className?: string;
  style?: CSSProperties;
  fallbackTitle?: string;
}

export function ResilientImage({
  src,
  alt,
  className = '',
  style,
  fallbackTitle,
}: ResilientImageProps) {
  const [hasError, setHasError] = useState(false);

  useEffect(() => {
    setHasError(false);
  }, [src]);

  if (hasError) {
    return (
      <div
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-[#F2EFEA] via-[#EAE5DC] to-[#E2DCD1] text-[#4E5551] p-6 text-center ${className}`}
        role="img"
        aria-label={alt}
      >
        <svg
          width="48"
          height="48"
          viewBox="0 0 48 48"
          fill="none"
          aria-hidden="true"
          className="mb-3 text-[#244237]/60"
        >
          <rect x="8" y="18" width="32" height="14" rx="2" stroke="currentColor" strokeWidth="1.5" />
          <path d="M12 32V40M36 32V40M14 18V12C14 10.8954 14.8954 10 16 10H32C33.1046 10 34 10.8954 34 12V18" stroke="currentColor" strokeWidth="1.5" />
        </svg>
        <span className="font-serif text-sm text-[#1A1D1B]">
          {fallbackTitle || alt}
        </span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading="lazy"
      decoding="async"
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      className={className}
      style={style}
    />
  );
}
