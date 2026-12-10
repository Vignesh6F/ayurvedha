/**
 * Responsive image helper.
 *
 * Images are pre-optimised AVIF + WebP files in /public/images. Where a smaller
 * variant exists (e.g. hero-kerala-800.webp / .avif), pass it in `variants` to
 * produce a responsive srcset. `fallback` renders a final <img> fallback (e.g.
 * the hero JPEG) for browsers that support neither AVIF nor WebP.
 */
export default function Picture({
  name,
  alt,
  width,
  height,
  sizes = '100vw',
  variants = [],
  fallback = '',
  className = '',
  loading = 'lazy',
  fetchPriority = 'auto',
  decoding = 'async',
  style,
  ...rest
}) {
  const bases = [
    ...variants.map((variant) => ({
      path: `/images/${name}-${variant}`,
      width: variant,
    })),
    { path: `/images/${name}`, width },
  ];

  const avifSrcSet = bases
    .map(({ path, width: w }) => `${path}.avif ${w}w`)
    .join(', ');
  const webpSrcSet = bases
    .map(({ path, width: w }) => `${path}.webp ${w}w`)
    .join(', ');

  return (
    <picture>
      <source type="image/avif" srcSet={avifSrcSet} sizes={sizes} />
      <source type="image/webp" srcSet={webpSrcSet} sizes={sizes} />
      <img
        src={
          fallback ? `/images/${name}.${fallback}` : `/images/${name}.webp`
        }
        srcSet={fallback ? undefined : webpSrcSet}
        sizes={fallback ? undefined : sizes}
        alt={alt}
        width={width}
        height={height}
        className={className}
        loading={loading}
        fetchPriority={fetchPriority}
        decoding={decoding}
        style={style}
        {...rest}
      />
    </picture>
  );
}
