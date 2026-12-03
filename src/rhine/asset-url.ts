import { sitePath } from '../lib/paths.js';
export { sitePath };
export const assetUrl = (path: string) => sitePath('rhine/' + path.replace(/^\/+/, ''));
