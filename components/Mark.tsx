/** The crossed compass arrows from the Where NeXt? logo, used as the site's mark. */
export default function Mark({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" aria-hidden="true" focusable="false">
      <g fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round">
        <path d="M4.5 19.5 19.5 4.5M4.5 4.5l15 15" />
      </g>
      <g fill="currentColor">
        <path d="M21 3l-1.2 5.2-4-4z" />
        <path d="M3 3l5.2 1.2-4 4z" />
      </g>
    </svg>
  );
}
