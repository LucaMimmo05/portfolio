/**
 * Runs before the first paint: on the homepage it covers the page until the opening starts (components/Opening.tsx).
 * The timer uncovers it anyway if the rest of the JavaScript never arrives.
 */
export const openingScript = `if(/^\\/(en\\/?)?$/.test(location.pathname)&&!matchMedia('(prefers-reduced-motion: reduce)').matches){var r=document.documentElement;r.classList.add('wait');setTimeout(function(){r.classList.remove('wait')},9000)}`;
