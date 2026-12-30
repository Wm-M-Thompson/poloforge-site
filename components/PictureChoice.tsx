'use client';

import { createContext, useContext, useState } from 'react';

const PictureContext = createContext<{ current: number; setCurrent: (n: number) => void } | null>(null);

// The picture that is showing is also the color being bought, so the pictures
// and the "Add to cart" form share it.
export function PictureProvider({ children }: { children: React.ReactNode }) {
  const [current, setCurrent] = useState(0);
  return <PictureContext value={{ current, setCurrent }}>{children}</PictureContext>;
}

export function usePicture() {
  const value = useContext(PictureContext);
  if (!value) throw new Error('usePicture needs PictureProvider');
  return value;
}
