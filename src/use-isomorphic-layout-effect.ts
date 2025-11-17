import { useEffect, useLayoutEffect as useReactLayoytEffect } from "react";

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
 * @see {@link https://react.dev/reference/react/useLayoutEffect useLayoutEffect}
 */
export const useIsomorphicLayoutEffect =
  typeof window !== "undefined" ? useReactLayoytEffect : useEffect;

/**
 * Re-export of React's native `useLayoutEffect` hook.
 *
 * This is provided as a convenience export alongside `useIsomorphicLayoutEffect`.
 * Use this when you specifically need layout effect behavior and are not
 * concerned about SSR warnings.
 *
 * @remarks
 * Unlike `useIsomorphicLayoutEffect`, this will always use React's native
 * `useLayoutEffect`, which will trigger warnings during server-side rendering.
 *
 * @public
 * @since 0.0.1
 * @see {@link https://react.dev/reference/react/useLayoutEffect useLayoutEffect}
 */
export const useLayoutEffect = useReactLayoytEffect;
