/**
 * Shown while a route loads after a click. A slim bar at the top keeps the
 * current page visible, so navigation feels instant instead of blocked by a
 * full-screen cover. The full graffiti loader only runs on the first visit
 * (see PageLoader in the root layout).
 */
export default function Loading() {
  return (
    <div
      role="status"
      aria-label="Loading page"
      className="pointer-events-none fixed inset-x-0 top-0 z-[100] h-[3px] overflow-hidden"
    >
      <div className="route-progress h-full w-1/3 bg-[#DC4A20]" />
    </div>
  );
}
