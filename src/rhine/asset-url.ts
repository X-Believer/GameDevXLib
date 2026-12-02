/** Both GitHub Pages and local previews share the Astro base path. */
export const sitePath = (path: string) =>
  import.meta.env.BASE_URL.replace(/\/?$/, "/") + path.replace(/^\/+/, "");

export const assetUrl = (path: string) => sitePath("rhine/" + path.replace(/^\/+/, ""));
