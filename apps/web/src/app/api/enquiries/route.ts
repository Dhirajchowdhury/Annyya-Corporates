import { NextRequest, NextResponse } from 'next/server';
import { ContactEnquiryPayloadSchema } from '@annya/shared';

const INTERNAL_API_URL = process.env.INTERNAL_API_URL || 'http://127.0.0.1:4000';

export async function POST(request: NextRequest) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json(
      {
        ok: false,
        persisted: false,
        status: 'invalid_json',
        message: 'Invalid JSON request payload.',
      },
      { status: 400 },
    );
  }

  const parsed = ContactEnquiryPayloadSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      {
        ok: false,
        persisted: false,
        status: 'validation_error',
        message: 'Please review the highlighted enquiry fields.',
        issues: parsed.error.issues.map((issue) => ({
          field: String(issue.path[0] ?? ''),
          message: issue.message,
        })),
      },
      { status: 400 },
    );
  }

  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 1500);

  try {
    const upstream = await fetch(`${INTERNAL_API_URL}/api/v1/enquiries`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(parsed.data),
      cache: 'no-store',
      signal: controller.signal,
    });

    if (upstream.ok) {
      const upstreamJson = await upstream.json().catch(() => ({}));
      return NextResponse.json(
        {
          ok: true,
          persisted: true,
          status: 'submitted',
          ...upstreamJson,
        },
        { status: upstream.status },
      );
    }

    // Express endpoint exists or returned 501/404 pending DB phase: report honest pending-integration state
    return NextResponse.json(
      {
        ok: true,
        persisted: false,
        validated: true,
        status: 'pending_backend_integration',
        upstreamStatus: upstream.status,
        message:
          'Your enquiry passed validation, but online persistence is pending backend database integration.',
      },
      { status: 202 },
    );
  } catch {
    return NextResponse.json(
      {
        ok: true,
        persisted: false,
        validated: true,
        status: 'pending_backend_integration',
        upstreamStatus: 'unreachable',
        message:
          'Your enquiry passed validation, but the Express enquiry persistence service is not connected in this preview phase.',
      },
      { status: 202 },
    );
  } finally {
    clearTimeout(timer);
  }
}
