'use client';

import { useEffect, useState } from 'react';

/**
 * Shows the forum in an iframe and, until the iframe reports that it has loaded, shows a loading screen
 * (a small black-and-white jet flying from the bottom to the top). This kind of screen is called a "preloader".
 * If the forum never reports back, the loading screen is removed after GIVE_UP_MS so it can never stay forever.
 */
const GIVE_UP_MS = 20000;

export default function ForumFrame({ src, title }: { src: string; title: string }) {
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    const t = setTimeout(() => setLoaded(true), GIVE_UP_MS);
    return () => clearTimeout(t);
  }, []);

  return (
    <div style={{ position: 'relative', width: '100%', height: 'calc(100vh - 64px)', overflow: 'hidden' }}>
      <iframe
        src={src}
        title={title}
        onLoad={() => setLoaded(true)}
        style={{ width: '100%', height: '100%', border: 'none' }}
      />

      {!loaded && (
        <div className="forum-preloader" role="status" aria-live="polite">
          <svg className="forum-jet" viewBox="0 0 64 64" width="56" height="56" aria-hidden="true" shapeRendering="crispEdges">
            {/* a simple jet seen from above, nose pointing up */}
            <path
              fill="#000"
              d="M32 2 l3 12 v10 l24 16 v6 l-24 -6 v10 l7 6 v4 l-10 -3 -10 3 v-4 l7 -6 v-10 l-24 6 v-6 l24 -16 v-10 z"
            />
          </svg>
          <p className="forum-preloader-text">Loading the forum&hellip;</p>
        </div>
      )}

      <style>{`
        .forum-preloader{position:absolute;inset:0;background:#fff;display:flex;flex-direction:column;align-items:center;justify-content:center;overflow:hidden;z-index:5}
        .forum-jet{position:absolute;left:50%;margin-left:-28px;bottom:-72px;animation:forum-jet-fly 2.4s linear infinite}
        .forum-preloader-text{position:absolute;bottom:24px;left:0;right:0;text-align:center;font-size:14px;color:#555;margin:0}
        @keyframes forum-jet-fly{from{transform:translateY(0)}to{transform:translateY(calc(-100vh - 72px))}}
        @media (prefers-reduced-motion: reduce){.forum-jet{animation:none;bottom:50%;transform:translateY(50%)}}
      `}</style>
    </div>
  );
}
