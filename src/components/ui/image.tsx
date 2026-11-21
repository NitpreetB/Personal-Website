import { ImgHTMLAttributes, useEffect, useRef, useState } from 'react';
import { cn } from '@/lib/cn';

type ImageProps = ImgHTMLAttributes<HTMLImageElement> & {
  src: string;
  alt: string;
  /** Classes for the wrapper that shows the skeleton (size, aspect, radius). */
  frameClassName?: string;
};

/**
 * <img> with a skeleton: the frame pulses in the surface colour until the
 * image has loaded, then the image fades in.
 */
export function Image({ loading = 'lazy', className, frameClassName, onLoad, ...props }: ImageProps) {
  const ref = useRef<HTMLImageElement>(null);
  const [loaded, setLoaded] = useState(false);

  // Cached images can finish before React attaches onLoad.
  useEffect(() => {
    if (ref.current?.complete && ref.current.naturalWidth > 0) setLoaded(true);
  }, []);

  return (
    <span
      className={cn(
        'block overflow-hidden bg-surface',
        !loaded && 'animate-pulse',
        frameClassName
      )}
    >
      <img
        ref={ref}
        loading={loading}
        onLoad={(e) => {
          setLoaded(true);
          onLoad?.(e);
        }}
        className={cn(
          'block transition-opacity duration-200',
          loaded ? 'opacity-100' : 'opacity-0',
          className
        )}
        {...props}
      />
    </span>
  );
}

export default Image;
