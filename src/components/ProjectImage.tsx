import type { FeaturedProject } from "@/data/projects";

type Props = {
  image: FeaturedProject["image"];
  sizes: string;
  className?: string;
  eager?: boolean;
};

export function ProjectImage({ image, sizes, className, eager }: Props) {
  return (
    <img
      src={`/work/${image.base}-${image.large}.webp`}
      srcSet={`/work/${image.base}-640.webp 640w, /work/${image.base}-${image.large}.webp ${image.large}w`}
      sizes={sizes}
      width={image.width}
      height={image.height}
      alt={image.alt}
      loading={eager ? "eager" : "lazy"}
      decoding="async"
      className={className}
    />
  );
}
