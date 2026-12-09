/// <reference types="vite/client" />
/// <reference path="../.astro/types.d.ts" />

declare module '*.mdx' {
  import type { ComponentType } from 'react';
  const Component: ComponentType;
  export default Component;
}
