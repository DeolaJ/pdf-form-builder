'use client';

import dynamic from 'next/dynamic';

// The builder relies on localStorage, window sizing and react-pdf, all of
// which are browser-only, so it is rendered on the client.
const ClientRoot = dynamic(() => import('../src/components/client-root'), {
  ssr: false,
  loading: () => <p style={{ padding: '2rem' }}>Loading builder…</p>,
});

export default function Home() {
  return <ClientRoot />;
}
