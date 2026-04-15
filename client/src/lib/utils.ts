import { clsx } from "clsx";

export function cn(...values: Array<string | undefined | false>) {
  return clsx(values);
}