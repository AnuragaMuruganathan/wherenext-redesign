import images from "@/lib/images.json";

type Meta = { w: number; h: number; widths: number[] };
const MAP = images as Record<string, Meta>;

/** Slot the image fills (CSS lengths). With object-fit: cover the file must cover
 * max(width, height × aspect), so sizes is computed from both. */
export type Slot = { w: string; h?: string; mw?: string; mh?: string };

type Props = {
  name: string;
  alt: string;
  sizes?: string;
  slot?: Slot;
  priority?: boolean;
  className?: string;
  fit?: "cover" | "contain";
  position?: string;
};

/** Responsive <img> served from pre-built WebP variants (no runtime optimisation). */
const F = "(100vh - 76px)";

function sizesFor(slot: Slot, aspect: number, fit: "cover" | "contain") {
  const need = (w: string, h?: string) =>
    fit === "cover" && h ? `max(${w}, calc((${h.replace(/F/g, F)}) * ${aspect.toFixed(3)}))` : w;
  return `(min-width: 1024px) ${need(slot.w, slot.h)}, ${need(slot.mw ?? "100vw", slot.mh)}`;
}

export default function Img({ name, alt, sizes, slot, priority = false, className, fit = "cover", position }: Props) {
  const m = MAP[name];
  if (!m) throw new Error(`Unknown image: ${name}`);
  const sz = slot ? sizesFor(slot, m.w / m.h, fit) : sizes ?? "100vw";
  const isPng = name.startsWith("logo-");
  const src = (w: number) => (isPng ? `/img/${name}.png` : `/img/${name}-${w}.webp`);
  const largest = m.widths[m.widths.length - 1];
  const fallback = m.widths.find((w) => w >= 1000) ?? largest;
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={src(fallback)}
      srcSet={isPng ? undefined : m.widths.map((w) => `${src(w)} ${w}w`).join(", ")}
      sizes={isPng ? undefined : sz}
      width={m.w}
      height={m.h}
      alt={alt}
      loading={priority ? "eager" : "lazy"}
      fetchPriority={priority ? "high" : "auto"}
      decoding={priority ? "sync" : "async"}
      className={className}
      style={{ objectFit: fit, objectPosition: position }}
      draggable={false}
    />
  );
}
