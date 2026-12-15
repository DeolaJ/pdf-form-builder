import React, { lazy, Suspense } from 'react';

/**
 * Small replacement for @loadable/component built on React.lazy.
 * Returns a component that renders `fallback` while loading and exposes
 * `preload()` so chunks can be fetched ahead of time.
 */
export default function loadable(loader, { fallback = null } = {}) {
  let promise;
  const load = () => {
    if (!promise) promise = loader();
    return promise;
  };

  const LazyComponent = lazy(load);

  const Loadable = (props) => (
    <Suspense fallback={fallback}>
      {/* eslint-disable-next-line react/jsx-props-no-spreading */}
      <LazyComponent {...props} />
    </Suspense>
  );

  Loadable.preload = load;
  return Loadable;
}
