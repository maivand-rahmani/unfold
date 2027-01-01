/** Where a visitor was in the museum before they walked into an exhibition. */
import { recall, remember } from "./visit.ts";

export type Place = { href: string; scroll: number };

export const lastPlace = (): Place | null => JSON.parse(recall("place") ?? "null");
export const keepPlace = (place: Place) => remember("place", JSON.stringify(place));
export const askToReturn = () => remember("returning", "yes");
export function takeReturn() {
  const asked = recall("returning") === "yes";
  remember("returning", "");
  return asked;
}
