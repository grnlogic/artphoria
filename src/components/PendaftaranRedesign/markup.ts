export const pendaftaranMarkup = `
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
  <a class="btn solid pill" href="/kontak">Hubungi Panitia</a>
</nav>

<main id="top" class="pf-main">
  <section class="hero pf-hero" id="hero">
    <div class="wrap">
      <div class="pf-head">
        <nav class="crumb reveal" data-delay="40" aria-label="Breadcrumb">
          <a class="ulink" href="/">Beranda</a>
          <span aria-hidden="true">/</span>
          <b>Pendaftaran</b>
        </nav>

        <div class="pf-status reveal" data-delay="90" role="status">
          <span class="pf-pulse" aria-hidden="true"></span>
          <span>Coming Soon · Sedang Dipersiapkan</span>
        </div>

        <h1 class="disp pf-h1" id="h1">
          <span class="row"><span class="ln"><span style="--i:0">Halaman pendaftaran</span></span></span>
          <span class="row"><span class="ln pf-em"><span style="--i:1">segera</span></span> <span class="ln"><span style="--i:2">dibuka</span></span></span>
        </h1>

        <p class="lead pf-lead reveal" data-delay="220">
          Panitia Artphoria (<em>Echoes of the Mind</em>) sedang merampungkan alur registrasi, jadwal gelombang, dan panduan peserta. Seluruh tautan pendaftaran resmi akan ditayangkan langsung di halaman ini saat dibuka.
        </p>

        <div class="pf-cta reveal" data-delay="300">
          <a class="btn solid" href="/kegiatan">Lihat Rangkaian Kegiatan <span class="arrow" aria-hidden="true">↗</span></a>
          <a class="btn out" href="https://www.instagram.com/artphoria_vol.01/" target="_blank" rel="noopener noreferrer">Pantau @artphoria_vol.01 <span class="arrow" aria-hidden="true">↗</span></a>
        </div>
      </div>

      <div class="pf-grid" aria-label="Jalur pendaftaran yang akan datang">
        <article class="pf-card reveal" data-delay="120" style="--c:var(--purple)">
          <div class="pf-card-top">
            <span class="pf-num">01</span>
            <span class="pf-badge">Segera dibuka</span>
          </div>
          <h2>Poster Competition</h2>
          <p>Kompetisi karya visual bertema psikologi dan ekspresi diri untuk pelajar, mahasiswa, dan umum.</p>
          <div class="pf-card-foot">
            <span class="pf-dot" aria-hidden="true"></span>
            <span>Panduan &amp; pengumpulan karya</span>
          </div>
        </article>

        <article class="pf-card reveal" data-delay="200" style="--c:var(--magenta)">
          <div class="pf-card-top">
            <span class="pf-num">02</span>
            <span class="pf-badge">Segera dibuka</span>
          </div>
          <h2>Musical Drama</h2>
          <p>Registrasi penonton dan informasi akses pementasan kolaborasi KemapsiBaraya × Kabaretungu Unisba.</p>
          <div class="pf-card-foot">
            <span class="pf-dot" aria-hidden="true"></span>
            <span>Kuota kursi &amp; jadwal pentas</span>
          </div>
        </article>

        <article class="pf-card reveal" data-delay="280" style="--c:var(--teal)">
          <div class="pf-card-top">
            <span class="pf-num">03</span>
            <span class="pf-badge">Segera dibuka</span>
          </div>
          <h2>Tenant &amp; Komunitas</h2>
          <p>Pendaftaran ruang stan komunitas, karya kreatif, dan kolaborator pada area festival Artphoria.</p>
          <div class="pf-card-foot">
            <span class="pf-dot" aria-hidden="true"></span>
            <span>Kurasi stan &amp; ketentuan venue</span>
          </div>
        </article>
      </div>

      <aside class="pf-note reveal" data-delay="340" aria-label="Akses alternatif">
        <div class="pf-note-copy">
          <strong>Sudah memiliki kode akses 4 digit?</strong>
          <span>Jika panitia telah membagikan kode formulir atau ujian aktif, Anda dapat langsung membukanya melalui gerbang Form &amp; Ujian.</span>
        </div>
        <div class="pf-note-links">
          <a class="ulink" href="/f">Buka Form &amp; Ujian ↗</a>
          <a class="ulink" href="/kontak">Tanya Panitia ↗</a>
        </div>
      </aside>
    </div>
  </section>
</main>

<!-- FOOTER -->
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

