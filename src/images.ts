/** True if the file exists in public/ (list injected at build time by vite.config.ts). */
export const hasImage = (path: string) => __IMAGES__.includes(path)
