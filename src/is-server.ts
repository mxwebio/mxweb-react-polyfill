/**
 * Checks if the code is running on the server (Node.js) or client (browser).
 *
 * @returns {boolean} `true` if running on the server (no window object), `false` if running in the browser
 *
 * @example
 * ```typescript
 * if (isServer()) {
 *   console.log('Running on server');
 * } else {
 *   console.log('Running in browser');
 * }
 * ```
 *
 * @example
 * ```typescript
 * // Conditional rendering based on environment
 * const Component = () => {
 *   const serverSide = isServer();
 *   return <div>{serverSide ? 'SSR' : 'Client-side'}</div>;
 * };
 * ```
 *
 * @public
 * @since 0.0.1
 */
export function isServer(): boolean {
  return typeof window === "undefined";
}
