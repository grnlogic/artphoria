import Image from 'next/image';
import { useEffect, useRef, useState, type FormEvent } from 'react';
import type { ActionResponse } from '@/lib/actions/forms';
import {
  eventLabel, events, participantEmail, participantName, proofError, proofTypes, rupiah, ticketEvent, type TicketReceipt,
} from '@/lib/validations/registration';
import { paintSplash } from '../LandingRedesign/paint';

const steps = [
  ['Data diri', 'Nama lengkap & email'],
  ['Pilih acara', 'Satu atau lebih'],
  ['Bukti pembayaran', 'Satu bukti untuk semua acara'],
  ['Menunggu pengecekan', 'Status diperbarui admin'],
];

type SelectedEvent = (typeof ticketEvent.options)[number];

function ProofField({ selected, file, onChange }: {
  selected: SelectedEvent[];
  file: File | null;
  onChange: (file: File | null) => void;
}) {
  const input = useRef<HTMLInputElement>(null);
  const preview = useRef<HTMLSpanElement>(null);
  const [error, setError] = useState('');
  const [dragging, setDragging] = useState(false);
  const single = selected.length === 1 ? selected[0] : null;
  useEffect(() => {
    const icon = preview.current;
    if (!icon || !file?.type.startsWith('image/')) return;
    const url = URL.createObjectURL(file);
    icon.style.backgroundImage = 'url("' + url + '")';
    return () => {
      icon.style.backgroundImage = '';
      URL.revokeObjectURL(url);
    };
  }, [file]);

  function choose(next: File | null) {
    const message = next ? proofError(next) : '';
    setError(message);
    onChange(message ? null : next);
    if (input.current) input.current.value = '';
  }

  return <div>
    <div className={'pf' + (file ? ' has' : '') + (dragging ? ' drag' : '')} data-event={single ?? 'COMBINED'}
      onDragOver={e => { e.preventDefault(); setDragging(true); }}
      onDragLeave={() => setDragging(false)}
      onDrop={e => {
        e.preventDefault();
        setDragging(false);
        if (e.dataTransfer.files.length === 1) choose(e.dataTransfer.files[0]);
        else {
          choose(null);
          setError('Pilih satu berkas bukti pembayaran saja.');
        }
      }}>
      <input ref={input} type="file" name="proof" accept={proofTypes.join(',')} aria-label="Unggah bukti pembayaran"
        aria-describedby="proof-details" aria-invalid={!!error}
        onChange={e => { if (e.target.files?.length) choose(e.target.files[0]); }} />
      <span className="ic" aria-hidden="true" ref={preview}>{file ? file.type === 'application/pdf' && 'PDF' : '⬆'}</span>
      <div className="tx" id="proof-details" aria-live="polite">
        <span className="tag">{single ? eventLabel(single) : 'Satu bukti untuk ' + selected.length + ' acara'}</span>
        <b>{file?.name || 'Unggah bukti pembayaran'}</b>
        <small>{file ? Math.ceil(file.size / 1024) + ' KB · berhasil dipilih' : 'Seret berkas ke sini atau klik · JPG, PNG, atau PDF (maks. 5 MB)'}</small>
      </div>
      {file && <button type="button" className="rm" aria-label="Hapus bukti pembayaran"
        onClick={() => { choose(null); input.current?.focus(); }}>✕</button>}
      <i className="up" />
    </div>
    {error && <p className="er on" role="alert">{error}</p>}
  </div>;
}

function scrollToField(target: HTMLElement) {
  target.focus({ preventScroll: true });
  const section = target.closest('fieldset') || target;
  const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (!reduced && section !== target) {
    section.classList.remove('shake');
    void section.offsetWidth;
    section.classList.add('shake');
  }
  section.scrollIntoView({ behavior: reduced ? 'instant' : 'smooth', block: 'start' });
}

export function RegistrationForm({ hasQris }: { hasQris: boolean }) {
  const [nama, setNama] = useState('');
  const [email, setEmail] = useState('');
  const [selected, setSelected] = useState<SelectedEvent[]>([]);
  const [proof, setProof] = useState<File | null>(null);
  const [attempted, setAttempted] = useState(false);
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);
  const [tickets, setTickets] = useState<TicketReceipt[]>([]);
  const card = useRef<HTMLDivElement>(null);
  const total = selected.reduce((sum, key) => sum + events[key].price, 0);
  const validName = participantName.safeParse(nama).success;
  const validEmail = participantEmail.safeParse(email).success;
  const done = tickets.length > 0;
  const complete = [validName && validEmail, !!selected.length, done || !!proof];
  const count = complete.filter(Boolean).length;
  const current = done ? 3 : complete.indexOf(false);

  useEffect(() => {
    const element = card.current;
    if (!done || !element) return;
    scrollToField(element);
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const timers = Array.from({ length: 8 }, (_, index) => window.setTimeout(() => {
      const rect = element.getBoundingClientRect();
      paintSplash(element, rect.left + rect.width * (.1 + Math.random() * .8), rect.top + 160 + Math.random() * 80);
    }, index * 110));
    return () => timers.forEach(clearTimeout);
  }, [done]);

  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (busy) return;
    setAttempted(true);
    setError('');
    const invalid = !validName ? '#nm' : !validEmail ? '#em' : !selected.length ? '.evc input' : '.pf input';
    if (count < 3 || !proof) {
      const field = e.currentTarget.querySelector<HTMLElement>(invalid);
      if (field) scrollToField(field);
      return;
    }
    const data = new FormData();
    data.set('nama', nama);
    data.set('email', email);
    for (const key of selected) data.append('events', key);
    data.set('proof', proof);
    setBusy(true);
    try {
      const response = await fetch('/api/pendaftaran', { method: 'POST', body: data });
      const result: ActionResponse<TicketReceipt[]> = await response.json();
      if (response.ok && result.success && result.data?.length) {
        setTickets(result.data);
        setProof(null);
      } else setError(result.error || 'Pendaftaran belum tersimpan. Coba lagi.');
    } catch {
      setError('Koneksi terputus. Cek status tiket sebelum mengirim ulang.');
    } finally {
      setBusy(false);
    }
  }

  function reset() {
    setNama('');
    setEmail('');
    setSelected([]);
    setProof(null);
    setError('');
    setTickets([]);
    setAttempted(false);
    requestAnimationFrame(() => card.current?.querySelector<HTMLInputElement>('#nm')?.focus());
  }

  return <section className="rg" id="daftar" tabIndex={-1} aria-labelledby="form-title">
    <div className="wrap rgg">
      <aside className="rgs">
        <span className="no" aria-hidden="true">1</span><div className="eyebrow">Pendaftaran</div>
        <h2 id="form-title" className="disp">Form<br />Pendaftaran</h2>
        <ol className="stp2">{steps.map(([label, hint], i) =>
          <li key={label} className={complete[i] ? 'ok' : current === i ? 'on' : ''} aria-current={current === i ? 'step' : undefined}>
            <i aria-hidden="true">{i + 1}</i><div><b>{label}</b><small>{hint}</small></div>
          </li>)}</ol>
        <div className="rgp"><i className="pbar"><b style={{ transform: 'scaleX(' + count / 3 + ')' }} /></i>
          <span role="status">{count} dari 3 langkah terisi</span>
        </div>
      </aside>
      <div className="rgc" id="rgc" ref={card} tabIndex={-1}>
        {done ? <div className="done" role="status">
          <div className="dok" aria-hidden="true"><svg viewBox="0 0 80 80" fill="none" stroke="currentColor">
            <circle cx="40" cy="40" r="36" strokeWidth="5" className="c" />
            <path d="M24 41 l11 11 l22 -24" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" className="k" />
          </svg></div>
          <h3 className="disp">Pendaftaran terkirim</h3>
          <span className="stc pend"><u />Menunggu pengecekan admin</span>
          <p>Panitia akan memeriksa bukti pembayaran Anda. Simpan kode tiket berikut dan gunakan email pendaftaran untuk mengecek status.</p>
          <div className="dts">{tickets.map(ticket =>
            <div className="dt" key={ticket.event} data-event={ticket.event}><b>{eventLabel(ticket.event)}</b><span>{ticket.code}</span></div>)}</div>
          <div className="dacts"><a className="btn solid" href="#status">Cek status tiket <span className="arrow">↓</span></a>
            <button className="btn out" type="button" onClick={reset}>Daftarkan acara lain</button></div>
        </div> : <form id="rf" onSubmit={submit} noValidate aria-busy={busy} onChange={() => setError('')}>
          <fieldset className="blk" disabled={busy}>
            <legend><b>01</b>Data diri</legend>
            <div>
              <label className={'fl' + (attempted && !validName ? ' bad' : '')}>
                <input id="nm" type="text" placeholder=" " autoComplete="name" maxLength={120} required value={nama}
                  onChange={e => setNama(e.target.value)} aria-invalid={attempted && !validName} aria-describedby="e-nm" />
                <span>Nama lengkap</span><em />
              </label>
              <p className={'er' + (attempted && !validName ? ' on' : '')} id="e-nm" role="alert">{attempted && !validName && 'Isi nama lengkap minimal dua karakter.'}</p>
            </div>
            <div>
              <label className={'fl' + (attempted && !validEmail ? ' bad' : '')}>
                <input id="em" type="email" placeholder=" " autoComplete="email" maxLength={160} required value={email}
                  onChange={e => setEmail(e.target.value)} aria-invalid={attempted && !validEmail} aria-describedby="e-em" />
                <span>Alamat email</span><em />
              </label>
              <p className={'er' + (attempted && !validEmail ? ' on' : '')} id="e-em" role="alert">{attempted && !validEmail && 'Masukkan alamat email yang valid.'}</p>
            </div>
            <p className="hnt">Gunakan email aktif. Email ini juga dipakai untuk <a className="ulink" href="#status">mengecek status tiket</a> Anda nanti.</p>
          </fieldset>
          <fieldset className="blk" disabled={busy}>
            <legend><b>02</b>Pilih acara <small>(boleh lebih dari satu)</small></legend>
            <div className="evs">{ticketEvent.options.map(key => {
              const item = events[key];
              return <label className="evc" key={key} data-event={key}>
                <input type="checkbox" name="ev" value={key} checked={selected.includes(key)} aria-label={eventLabel(key)} aria-describedby="e-ev"
                  onChange={e => {
                    const next = e.target.checked ? [...selected, key] : selected.filter(item => item !== key);
                    setSelected(next);
                    if (!next.length) setProof(null);
                  }} />
                <span className="ck" />
                <Image src={'/landing-redesign/' + item.blob + '.webp'} alt="" unoptimized width={140} height={120} />
                <span className="copy"><b>{item.name}</b>
                  <small>{item.price / 1000}K</small>
                  <span className="description">{item.description}</span>
                </span>
              </label>;
            })}</div>
            <p className={'er' + (attempted && !selected.length ? ' on' : '')} id="e-ev" role="alert">{attempted && !selected.length && 'Pilih minimal satu acara.'}</p>
          </fieldset>
          <fieldset className="blk" disabled={busy}>
            <legend><b>03</b>Bukti pembayaran</legend>
            <div className="pay">
              {hasQris ? <Image src="/qris.png" alt="Kode QRIS pembayaran Artphoria" width={360} height={360} unoptimized />
                : <span className="qris-slot" aria-hidden="true">QRIS</span>}
              <div>
                <b role="status">{selected.length ? 'Total biaya ' + rupiah(total) : 'Informasi pembayaran'}</b>
                {selected.length > 1 && <p>Bayar seluruh acara dalam satu transaksi, lalu unggah satu bukti pembayaran.</p>}
                <p>{hasQris ? 'Pindai QRIS dan masukkan total biaya yang tertera.' : 'Kode QRIS akan ditampilkan di sini oleh panitia.'}</p>
              </div>
            </div>
            <div className="proofs">
              {!selected.length ? <p className="empty">Pilih acara untuk mengunggah bukti pembayaran.</p>
                : <ProofField selected={selected} file={proof} onChange={file => {
                  setProof(file);
                  setError('');
                }} />}
            </div>
            <p className={'er' + (attempted && complete[1] && !complete[2] ? ' on' : '')} role="alert">
              {attempted && complete[1] && !complete[2] && 'Unggah satu bukti pembayaran sesuai total biaya.'}
            </p>
          </fieldset>
          {error && <p role="alert" className="er on">{error} <a href="#status" className="ulink">Cek status tiket</a></p>}
          <button className={'btn solid sub' + (busy ? ' load' : '')} data-mag="" type="submit" disabled={busy}>
            <span className="bl">{busy ? 'Mengirim…' : 'Kirim pendaftaran'} <span className="arrow">↗</span></span><span className="spn" />
          </button>
        </form>}
      </div>
    </div>
  </section>;
}
