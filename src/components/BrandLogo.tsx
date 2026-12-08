import { BRAND_LOGO_URL } from '../data/guesthouses';

interface BrandLogoProps {
  className?: string;
  alt?: string;
  eager?: boolean;
}

/**
 * Official Hrajel Guest House brand mark rendered from the uploaded asset
 * with strict aspect-ratio preservation (756x420 -> 9:5).
 */
export function BrandLogo({
  className = 'h-10 w-auto',
  alt = 'Hrajel Guest House official logo',
  eager = true,
}: BrandLogoProps) {
  return (
    <img
      src={BRAND_LOGO_URL}
      alt={alt}
      width={756}
      height={420}
      loading={eager ? 'eager' : 'lazy'}
      decoding="async"
      draggable={false}
      className={`block select-none object-contain ${className}`}
    />
  );
}
