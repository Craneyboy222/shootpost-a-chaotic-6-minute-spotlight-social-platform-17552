import React from 'react';

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <title>Enterprise Social Platform</title>
      </head>
      <body>
        {children}
      </body>
    </html>
  );
}