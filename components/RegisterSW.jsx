'use client';
import { useEffect } from 'react';
// Turns on offline mode on the live site (not in previews).
export default function RegisterSW() {
  useEffect(() => {
    if ('serviceWorker' in navigator && !process.env.NEXT_PUBLIC_ROOT) {
      navigator.serviceWorker.register('/sw.js').catch(() => {});
    }
  }, []);
  return null;
}
