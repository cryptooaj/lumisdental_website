'use client';

import Image from 'next/image';
import { useState } from 'react';

export function Brand() {
  const [logoReady, setLogoReady] = useState(false);

  return (
    <header className="brand" data-logo-ready={logoReady ? 'true' : undefined}>
      <div className="logo">
        <Image src="/assets/lumis-logo.png" alt="Lumis Dental Laboratory" width={1254} height={1254} priority unoptimized onLoad={() => setLogoReady(true)} />
      </div>
    </header>
  );
}
