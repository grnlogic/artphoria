export const timelineMarkup = `
<div id="cur"><div class="r"></div><div class="d"></div></div>
<div class="progress" id="prog"></div>
<nav class="top" id="nav" aria-label="Navigasi utama">
  <a class="brand" href="/" data-cursor><img data-i="mark" src="/landing-redesign/mark.webp" alt=""><span>Artphoria<small>Echoes of the Mind</small></span></a>
  <button class="menu-toggle" id="menu-toggle" aria-label="Buka menu" aria-controls="links" aria-expanded="false"><span></span><span></span><span></span></button>
  <div class="links" id="links">
    <a href="/">Beranda</a><a href="/tentang">Tentang</a><a href="/kegiatan">Kegiatan</a><a href="/timeline" class="on" aria-current="page">Timeline</a><a href="/f">Form &amp; Ujian</a><a href="/partnership">Partnership</a><a href="/galeri">Galeri</a><a href="/kontak">Kontak &amp; FAQ</a>
  </div>
  <button class="tg" id="theme" aria-label="Ganti tema">
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><circle cx="12" cy="12" r="4.2" id="sun"/><path id="rays" d="M12 2v2.4M12 19.6V22M4.9 4.9l1.7 1.7M17.4 17.4l1.7 1.7M2 12h2.4M19.6 12H22M4.9 19.1l1.7-1.7M17.4 6.6l1.7-1.7"/></svg>
  </button>
  <a class="btn solid pill" href="/kontak" data-cursor data-mag>Hubungi Panitia</a>
</nav>
<div id="top">
<section class="hero th" id="hero">
  <div class="aurora" id="aurora"><i></i><i></i><i></i><i></i><i></i></div>
  <div class="hb" data-d="0.5" style="left:74%;top:10%;width:min(14vw,220px)"><img style="--t:10s;--r0:-8deg;--r1:6deg" data-i="green" src="/landing-redesign/green.webp" alt=""></div>
  <div class="hb" data-d="0.8" style="left:64%;top:48%;width:min(7vw,110px)"><img style="--t:8s;--d:-2s" data-i="yellow" src="/landing-redesign/yellow.webp" alt=""></div>
  <div class="hb hide-m" data-d="-0.5" style="left:84%;top:58%;width:min(13vw,200px)"><img style="--t:9s;--d:-4s" data-i="purple" src="/landing-redesign/purple.webp" alt=""></div>
  <div class="hb" data-d="-0.8" style="left:93%;top:30%;width:min(5vw,76px)"><img style="--t:9s;--d:-3s" data-i="pink" src="/landing-redesign/pink.webp" alt=""></div>
  <div class="hb" data-d="0.4" style="left:5%;top:84%;width:min(5vw,70px)"><img style="--t:6s;--d:-1s" data-i="blue" src="/landing-redesign/blue.webp" alt=""></div>
  <svg class="hline" viewBox="0 0 1600 220" preserveAspectRatio="none" aria-hidden="true"><path d="M-20,150 C200,150 260,40 480,40 S760,200 980,190 S1300,60 1640,90" fill="none" stroke="url(#hg)" stroke-width="5" stroke-linecap="round" pathLength="1"/><defs><linearGradient id="hg" x1="0" x2="1"><stop offset="0" stop-color="#57438a"/><stop offset=".35" stop-color="#3fa39b"/><stop offset=".7" stop-color="#d8517f"/><stop offset="1" stop-color="#4e9e6e"/></linearGradient></defs></svg>
  <div class="wrap">
    <nav class="crumb reveal" data-delay="100" aria-label="Breadcrumb"><a class="ulink" href="/" data-cursor>Beranda</a><span>/</span><b>Peta &amp; Timeline</b></nav>
    <div class="eyebrow" style="margin:26px 0 22px"><i></i>Jadwal &amp; Lokasi</div>
    <h1 class="disp kh1" id="h1">
      <span class="row"><span class="ln"><span style="--i:0">Peta kegiatan</span></span></span>
      <span class="row"><span class="ln amp"><span style="--i:1">&amp;</span></span> <span class="ln"><span style="--i:2">alur waktu</span></span></span>
    </h1>
    <p class="lead reveal" data-delay="800" style="max-width:54ch;font-size:19px;margin-top:30px">Struktur alur perencanaan rangkaian festival Artphoria dari masa persiapan hingga puncak hari pelaksanaan.</p>
    <div class="qlinks reveal" data-delay="1000">
      <a href="#alur" style="--c:var(--purple)" data-cursor><b>1</b>Alur Tahapan</a><a href="#rundown" style="--c:var(--magenta)" data-cursor><b>2</b>Rundown Hari-H</a><a href="#tata" style="--c:var(--teal)" data-cursor><b>3</b>Tata Letak Area</a>
    </div>
  </div>
  <div class="scrollcue"><i></i>Gulir</div>
</section>

<!-- 1 ALUR (pinned journey) -->
<section class="alur" id="alur">
  <div class="pin">
    <div class="wrap">
      <div class="ah2"><div><span class="no">1</span><div class="eyebrow">Alur Tahapan Rangkaian Acara</div><h2 class="disp">Alur<br>Tahapan</h2><p class="sub">Tahapan resmi pelaksanaan kegiatan Artphoria.</p></div><div class="ctr"><b id="ctr">01</b><span>/ 04</span></div></div>
      <div class="jmap" id="jmap">
        <svg viewBox="0 0 1200 520" id="jsvg" aria-hidden="true"><path id="jbase" d="M40,330 C220,330 240,110 430,110 S640,430 830,430 S1040,150 1160,200" fill="none" stroke="var(--line)" stroke-width="3" stroke-dasharray="2 10" stroke-linecap="round"/><defs><linearGradient id="jg" gradientUnits="userSpaceOnUse" x1="40" x2="1160"><stop offset="0" stop-color="#57438a"/><stop offset=".35" stop-color="#3fa39b"/><stop offset=".68" stop-color="#d8517f"/><stop offset="1" stop-color="#4e9e6e"/></linearGradient></defs><path id="jpath" d="M40,330 C220,330 240,110 430,110 S640,430 830,430 S1040,150 1160,200" fill="none" stroke="url(#jg)" stroke-width="9" stroke-linecap="round"/></svg>
        <div class="nd2" style="--c:var(--purple)">1</div><div class="nd2" style="--c:var(--teal)">2</div><div class="nd2" style="--c:var(--magenta)">3</div><div class="nd2" style="--c:var(--green)">4</div>
        <article class="jc" style="--c:var(--purple)"><small>Tahap 01</small><h3>Sosialisasi &amp; Publikasi Identitas</h3><span class="pill">Jadwal: Menunggu konfirmasi panitia</span><p>Pengenalan tema besar “Echoes of the Mind”, pengumuman rangkaian kolaborasi KemapsiBaraya × KBU, dan pembukaan akses informasi umum.</p></article>
        <article class="jc" style="--c:var(--teal)"><small>Tahap 02</small><h3>Pendaftaran Kompetisi &amp; Program Pendukung</h3><span class="pill">Jadwal: Menunggu konfirmasi panitia</span><p>Penerimaan karya Poster Competition, siaran konten Podcast Artphoria, serta diseminasi materi psikoedukasi kesehatan mental.</p></article>
        <article class="jc" style="--c:var(--magenta)"><small>Tahap 03</small><h3>Puncak Hari Pelaksanaan (Main Event)</h3><span class="pill">Jadwal: Menunggu konfirmasi panitia</span><p>Pementasan Musical Drama, pameran karya Poster Competition, dan pembukaan Booth Area kreatif bagi pengunjung.</p></article>
        <article class="jc" style="--c:var(--green)"><small>Tahap 04</small><h3>Pasca-Acara &amp; Dokumentasi</h3><span class="pill">Jadwal: Menunggu konfirmasi panitia</span><p>Publikasi dokumentasi panggung, pengumuman hasil kompetisi, dan perilisan arsip evaluasi kegiatan festival.</p></article>
        <img class="mk" id="mk" data-i="yellow" src="/landing-redesign/yellow.webp" alt=""><i class="dr" data-k="0"></i><i class="dr" data-k="1"></i><i class="dr" data-k="2"></i>
      </div>
    </div>
  </div>
</section>

<!-- 2 RUNDOWN -->
<section class="rd" id="rundown">
  <div class="wrap g2">
    <div class="lab"><span class="no">2</span><div class="eyebrow">Rundown</div><h2 class="disp">Jadwal Hari<br>Pelaksanaan</h2><p class="sub">Rincian jam dan urutan sesi panggung pada Hari-H.</p></div>
    <div class="rdcard" data-cursor>
      <div class="rdh"><div><small>Status Rundown Acara</small><span class="pill big">Menunggu Konfirmasi Resmi Panitia</span></div>
        <svg class="clock" id="clock" viewBox="0 0 120 120" aria-hidden="true"><circle cx="60" cy="60" r="56" fill="none" stroke="currentColor" stroke-width="2.5" opacity=".35"/><g id="ticks" stroke="currentColor" stroke-width="2.5" stroke-linecap="round"></g><line id="hh" x1="60" y1="60" x2="60" y2="34" stroke="currentColor" stroke-width="5" stroke-linecap="round"/><line id="mh" x1="60" y1="60" x2="60" y2="20" stroke="var(--magenta)" stroke-width="3.5" stroke-linecap="round"/><circle cx="60" cy="60" r="5" fill="currentColor"/></svg></div>
      <p>Rincian waktu mulai, jeda sesi, dan penataan panggung teater musikal sedang dimatangkan oleh tim teknis acara. Jadwal final akan dipublikasikan secara lengkap sebelum hari pelaksanaan.</p>
      <div class="sk">
        <div class="skr"><b>--:--</b><i style="--w:72%"></i><u></u></div><div class="skr"><b>--:--</b><i style="--w:54%"></i><u></u></div><div class="skr"><b>--:--</b><i style="--w:82%"></i><u></u></div><div class="skr"><b>--:--</b><i style="--w:46%"></i><u></u></div><div class="skr"><b>--:--</b><i style="--w:64%"></i><u></u></div>
      </div>
    </div>
  </div>
</section>

<!-- 3 TATA LETAK -->
<section class="tt" id="tata">
  <div class="wrap">
    <div class="sec-h"><div><span class="no">3</span><div class="eyebrow">Peta Kegiatan</div><h2 class="disp">Rancangan Tata<br>Letak <span class="serif" style="text-transform:none;color:var(--teal);font-size:.85em">Area</span></h2><p class="sub" style="color:var(--mute);margin-top:10px">Rencana alokasi zona pengunjung pada venue acara.</p></div><span class="hint" style="margin:0">Arahkan kursor ke zona →</span></div>
    <div class="ttg">
      <div class="vmap" id="vmap" data-active="stage" data-cursor="Zona">
        <span class="stamp">Sketsa konsep</span>
        <svg viewBox="0 0 800 520" id="vsvg" aria-hidden="true">
          <rect x="10" y="10" width="780" height="500" rx="26" fill="none" stroke="var(--line)" stroke-width="3" stroke-dasharray="6 8"/>
          <g class="z" data-z="stage" style="--c:#57438a"><path d="M150,40 H650 L690,170 H110 Z" fill="var(--c)"/><path d="M200,40 V170 M300,40 V170 M400,40 V170 M500,40 V170 M600,40 V170" stroke="#fff" stroke-opacity=".18" stroke-width="3"/><text x="400" y="120" text-anchor="middle">PANGGUNG UTAMA</text></g>
          <g class="z" data-z="booth" style="--c:#ee8f2a"><rect x="40" y="215" width="470" height="200" rx="22" fill="var(--c)" fill-opacity=".16" stroke="var(--c)" stroke-width="3"/>
            <g fill="var(--c)"><rect x="70" y="245" width="90" height="56" rx="10"/><rect x="185" y="245" width="90" height="56" rx="10"/><rect x="300" y="245" width="90" height="56" rx="10"/><rect x="415" y="245" width="70" height="56" rx="10"/><rect x="70" y="330" width="90" height="56" rx="10"/><rect x="185" y="330" width="90" height="56" rx="10"/><rect x="300" y="330" width="90" height="56" rx="10"/></g><text x="275" y="212" text-anchor="middle" class="o">BOOTH &amp; KOMUNITAS</text></g>
          <g class="z" data-z="info" style="--c:#3fa39b"><rect x="560" y="300" width="200" height="120" rx="22" fill="var(--c)"/><rect x="590" y="345" width="140" height="28" rx="8" fill="#fff" fill-opacity=".3"/><text x="660" y="332" text-anchor="middle">INFO &amp; REGISTRASI</text></g>
          <path d="M380,510 V470" stroke="var(--ink)" stroke-width="5" stroke-linecap="round"/><text x="380" y="500" text-anchor="middle" class="o" style="font-size:12px">PINTU MASUK</text>
          <path id="vp" d="M380,470 C380,430 600,470 650,430 C650,390 600,440 480,425 C300,440 120,440 120,425 C120,400 300,400 400,200" fill="none" stroke="var(--ink)" stroke-opacity=".22" stroke-width="2.5" stroke-dasharray="3 9" stroke-linecap="round"/>
          <circle class="vd" r="7" fill="#d8517f"/><circle class="vd" r="7" fill="#57438a"/><circle class="vd" r="7" fill="#f4d54e"/><circle class="vd" r="7" fill="#2a68b0"/>
        </svg>
      </div>
      <div class="zl" id="zl">
        <article class="zc on" role="button" tabindex="0" aria-pressed="true" data-z="stage" style="--c:var(--purple)" data-cursor><i class="zn">A</i><div><h3>Zona Panggung Utama</h3><p>Area pementasan Musical Drama. Dirancang dengan visibilitas optimal dan tata akustik yang mendukung penyampaian cerita.</p></div></article>
        <article class="zc" role="button" tabindex="0" aria-pressed="false" data-z="booth" style="--c:var(--orange)" data-cursor><i class="zn">B</i><div><h3>Zona Booth &amp; Komunitas</h3><p>Area ekshibisi untuk stan informasi psikologi, stan karya mahasiswa, dan stan mitra kolaborasi/sponsor.</p></div></article>
        <article class="zc" role="button" tabindex="0" aria-pressed="false" data-z="info" style="--c:var(--teal)" data-cursor><i class="zn">C</i><div><h3>Meja Informasi &amp; Registrasi</h3><p>Pusat bantuan di pintu masuk untuk verifikasi pendaftaran pengunjung, penukaran tiket, dan pusat informasi umum.</p></div></article>
        <p class="note">Catatan: Denah grafis resmi venue akan diunggah setelah perizinan lokasi dan tata letak disetujui secara final.</p>
      </div>
    </div>
  </div>
</section>

<section class="endcta">
  <div class="wrap">
    <h2 class="disp">Sampai jumpa<br><span class="serif" style="text-transform:none;color:var(--magenta)">di hari-H</span></h2>
    <div class="cta2"><a class="btn out" href="/kegiatan" data-cursor data-mag><span class="arrow" style="transform:none">←</span> Kembali ke Kegiatan</a><a class="btn solid" href="/partnership" data-cursor data-mag>Informasi Partnership <span class="arrow">↗</span></a></div>
  </div>
</section>
</div>
<!-- FOOTER -->
<footer class="ft" id="kontak">
  <div class="wrap">
    <div class="cols">
      <div>
        <div class="brand"><img data-i="mark" src="/landing-redesign/mark.webp" alt="">Artphoria</div>
        <p class="tagl">"Every Mind Has a Story. Every Echo Deserves to Be Heard."</p>
        <p class="desc">Sebuah festival psikologi yang memadukan edukasi, seni, hiburan, dan interaksi. Kolaborasi antara KemapsiBaraya (Fakultas Psikologi Unisba) dan Kabaretungu Unisba (KBU).</p>
        <div class="dots"><i style="--c:var(--purple)"></i><i style="--c:var(--magenta)"></i><i style="--c:var(--teal)"></i><i style="--c:var(--yellow)"></i><i style="--c:var(--orange)"></i><i style="--c:var(--green)"></i></div>
      </div>
      <div><h4>Navigasi</h4><ul><li><a class="ulink" href="/">Beranda</a></li><li><a class="ulink" href="/tentang">Tentang Artphoria</a></li><li><a class="ulink" href="/kegiatan">Kegiatan &amp; Main Event</a></li><li><a class="ulink" href="/timeline">Peta &amp; Timeline</a></li><li><a class="ulink" href="/partnership">Partnership</a><ul><li>↳ <a href="/partnership/sponsorship">Laman Sponsorship</a></li><li>↳ <a href="/partnership/media-partner">Laman Media Partner</a></li></ul></li><li><a class="ulink" href="/galeri">Galeri &amp; Dokumentasi</a></li><li><a class="ulink" href="/kontak">Kontak &amp; FAQ</a></li></ul></div>
      <div><h4>Kanal Informasi</h4><p class="desc" style="margin-bottom:14px">Ikuti publikasi resmi untuk pembaruan jadwal, pendaftaran kompetisi, dan pengumuman acara.</p><ul><li><a class="ulink" href="https://instagram.com" target="_blank" rel="noopener noreferrer" data-cursor>Instagram Resmi ↗</a></li><li><a class="ulink" href="https://tiktok.com" target="_blank" rel="noopener noreferrer" data-cursor>TikTok Resmi ↗</a></li></ul></div>
    </div>
    <div class="big" role="img" aria-label="Logo Artphoria dengan bintang dan percikan warna"><div class="footer-art"><img class="purple" src="/landing-redesign/purple.webp" alt="" style="left:63.80773%;top:-58.82353%;width:16.96513%"><img class="pink" src="/landing-redesign/pink.webp" alt="" style="left:75.49482%;top:-46.69118%;width:33.55325%"><img class="green" src="/landing-redesign/green.webp" alt="" style="left:-3.48728%;top:-38.97059%;width:18.28464%"><img class="pinkS" src="/landing-redesign/pinkS.webp" alt="" style="left:-6.69180%;top:23.52941%;width:5.84354%"><img class="greenS" src="/landing-redesign/greenS.webp" alt="" style="left:105.46654%;top:25.73529%;width:6.97455%"><img class="blue" src="/landing-redesign/blue.webp" alt="" style="left:100.28275%;top:41.17647%;width:14.98586%"><img class="blueS" src="/landing-redesign/blueS.webp" alt="" style="left:-6.22055%;top:48.16176%;width:6.31480%"><img class="orange" src="/landing-redesign/orange.webp" alt="" style="left:-8.85957%;top:78.30882%;width:12.81810%"><img class="pinkM" src="/landing-redesign/pinkM.webp" alt="" style="left:17.71913%;top:93.38235%;width:7.82281%"><img class="yellow" src="/landing-redesign/yellow.webp" alt="" style="left:4.71254%;top:103.30882%;width:22.24317%"><img class="teal" src="/landing-redesign/teal.webp" alt="" style="left:23.46843%;top:108.82353%;width:31.47974%"><img class="word" src="/landing-redesign/word.webp" alt="" style="left:0.00000%;top:0.00000%;width:100.00000%"><img class="star" src="/landing-redesign/star.webp" alt="" style="left:84.63713%;top:11.02941%;width:6.97455%"></div></div>
    <div class="base"><span>© 2026 Artphoria · Festival Psikologi &amp; Seni.</span><span>Tema: Echoes of the Mind</span></div>
  </div>
</footer>
<button class="totop" id="totop" aria-label="Kembali ke atas" data-cursor>↑</button>

`;
