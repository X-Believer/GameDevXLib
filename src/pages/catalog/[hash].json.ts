import { catalogBody, catalogHash } from '../../lib/terminal-catalog-build.js';

export function getStaticPaths() {
  return [{ params: { hash: catalogHash } }];
}

export function GET() {
  return new Response(catalogBody, { headers: { 'Content-Type': 'application/json; charset=utf-8' } });
}
