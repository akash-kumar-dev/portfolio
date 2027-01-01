import { fetchContributions } from '../src/lib/contributions.js';

// Vercel runs this and keeps the answer for a few hours, so GitHub is asked only a few times a day.
export async function GET() {
  try {
    const days = await fetchContributions('akash-kumar-dev');
    return Response.json(days, {
      headers: { 'Cache-Control': 'public, max-age=0, s-maxage=21600, stale-while-revalidate=86400' },
    });
  } catch {
    return Response.json({ error: 'GitHub is not available' }, { status: 502 });
  }
}
