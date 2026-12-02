import { createHash } from 'node:crypto';
import { notes } from './catalog.js';
import { createRhineCatalog } from './rhine-catalog.js';

// Build-side only. Hash the exact UTF-8 bytes emitted by the static endpoint.
export const catalogBody = JSON.stringify(createRhineCatalog(notes));
export const catalogHash = createHash('sha256').update(catalogBody).digest('hex');
export const catalogPath = 'catalog/' + catalogHash + '.json';
