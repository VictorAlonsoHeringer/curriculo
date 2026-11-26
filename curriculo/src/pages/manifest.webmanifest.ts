import type { APIRoute } from 'astro';
import { profile } from '@/data/profile';

export const GET: APIRoute = () => {
  const base = import.meta.env.BASE_URL;
  return new Response(
    JSON.stringify({
      name: `${profile.displayName} — ${profile.role}`,
      short_name: profile.displayName,
      description: `${profile.fullName} · ${profile.role}, backend focus.`,
      start_url: base,
      scope: base,
      display: 'standalone',
      background_color: '#f4f5f7',
      theme_color: '#1f3cc4',
      icons: [
        {
          src: `${base}favicon.svg`,
          sizes: 'any',
          type: 'image/svg+xml',
          purpose: 'any',
        },
      ],
    }),
    {
      headers: { 'Content-Type': 'application/manifest+json; charset=utf-8' },
    },
  );
};
