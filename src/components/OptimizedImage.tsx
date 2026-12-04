import type { ImgHTMLAttributes } from 'react';

type Props = Omit<ImgHTMLAttributes<HTMLImageElement>, 'src'> & {
  src: string;
  sizes?: string;
};

const DEFAULT_SIZES = '(max-width: 700px) 100vw, (max-width: 1024px) 50vw, 33vw';

/** Serves WebP with a JPEG fallback and width descriptors from local variants. */
export default function OptimizedImage({ src, sizes = DEFAULT_SIZES, loading = 'lazy', alt = '', ...rest }: Props) {
  const base = src.replace(/\.(jpe?g|png)$/i, '');
  return (
    <picture className="optimized-picture">
      <source type="image/webp" srcSet={`${base}-640.webp 640w, ${base}-1400.webp 1400w`} sizes={sizes} />
      <source type="image/jpeg" srcSet={`${base}-640.jpg 640w, ${src} 1400w`} sizes={sizes} />
      <img src={src} alt={alt} loading={loading} sizes={sizes} decoding="async" {...rest} />
    </picture>
  );
}
