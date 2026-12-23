/** True for people who asked the system for less motion. Only call it in the browser. */
export const prefersStill = () => matchMedia("(prefers-reduced-motion: reduce)").matches;

/** Project shown in the carousel, kept while moving between pages so going back finds the same one. */
export const carousel = { at: 0 };
