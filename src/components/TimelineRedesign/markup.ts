// Susunan kursi mengikuti sketsa panitia. Koordinat dalam satuan viewBox SVG.
const seatRows = 12;
const leftSeats = 7;
const rightSeats = 6;

function seatBlock(x: number, columns: number) {
  const seats = Array.from({ length: seatRows * columns }, (_, i) => {
    const column = i % columns;
    const row = Math.floor(i / columns);
    return `<rect class="seat" x="${x + column * 30}" y="${20 + row * 26}" width="20" height="20" rx="2"/>`;
  });
  return `<rect x="${x - 5}" y="15" width="${columns * 30}" height="${seatRows * 26}" fill="transparent"/>${seats.join('')}`;
}

export const timelineMarkup = `
<div class="progress" id="prog"></div>
<nav class="top" id="nav" aria-label="Navigasi utama">
  <a class="brand" href="/" data-cursor><img data-i="mark" src="/landing-redesign/mark.webp" alt=""><span>Artphoria<small>Echoes of the Mind</small></span></a>
  <button class="menu-toggle" id="menu-toggle" aria-label="Buka menu" aria-controls="links" aria-expanded="false"><span></span><span></span><span></span></button>
  <div class="links" id="links">
    <a href="/">Beranda</a><a href="/tentang">Tentang</a><a href="/kegiatan">Kegiatan</a><a href="/timeline" class="on" aria-current="page">Timeline</a><a href="/pendaftaran">Pendaftaran</a><a href="/f">Form &amp; Ujian</a><a href="/partnership">Partnership</a><a href="/galeri">Galeri</a><a href="/rekap-2025">Acara Sebelumnya</a><a href="/kontak">Kontak &amp; FAQ</a>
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
      <a href="#alur" style="--c:var(--purple)" data-cursor><b>1</b>Alur Tahapan</a><a href="#rundown" style="--c:var(--magenta)" data-cursor><b>2</b>Rundown Hari-H</a><a href="#tata" style="--c:var(--teal)" data-cursor><b>3</b>Denah Talkshow</a>
    </div>
  </div>
</section>

<!-- 1 ALUR (pinned journey) -->
<section class="alur" id="alur">
  <div class="pin">
    <div class="wrap">
      <div class="ah2"><div><span class="no">1</span><div class="eyebrow">Alur Tahapan Rangkaian Acara</div><h2 class="disp">Alur<br>Tahapan</h2><p class="sub">Tahapan resmi pelaksanaan kegiatan Artphoria.</p></div><div class="ctr"><b id="ctr">01</b><span>/ 03</span></div></div>
      <div class="jmap" id="jmap">
        <svg viewBox="0 0 1200 520" id="jsvg" aria-hidden="true"><path id="jbase" d="M40,340 C240,340 280,110 560,110 S860,390 1140,350" fill="none" stroke="var(--line)" stroke-width="3" stroke-dasharray="2 10" stroke-linecap="round"/><defs><linearGradient id="jg" gradientUnits="userSpaceOnUse" x1="40" x2="1140"><stop offset="0" stop-color="#57438a"/><stop offset=".5" stop-color="#3fa39b"/><stop offset="1" stop-color="#d8517f"/></linearGradient></defs><path id="jpath" d="M40,340 C240,340 280,110 560,110 S860,390 1140,350" fill="none" stroke="url(#jg)" stroke-width="9" stroke-linecap="round"/></svg>
        <div class="nd2" style="--c:var(--purple)">1</div><div class="nd2" style="--c:var(--teal)">2</div><div class="nd2" style="--c:var(--magenta)">3</div>
        <article class="jc" style="--c:var(--purple)"><small>Tahap 01</small><h3>Outbound</h3><span class="pill">22 November · Kiara Artha Park</span><p>Rangkaian acara Outbound Artphoria yang diselenggarakan pada tanggal 22 November berlokasi di Kiara Artha Park.</p></article>
        <article class="jc" style="--c:var(--teal)"><small>Tahap 02</small><h3>Psikoedukasi, Lomba &amp; Online Talkshow</h3><span class="pill">17 Januari · Auditorium Bandung Creative Hub</span><p>Rangkaian acara psikoedukasi, lomba, dan online talkshow yang dilaksanakan pada tanggal 17 Januari berlokasi di Auditorium Bandung Creative Hub.</p></article>
        <article class="jc" style="--c:var(--magenta)"><small>Tahap 03</small><h3>Musical Drama</h3><span class="pill">31 Januari · Padepokan Seni MAYANGSUNDA</span><p>Pementasan Musical Drama Artphoria yang berlangsung pada tanggal 31 Januari berlokasi di Padepokan Seni MAYANGSUNDA.</p></article>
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
<section class="tt" id="tata" aria-labelledby="tata-title">
  <div class="wrap">
    <div class="sec-h"><div>
      <span class="no">3</span><div class="eyebrow">Denah</div>
      <h2 class="disp" id="tata-title">Rancangan Tata Letak <span class="serif">Area acara talkshow</span></h2>
      <p class="sub">Setiap kotak mewakili satu kursi penonton. Pilih area untuk menyorotnya pada denah.</p>
    </div></div>
    <div class="ttg">
      <div class="vmap" id="vmap">
        <svg viewBox="0 0 600 510" role="img" aria-labelledby="plan-title plan-desc">
          <title id="plan-title">Denah area acara talkshow</title>
          <desc id="plan-desc">Dua blok kursi menghadap panggung di bagian bawah denah. Lorong tengah memisahkan ${leftSeats} kursi di kiri dan ${rightSeats} kursi di kanan pada setiap baris. Pintu masuk berada di dinding kiri, dekat meja informasi dan registrasi di luar ruangan.</desc>
          <path class="walls" d="M4 4H596V506H4Z M94 4V345 M94 390V506"/>
          <g class="z" data-z="seats">
            ${seatBlock(120, leftSeats)}
            ${seatBlock(404, rightSeats)}
          </g>
          <g class="z" data-z="info">
            <rect class="desk" x="16" y="161" width="64" height="157" rx="4"/>
            <text transform="translate(48 239) rotate(-90)" text-anchor="middle">
              <tspan x="0" y="-5">Informasi</tspan><tspan x="0" y="18">&amp; registrasi</tspan>
            </text>
          </g>
          <g class="z" data-z="entry">
            <rect x="16" y="327" width="270" height="75" fill="transparent"/>
            <path class="doors" d="M94 345l18 -11 M94 390l18 11"/>
            <path class="entry-arrow" d="M38 367.5h80m-12-12 12 12-12 12"/>
            <text x="138" y="375">Pintu masuk</text>
          </g>
          <g class="z on" data-z="stage">
            <path class="stage" d="M127 404H563L526 494H161Z"/>
            <text x="345" y="457" text-anchor="middle">Panggung talkshow</text>
          </g>
        </svg>
      </div>
      <div class="zl" id="zl" role="group" aria-label="Keterangan denah talkshow">
        <button type="button" class="zc on" aria-pressed="true" data-z="stage">
          <svg class="zn" viewBox="0 0 24 24" aria-hidden="true"><path d="M2 6h20l-3 12H5Z"/></svg>
          <span><strong>Panggung talkshow</strong><span>Panggung berada di bagian bawah denah, menghadap kedua blok kursi.</span></span>
        </button>
        <button type="button" class="zc" aria-pressed="false" data-z="seats">
          <svg class="zn" viewBox="0 0 24 24" aria-hidden="true"><path d="M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z"/></svg>
          <span><strong>Kursi penonton</strong><span>${seatRows * (leftSeats + rightSeats)} kursi dalam ${seatRows} baris. Setiap baris terdiri dari ${leftSeats} kursi di kiri lorong dan ${rightSeats} di kanan.</span></span>
        </button>
        <button type="button" class="zc" aria-pressed="false" data-z="info">
          <svg class="zn" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 11v5m0-9v.5"/></svg>
          <span><strong>Informasi dan registrasi</strong><span>Meja registrasi berada di luar ruangan, di sisi kiri denah.</span></span>
        </button>
        <button type="button" class="zc" aria-pressed="false" data-z="entry">
          <svg class="zn" viewBox="0 0 24 24" aria-hidden="true"><path d="M14 3h6v18h-6M3 12h12m-5-5 5 5-5 5"/></svg>
          <span><strong>Pintu masuk</strong><span>Masuk dari sisi kiri ruangan, di antara kursi penonton dan panggung.</span></span>
        </button>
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
        <div class="brand">Artphoria</div>
        <p class="tagl">"Every Mind Has a Story. Every Echo Deserves to Be Heard."</p>
        <p class="desc">Sebuah festival psikologi yang memadukan edukasi, seni, hiburan, dan interaksi. Kolaborasi antara KemapsiBaraya (Fakultas Psikologi Unisba) dan Kabaretungu Unisba (KBU).</p>
        <div class="dots"><i style="--c:var(--purple)"></i><i style="--c:var(--magenta)"></i><i style="--c:var(--teal)"></i><i style="--c:var(--yellow)"></i><i style="--c:var(--orange)"></i><i style="--c:var(--green)"></i></div>
      </div>
      <div><h4>Navigasi</h4><ul><li><a class="ulink" href="/">Beranda</a></li><li><a class="ulink" href="/tentang">Tentang Artphoria</a></li><li><a class="ulink" href="/kegiatan">Kegiatan &amp; Main Event</a></li><li><a class="ulink" href="/timeline">Peta &amp; Timeline</a></li><li><a class="ulink" href="/partnership">Partnership</a><ul><li>↳ <a href="/partnership/sponsorship">Laman Sponsorship</a></li><li>↳ <a href="/partnership/media-partner">Laman Media Partner</a></li></ul></li><li><a class="ulink" href="/galeri">Galeri &amp; Dokumentasi</a></li><li><a class="ulink" href="/kontak">Kontak &amp; FAQ</a></li></ul></div>
      <div><h4>Kanal Informasi</h4><p class="desc" style="margin-bottom:14px">Ikuti publikasi resmi untuk pembaruan jadwal, pendaftaran kompetisi, dan pengumuman acara.</p><ul><li><a class="ulink" href="https://www.instagram.com/artphoria_vol.01/" target="_blank" rel="noopener noreferrer" data-cursor>Instagram Resmi ↗</a></li><li><a class="ulink" href="https://www.tiktok.com/@artphoria_vol01?_r=1&amp;_t=ZS-9C0UgX4E23F" target="_blank" rel="noopener noreferrer" data-cursor>TikTok Resmi ↗</a></li></ul></div>
    </div>
    <div class="base"><span>© 2026 Artphoria · Festival Psikologi &amp; Seni.</span><span>Tema: Echoes of the Mind</span></div>
  </div>
</footer>
<button class="totop" id="totop" aria-label="Kembali ke atas" data-cursor>↑</button>

`;
