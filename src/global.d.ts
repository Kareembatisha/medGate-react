import type { DetailedHTMLProps, HTMLAttributes } from 'react';

type HostElement = DetailedHTMLProps<HTMLAttributes<HTMLElement>, HTMLElement>;

declare module 'react' {
  namespace JSX {
    interface IntrinsicElements {
      [host: `app-${string}`]: HostElement;
      'router-outlet': HostElement;
    }
  }
}
