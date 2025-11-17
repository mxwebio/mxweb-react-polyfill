import { useEffect, useRef, useState } from "react";
import { useIsomorphicLayoutEffect } from "./use-isomorphic-layout-effect";
import { isServer as isServerCheck } from "./is-server";

/**
 * A polyfill for React 18's `useSyncExternalStore` hook.
 * Subscribes to an external store and returns its current snapshot value.
 *
 * This polyfill provides the same API as React 18's native implementation,
 * allowing you to use external stores in React 16.8+ applications.
 *
 * @template Snapshot - The type of the snapshot value returned by the store
 *
 * @param {function} subscribe - A function that subscribes to the store.
 *   It receives a callback that should be called whenever the store changes.
 *   Must return an unsubscribe function.
 *
 * @param {function} getSnapshot - A function that returns the current snapshot
 *   value from the store. This will be called on every render and when the
 *   store notifies of changes.
 *
 * @param {function} [getServerSnapshot] - Optional function that returns the
 *   snapshot value for server-side rendering. If omitted, `getSnapshot` is used.
 *   This is important for SSR to ensure the server and client render the same content.
 *
 * @returns {Snapshot} The current snapshot value from the store
 *
 * @example
 * ```typescript
 * // Subscribe to window width
 * function useWindowWidth() {
 *   return useSyncExternalStore(
 *     // Subscribe
 *     (callback) => {
 *       window.addEventListener('resize', callback);
 *       return () => window.removeEventListener('resize', callback);
 *     },
 *     // Get snapshot (client)
 *     () => window.innerWidth,
 *     // Get server snapshot
 *     () => 0
 *   );
 * }
 * ```
 *
 * @example
 * ```typescript
 * // Custom store
 * const store = {
 *   value: 0,
 *   listeners: new Set(),
 *   subscribe(callback) {
 *     this.listeners.add(callback);
 *     return () => this.listeners.delete(callback);
 *   },
 *   getSnapshot() {
 *     return this.value;
 *   },
 *   setValue(newValue) {
 *     this.value = newValue;
 *     this.listeners.forEach(listener => listener());
 *   }
 * };
 *
 * function Counter() {
 *   const value = useSyncExternalStore(
 *     (callback) => store.subscribe(callback),
 *     () => store.getSnapshot(),
 *     () => 0
 *   );
 *   return <div>{value}</div>;
 * }
 * ```
 *
 * @remarks
 * This polyfill uses `useIsomorphicLayoutEffect` to synchronize with the store
 * and `useEffect` for subscribing to changes. It handles:
 * - Server-side rendering with `getServerSnapshot`
 * - Tearing prevention by using refs
 * - Error handling during snapshot retrieval
 * - Proper cleanup of subscriptions
 *
 * @public
 * @since 0.0.1
 * @see {@link https://react.dev/reference/react/useSyncExternalStore React Documentation}
 */
export function useSyncExternalStore<Snapshot>(
  subscribe: (onStoreChange: () => void) => () => void,
  getSnapshot: () => Snapshot,
  getServerSnapshot?: () => Snapshot
): Snapshot {
  const isServer = isServerCheck();
  const [state, setState] = useState(() => {
    // Use getServerSnapshot on server, getSnapshot on client
    if (isServer && getServerSnapshot) {
      return getServerSnapshot();
    }
    return getSnapshot();
  });
  const getSnapshotRef = useRef(getSnapshot);
  const subscribeRef = useRef(subscribe);

  // Update refs
  useIsomorphicLayoutEffect(() => {
    getSnapshotRef.current = getSnapshot;
    subscribeRef.current = subscribe;

    // Check for changes
    const nextValue = getSnapshot();
    if (!Object.is(state, nextValue)) {
      setState(nextValue);
    }
  }, [getSnapshot, subscribe, state]);

  // Subscribe to store
  useEffect(() => {
    const handleStoreChange = () => {
      try {
        const nextValue = getSnapshotRef.current();
        setState((prevState) => {
          if (Object.is(prevState, nextValue)) {
            return prevState;
          }
          return nextValue;
        });
      } catch {
        setState({} as Snapshot);
      }
    };

    return subscribeRef.current(handleStoreChange);
  }, []);

  return state;
}
