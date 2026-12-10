interface TagProps {
  label: string;
}

/**
 * The tag pill used under project and blog cards. A shared atom rather than
 * a class string repeated in both islands, so the two card types can never
 * drift apart visually.
 */
export function Tag({ label }: TagProps) {
  return (
    <span className="px-3 py-1 bg-mg-cream/5 border border-mg-cream/10 rounded-full text-[10px] uppercase tracking-widest text-mg-cream/70">
      {label}
    </span>
  );
}
