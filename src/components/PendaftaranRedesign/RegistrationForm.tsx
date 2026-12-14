import Image from 'next/image';
import { useEffect, useRef, useState, type FormEvent } from 'react';
import type { TicketEvent } from '@prisma/client';
import type { ActionResponse } from '@/lib/actions/forms';
import {
  events, participantEmail, participantName, proofError, proofTypes, ticketEvent, type TicketReceipt,
} from '@/lib/validations/registration';
import { paintSplash } from '../LandingRedesign/paint';

const steps = [
  ['Data diri', 'Nama lengkap & email'],
  ['Pilih acara', 'Satu atau keduanya'],
  ['Bukti pembayaran', 'Satu berkas per acara'],
  ['Menunggu pengecekan', 'Status diperbarui admin'],
];

type Files = Partial<Record<TicketEvent, File | null>>;

function ProofField({ event, file, onChange }: {
  event: TicketEvent;
  file?: File | null;
  onChange: (file: File | null) => void;
}) {
  const input = useRef<HTMLInputElement>(null);
  const preview = useRef<HTMLSpanElement>(null);
  const [error, setError] = useState('');
  const [dragging, setDragging] = useState(false);
  const name = events[event].name;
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
    <div className={'pf' + (file ? ' has' : '') + (dragging ? ' drag' : '')} data-event={event}
      onDragOver={e => { e.preventDefault(); setDragging(true); }}
      onDragLeave={() => setDragging(false)}
      onDrop={e => {
        e.preventDefault();
        setDragging(false);
        if (e.dataTransfer.files.length === 1) choose(e.dataTransfer.files[0]);
        else {
          choose(null);
          setError('Pilih satu berkas untuk ' + name + '.');
        }
      }}>
      <input ref={input} type="file" accept={proofTypes.join(',')} aria-label={'Unggah bukti pembayaran ' + name}
        aria-describedby={'file-' + event} aria-invalid={!!error}
        onChange={e => { if (e.target.files?.length) choose(e.target.files[0]); }} />
      <span className="ic" aria-hidden="true" ref={preview}>{file ? file.type === 'application/pdf' && 'PDF' : '⬆'}</span>
      <div className="tx" id={'file-' + event} aria-live="polite">
        <span className="tag">{name}</span>
        <b>{file?.name || 'Unggah bukti pembayaran'}</b>
        <small>{file ? Math.ceil(file.size / 1024) + ' KB · berhasil dipilih' : 'Seret berkas ke sini atau klik · JPG, PNG, atau PDF (maks. 5 MB)'}</small>
      </div>
      {file && <button type="button" className="rm" aria-label={'Hapus bukti ' + name}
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
  const [files, setFiles] = useState<Files>({});
  const [attempted, setAttempted] = useState(false);
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);
  const [tickets, setTickets] = useState<TicketReceipt[]>([]);
  const card = useRef<HTMLDivElement>(null);
  const selected = ticketEvent.options.filter(key => key in files);
  const validName = participantName.safeParse(nama).success;
  const validEmail = participantEmail.safeParse(email).success;
  const done = tickets.length > 0;
  const complete = [validName && validEmail, !!selected.length, done || (!!selected.length && selected.every(key => files[key]))];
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
    const invalid = !validName ? '#nm' : !validEmail ? '#em' : !selected.length ? '.evc input' : '.pf:not(.has) input';
    if (count < 3) {
      const field = e.currentTarget.querySelector<HTMLElement>(invalid);
      if (field) scrollToField(field);
      return;
    }
    const data = new FormData();
    data.set('nama', nama);
    data.set('email', email);
    for (const key of selected) {
      data.append('events', key);
      data.set(key, files[key]!);
    }
    setBusy(true);
    try {
      const response = await fetch('/api/pendaftaran', { method: 'POST', body: data });
      const result: ActionResponse<TicketReceipt[]> = await response.json();
      if (response.ok && result.success && result.data?.length) {
        setTickets(result.data);
        setFiles(Object.fromEntries(selected.map(key => [key, null])));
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
    setFiles({});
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
          {selected.length > tickets.length && <p>Acara yang sudah terdaftar tetap menggunakan tiket sebelumnya.</p>}
          <div className="dts">{tickets.map(ticket =>
            <div className="dt" key={ticket.event} data-event={ticket.event}><b>{events[ticket.event].name}</b><span>{ticket.code}</span></div>)}</div>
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
            <legend><b>02</b>Pilih acara <small>(boleh keduanya)</small></legend>
            <div className="evs">{ticketEvent.options.map(key => {
              const item = events[key];
              return <label className="evc" key={key} data-event={key}>
                <input type="checkbox" name="ev" value={key} checked={key in files} aria-describedby="e-ev"
                  onChange={e => {
                    const next = { ...files };
                    if (e.target.checked) next[key] = null;
                    else delete next[key];
                    setFiles(next);
                  }} />
                <span className="ck" />
                <Image src={'/landing-redesign/' + item.blob + '.webp'} alt="" unoptimized width={140} height={120} />
                <span className="copy"><b>{item.name}</b><small>{item.subtitle}</small><span className="description">{item.description}</span></span>
              </label>;
            })}</div>
            <p className={'er' + (attempted && !selected.length ? ' on' : '')} id="e-ev" role="alert">{attempted && !selected.length && 'Pilih minimal satu acara.'}</p>
          </fieldset>
          <fieldset className="blk" disabled={busy}>
            <legend><b>03</b>Bukti pembayaran</legend>
            <div className="pay">
              {hasQris ? <Image src="/qris.png" alt="Kode QRIS pembayaran Artphoria" width={360} height={360} unoptimized />
                : <span className="qris-slot" aria-hidden="true">QRIS</span>}
              <div><b>Informasi pembayaran</b><p>{hasQris ? 'Pindai QRIS, lalu unggah satu bukti pembayaran untuk setiap acara.' : 'Kode QRIS akan ditampilkan di sini oleh panitia.'}</p></div>
            </div>
            <div className="proofs">
              {!selected.length && <p className="empty">Pilih acara terlebih dahulu — kolom unggah bukti akan muncul untuk setiap acara yang Anda pilih.</p>}
              {selected.map(key => <ProofField key={key} event={key} file={files[key]} onChange={file => {
                setFiles(current => ({ ...current, [key]: file }));
                setError('');
              }} />)}
            </div>
            <p className={'er' + (attempted && complete[1] && !complete[2] ? ' on' : '')} role="alert">
              {attempted && complete[1] && !complete[2] && 'Unggah bukti pembayaran untuk setiap acara yang dipilih.'}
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
