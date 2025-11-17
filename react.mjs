/**
 * React polyfills augmentation module (ESM)
 * 
 * Import this module to augment React with polyfill hooks.
 * This allows you to use polyfills directly from 'react' module.
 * 
 * @example
 * ```typescript
 * // In your app's entry point (e.g., index.ts, App.tsx)
 * import '@mxweb/react-polyfill/react'
 * 
 * // Now you can import polyfills from 'react'
 * import { useIsomorphicLayoutEffect, useSyncExternalStore } from 'react'
 * ```
 */

import * as React from 'react';
import { useIsomorphicLayoutEffect, useSyncExternalStore } from './dist/index.mjs';

// Augment React with polyfill hooks
if (!React.useIsomorphicLayoutEffect) {
  React.useIsomorphicLayoutEffect = useIsomorphicLayoutEffect;
}

// Add useSyncExternalStore polyfill for React < 18
if (!React.useSyncExternalStore) {
  React.useSyncExternalStore = useSyncExternalStore;
}

export * from 'react';
export default React;
