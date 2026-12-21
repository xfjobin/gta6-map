/**
 * Smooth mouse-wheel / trackpad zoom for Leaflet.
 * Leaflet's built-in wheel zoom collects wheel events and then jumps one animated step at a time,
 * which feels steppy. This replaces it with a continuous zoom that eases toward a target level on
 * every animation frame and keeps the point under the cursor fixed.
 * Based on the approach of Leaflet.SmoothWheelZoom (MIT).
 */

import L from 'leaflet';

/** Leaflet internals used to move the map without its own zoom animation */
interface LeafletMapInternals {
  _moveStart(zoomChanged: boolean, noMoveStart: boolean): L.Map;
  _move(center: L.LatLng, zoom: number): L.Map;
  _moveEnd(zoomChanged: boolean): L.Map;
}

export interface SmoothWheelZoomOptions {
  /** Zoom levels per 100 px of wheel scroll (default 0.3) */
  sensitivity?: number;
  /** Share of the remaining distance covered each frame, 0-1 (default 0.25) */
  easing?: number;
}

/** Turns on smooth wheel zoom and returns a function that turns it off again */
export function enableSmoothWheelZoom(map: L.Map, options: SmoothWheelZoomOptions = {}): () => void {
  const sensitivity = options.sensitivity ?? 0.3;
  const easing = options.easing ?? 0.25;
  const internals = map as unknown as LeafletMapInternals;
  const container = map.getContainer();

  map.scrollWheelZoom.disable();

  let active = false;
  let moved = false;
  let wheelEnded = false;
  let goalZoom = map.getZoom();
  let anchorLatLng: L.LatLng | null = null;
  let mousePoint = L.point(0, 0);
  let frameId: number | null = null;
  let endTimer: number | null = null;

  const finish = () => {
    if (frameId !== null) {
      window.cancelAnimationFrame(frameId);
      frameId = null;
    }
    if (endTimer !== null) {
      window.clearTimeout(endTimer);
      endTimer = null;
    }
    if (moved) internals._moveEnd(true);
    active = false;
    moved = false;
    wheelEnded = false;
    anchorLatLng = null;
  };

  const step = () => {
    frameId = null;
    if (!active || !anchorLatLng) return;

    const current = map.getZoom();
    const remaining = goalZoom - current;
    const done = Math.abs(remaining) < 0.002;
    const nextZoom = done ? goalZoom : current + remaining * easing;

    // Keep the map point that was under the cursor at the same screen position
    const offset = mousePoint.subtract(map.getSize().divideBy(2));
    const center = map.unproject(map.project(anchorLatLng, nextZoom).subtract(offset), nextZoom);

    if (!moved) {
      internals._moveStart(true, false);
      moved = true;
    }
    internals._move(center, nextZoom);

    if (done && wheelEnded) {
      finish();
      return;
    }
    if (!done) frameId = window.requestAnimationFrame(step);
  };

  const onWheel = (event: WheelEvent) => {
    event.preventDefault();
    event.stopPropagation();

    let delta = event.deltaY;
    if (event.deltaMode === 1) delta *= 16; // lines
    else if (event.deltaMode === 2) delta *= container.clientHeight; // pages
    // Trackpad pinch on Windows/macOS arrives as ctrl+wheel with small deltas
    if (event.ctrlKey) delta *= 3;
    // Cap a single notch so a fast mouse wheel can't fly across the whole map
    delta = Math.max(-300, Math.min(300, delta));

    const point = map.mouseEventToContainerPoint(event as unknown as MouseEvent);

    if (!active) {
      active = true;
      wheelEnded = false;
      map.stop();
      goalZoom = map.getZoom();
      mousePoint = point;
      anchorLatLng = map.containerPointToLatLng(point);
    } else if (!point.equals(mousePoint)) {
      // Cursor moved mid-zoom: re-anchor on the new spot
      mousePoint = point;
      anchorLatLng = map.containerPointToLatLng(point);
    }

    goalZoom = Math.max(
      map.getMinZoom(),
      Math.min(map.getMaxZoom(), goalZoom - (delta / 100) * sensitivity),
    );

    wheelEnded = false;
    if (endTimer !== null) window.clearTimeout(endTimer);
    endTimer = window.setTimeout(() => {
      endTimer = null;
      wheelEnded = true;
      if (frameId === null) finish();
    }, 180);

    if (frameId === null) frameId = window.requestAnimationFrame(step);
  };

  container.addEventListener('wheel', onWheel, { passive: false });

  return () => {
    container.removeEventListener('wheel', onWheel);
    if (active) finish();
  };
}
