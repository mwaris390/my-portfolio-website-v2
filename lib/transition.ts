/* Morphs a project card into its case study banner with the View Transitions API.
   Browsers without it, and visitors who turn motion off, get a normal page change. */
let arrived: (() => void) | null = null;

/** Called by the case study page once it is on screen. */
export const pageArrived = () => arrived?.();

export function morphTo(card: HTMLElement, navigate: () => void) {
  if (
    !document.startViewTransition ||
    window.matchMedia("(prefers-reduced-motion: reduce)").matches
  ) {
    return navigate();
  }
  card.style.viewTransitionName = "project";
  const transition = document.startViewTransition(
    () =>
      new Promise<void>((resolve) => {
        const timer = setTimeout(done, 1500); // never leave the screen frozen on a slow load
        function done() {
          clearTimeout(timer);
          arrived = null;
          card.style.viewTransitionName = "";
          resolve();
        }
        arrived = done;
        navigate();
      }),
  );
  transition.ready.catch(() => {}); // skipped transitions reject; the page still changes
  transition.finished.catch(() => {});
}
