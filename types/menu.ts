import type { ReactNode } from 'react';

type MenuMedia =
  | { kind: 'image'; src: string; alt: string }
  | { kind: 'carousel'; images: string[] };

export type MenuItem = {
  title: string;
  media: MenuMedia;
  description: ReactNode;
  layout?: 'media-first' | 'description-first';
  cornerStyle?: 'opening' | 'flat-media';
};
