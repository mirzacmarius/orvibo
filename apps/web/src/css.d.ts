// Next.js bundles global CSS imported for its side effects (import "./x.css").
// TypeScript 7 checks side-effect imports, so it needs to know these modules exist.
declare module "*.css";
