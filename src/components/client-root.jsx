'use client';

import React, { useState } from 'react';
import { Provider } from 'react-redux';
import makeStore from '../store';
import App from './app';

export default function ClientRoot() {
  const [store] = useState(makeStore);

  return (
    <Provider store={store}>
      <div id="pdf-root">
        <App />
      </div>
    </Provider>
  );
}
