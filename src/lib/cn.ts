export function cn(...classes: Array<string | number | boolean | null | undefined>) {
  return classes.filter((c): c is string => typeof c === "string" && c.length > 0).join(" ");
}
