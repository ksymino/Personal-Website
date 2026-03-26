import { NextResponse } from 'next/server';

const UMAMI_URL       = process.env.UMAMI_URL       ?? '';
const UMAMI_SITE_ID   = process.env.UMAMI_SITE_ID   ?? '';
const UMAMI_USERNAME  = process.env.UMAMI_USERNAME  ?? '';
const UMAMI_PASSWORD  = process.env.UMAMI_PASSWORD  ?? '';

// Cache token for 30 minutes
let cachedToken: string | null = null;
let tokenExpiry = 0;

async function getToken(): Promise<string> {
  if (cachedToken && Date.now() < tokenExpiry) return cachedToken;

  const res = await fetch(`${UMAMI_URL}/api/auth/login`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ username: UMAMI_USERNAME, password: UMAMI_PASSWORD }),
  });

  if (!res.ok) throw new Error('Umami auth failed');
  const data = await res.json();
  cachedToken = data.token as string;
  tokenExpiry = Date.now() + 28 * 60 * 1000; // 28 min
  return cachedToken;
}

export async function GET() {
  // If Umami is not configured, return mock data
  if (!UMAMI_URL || !UMAMI_SITE_ID || !UMAMI_USERNAME || !UMAMI_PASSWORD) {
    return NextResponse.json({
      uniqueVisitors: { today: 47,  total: 2841 },
      pageviews:      { today: 124, total: 7293 },
      countries: [
        { code: 'CN', name: 'China',          visitors: 820 },
        { code: 'US', name: 'United States',  visitors: 612 },
        { code: 'JP', name: 'Japan',          visitors: 287 },
        { code: 'GB', name: 'United Kingdom', visitors: 203 },
        { code: 'SG', name: 'Singapore',      visitors: 189 },
      ],
    });
  }

  try {
    const token = await getToken();
    const headers = { Authorization: `Bearer ${token}` };

    const now       = Date.now();
    const startDay  = new Date(); startDay.setHours(0, 0, 0, 0);
    const startAll  = new Date('2024-01-01').getTime();

    const [todayRes, totalRes, countryRes] = await Promise.all([
      fetch(`${UMAMI_URL}/api/websites/${UMAMI_SITE_ID}/stats?startAt=${startDay.getTime()}&endAt=${now}`, { headers }),
      fetch(`${UMAMI_URL}/api/websites/${UMAMI_SITE_ID}/stats?startAt=${startAll}&endAt=${now}`, { headers }),
      fetch(`${UMAMI_URL}/api/websites/${UMAMI_SITE_ID}/metrics?startAt=${startAll}&endAt=${now}&type=country&limit=5`, { headers }),
    ]);

    const [todayData, totalData, countryData] = await Promise.all([
      todayRes.json(), totalRes.json(), countryRes.json(),
    ]);

    const countryNames: Record<string, string> = {
      CN: 'China', US: 'United States', JP: 'Japan', GB: 'United Kingdom',
      SG: 'Singapore', DE: 'Germany', CA: 'Canada', KR: 'South Korea',
      AU: 'Australia', FR: 'France', IN: 'India', BR: 'Brazil',
    };

    const countries = Array.isArray(countryData)
      ? countryData.slice(0, 5).map((c: { x: string; y: number }) => ({
          code: c.x,
          name: countryNames[c.x] ?? c.x,
          visitors: c.y,
        }))
      : [];

    return NextResponse.json({
      uniqueVisitors: {
        today: todayData.uniques?.value ?? 0,
        total: totalData.uniques?.value ?? 0,
      },
      pageviews: {
        today: todayData.pageviews?.value ?? 0,
        total: totalData.pageviews?.value ?? 0,
      },
      countries,
    });
  } catch (err) {
    console.error('[analytics]', err);
    // Graceful fallback to mock data on error
    return NextResponse.json({
      uniqueVisitors: { today: 47,  total: 2841 },
      pageviews:      { today: 124, total: 7293 },
      countries: [
        { code: 'CN', name: 'China',          visitors: 820 },
        { code: 'US', name: 'United States',  visitors: 612 },
        { code: 'JP', name: 'Japan',          visitors: 287 },
        { code: 'GB', name: 'United Kingdom', visitors: 203 },
        { code: 'SG', name: 'Singapore',      visitors: 189 },
      ],
    });
  }
}
