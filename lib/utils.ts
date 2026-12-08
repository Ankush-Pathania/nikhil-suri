export type ClassValue =
  | string
  | number
  | boolean
  | null
  | undefined
  | ClassValue[];

function flattenClasses(input: ClassValue, out: string[]): void {
  if (!input && input !== 0) return;
  if (typeof input === "string") {
    const trimmed = input.trim();
    if (trimmed) out.push(trimmed);
    return;
  }
  if (typeof input === "number") {
    out.push(String(input));
    return;
  }
  if (Array.isArray(input)) {
    for (const item of input) {
      flattenClasses(item, out);
    }
  }
}

/**
 * Combines conditional class names cleanly without external runtime overhead.
 */
export function cn(...inputs: ClassValue[]): string {
  const classes: string[] = [];
  for (const input of inputs) {
    flattenClasses(input, classes);
  }
  return classes.join(" ");
}

/**
 * Formats a section index into a two-digit brutalist label (e.g., 1 -> "01").
 */
export function formatSectionIndex(index: number | string): string {
  if (typeof index === "string") return index;
  return index < 10 && index >= 0 ? `0${index}` : String(index);
}
