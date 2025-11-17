/**
 * Example 2: React Module Augmentation
 * 
 * This example shows how to use the polyfills by augmenting the React module.
 * After importing '@mxweb/react-polyfill/react', you can use the polyfills
 * directly from 'react' as if they were native hooks.
 * 
 * ==========================================
 * GLOBAL SETUP (Recommended Approach)
 * ==========================================
 * 
 * Instead of importing in every file, setup globally in your app's entry point:
 * 
 * ## Option 1: In your main entry file (index.tsx, main.tsx, _app.tsx)
 * 
 * ```typescript
 * // src/index.tsx or src/main.tsx
 * import '@mxweb/react-polyfill/react';
 * import React from 'react';
 * import ReactDOM from 'react-dom/client';
 * import App from './App';
 * 
 * ReactDOM.createRoot(document.getElementById('root')!).render(
 *   <React.StrictMode>
 *     <App />
 *   </React.StrictMode>
 * );
 * ```
 * 
 * ## Option 2: Create a setup file and import it first
 * 
 * ```typescript
 * // src/setup.ts
 * import '@mxweb/react-polyfill/react';
 * 
 * // Then in your entry file:
 * // src/index.tsx
 * import './setup';
 * import React from 'react';
 * // ... rest of your code
 * ```
 * 
 * ## Option 3: For Next.js, add to _app.tsx or _app.jsx
 * 
 * ```typescript
 * // pages/_app.tsx
 * import '@mxweb/react-polyfill/react';
 * import type { AppProps } from 'next/app';
 * 
 * export default function App({ Component, pageProps }: AppProps) {
 *   return <Component {...pageProps} />;
 * }
 * ```
 * 
 * ## Option 4: For Vite, add to main.tsx
 * 
 * ```typescript
 * // src/main.tsx
 * import '@mxweb/react-polyfill/react';
 * import React from 'react';
 * import ReactDOM from 'react-dom/client';
 * import App from './App.tsx';
 * 
 * ReactDOM.createRoot(document.getElementById('root')!).render(
 *   <React.StrictMode>
 *     <App />
 *   </React.StrictMode>
 * );
 * ```
 * 
 * After global setup, you can use the hooks anywhere in your app:
 */

// Now you can import polyfills from 'react' directly in any file!
import React, { useRef, useState, useIsomorphicLayoutEffect, useSyncExternalStore } from 'react';

// Example: Custom media query hook using useSyncExternalStore
function useMediaQuery(query: string): boolean {
  const getSnapshot = () => {
    if (typeof window === 'undefined') return false;
    return window.matchMedia(query).matches;
  };

  const subscribe = (callback: () => void) => {
    if (typeof window === 'undefined') return () => {};
    
    const mediaQuery = window.matchMedia(query);
    mediaQuery.addEventListener('change', callback);
    return () => mediaQuery.removeEventListener('change', callback);
  };

  return useSyncExternalStore(subscribe, getSnapshot, () => false);
}

// Example component using augmented React hooks
export function MediaQueryExample() {
  const isMobile = useMediaQuery('(max-width: 768px)');
  const isTablet = useMediaQuery('(min-width: 769px) and (max-width: 1024px)');
  const isDesktop = useMediaQuery('(min-width: 1025px)');

  return (
    <div style={{ padding: '20px', background: '#f8f9fa', borderRadius: '8px' }}>
      <h2>Media Query Hook Example</h2>
      <div>
        <p>📱 Mobile: {isMobile ? '✅' : '❌'}</p>
        <p>💻 Tablet: {isTablet ? '✅' : '❌'}</p>
        <p>🖥️ Desktop: {isDesktop ? '✅' : '❌'}</p>
      </div>
    </div>
  );
}

// Example: Scroll position tracker
function useScrollPosition() {
  const getSnapshot = () => {
    if (typeof window === 'undefined') return 0;
    return window.scrollY;
  };

  const subscribe = (callback: () => void) => {
    if (typeof window === 'undefined') return () => {};
    
    window.addEventListener('scroll', callback);
    return () => window.removeEventListener('scroll', callback);
  };

  return useSyncExternalStore(subscribe, getSnapshot, () => 0);
}

export function ScrollTracker() {
  const scrollY = useScrollPosition();
  const [isVisible, setIsVisible] = useState(false);

  useIsomorphicLayoutEffect(() => {
    setIsVisible(scrollY > 100);
  }, [scrollY]);

  return (
    <div
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        background: 'rgba(0, 0, 0, 0.8)',
        color: 'white',
        padding: '10px',
        textAlign: 'center',
        transform: isVisible ? 'translateY(0)' : 'translateY(-100%)',
        transition: 'transform 0.3s ease',
      }}
    >
      Scroll Position: {scrollY}px
    </div>
  );
}

// Example: Online/Offline status
function useOnlineStatus(): boolean {
  const getSnapshot = () => {
    if (typeof navigator === 'undefined') return true;
    return navigator.onLine;
  };

  const subscribe = (callback: () => void) => {
    if (typeof window === 'undefined') return () => {};
    
    window.addEventListener('online', callback);
    window.addEventListener('offline', callback);
    return () => {
      window.removeEventListener('online', callback);
      window.removeEventListener('offline', callback);
    };
  };

  return useSyncExternalStore(subscribe, getSnapshot, () => true);
}

export function OnlineStatusIndicator() {
  const isOnline = useOnlineStatus();

  return (
    <div
      style={{
        padding: '10px 20px',
        background: isOnline ? '#10b981' : '#ef4444',
        color: 'white',
        borderRadius: '8px',
        display: 'inline-block',
      }}
    >
      {isOnline ? '🟢 Online' : '🔴 Offline'}
    </div>
  );
}

// App component
export default function App() {
  return (
    <div style={{ padding: '20px', fontFamily: 'sans-serif', minHeight: '200vh' }}>
      <h1>React Module Augmentation Examples</h1>
      <p style={{ color: '#666', marginBottom: '40px' }}>
        These hooks are imported directly from 'react' module!
      </p>

      <section style={{ marginBottom: '40px' }}>
        <MediaQueryExample />
      </section>

      <section style={{ marginBottom: '40px' }}>
        <h2>Online Status</h2>
        <OnlineStatusIndicator />
        <p style={{ color: '#666', marginTop: '10px', fontSize: '14px' }}>
          Try turning off your network connection to see the indicator change
        </p>
      </section>

      <ScrollTracker />

      <div style={{ marginTop: '100vh' }}>
        <p>Scroll down to see the scroll tracker appear!</p>
      </div>
    </div>
  );
}
