// Generated caustics: turbulence thresholded into a bright net, drawn in currentColor (the light token).
export function Water() {
  return (
    <svg className="water" aria-hidden="true" preserveAspectRatio="none" viewBox="0 0 400 400">
      <filter id="caustics" x="0" y="0" width="100%" height="100%">
        <feTurbulence type="turbulence" baseFrequency="0.018 0.024" numOctaves="2" seed="7" />
        <feColorMatrix type="matrix" values="0 0 0 0 1  0 0 0 0 1  0 0 0 0 1  -2.4 -2.4 0 0 1.55" />
        <feGaussianBlur stdDeviation="0.6" />
      </filter>
      <rect width="400" height="400" fill="currentColor" filter="url(#caustics)" />
    </svg>
  );
}
