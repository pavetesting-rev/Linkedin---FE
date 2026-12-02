import { NextResponse } from 'next/server';

export function apiError(message: string, status: number, details?: unknown) {
  return NextResponse.json(
    details === undefined ? { error: message } : { error: message, details },
    { status }
  );
}

export function internalApiError(label: string, error: unknown) {
  console.error(label, error);
  return apiError('Something went wrong. Please try again.', 500);
}
