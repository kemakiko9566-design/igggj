// Allow webpack `?raw` imports (file content as string).
// Used by lib/soul-data.ts to load the legacy question bank at build time.
declare module '*?raw' {
  const content: string;
  export default content;
}
