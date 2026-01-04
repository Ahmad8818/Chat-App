// // src/app/RootLayoutClient.tsx
// 'use client';

// import { Geist, Geist_Mono } from 'next/font/google';
// import React from 'react';

// const geistSans = Geist({
//   variable: '--font-geist-sans',
//   subsets: ['latin'],
// });

// const geistMono = Geist_Mono({
//   variable: '--font-geist-mono',
//   subsets: ['latin'],
// });

// export default function RootLayoutClient({ children }: { children: React.ReactNode }) {
//   return (
//     <body className={`${geistSans.variable} ${geistMono.variable} antialiased`}>
//       {children}
//     </body>
//   );
// }
 // src/app/RootLayoutClient.tsx
"use client";

import { Geist, Geist_Mono } from "next/font/google";
import React from "react";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export default function RootLayoutClient({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className={`${geistSans.variable} ${geistMono.variable} antialiased`}>
      {children}
    </div>
  );
}
