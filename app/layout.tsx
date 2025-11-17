export const metadata = {
  title: 'Open Design IDE',
  description: 'Canvas ? Code synced design IDE',
};

import './globals.css';
import React from 'react';

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className="dark">
      <body className="bg-vscodeBg text-white">
        {children}
      </body>
    </html>
  );
}
