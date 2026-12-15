import type { APIRoute } from 'astro';
import { withBase } from '../lib/url';

/** Mosaico de Windows. */
export const GET: APIRoute = () =>
  new Response(
    `<?xml version="1.0" encoding="utf-8"?>\n<browserconfig><msapplication><tile><square150x150logo src="${withBase('mstile-150.png')}"/><TileColor>#0A0A0A</TileColor></tile></msapplication></browserconfig>\n`,
    { headers: { 'Content-Type': 'application/xml' } },
  );
