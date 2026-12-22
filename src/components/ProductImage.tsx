import { useState, useEffect } from 'react';
import { Leaf } from 'lucide-react';

interface ProductImageProps {
  src: string;
  alt: string;
  label?: string;
  fallbackTint?: string;
  className?: string;
}

export function ProductImage({
  src,
  alt,
  label,
  fallbackTint = 'from-[#DCE8C8] to-[#B6D9A3]',
  className = 'w-full h-full object-cover',
}: ProductImageProps) {
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    setFailed(false);
  }, [src]);

  if (failed) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`w-full h-full bg-gradient-to-br ${fallbackTint} flex flex-col items-center justify-center p-6 text-center text-light-primary`}
      >
        <div className="w-12 h-12 rounded-full bg-accent border-2 border-light-on-surface flex items-center justify-center mb-3 neo-shadow-sm">
          <Leaf className="w-6 h-6 text-on-accent" aria-hidden="true" />
        </div>
        <span className="font-display text-title-md text-light-primary leading-tight">
          {label || alt}
        </span>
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
