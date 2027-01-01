import type { Shot } from "@/data/portfolio";
import { useLang } from "./lang";

export function imageSources(shot: Shot): string | undefined {
  if (shot.sm) return `${shot.sm} ${Math.floor(shot.w / 2)}w, ${shot.src} ${shot.w}w`;
  if (/^https:\/\/res\.cloudinary\.com\/[^/]+\/image\/upload\//.test(shot.src)) {
    return [480, 960, 1600]
      .map(
        (w) =>
          `${shot.src.replace("/image/upload/", `/image/upload/f_auto,q_auto,c_limit,w_${w}/`)} ${w}w`,
      )
      .join(", ");
  }
  return undefined;
}
export function ProjectMedia({
  shot,
  eager = false,
  className = "h-auto max-h-[85vh] w-auto max-w-full object-contain",
  sizes = "(max-width: 640px) 90vw, 1000px",
}: {
  shot: Shot;
  eager?: boolean;
  className?: string;
  sizes?: string;
}) {
  const { t } = useLang();
  if (shot.type === "video")
    return (
      <video
        controls
        playsInline
        preload="none"
        poster={shot.poster}
        width={shot.w}
        height={shot.h}
        aria-label={t(shot.alt)}
        className={className}
      >
        <source src={shot.src} type="video/mp4" />
      </video>
    );
  if (shot.type === "embed")
    return (
      <iframe
        src={shot.src}
        title={t(shot.alt)}
        width={shot.w}
        height={shot.h}
        loading="lazy"
        allow="fullscreen; picture-in-picture"
        referrerPolicy="strict-origin-when-cross-origin"
        className={className}
      />
    );
  return (
    <img
      src={shot.src}
      srcSet={imageSources(shot)}
      sizes={sizes}
      width={shot.w}
      height={shot.h}
      alt={t(shot.alt)}
      loading={eager ? "eager" : "lazy"}
      decoding="async"
      className={className}
    />
  );
}
