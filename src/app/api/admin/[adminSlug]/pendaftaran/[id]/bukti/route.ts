import { requireAdminSession } from '@/lib/auth';
import { db } from '@/lib/db';

export async function GET(_request: Request, context: { params: Promise<{ adminSlug: string; id: string }> }) {
  const { adminSlug, id } = await context.params;
  try {
    await requireAdminSession(adminSlug);
  } catch {
    return new Response(null, { status: 404 });
  }
  const fields = { proof: true, proofType: true, code: true };
  const record = await db.eventTicket.findUnique({
    where: { id }, select: { ...fields, proofTicket: { select: fields } },
  });
  const ticket = record?.proofTicket ?? record;
  if (!ticket?.proof) return new Response(null, { status: 404 });
  const extension = ticket.proofType === 'application/pdf' ? 'pdf' : ticket.proofType === 'image/png' ? 'png' : 'jpg';
  return new Response(new Uint8Array(ticket.proof), {
    headers: {
      'Content-Type': ticket.proofType,
      'Content-Disposition': (extension === 'pdf' ? 'attachment' : 'inline') + '; filename="bukti-' + ticket.code + '.' + extension + '"',
      'X-Content-Type-Options': 'nosniff',
      'Cache-Control': 'private, no-store',
      'Content-Security-Policy': "sandbox; default-src 'none'; frame-ancestors 'none'",
      'Referrer-Policy': 'no-referrer',
    },
  });
}
