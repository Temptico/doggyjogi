/// <reference types="vite/client" />

/** Image files present in public/images at build time (vite.config.ts). */
declare const __IMAGES__: string[]

interface ImportMetaEnv {
  /** "1" = preview build (placeholders such as [VPIŠI E-MAIL] allowed). */
  readonly VITE_PREVIEW?: string
}

interface Window {
  /** Defined by public/consent.js: sends a Meta Pixel event once the visitor has accepted. */
  djTrack?: (event: string, params?: Record<string, unknown>, eventId?: string) => void
}
