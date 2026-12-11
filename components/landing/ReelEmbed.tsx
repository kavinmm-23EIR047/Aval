import { Wordmark } from '../illustrations/Wordmark';

/** Instagram link → embed URL, or null. */
function embedUrl(url: string) {
  const m = url.match(/instagram\.com\/(?:[^/]+\/)?(reels?|p|tv)\/([A-Za-z0-9_-]+)/i);
  if (!m) return null;
  return { src: `https://www.instagram.com/${m[1].toLowerCase() === 'p' ? 'p' : 'reel'}/${m[2]}/embed/`, page: `https://www.instagram.com/reel/${m[2]}/` };
}

/**
 * Featured reel in an Aval-styled card. An Instagram link uses Instagram's official embed,
 * cropped to the video so their header and buttons stay out of the way.
 * A video file path such as /assets/reel.mp4 plays muted on loop instead.
 */
export function ReelEmbed({ src, handle, profileUrl }: { src: string; handle: string; profileUrl: string }) {
  const url = src.trim();
  const isFile = /\.(mp4|webm)(\?|$)/i.test(url);
  const ig = isFile ? null : embedUrl(url);
  if (!url || (!isFile && !ig)) return null;

  return (
    <figure className="mx-auto w-full max-w-sm overflow-hidden rounded-[1.75rem] border border-line bg-paper shadow-[0_24px_60px_-30px_rgba(211,108,169,.55)] lg:max-w-none">
      <figcaption className="flex items-center gap-3 border-b border-line px-4 py-3">
        <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-gradient-to-tr from-gold to-pink p-[2px]">
          <span className="grid h-full w-full place-items-center rounded-full bg-ivory pt-1"><Wordmark size={11} immediate /></span>
        </span>
        <span className="min-w-0 flex-1">
          <span className="block truncate text-sm font-semibold text-ink">@{handle}</span>
          <span className="block text-xs text-muted">Featured reel</span>
        </span>
        {profileUrl && <a href={profileUrl} target="_blank" rel="noreferrer" className="btn btn-sm !h-8 !px-3 !text-xs">Follow</a>}
      </figcaption>

      <div className="relative aspect-[4/5] overflow-hidden bg-ink/5">
        {isFile ? (
          <video className="h-full w-full object-cover" src={url} autoPlay muted loop playsInline preload="metadata" aria-label={`Video from @${handle}`} />
        ) : (
          <iframe
            title={`Instagram reel from @${handle}`}
            src={ig!.src}
            className="absolute inset-x-0 -top-[54px] h-[calc(100%+260px)] w-full border-0"
            loading="lazy"
            allow="autoplay; encrypted-media; picture-in-picture"
            allowFullScreen
            scrolling="no"
          />
        )}
      </div>

      <div className="flex items-center justify-between px-4 py-3 text-sm">
        <span className="kicker text-berry">The women behind Aval</span>
        <a href={ig?.page || profileUrl} target="_blank" rel="noreferrer" className="link-line text-green">Watch on Instagram</a>
      </div>
    </figure>
  );
}
