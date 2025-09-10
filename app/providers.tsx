// app/providers.tsx
'use client';

import React, { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';

/**
 * Dynamic Providers wrapper:
 * - attempts to import HeroUIProvider from @heroui/react at runtime
 * - if available, uses it to wrap children
 * - if not, just renders children to avoid a render crash
 *
 * This prevents "Element type is invalid" from crashing the entire RootLayout
 * while giving a clear console error if @heroui/react isn't present/exporting as expected.
 */

export default function Providers({ children }: { children: React.ReactNode }) {
  const router = useRouter();
  const [HeroUIProvider, setHeroUIProvider] = useState<any | null>(null);
  const [loadError, setLoadError] = useState<string | null>(null);

  useEffect(() => {
    let mounted = true;
    import('@heroui/react')
      .then((mod) => {
        // Try a couple of plausible named exports
        const provider =
          mod?.HeroUIProvider ??
          mod?.default ??
          mod?.Provider ??
          mod?.HeroProvider ??
          null;

        if (!provider) {
          console.error(
            '@heroui/react imported but could not find a usable provider export. Module keys:',
            Object.keys(mod)
          );
          setLoadError('HeroUI provider export not found');
          return;
        }

        if (mounted) setHeroUIProvider(() => provider);
      })
      .catch((err) => {
        console.error('Failed to import @heroui/react:', err);
        setLoadError(String(err));
      });

    return () => {
      mounted = false;
    };
  }, []);

  const navigate = (href: string) => router.push(String(href));
  const useHref = (href: string) => String(href);

  // If provider loaded, render it
  if (HeroUIProvider) {
    // createElement to avoid JSX name resolution issues with unknown value
    return React.createElement(HeroUIProvider, { navigate, useHref }, children);
  }

  // If provider not loaded yet, render children so app doesn't crash.
  // Also show a small dev console hint once if there was an error.
  if (loadError) {
    // show console warning for developer
    console.warn('Providers: HeroUI not active:', loadError);
  }

  return <>{children}</>;
}
