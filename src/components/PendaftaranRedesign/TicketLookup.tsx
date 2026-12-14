import Image from 'next/image';
import Link from 'next/link';
import { useState, type FormEvent } from 'react';
import { lookupTickets } from '@/lib/actions/registration';
import { events, participantEmail, ticketStates, ticketStatus, type PublicTicket } from '@/lib/validations/registration';

const tones = { PENDING: 'pend', VERIFIED: 'ok', REJECTED: 'bad' };

function Ticket({ ticket, index }: { ticket: PublicTicket; index: number }) {
  const { status, event } = ticket;
  const item = events[event];
  return <article className="tk" data-event={event} style={{ animationDelay: index * 160 + 'ms' }}>
    <div className="a">
      <Image alt="" src={'/landing-redesign/' + item.blob + '.webp'} unoptimized width={180} height={140} />
      <small>Tiket peserta</small><b>{item.name}</b>
    </div>
    <div className="b">
      <div className="row1">
        <div className="nm">{ticket.nama}<small>{ticket.email} · daftar {ticket.date}</small></div>
        <div className="code">{ticket.code}</div>
      </div>
      <span className={'stc ' + tones[status]}><u />{ticketStates[status]}</span>
      <div className="tl3">
        <div className="d">Pendaftaran diterima</div>
        <div className={status === 'PENDING' ? 'cu' : 'd'}>Pengecekan admin</div>
        <div className={status === 'VERIFIED' ? 'd' : status === 'REJECTED' ? 'bad' : ''}>
          {status === 'REJECTED' ? 'Perlu perbaikan' : 'Tiket aktif'}
        </div>
      </div>
      {status === 'REJECTED' && <Link href="/kontak" className="ulink">Hubungi panitia untuk memperbaiki bukti ↗</Link>}
    </div>
  </article>;
}

export function TicketLookup() {
  const [email, setEmail] = useState('');
  const [tickets, setTickets] = useState<PublicTicket[] | null>(null);
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);
  const invalid = !!error && !participantEmail.safeParse(email).success;

  async function check(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (busy) return;
    setTickets(null);
    setError('');
    if (!participantEmail.safeParse(email).success) {
      setError('Masukkan alamat email lengkap yang Anda pakai saat mendaftar.');
      e.currentTarget.querySelector('input')?.focus();
      return;
    }
    setBusy(true);
    try {
      const result = await lookupTickets(email);
      if (result.success && result.data) setTickets(result.data);
      else setError(result.error || 'Status tiket belum dapat dimuat.');
    } catch {
      setError('Periksa koneksi Anda dan coba lagi.');
    } finally {
      setBusy(false);
    }
  }

  return <section className="sts2" id="status" tabIndex={-1} aria-labelledby="status-title">
    <div className="wrap">
      <div className="sec-h"><div>
        <span className="no" aria-hidden="true">2</span><div className="eyebrow">Status Tiket</div>
        <h2 className="disp" id="status-title">Cek Status<br />Tiket Anda</h2>
        <p className="sub" style={{ maxWidth: '52ch' }}>Keluar dari website? Masukkan email yang Anda pakai saat mendaftar untuk melihat status setiap tiket.</p>
      </div></div>
      <form className="schk" noValidate onSubmit={check} aria-busy={busy}>
        <label className={'fl' + (invalid ? ' bad' : '')}>
          <input id="sem" type="email" placeholder=" " autoComplete="email" value={email} readOnly={busy} maxLength={160}
            aria-invalid={invalid} aria-describedby="sres" required
            onChange={e => { setEmail(e.target.value); setError(''); setTickets(null); }} />
          <span>Email yang digunakan saat mendaftar</span><em />
        </label>
        <button className={'btn solid' + (busy ? ' load' : '')} type="submit" disabled={busy} data-mag="">
          <span className="bl">{busy ? 'Memeriksa…' : 'Cek status'} <span className="arrow">→</span></span><span className="spn" />
        </button>
      </form>
      <div className="sres" id="sres" role="status">
        {error && <div className="nf"><b>{invalid ? 'Email belum valid' : 'Status belum tersedia'}</b>{error}</div>}
        {tickets?.length === 0 && <div className="nf"><b>Email belum terdaftar</b>
          Kami tidak menemukan pendaftaran dengan email tersebut. Periksa penulisan email, atau <a className="ulink" href="#daftar">daftar sekarang</a>.
        </div>}
        {tickets?.map((ticket, index) => <Ticket key={ticket.event} ticket={ticket} index={index} />)}
        {tickets?.some(ticket => ticket.code.includes('•')) && <small>Kode lengkap tersedia di browser yang dipakai untuk mendaftar. <Link className="ulink" href="/kontak">Butuh bantuan?</Link></small>}
      </div>
      <div className="legend">{ticketStatus.options.map(key => <span key={key}><u className={tones[key]} />{ticketStates[key]}</span>)}</div>
    </div>
  </section>;
}
