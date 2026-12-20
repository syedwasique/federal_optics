/** Ask Cloudinary for a picture sized for where it is shown (and in WebP/AVIF when the
 *  browser supports it), instead of downloading and decoding the full original every time.
 *  `width` is the largest CSS width the picture is shown at; it is doubled for sharp phone screens.
 *  Other URLs (local files, previews of uploaded prescription photos) are returned unchanged. */
export function sizedImage(url: string | undefined, width: number): string {
  if (!url) return '';
  const marker = '/image/upload/';
  const i = url.indexOf(marker);
  if (!url.startsWith('https://res.cloudinary.com/') || i < 0) return url;
  const rest = url.slice(i + marker.length);
  if (!/^v\d+\//.test(rest)) return url; // already has transformations
  const w = Math.min(2000, Math.round(width * 2));
  return `${url.slice(0, i + marker.length)}f_auto,q_auto,c_limit,w_${w}/${rest}`;
}

const SIZED = /\/image\/upload\/f_auto,q_auto,c_limit,w_\d+\//;

/** If a resized picture ever fails to load (e.g. the image server is slow making a new size),
 *  show the original picture instead of a broken image. */
export function installSizedImageFallback(): void {
  document.addEventListener(
    'error',
    e => {
      const img = e.target;
      if (img instanceof HTMLImageElement && SIZED.test(img.src)) {
        img.src = img.src.replace(SIZED, '/image/upload/');
      }
    },
    true
  );
}
