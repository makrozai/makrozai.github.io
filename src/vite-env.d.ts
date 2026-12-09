/// <reference types="vite/client" />
/* oxlint-disable-next-line typescript/triple-slash-reference -- Astro's documented pattern for loading generated content-collection types. */
/// <reference path="../.astro/types.d.ts" />

declare module '*.mdx' {
  import type { ComponentType } from 'react';
  const Component: ComponentType;
  export default Component;
}
