/**
 * React module augmentation for polyfills
 *
 * This file extends React's module declaration to include polyfill hooks.
 * When developers import from '@mxweb/react-polyfill/react', they can use
 * these hooks as if they were part of React itself.
 *
 * @example
 * ```typescript
 * // In your app's entry point or a global types file
 * import '@mxweb/react-polyfill/react'
 *
 * // Now you can use the polyfills directly from 'react'
 * import { useIsomorphicLayoutEffect, useSyncExternalStore } from 'react'
 * ```
 */

import "react";

declare module "react" {
  /**
   * A hook that uses `useLayoutEffect` on the client and `useEffect` on the server.
   * This prevents hydration mismatch warnings in SSR/SSG environments.
   *
   * @remarks
   * - On the client (browser): Uses `useLayoutEffect` for synchronous DOM updates
   * - On the server (Node.js): Uses `useEffect` to avoid SSR warnings
   * - Identical API to `useLayoutEffect`
   *
   * @example
   * ```tsx
   * useIsomorphicLayoutEffect(() => {
   *   // DOM manipulation or measurements
   *   const height = element.offsetHeight;
   *   setHeight(height);
   * }, [element]);
   * ```
   *
   * @since React 16.8.0+
   */
  export const useIsomorphicLayoutEffect: typeof useLayoutEffect;

  /**
   * A polyfill for React 18's useSyncExternalStore hook.
   * Subscribes to an external store and returns its current snapshot.
   *
   * @param subscribe - Function to subscribe to store changes
   * @param getSnapshot - Function to get the current snapshot from the store
   * @param getServerSnapshot - Optional function to get server-side snapshot
   * @returns The current snapshot value
   *
   * @example
   * ```tsx
   * const width = useSyncExternalStore(
   *   (callback) => {
   *     window.addEventListener('resize', callback);
   *     return () => window.removeEventListener('resize', callback);
   *   },
   *   () => window.innerWidth,
   *   () => 0 // Server-side default
   * );
   * ```
   *
   * @since React 16.8.0+ (polyfill), React 18.0.0+ (native)
   */
  export function useSyncExternalStore<Snapshot>(
    subscribe: (onStoreChange: () => void) => () => void,
    getSnapshot: () => Snapshot,
    getServerSnapshot?: () => Snapshot
  ): Snapshot;
}
