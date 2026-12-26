export const mediaPartnerMarkup = `
<nav class="top" id="nav">
  <a class="brand" href="/"><img data-i="mark" alt="" src="/landing-redesign/mark.webp"><span>Artphoria<small>Echoes of the Mind</small></span></a>
  <button class="menu-toggle" id="menu-toggle" aria-label="Buka menu" aria-controls="links" aria-expanded="false"><span></span><span></span><span></span></button>
  <div class="links" id="links">
    <a href="/">Beranda</a><a href="/tentang">Tentang</a><a href="/kegiatan">Kegiatan</a><a href="/timeline">Timeline</a><a href="/pendaftaran">Pendaftaran</a><a href="/f">Form &amp; Ujian</a><a href="/partnership" class="on" aria-current="page">Partnership ▾</a><a href="/galeri">Galeri</a><a href="/rekap-2025">Acara Sebelumnya</a><a href="/kontak">Kontak &amp; FAQ</a>
  </div>
  <button class="tg" id="theme" aria-label="Ganti tema">
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><circle cx="12" cy="12" r="4.2" id="sun"/><path id="rays" d="M12 2v2.4M12 19.6V22M4.9 4.9l1.7 1.7M17.4 17.4l1.7 1.7M2 12h2.4M19.6 12H22M4.9 19.1l1.7-1.7M17.4 6.6l1.7-1.7"/></svg>
  </button>
  <a class="btn solid pill" href="/kontak" data-mag>Hubungi Panitia</a>
</nav>

<div id="top">
<section class="hero th mh" id="hero">
  <div class="aurora" id="aurora"><i></i><i></i><i></i><i></i><i></i></div>
  <div class="hb" data-d="0.5" style="left:72%;top:12%;width:min(14vw,220px)"><img style="--t:10s;--r0:-8deg;--r1:6deg" data-i="teal" alt="" src="/landing-redesign/teal.webp"></div>
  <div class="hb" data-d="0.8" style="left:62%;top:52%;width:min(7vw,110px)"><img style="--t:8s;--d:-2s" data-i="pink" alt="" src="/landing-redesign/pink.webp"></div>
  <div class="hb hide-m" data-d="-0.5" style="left:84%;top:56%;width:min(13vw,200px)"><img style="--t:9s;--d:-4s" data-i="orange" alt="" src="/landing-redesign/orange.webp"></div>
  <div class="hb" data-d="-0.8" style="left:93%;top:26%;width:min(5vw,76px)"><img style="--t:9s;--d:-3s" data-i="green" alt="" src="/landing-redesign/green.webp"></div>
  <div class="hb" data-d="0.4" style="left:5%;top:84%;width:min(6vw,90px)"><img style="--t:6s;--d:-1s" data-i="purple" alt="" src="/landing-redesign/purple.webp"></div>
  <div class="wrap">
    <nav class="crumb reveal" data-delay="100" aria-label="Breadcrumb"><a class="ulink" href="/">Beranda</a><span>/</span><a class="ulink" href="/partnership">Partnership</a><span>/</span><b>Media Partner</b></nav>
    <div class="eyebrow" style="margin:26px 0 22px"><i></i>Partnership · Media Partner</div>
    <h1 class="disp kh1" id="h1">
      <span class="row"><span class="ln"><span style="--i:0">Laman media</span></span></span>
      <span class="row"><span class="ln"><span style="--i:1">partner</span></span> <span class="ln amp"><span style="--i:2">Artphoria</span></span></span>
    </h1>
    <p class="lead reveal" data-delay="800" style="max-width:56ch;font-size:19px;margin-top:30px">Ruang kolaborasi publikasi bagi media kampus, komunitas, dan kanal publik untuk memperluas jangkauan pesan kesehatan mental dan seni pertunjukan Artphoria kepada audiens yang lebih luas.</p>
    <div class="cta reveal" data-delay="1000" style="display:flex;gap:16px;align-items:center;flex-wrap:wrap;margin-top:28px"><span class="pill big" style="--c:var(--green)">Status: Terbuka untuk media kampus, komunitas, dan kanal publik</span><a class="btn solid" href="#form" data-mag>Ajukan kerja sama <span class="arrow">↗</span></a></div>
  </div>
</section>

<section class="dome" id="dome">
  <div class="dhead"><div class="eyebrow" style="color:var(--yellow);justify-content:center">Mitra Publikasi Resmi</div><h2 class="disp">Media Partner<br><span class="serif" style="text-transform:none;color:var(--yellow);font-size:.8em">Artphoria</span></h2><div class="dcount"><b id="dcount">0</b><span>Media Partner Terkonfirmasi</span></div></div>
  <div class="domewrap" id="domewrap">
    <div class="sphere" id="sphere" aria-hidden="true"></div>
    <div class="dvig"></div>
  </div>

  <div class="viewer" id="viewer" role="dialog" aria-modal="true" aria-label="Logo media partner" aria-hidden="true"><div class="vback"></div><div class="vcard" id="vcard"><button class="vx" id="vx" aria-label="Tutup">✕</button><div class="vmono" id="vmono"></div><h3 id="vname"></h3></div></div>
</section>

<section class="mplist" id="daftar-mitra" aria-labelledby="daftar-mitra-title">
  <div class="wrap">
    <div class="sec-h mplist-head">
      <div>
        <div class="eyebrow"><i></i>Daftar Lengkap</div>
        <h2 class="disp" id="daftar-mitra-title">Daftar Media Partner</h2>
        <p class="sub">Seluruh mitra publikasi resmi yang berkolaborasi bersama Artphoria. Klik nama mitra untuk melihat logonya.</p>
      </div>
      <span class="mplist-total" id="mplist-total"></span>
    </div>
    <ul class="mplist-grid" id="mplist-grid"></ul>
  </div>
</section>

<section class="kat" id="kategori">
  <div class="wrap">
    <div class="sec-h"><div><span class="no">1</span><div class="eyebrow">Kategori</div><h2 class="disp">Kategori Media<br>yang Terbuka</h2></div><span class="hint" style="margin:0">Pilih kategori →</span></div>
    <div class="katg">
      <div class="kt" id="kt">
        <button class="on" style="--c:var(--purple)" data-k="0"><b>01</b><span>Media Kampus &amp; Organisasi</span></button>
        <button style="--c:var(--magenta)" data-k="1"><b>02</b><span>Media Komunitas</span></button>
        <button style="--c:var(--teal)" data-k="2"><b>03</b><span>Kanal Publik &amp; Media Digital</span></button>
      </div>
      <div class="kp" id="kp" style="--c:var(--purple)"></div>
    </div>
  </div>
</section>

<section class="skm" id="skema">
  <div class="wrap">
    <div class="sec-h"><div><span class="no">2</span><div class="eyebrow">Skema Kolaborasi</div><h2 class="disp">Skema Kolaborasi<br>&amp; Hak Bersama</h2><p class="sub" style="max-width:56ch">Kolaborasi media partner dijalankan dengan prinsip saling mendukung dan dapat disesuaikan dengan format masing-masing kanal.</p></div></div>
    <div class="xg">
      <article class="xc" style="--c:var(--teal)"><small>Peran Media Partner</small><h3>Bentuk Dukungan Publikasi</h3>
        <ul><li style="--i:0"><i></i>Publikasi poster resmi dan informasi rangkaian acara melalui feed, story, atau portal berita media partner.</li><li style="--i:1"><i></i>Penyebaran pengumuman pembukaan pendaftaran kompetisi maupun pertunjukan utama sesuai jadwal rilis.</li><li style="--i:2"><i></i>Peliputan atau publikasi siaran pers (press release) pra-acara maupun pasca-acara sesuai kesepakatan bersama.</li></ul></article>
      <div class="xmid" aria-hidden="true"><svg viewBox="0 0 80 160"><path class="a1" d="M10 50 H66 M54 36 L68 50 L54 64" fill="none" stroke="currentColor" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/><path class="a2" d="M70 110 H14 M26 96 L12 110 L26 124" fill="none" stroke="currentColor" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/></svg></div>
      <article class="xc" style="--c:var(--orange)"><small>Kontraprestasi Artphoria</small><h3>Hak &amp; Fasilitas yang Diterima</h3>
        <ul><li style="--i:0"><i></i>Pencantuman logo media partner pada materi publikasi resmi Artphoria (poster, media sosial, dan aset visual acara).</li><li style="--i:1"><i></i>Penyebutan dan apresiasi resmi kanal media partner melalui akun media sosial Artphoria.</li><li style="--i:2"><i></i>Penyediaan paket Media Kit lengkap (press release, aset grafis resmi, dan informasi jadwal kegiatan).</li><li style="--i:3"><i></i>Akses liputan kegiatan festival pada hari pelaksanaan sesuai koordinasi dengan tim Media &amp; Publikasi.</li></ul></article>
    </div>
    <div class="kit" id="kit">
      <div class="kitv"><div class="sh" style="--r:-12deg;--x:-70px;--c:#d8517f"><b>Logo</b></div><div class="sh" style="--r:-4deg;--x:-22px;--c:#3fa39b"><b>Poster</b></div><div class="sh" style="--r:5deg;--x:26px;--c:#f4d54e"><b>Takarir</b></div><div class="sh" style="--r:13deg;--x:74px;--c:#57438a"><b>Siaran Pers</b></div></div>
      <div class="kitt"><small>Aset Publikasi</small><h3 class="disp">Permohonan Media Kit<br>&amp; Siaran Pers</h3><p>Tim Media &amp; Partnership Artphoria menyediakan paket materi publikasi resmi berisi logo, poster, takarir (caption) rujukan, dan siaran pers bagi media partner yang telah terkonfirmasi.</p><a class="btn white" href="/kontak" data-mag>Hubungi Tim Media Partner <span class="arrow">↗</span></a><span class="kn">Materi Media Kit dibagikan langsung setelah konfirmasi kerja sama.</span></div>
    </div>
  </div>
</section>

<section class="frm" id="form">
  <div class="wrap g2">
    <div class="lab"><span class="no">3</span><div class="eyebrow">Formulir</div><h2 class="disp">Formulir<br>Pendaftaran<br>Media Partner</h2><p class="sub">Daftarkan kanal media atau komunitas Anda untuk berkolaborasi dalam publikasi Artphoria.</p></div>
    <form class="fc" id="fc" novalidate>
      <div class="hp-field" aria-hidden="true">
        <label for="partner-hp">Jangan isi kolom ini</label>
        <input id="partner-hp" name="_partner_hp" type="text" tabindex="-1" autocomplete="off">
      </div>
      <div class="fg">
        <label class="fl"><input id="f1" name="namaPic" type="text" maxlength="120" placeholder=" " autocomplete="name" aria-describedby="f1-err"><span>Nama Narahubung Media</span><em></em></label>
        <span class="ferr" id="f1-err" role="alert"></span>
      </div>
      <div class="fg">
        <label class="fl"><input id="f2" name="organisasi" type="text" maxlength="160" placeholder=" " autocomplete="organization" aria-describedby="f2-err"><span>Nama Media / Kanal Publikasi</span><em></em></label>
        <span class="ferr" id="f2-err" role="alert"></span>
      </div>
      <div class="fg">
        <label class="fl"><input id="f3" name="kontak" type="text" maxlength="255" placeholder=" " autocomplete="url" aria-describedby="f3-err"><span>Tautan Media Sosial atau Website</span><em></em></label>
        <span class="ferr" id="f3-err" role="alert"></span>
      </div>
      <fieldset class="rc"><legend>Kategori Media</legend><div><label><input type="radio" name="cat" value="Media Kampus & Organisasi Mahasiswa" checked><span>Media Kampus &amp; Organisasi Mahasiswa</span></label><label><input type="radio" name="cat" value="Media Komunitas (Psikologi / Seni / Kreatif)"><span>Media Komunitas (Psikologi / Seni / Kreatif)</span></label><label><input type="radio" name="cat" value="Kanal Publik / Event Info / Media Digital"><span>Kanal Publik / Event Info / Media Digital</span></label><label><input type="radio" name="cat" value="Kategori Media Lainnya"><span>Kategori Media Lainnya</span></label></div></fieldset>
      <div class="fg">
        <label class="fl ta"><textarea id="f4" name="pesan" maxlength="3000" placeholder=" " rows="4" aria-describedby="f4-err"></textarea><span>Rencana Bentuk Publikasi atau Peliputan</span><em></em></label>
        <span class="ferr" id="f4-err" role="alert"></span>
      </div>
      <button type="submit" class="btn solid sub" id="fsub" data-mag>Ajukan Kerja Sama Media Partner <span class="arrow">↗</span></button>
      <div class="toast" id="toast" role="status" aria-live="polite"></div>
    </form>
  </div>
</section>

<section class="endcta">
  <div class="wrap">
    <h2 class="disp">Mari bergema<br><span class="serif" style="text-transform:none;color:var(--magenta)">bersama</span></h2>
    <div class="cta2"><a class="btn out" href="/partnership" data-mag><span class="arrow" style="transform:none">←</span> Kembali ke Ringkasan Partnership</a><a class="btn solid" href="/partnership/sponsorship" data-mag>Lihat Laman Sponsorship <span class="arrow">→</span></a></div>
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
      <div><h4>Kanal Informasi</h4><p class="desc" style="margin-bottom:14px">Ikuti publikasi resmi untuk pembaruan jadwal, pendaftaran kompetisi, dan pengumuman acara.</p><ul><li><a class="ulink" href="https://www.instagram.com/artphoria_vol.01/" target="_blank" rel="noopener noreferrer">Instagram Resmi ↗</a></li><li><a class="ulink" href="https://www.tiktok.com/@artphoria_vol01?_r=1&amp;_t=ZS-9C0UgX4E23F" target="_blank" rel="noopener noreferrer">TikTok Resmi ↗</a></li></ul></div>
    </div>

    <div class="base"><span>© 2026 Artphoria · Festival Psikologi &amp; Seni.</span><span>Tema: Echoes of the Mind</span></div>
  </div>
</footer>
<button class="totop" id="totop" aria-label="Kembali ke atas">↑</button>
`;
