/* Lets any component show a short live message in the navbar island. */

export type IslandMessage = { text: string; kind: "ok" | "err" };

const EVENT = "island:message";

export function notifyIsland(text: string, kind: IslandMessage["kind"] = "ok") {
  window.dispatchEvent(new CustomEvent<IslandMessage>(EVENT, { detail: { text, kind } }));
}

export function onIslandMessage(handler: (m: IslandMessage) => void) {
  const listener = (e: Event) => handler((e as CustomEvent<IslandMessage>).detail);
  window.addEventListener(EVENT, listener);
  return () => window.removeEventListener(EVENT, listener);
}
