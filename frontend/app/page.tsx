"use client";

import { useEffect } from 'react';

export default function HomePage() {
  // The AuthGuard in layout.tsx will handle the actual redirect.
  // This page will only render briefly before the redirect.
  useEffect(() => {
    // Optional: Log if this page is unexpectedly rendered
    console.log("HomePage rendered, AuthGuard should redirect.");
  }, []);

  return (
    <div className="flex justify-center items-center h-screen">
      <p>Loading application...</p>
    </div>
  );
}