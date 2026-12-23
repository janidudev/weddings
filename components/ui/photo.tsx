import Image, { getImageProps } from "next/image";
import type { SiteImage } from "@/content/images";

type PhotoProps = {
  image: SiteImage;
  /** A separate crop for screens under 40rem. */
  narrow?: SiteImage;
  /**
   * Rendered width of the image. When the frame crops the sides, this is wider
   * than the frame itself.
   */
  sizes: string;
  /** Sets the frame's shape, for example "aspect-[4/5]". */
  frame: string;
  className?: string;
  captionClass?: string;
  tone?: "light" | "dark";
  /** Use for the main above-the-fold LCP image only. */
  eager?: boolean;
  /** Subtle ambient drift for full-bleed hero artwork. */
  drift?: boolean;
};

const quality = 68;

/**
 * Editorial photography frame with responsive sizing, instant WebP blur
 * placeholders, and Next.js 16 preload support for LCP imagery.
 */
export function Photo({
  image,
  narrow,
  sizes,
  frame,
  className = "",
  eager = false,
  drift = false,
}: PhotoProps) {
  const blurProps = image.blur
    ? { placeholder: "blur" as const, blurDataURL: image.blur }
    : {};

  const picture = {
    src: image.src,
    alt: image.alt,
    width: image.width,
    height: image.height,
    sizes,
    quality,
    decoding: "async" as const,
    style: { objectPosition: image.focal },
    className: drift ? "hero-drift" : undefined,
    ...(eager
      ? { preload: true as const, fetchPriority: "high" as const }
      : {}),
  };

  return (
    <figure className={className}>
      <div className={`photo-frame ${eager ? "" : "settle"} ${frame}`}>
        {narrow ? (
          <ArtDirected picture={picture} narrow={narrow} />
        ) : (
          <Image {...picture} {...blurProps} alt={image.alt} />
        )}
      </div>
    </figure>
  );
}

/** Lets the browser choose one crop, so only that file is downloaded. */
function ArtDirected({
  picture,
  narrow,
}: {
  picture: Parameters<typeof getImageProps>[0];
  narrow: SiteImage;
}) {
  const { props } = getImageProps(picture);
  const small = getImageProps({
    src: narrow.src,
    alt: "",
    width: narrow.width,
    height: narrow.height,
    sizes: "100vw",
    quality,
  }).props;
  return (
    <picture className="contents">
      <source
        media="(max-width: 39.99rem)"
        srcSet={small.srcSet}
        sizes={small.sizes}
        width={narrow.width}
        height={narrow.height}
      />
      {/* eslint-disable-next-line jsx-a11y/alt-text -- alt comes from getImageProps */}
      <img {...props} />
    </picture>
  );
}
