import type { ReactNode } from "react";

/** Renders text; wrap emphasis with *like this*. */
export function EmText({
  text,
  emClassName = "italic text-forest",
}: {
  text: string;
  emClassName?: string;
}): ReactNode {
  const parts = text.split(/(\*[^*]+\*)/g);
  return (
    <>
      {parts.map((part, i) => {
        if (part.startsWith("*") && part.endsWith("*") && part.length > 2) {
          return (
            <em key={i} className={emClassName}>
              {part.slice(1, -1)}
            </em>
          );
        }
        return <span key={i}>{part}</span>;
      })}
    </>
  );
}
