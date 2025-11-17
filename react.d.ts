/**
 * React polyfills augmentation module (TypeScript declarations)
 * 
 * Import this module to get TypeScript support for polyfill hooks.
 * 
 * @example
 * ```typescript
 * // In your app's entry point or global types file
 * import '@mxweb/react-polyfill/react'
 * 
 * // Now TypeScript knows about these hooks in 'react'
 * import { useIsomorphicLayoutEffect, useSyncExternalStore } from 'react'
 * ```
 */

/// <reference path="./react-augmentation.d.ts" />
import * as React from 'react';
export = React;
