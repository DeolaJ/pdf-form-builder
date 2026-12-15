import './globals.css';

export const metadata = {
  title: 'PDF Form Builder',
  description: 'Build printable PDF forms with a drag-and-drop editor.',
  icons: { icon: '/favicon.svg' },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
