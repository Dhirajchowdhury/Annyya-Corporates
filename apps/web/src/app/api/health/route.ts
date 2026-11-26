import { NextResponse } from 'next/server';

const INTERNAL_API_URL = process.env.INTERNAL_API_URL || 'http://127.0.0.1:4000';

export async function GET() {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 2500);

  try {
    const upstream = await fetch(`${INTERNAL_API_URL}/api/v1/health`, {
      method: 'GET',
      cache: 'no-store',
      signal: controller.signal,
    });

    const payload = await upstream.json();
    return NextResponse.json(
      {
        bff: 'ok',
        upstreamStatus: upstream.status,
        express: payload,
      },
      { status: upstream.ok ? 200 : 502 },
    );
  } catch (error) {
    return NextResponse.json(
      {
        bff: 'ok',
        upstreamStatus: 'unreachable',
        message:
          error instanceof Error
            ? error.message
            : 'Express API process is not currently running.',
      },
      { status: 503 },
    );
  } finally {
    clearTimeout(timer);
  }
}
