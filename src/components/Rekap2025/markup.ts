export const rekap2025Markup = `
<div class="progress" id="prog"></div>
<nav class="top" id="nav">
  <a class="brand" href="/"><img data-i="mark" alt="" src="/landing-redesign/mark.webp"><span>Artphoria<small>Echoes of the Mind</small></span></a>
  <button class="menu-toggle" id="menu-toggle" aria-label="Buka menu" aria-controls="links" aria-expanded="false"><span></span><span></span><span></span></button>
  <div class="links" id="links">
    <a href="/">Beranda</a><a href="/tentang">Tentang</a><a href="/kegiatan">Kegiatan</a><a href="/timeline">Timeline</a><a href="/pendaftaran">Pendaftaran</a><a href="/f">Form &amp; Ujian</a><a href="/partnership">Partnership ▾</a><a href="/galeri">Galeri</a><a href="/rekap-2025" class="on" aria-current="page">Acara Sebelumnya</a><a href="/kontak">Kontak &amp; FAQ</a>
  </div>
  <button class="tg" id="theme" aria-label="Ganti tema">
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><circle cx="12" cy="12" r="4.2" id="sun"/><path id="rays" d="M12 2v2.4M12 19.6V22M4.9 4.9l1.7 1.7M17.4 17.4l1.7 1.7M2 12h2.4M19.6 12H22M4.9 19.1l1.7-1.7M17.4 6.6l1.7-1.7"/></svg>
  </button>
  <a class="btn solid pill" href="/kontak" data-mag>Hubungi Panitia</a>
</nav>

<div id="top">
<section class="hero th rh" id="hero">
  <div class="aurora" id="aurora"><i></i><i></i><i></i><i></i><i></i></div>
  <div class="hb" data-d="0.8" style="left:51%;top:8%;width:min(5vw,76px)"><img style="--t:7s" src="/landing-redesign/yellow.webp" alt=""></div>
  <div class="hb" data-d="-0.6" style="left:6%;top:86%;width:min(6vw,90px)"><img style="--t:8s;--d:-2s" src="/landing-redesign/teal.webp" alt=""></div>
  <div class="hc" id="hc" aria-hidden="true">
    <figure class="ct" data-d="0.35" style="--x:6%;--y:4%;--r:-6deg;--w:34%"><img src="/rekap-2025/psiko/t/s1-06.jpg" alt=""><figcaption>Psikoedukasi · 9 Sep</figcaption></figure>
    <figure class="ct" data-d="0.7" style="--x:52%;--y:0%;--r:5deg;--w:38%"><img src="/rekap-2025/art/t/d2-01.jpg" alt=""><figcaption>Art Exhibition · 26 Okt</figcaption></figure>
    <figure class="ct" data-d="-0.4" style="--x:26%;--y:40%;--r:-3deg;--w:36%"><img src="/rekap-2025/psiko/t/s2-05.jpg" alt=""><figcaption>Grow &amp; Glow</figcaption></figure>
    <figure class="ct" data-d="-0.8" style="--x:62%;--y:46%;--r:7deg;--w:32%"><img src="/rekap-2025/art/t/d1-05.jpg" alt=""><figcaption>Express Your Emotion</figcaption></figure>
  </div>
  <div class="wrap">
    <nav class="crumb reveal" data-delay="100" aria-label="Breadcrumb"><a class="ulink" href="/" data-cursor>Beranda</a><span>/</span><a class="ulink" href="/galeri" data-cursor>Galeri</a><span>/</span><b>Rekap 2025</b></nav>
    <div class="eyebrow" style="margin:26px 0 22px"><i></i>Arsip Kegiatan</div>
    <h1 class="disp kh1" id="h1">
      <span class="row"><span class="ln"><span style="--i:0">Rekap</span></span> <span class="ln amp"><span style="--i:1">kegiatan</span></span></span>
      <span class="row"><span class="ln"><span style="--i:2">2025</span></span></span>
    </h1>
    <p class="lead reveal" data-delay="800" style="max-width:50ch;font-size:19px;margin-top:30px">Dua kegiatan utama yang telah terlaksana pada tahun 2025: Psikoedukasi Grow &amp; Glow dan Art Exhibition “Express Your Emotion Through Art”.</p>
    <div class="qlinks reveal" data-delay="1000"><a href="#psiko" style="--c:var(--green)" data-cursor><b>1</b>Psikoedukasi Grow &amp; Glow</a><a href="#artex" style="--c:var(--magenta)" data-cursor><b>2</b>Art Exhibition</a></div>
  </div>
  
</section>

<section class="stt">
  <div class="wrap sts">
    <div class="st"><b data-n="2">0</b><span>Kegiatan utama</span></div>
    <div class="st"><b data-n="3">0</b><span>Hari pelaksanaan</span></div>
    <div class="st"><b data-n="2">0</b><span>Lokasi di Bandung</span></div>
    <div class="st"><b data-n="32">0</b><span>Foto dokumentasi</span></div>
  </div>
</section>

<section class="tln" id="garis">
  <div class="wrap">
    <div class="sec-h"><div><div class="eyebrow">Garis Waktu</div><h2 class="disp">Dua Momen<br><span class="serif" style="text-transform:none;color:var(--magenta);font-size:.82em">di Tahun 2025</span></h2></div></div>
    <div class="rail" id="rail">
      <div class="rl"><i id="rlf"></i></div>
      <a class="rn" href="#psiko" style="--c:var(--green);left:24%" data-cursor><span class="rlg"><img src="/rekap-2025/logo/psikoedukasi.png" alt=""></span><b>9 September 2025</b><em>Psikoedukasi Grow &amp; Glow</em><small>SMA PGII 2 Bandung</small></a>
      <a class="rn" href="#artex" style="--c:var(--magenta);left:76%" data-cursor><span class="rlg"><img src="/rekap-2025/logo/art-exhibition.png" alt=""></span><b>25–26 Oktober 2025</b><em>Art Exhibition</em><small>Bandung Creative Hub</small></a>
      <span class="rm" style="left:24%">SEP</span><span class="rm" style="left:76%">OKT</span>
    </div>
  </div>
</section>

<section class="ev" id="psiko" style="--c:var(--green)">
  <div class="wrap">
    <div class="evh">
      <div class="bigdate"><b>09</b><span>SEP</span></div>
      <div class="evt"><div class="eyebrow" style="color:var(--green)">Kegiatan 01</div><h2 class="disp">Psikoedukasi<br>Grow &amp; Glow <em class="serif">2025</em></h2>
        <div class="meta"><span><i></i>9 September 2025</span><span><i></i>SMA PGII 2 Bandung</span><span><i></i>Siswa kelas X</span></div></div>
      <img class="evlogo" src="/rekap-2025/logo/psikoedukasi.png" alt="Logo Psikoedukasi 2025">
    </div>
    <div class="evb">
      <div class="evd">
        <div class="scrub body"><p>Psikoedukasi Grow &amp; Glow merupakan kegiatan edukasi psikologis yang ditujukan kepada siswa kelas X SMA PGII 2 Bandung. Mengusung tema pengembangan diri, kegiatan ini dikemas dalam bentuk seminar dan sesi interaktif yang membahas growth mindset dan fixed mindset, pengenalan diri, regulasi emosi, serta cara menemukan passion dan tujuan hidup melalui teknik SMART.</p></div>
        <div class="scrub body sm"><p>Melalui kegiatan ini, peserta diajak untuk lebih mengenali potensi diri, membangun kepercayaan diri, dan mengembangkan keterampilan psikologis dalam menghadapi tekanan sosial maupun tantangan pada masa remaja.</p></div>
        <div class="topics"><span>Growth &amp; fixed mindset</span><span>Pengenalan diri</span><span>Regulasi emosi</span><span>Passion &amp; tujuan hidup</span><span>Teknik SMART</span></div>
      </div>
      <figure class="pcard tilt2" data-cursor="Miring"><img src="/rekap-2025/profil/sela-lazma.jpg" alt="Sela Lazma, Ketua Pelaksana Psikoedukasi"><i class="gl"></i></figure>
    </div>
    <div class="gal" data-ev="psiko">
      <div class="galh"><div><small>Dokumentasi</small><h3 class="disp">Galeri Kegiatan</h3></div><div class="tabs"><button class="on" data-t="s1" data-cursor>Sesi 1 <sup>10</sup></button><button data-t="s2" data-cursor>Sesi 2 <sup>8</sup></button></div></div>
      <div class="mas" id="mas-psiko"></div>
    </div>
  </div>
</section>

<section class="marq mq2" id="mq2" aria-hidden="true"><div class="row" data-dir="-1"></div></section>

<section class="ev rev2" id="artex" style="--c:var(--magenta)">
  <div class="wrap">
    <div class="evh">
      <div class="bigdate"><b>25–26</b><span>OKT</span></div>
      <div class="evt"><div class="eyebrow" style="color:var(--magenta)">Kegiatan 02</div><h2 class="disp">Art Exhibition<br><em class="serif sm2">Express Your Emotion Through Art</em></h2>
        <div class="meta"><span><i></i>25–26 Oktober 2025</span><span><i></i>Bandung Creative Hub</span><span><i></i>Terbuka untuk umum</span></div></div>
      <img class="evlogo" src="/rekap-2025/logo/art-exhibition.png" alt="Logo Art Exhibition 2025">
    </div>
    <div class="evb">
      <figure class="pcard tilt2" data-cursor="Miring"><img src="/rekap-2025/profil/aghniya-arsya-dewi.jpg" alt="Aghniya Arsya Dewi, Ketua Pelaksana Art Exhibition"><i class="gl"></i></figure>
      <div class="evd">
        <div class="scrub body"><p>Art Exhibition Express Your Emotion Through Art merupakan kegiatan yang menghadirkan seni sebagai media ekspresi emosi sekaligus memperkenalkan keterkaitan antara seni dan psikologi. Mengusung konsep bahwa setiap karya memiliki cerita dan makna emosional, kegiatan ini memberikan ruang bagi individu untuk menuangkan perasaan serta pengalaman pribadi melalui berbagai bentuk karya seni.</p></div>
        <div class="scrub body sm"><p>Diselenggarakan selama dua hari, rangkaian kegiatan meliputi workshop dan pottery class, perlombaan seni, serta pameran karya yang terbuka untuk masyarakat umum. Melalui kegiatan ini, pengunjung diajak untuk mengapresiasi seni tidak hanya sebagai karya visual, tetapi juga sebagai bentuk komunikasi emosional dan ekspresi diri.</p></div>
        <div class="topics"><span>Workshop &amp; pottery class</span><span>Perlombaan seni</span><span>Pameran karya</span><span>Dua hari</span></div>
      </div>
    </div>
    <div class="gal" data-ev="art">
      <div class="galh"><div><small>Dokumentasi</small><h3 class="disp">Galeri Kegiatan</h3></div><div class="tabs"><button class="on" data-t="d1" data-cursor>Hari 1 <sup>6</sup></button><button data-t="d2" data-cursor>Hari 2 <sup>8</sup></button></div></div>
      <div class="mas" id="mas-art"></div>
    </div>
  </div>
</section>

<section class="endcta">
  <div class="wrap">
    <h2 class="disp">Sampai jumpa<br><span class="serif" style="text-transform:none;color:var(--magenta)">di Artphoria 2026</span></h2>
    <div class="cta2"><a class="btn out" href="/galeri" data-cursor data-mag><span class="arrow" style="transform:none">←</span> Galeri &amp; Dokumentasi</a><a class="btn solid" href="/kegiatan" data-cursor data-mag>Lihat Rangkaian Kegiatan 2026 <span class="arrow">↗</span></a></div>
  </div>
</section>
</div>
<div class="lb" id="lb" role="dialog" aria-modal="true" aria-label="Foto dokumentasi" aria-hidden="true" inert><div class="lbback"></div><button class="lbx" id="lbx" aria-label="Tutup">✕</button><button class="lbp" id="lbp" aria-label="Sebelumnya">‹</button><button class="lbn" id="lbn" aria-label="Berikutnya">›</button><figure class="lbf"><img id="lbimg" alt=""><figcaption id="lbcap"></figcaption></figure></div>
<footer class="ft" id="kontak">
  <div class="wrap">
    <div class="cols">
      <div>
        <div class="brand">Artphoria</div>
        <p class="tagl">"Every Mind Has a Story. Every Echo Deserves to Be Heard."</p>
        <p class="desc">Sebuah festival psikologi yang memadukan edukasi, seni, hiburan, dan interaksi. Kolaborasi antara KemapsiBaraya (Fakultas Psikologi Unisba) dan Kabaretungu Unisba (KBU).</p>
        <div class="dots"><i style="--c:var(--purple)"></i><i style="--c:var(--magenta)"></i><i style="--c:var(--teal)"></i><i style="--c:var(--yellow)"></i><i style="--c:var(--orange)"></i><i style="--c:var(--green)"></i></div>
      </div>
      <div><h4>Navigasi</h4><ul><li><a class="ulink" href="/">Beranda</a></li><li><a class="ulink" href="/tentang">Tentang Artphoria</a></li><li><a class="ulink" href="/kegiatan">Kegiatan &amp; Main Event</a></li><li><a class="ulink" href="/timeline">Peta &amp; Timeline</a></li><li><a class="ulink" href="/partnership">Partnership</a><ul><li>↳ <a href="/partnership/sponsorship">Laman Sponsorship</a></li><li>↳ <a href="/partnership/media-partner">Laman Media Partner</a></li></ul></li><li><a class="ulink" href="/galeri">Galeri &amp; Dokumentasi</a></li><li><a class="ulink" href="/rekap-2025">Acara Sebelumnya</a></li><li><a class="ulink" href="/kontak">Kontak &amp; FAQ</a></li></ul></div>
      <div><h4>Kanal Informasi</h4><p class="desc" style="margin-bottom:14px">Ikuti publikasi resmi untuk pembaruan jadwal, pendaftaran kompetisi, dan pengumuman acara.</p><ul><li><a class="ulink" href="https://www.instagram.com/artphoria_vol.01/" target="_blank" rel="noopener noreferrer">Instagram Resmi ↗</a></li><li><a class="ulink" href="https://www.tiktok.com/@artphoria_vol01?_r=1&amp;_t=ZS-9C0UgX4E23F" target="_blank" rel="noopener noreferrer">TikTok Resmi ↗</a></li></ul></div>
    </div>
    <div class="base"><span>© 2026 Artphoria · Festival Psikologi &amp; Seni.</span><span>Tema: Echoes of the Mind</span></div>
  </div>
</footer>
<button class="totop" id="totop" aria-label="Kembali ke atas">↑</button>
`;
