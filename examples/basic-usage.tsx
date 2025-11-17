/**
 * Example 1: Direct Import Usage
 * 
 * This example shows how to use the polyfills by importing directly
 * from @mxweb/react-polyfill package.
 */

import React, { useRef, useState } from 'react';
import { useIsomorphicLayoutEffect, useSyncExternalStore } from '@mxweb/react-polyfill';

// Example 1: useIsomorphicLayoutEffect for DOM measurements
export function MeasureComponent() {
  const ref = useRef<HTMLDivElement>(null);
  const [height, setHeight] = useState(0);

  useIsomorphicLayoutEffect(() => {
    if (ref.current) {
      const newHeight = ref.current.offsetHeight;
      setHeight(newHeight);
      console.log('Element height:', newHeight);
    }
  }, []);

  return (
    <div>
      <div ref={ref} style={{ padding: '20px', background: '#f0f0f0' }}>
        <h2>Measure Me!</h2>
        <p>This component measures its own height.</p>
      </div>
      <p>Measured height: {height}px</p>
    </div>
  );
}

// Example 2: useSyncExternalStore for window width
function useWindowWidth() {
  return useSyncExternalStore(
    // Subscribe
    (callback) => {
      window.addEventListener('resize', callback);
      return () => window.removeEventListener('resize', callback);
    },
    // Get snapshot (client)
    () => window.innerWidth,
    // Get server snapshot (server)
    () => 0
  );
}

export function ResponsiveComponent() {
  const width = useWindowWidth();

  return (
    <div>
      <h2>Responsive Width Tracker</h2>
      <p>Current window width: {width}px</p>
      <p>
        {width < 768 ? '📱 Mobile' : width < 1024 ? '💻 Tablet' : '🖥️ Desktop'}
      </p>
    </div>
  );
}

// Example 3: Combined usage in a single component
export function CombinedExample() {
  const ref = useRef<HTMLDivElement>(null);
  const [dimensions, setDimensions] = useState({ width: 0, height: 0 });
  const windowWidth = useWindowWidth();

  useIsomorphicLayoutEffect(() => {
    if (ref.current) {
      const rect = ref.current.getBoundingClientRect();
      setDimensions({
        width: rect.width,
        height: rect.height,
      });
    }
  }, [windowWidth]); // Re-measure when window resizes

  return (
    <div>
      <div
        ref={ref}
        style={{
          padding: '20px',
          background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
          color: 'white',
          borderRadius: '8px',
        }}
      >
        <h2>Combined Example</h2>
        <p>Window Width: {windowWidth}px</p>
        <p>
          Component Size: {dimensions.width}px × {dimensions.height}px
        </p>
      </div>
    </div>
  );
}

// App component combining all examples
export default function App() {
  return (
    <div style={{ padding: '20px', fontFamily: 'sans-serif' }}>
      <h1>@mxweb/react-polyfill Examples</h1>
      
      <section style={{ marginBottom: '40px' }}>
        <MeasureComponent />
      </section>

      <section style={{ marginBottom: '40px' }}>
        <ResponsiveComponent />
      </section>

      <section style={{ marginBottom: '40px' }}>
        <CombinedExample />
      </section>
    </div>
  );
}
