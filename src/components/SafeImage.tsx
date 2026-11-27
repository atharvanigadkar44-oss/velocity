import { useState, type CSSProperties } from 'react';
import { buildSrcSet, type StudioImage } from '../data/images';

interface SafeImageProps {
  image: StudioImage;
  className?: string;
  style?: CSSProperties;
  priority?: boolean;
  sizes?: string;
  onLoaded?: () => void;
}

export default function SafeImage({
  image,
  className = '',
  style,
  priority = false,
  sizes = '(max-width: 768px) 100vw, 50vw',
  onLoaded
}: SafeImageProps) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div
        role="img"
        aria-label={image.alt}
        className={`flex items-center justify-center bg-[#17191B] border border-[rgba(255,255,255,0.10)] p-6 text-center ${className}`}
        style={style}
      >
        <span className="font-mono-data text-[14px] text-[#A5A5A0] leading-relaxed">{image.alt}</span>
      </div>
    );
  }

  return (
    <img
      src={image.url}
      srcSet={buildSrcSet(image.url)}
      sizes={sizes}
      alt={image.alt}
      width={image.width}
      height={image.height}
      loading={priority ? 'eager' : 'lazy'}
      fetchPriority={priority ? 'high' : undefined}
      decoding={priority ? 'sync' : 'async'}
      referrerPolicy="no-referrer"
      onLoad={onLoaded}
      onError={() => setFailed(true)}
      className={className}
      style={{
        objectFit: 'cover',
        objectPosition: image.objectPosition,
        ...style
      }}
    />
  );
}
