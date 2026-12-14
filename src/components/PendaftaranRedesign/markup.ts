import { logoPieces } from '../LandingRedesign/paint';

export const registrationHeader = `
<div class="progress" id="prog"></div>
<nav class="top" id="nav" aria-label="Navigasi utama">
  <a class="brand" href="/"><img alt="" src="/landing-redesign/mark.webp"><span>Artphoria<small>Echoes of the Mind</small></span></a>
  <button class="menu-toggle" id="menu-toggle" aria-label="Buka menu" aria-controls="links" aria-expanded="false"><span></span><span></span><span></span></button>
  <div class="links" id="links">
    <a href="/">Beranda</a><a href="/tentang">Tentang</a><a href="/kegiatan">Kegiatan</a><a href="/timeline">Timeline</a><a href="/pendaftaran" class="on" aria-current="page">Pendaftaran</a><a href="/f">Form &amp; Ujian</a><a href="/partnership">Partnership ▾</a><a href="/galeri">Galeri</a><a href="/rekap-2025">Acara Sebelumnya</a><a href="/kontak">Kontak &amp; FAQ</a>
  </div>
  <button class="tg" id="theme" aria-label="Ganti tema">
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><circle cx="12" cy="12" r="4.2" id="sun"/><path id="rays" d="M12 2v2.4M12 19.6V22M4.9 4.9l1.7 1.7M17.4 17.4l1.7 1.7M2 12h2.4M19.6 12H22M4.9 19.1l1.7-1.7M17.4 6.6l1.7-1.7"/></svg>
  </button>
  <a class="btn solid pill" href="/kontak" data-mag>Hubungi Panitia</a>
</nav>
<div id="loader" style="--lw:1377;--lh:739" aria-hidden="true">
  <div class="stage"><div class="asm" id="asm-load">${logoPieces}</div></div>
  <small>Echoes of the Mind · 2026</small>
</div>
<section class="hero th rgh" id="hero">
  <div class="aurora" id="aurora"><i></i><i></i><i></i><i></i><i></i></div>
  <div class="hb" data-d="0.8" style="left:51%;top:10%;width:min(5vw,76px)"><img style="--t:7s" src="/landing-redesign/yellow.webp" alt=""></div>
  <div class="hb" data-d="-0.6" style="left:5%;bottom:12px;width:min(6vw,78px)"><img style="--t:8s;--d:-2s" src="/landing-redesign/teal.webp" alt=""></div>
  <div class="tkh" id="tkh" aria-hidden="true">
    <div class="tkc t1" data-d="0.5"><div class="tl"><img src="/landing-redesign/pink.webp" alt=""><b>Art<br>Exhibition</b></div><div class="tr"><small>Tiket Peserta</small><u></u><u></u><span>ARTPHORIA</span></div></div>
    <div class="tkc t2" data-d="-0.5"><div class="tl"><img src="/landing-redesign/green.webp" alt=""><b>Psiko-<br>edukasi</b></div><div class="tr"><small>Tiket Peserta</small><u></u><u></u><span>ARTPHORIA</span></div></div>
  </div>
  <div class="wrap">
    <nav class="crumb reveal" data-delay="100" aria-label="Breadcrumb"><a class="ulink" href="/">Beranda</a><span>/</span><b>Pendaftaran</b></nav>
    <div class="eyebrow" style="margin:26px 0 22px"><i></i>Form &amp; Ujian · Pendaftaran</div>
    <h1 class="disp kh1" id="h1">
      <span class="row"><span class="ln"><span style="--i:0">Pendaftaran</span></span></span>
      <span class="row"><span class="ln amp"><span style="--i:1">acara</span></span> <span class="ln"><span style="--i:2">Artphoria</span></span></span>
    </h1>
    <p class="lead reveal" data-delay="800" style="max-width:54ch;font-size:19px;margin-top:30px">Daftar untuk Art Exhibition, Psikoedukasi, atau keduanya. Isi data, unggah bukti pembayaran, lalu panitia akan memeriksa dan memperbarui status tiket Anda.</p>
    <ol class="flow reveal" data-delay="1000"><li><i>1</i>Isi data</li><li><i>2</i>Pilih acara</li><li><i>3</i>Unggah bukti</li><li><i>4</i>Menunggu admin</li></ol>
    <div class="cta reveal" data-delay="1100" style="display:flex;gap:16px;align-items:center;flex-wrap:wrap;margin-top:26px"><a class="btn solid" href="#daftar" data-mag>Mulai mendaftar <span class="arrow">↓</span></a><a class="ulink" href="#status" style="font-weight:600">Sudah daftar? Cek status tiket <span class="arrow">→</span></a></div>
  </div>
</section>
`;

export const registrationFooter = `
<section class="endcta">
  <div class="wrap">
    <h2 class="disp">Sampai jumpa<br><span class="serif" style="text-transform:none;color:var(--magenta)">di acara</span></h2>
    <div class="cta2"><a class="btn out" href="/kegiatan" data-mag><span class="arrow" style="transform:none">←</span> Lihat Rangkaian Kegiatan</a><a class="btn solid" href="/kontak" data-mag>Butuh bantuan? Hubungi panitia <span class="arrow">↗</span></a></div>
  </div>
</section>
<footer class="ft" id="kontak">
  <div class="wrap">
    <div class="cols">
      <div>
        <div class="brand">Artphoria</div>
        <p class="tagl">“Every Mind Has a Story. Every Echo Deserves to Be Heard.”</p>
        <p class="desc">Sebuah festival psikologi yang memadukan edukasi, seni, hiburan, dan interaksi. Kolaborasi antara KemapsiBaraya (Fakultas Psikologi Unisba) dan Kabaretungu Unisba (KBU).</p>
        <div class="dots"><i style="--c:var(--purple)"></i><i style="--c:var(--magenta)"></i><i style="--c:var(--teal)"></i><i style="--c:var(--yellow)"></i><i style="--c:var(--orange)"></i><i style="--c:var(--green)"></i></div>
      </div>
      <div><h4>Navigasi</h4><ul><li><a class="ulink" href="/">Beranda</a></li><li><a class="ulink" href="/tentang">Tentang Artphoria</a></li><li><a class="ulink" href="/kegiatan">Kegiatan &amp; Main Event</a></li><li><a class="ulink" href="/timeline">Peta &amp; Timeline</a></li><li><a class="ulink" href="/pendaftaran">Pendaftaran</a></li><li><a class="ulink" href="/partnership">Partnership</a><ul><li>↳ <a href="/partnership/sponsorship">Laman Sponsorship</a></li><li>↳ <a href="/partnership/media-partner">Laman Media Partner</a></li></ul></li><li><a class="ulink" href="/galeri">Galeri &amp; Dokumentasi</a></li><li><a class="ulink" href="/rekap-2025">Acara Sebelumnya</a></li><li><a class="ulink" href="/kontak">Kontak &amp; FAQ</a></li></ul></div>
      <div><h4>Kanal Informasi</h4><p class="desc" style="margin-bottom:14px">Ikuti publikasi resmi untuk pembaruan jadwal, pendaftaran kompetisi, dan pengumuman acara.</p><ul><li><a class="ulink" href="https://www.instagram.com/artphoria_vol.01/" target="_blank" rel="noopener noreferrer">Instagram Resmi ↗</a></li><li><a class="ulink" href="https://www.tiktok.com/@artphoria_vol01?_r=1&amp;_t=ZS-9C0UgX4E23F" target="_blank" rel="noopener noreferrer">TikTok Resmi ↗</a></li></ul></div>
    </div>
    <div class="base"><span>© 2026 Artphoria · Festival Psikologi &amp; Seni.</span><span>Tema: Echoes of the Mind</span></div>
  </div>
</footer>
<button class="totop" id="totop" aria-label="Kembali ke atas">↑</button>
`;

