import { Fragment, type ElementType } from "react";

/** Heading split into words for the kinetic reveal; reads normally to screen readers. */
export default function Split({ text, as: Tag = "h2", className }: { text: string; as?: ElementType; className?: string }) {
  const words = text.split(" ");
  return (
    <Tag className={className} data-split aria-label={text}>
      {words.map((w, i) => (
        <Fragment key={i}>
          <span className="w" aria-hidden="true">
            <span>{w}</span>
          </span>
          {i < words.length - 1 ? " " : null}
        </Fragment>
      ))}
    </Tag>
  );
}
