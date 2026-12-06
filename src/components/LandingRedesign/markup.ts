export const landingMarkup = `
<div id="cur"><div class="r"></div><div class="d"></div></div>
<div class="progress" id="prog"></div>

<nav class="top" id="nav" aria-label="Navigasi utama">
  <a class="brand" href="/" data-cursor><img data-i="mark" src="/landing-redesign/mark.webp" alt=""><span>Artphoria<small>Echoes of the Mind</small></span></a>
  <button class="menu-toggle" id="menu-toggle" aria-label="Buka menu" aria-controls="links" aria-expanded="false"><span></span><span></span><span></span></button>
  <div class="links" id="links">
    <a href="/" class="on" aria-current="page">Beranda</a><a href="/tentang">Tentang</a><a href="/kegiatan">Kegiatan</a><a href="/timeline">Timeline</a><a href="/f">Form &amp; Ujian</a><a href="/partnership">Partnership</a><a href="/galeri">Galeri</a><a href="/kontak">Kontak &amp; FAQ</a>
  </div>
  <button class="tg" id="theme" aria-label="Ganti tema">
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><circle cx="12" cy="12" r="4.2" id="sun"/><path id="rays" d="M12 2v2.4M12 19.6V22M4.9 4.9l1.7 1.7M17.4 17.4l1.7 1.7M2 12h2.4M19.6 12H22M4.9 19.1l1.7-1.7M17.4 6.6l1.7-1.7"/></svg>
  </button>
  <a class="btn solid pill" href="/kontak" data-cursor data-mag>Hubungi Panitia</a>
</nav>

<div id="top">
<!-- HERO -->
<section class="hero" id="hero">
  <div class="aurora" id="aurora"><i></i><i></i><i></i><i></i><i></i></div>
  <div class="hb" data-d="0.35" style="left:63%;top:10%;width:min(19vw,300px)"><img style="--t:11s;--r0:-8deg;--r1:6deg" data-i="pink" src="/landing-redesign/pink.webp" alt=""></div>
  <div class="hb" data-d="0.6" style="left:50%;top:6%;width:min(8vw,120px)"><img style="--t:8s;--d:-2s" data-i="purple" src="/landing-redesign/purple.webp" alt=""></div>
  <div class="hb hide-m" data-d="-0.4" style="left:-2%;top:50%;width:min(9vw,140px)"><img style="--t:10s;--d:-4s" data-i="teal" src="/landing-redesign/teal.webp" alt=""></div>
  <div class="hb hide-m" data-d="0.8" style="left:41%;top:78%;width:min(7vw,110px)"><img style="--t:7s" data-i="yellow" src="/landing-redesign/yellow.webp" alt=""></div>
  <div class="hb" data-d="-0.7" style="left:88%;top:64%;width:min(6.5vw,100px)"><img style="--t:9s;--d:-3s" data-i="blue" src="/landing-redesign/blue.webp" alt=""></div>
  <div class="hb hide-m" data-d="0.5" style="left:30%;top:88%;width:min(4.5vw,70px)"><img style="--t:6s;--d:-1s" data-i="orange" src="/landing-redesign/orange.webp" alt=""></div>
  <div class="hb" data-d="-0.25" style="left:93%;top:22%;width:min(3.6vw,56px)"><img style="--t:7s" data-i="green" src="/landing-redesign/green.webp" alt=""></div>
  <div class="hb" data-d="1.0" style="left:57%;top:52%;width:min(2.8vw,42px)"><img style="--t:5s;--d:-2s" data-i="pinkM" src="/landing-redesign/pinkM.webp" alt=""></div>
  <div class="wrap">
    <div class="eyebrow" style="margin-bottom:26px"><i></i>Festival Psikologi &amp; Seni · KemapsiBaraya × Kabaretungu Unisba</div>
    <div class="grid">
      <div>
        <h1 class="disp" id="h1">
          <span class="row"><span class="ln"><span style="--i:0">Echoes</span></span></span>
          <span class="mid"><span class="ln"><span>of the</span></span><img data-i="yellow" src="/landing-redesign/yellow.webp" alt=""></span>
          <span class="row"><span class="ln"><span style="--i:2">Mind</span></span></span>
        </h1>
        <p class="quote reveal" data-delay="500">“Every Mind Has a Story. Every Echo Deserves to Be Heard.”</p>
        <p class="lead reveal" data-delay="650">Ruang bagi masyarakat untuk mengenal psikologi melalui cerita, pertunjukan, karya visual, dan interaksi yang dekat dengan kehidupan sehari-hari.</p>
        <div class="cta reveal" data-delay="800">
          <a class="btn solid" href="#kegiatan" data-cursor data-mag>Jelajahi rangkaian kegiatan <span class="arrow">↗</span></a>
          <a class="ulink" href="/partnership" data-cursor>Peluang kerja sama <span class="arrow">↗</span></a>
        </div>
      </div>
      <div class="card3d reveal" data-delay="950">
        <div class="catalog" id="catalog">
          <header><img data-i="mark" src="/landing-redesign/mark.webp" alt=""><div><b>Katalog Festival 2026</b><span>Artphoria — Echoes of the Mind</span></div></header>
          <dl>
            <div><dt>Fokus Utama</dt><dd>Psikologi, Seni &amp; Edukasi</dd></div>
            <div><dt>Jadwal &amp; Lokasi</dt><dd>Menunggu konfirmasi panitia</dd></div>
            <div><dt>Formulir Peserta</dt><dd><a class="ulink" href="/f" data-cursor>Masuk dengan kode 4 digit <span class="arrow">→</span></a></dd></div>
          </dl>
        </div>
      </div>
    </div>
  </div>
  <div class="scrollcue"><i></i>Gulir</div>
</section>

<!-- MARQUEE -->
<section class="marq" id="marq" aria-hidden="true">
  <div class="row" data-dir="-1"><span style="--c:#57438a">Psikologi</span><img src="/landing-redesign/teal.webp" alt=""><span style="--c:#d8517f">Seni</span><img src="/landing-redesign/pink.webp" alt=""><span style="--c:#3fa39b">Edukasi</span><img src="/landing-redesign/yellow.webp" alt=""><span style="--c:#ee8f2a">Emosi</span><img src="/landing-redesign/orange.webp" alt=""><span style="--c:#2a68b0">Gema</span><img src="/landing-redesign/blue.webp" alt=""><span style="--c:#57438a">Psikologi</span><img src="/landing-redesign/teal.webp" alt=""><span style="--c:#d8517f">Seni</span><img src="/landing-redesign/pink.webp" alt=""><span style="--c:#3fa39b">Edukasi</span><img src="/landing-redesign/yellow.webp" alt=""><span style="--c:#ee8f2a">Emosi</span><img src="/landing-redesign/orange.webp" alt=""><span style="--c:#2a68b0">Gema</span><img src="/landing-redesign/blue.webp" alt=""><span style="--c:#57438a">Psikologi</span><img src="/landing-redesign/teal.webp" alt=""><span style="--c:#d8517f">Seni</span><img src="/landing-redesign/pink.webp" alt=""><span style="--c:#3fa39b">Edukasi</span><img src="/landing-redesign/yellow.webp" alt=""><span style="--c:#ee8f2a">Emosi</span><img src="/landing-redesign/orange.webp" alt=""><span style="--c:#2a68b0">Gema</span><img src="/landing-redesign/blue.webp" alt=""><span style="--c:#57438a">Psikologi</span><img src="/landing-redesign/teal.webp" alt=""><span style="--c:#d8517f">Seni</span><img src="/landing-redesign/pink.webp" alt=""><span style="--c:#3fa39b">Edukasi</span><img src="/landing-redesign/yellow.webp" alt=""><span style="--c:#ee8f2a">Emosi</span><img src="/landing-redesign/orange.webp" alt=""><span style="--c:#2a68b0">Gema</span><img src="/landing-redesign/blue.webp" alt=""></div>
  <div class="row fill" data-dir="1"><span style="--c:#57438a">Edukasi</span><img src="/landing-redesign/yellow.webp" alt=""><span style="--c:#d8517f">Emosi</span><img src="/landing-redesign/orange.webp" alt=""><span style="--c:#3fa39b">Gema</span><img src="/landing-redesign/blue.webp" alt=""><span style="--c:#ee8f2a">Psikologi</span><img src="/landing-redesign/teal.webp" alt=""><span style="--c:#2a68b0">Seni</span><img src="/landing-redesign/pink.webp" alt=""><span style="--c:#57438a">Edukasi</span><img src="/landing-redesign/yellow.webp" alt=""><span style="--c:#d8517f">Emosi</span><img src="/landing-redesign/orange.webp" alt=""><span style="--c:#3fa39b">Gema</span><img src="/landing-redesign/blue.webp" alt=""><span style="--c:#ee8f2a">Psikologi</span><img src="/landing-redesign/teal.webp" alt=""><span style="--c:#2a68b0">Seni</span><img src="/landing-redesign/pink.webp" alt=""><span style="--c:#57438a">Edukasi</span><img src="/landing-redesign/yellow.webp" alt=""><span style="--c:#d8517f">Emosi</span><img src="/landing-redesign/orange.webp" alt=""><span style="--c:#3fa39b">Gema</span><img src="/landing-redesign/blue.webp" alt=""><span style="--c:#ee8f2a">Psikologi</span><img src="/landing-redesign/teal.webp" alt=""><span style="--c:#2a68b0">Seni</span><img src="/landing-redesign/pink.webp" alt=""><span style="--c:#57438a">Edukasi</span><img src="/landing-redesign/yellow.webp" alt=""><span style="--c:#d8517f">Emosi</span><img src="/landing-redesign/orange.webp" alt=""><span style="--c:#3fa39b">Gema</span><img src="/landing-redesign/blue.webp" alt=""><span style="--c:#ee8f2a">Psikologi</span><img src="/landing-redesign/teal.webp" alt=""><span style="--c:#2a68b0">Seni</span><img src="/landing-redesign/pink.webp" alt=""></div>
</section>

<!-- CURATORIAL -->
<section class="cur" id="tentang">
  <div class="wrap g">
    <div>
      <div class="eyebrow">Catatan Kuratorial</div>
      <h2 class="disp" style="margin-top:18px">Memahami<br>Manusia<br><em>melalui seni</em><br>dan psikologi</h2>
    </div>
    <div class="txt" id="txt">
      <p>Psikologi merupakan ilmu yang dekat dengan kehidupan sehari-hari: cara seseorang berpikir, merasakan emosi, mengambil keputusan, hingga menghadapi pengalaman hidup. Namun, pembahasannya sering disampaikan secara formal dan akademis.</p>
      <p>Di sisi lain, seni menjadi media yang mampu menyampaikan pengalaman manusia dengan cara yang lebih mudah diterima. Melalui kolaborasi antara KemapsiBaraya dan Kabaretungu Unisba (KBU), Artphoria menghadirkan ruang refleksi dan edukasi bersama.</p>
      <a class="more ulink" href="/tentang" data-cursor>Baca profil dan filosofi lengkap <span class="arrow">↗</span></a>
    </div>
  </div>
</section>

<!-- PROGRAM -->
<section class="prog" id="kegiatan">
  <div class="wrap">
    <div class="sec-h">
      <div><div class="eyebrow">Rangkaian Program</div><h2 class="disp">Sorotan<br>Kegiatan <span class="serif" style="text-transform:none;color:var(--magenta);font-size:.85em">utama</span></h2></div>
      <a class="ulink" href="/kegiatan" data-cursor style="font-weight:600">Lihat semua program <span class="arrow">↗</span></a>
    </div>
    <div class="chips" id="chips">
      <button class="chip on" data-f="all" data-cursor>Semua<sup>3</sup></button>
      <button class="chip" data-f="show" data-cursor>Pertunjukan<sup>1</sup></button>
      <button class="chip" data-f="comp" data-cursor>Kompetisi<sup>1</sup></button>
      <button class="chip" data-f="expo" data-cursor>Eksibisi<sup>1</sup></button>
    </div>
    <div class="cards" id="cards">
      <article class="pc big tilt" data-cat="show" style="--c:var(--purple)" data-cursor="Lihat">
        <div class="tag"><i></i>01 · Kolaborasi Utama<em>Teater Musikal</em></div>
        <h3>Musical<br>Drama</h3>
        <p>Pertunjukan kolaborasi KemapsiBaraya dan Kabaretungu Unisba (KBU) yang memadukan akting, musik, olah vokal, gerak tubuh, dan visual panggung untuk mengangkat perjalanan karakter serta konflik batin yang lekat dengan isu psikologis.</p>
        <img class="art" data-i="purple" src="/landing-redesign/purple.webp" alt="">
        <footer><span>KemapsiBaraya × Kabaretungu Unisba</span><b>Status: Menunggu konfirmasi jadwal</b></footer>
      </article>
      <article class="pc sm tilt" data-cat="comp" style="--c:var(--magenta)" data-cursor="Lihat">
        <div class="tag"><i></i>02 · Kompetisi Kreatif</div>
        <h3>Poster<br>Competition</h3>
        <p>Kompetisi desain poster edukatif bagi mahasiswa dan publik untuk menyampaikan gagasan mengenai isu psikologi melalui media visual yang komunikatif.</p>
        <img class="art" data-i="pink" src="/landing-redesign/pink.webp" alt="">
        <footer><span></span><b>Status: Menunggu pengumuman pendaftaran</b></footer>
      </article>
      <article class="pc sm tilt" data-cat="expo" style="--c:var(--orange)" data-cursor="Lihat">
        <div class="tag"><i></i>03 · Eksibisi Hari-H</div>
        <h3>Booth<br>Area</h3>
        <p>Ruang eksibisi pengunjung yang mencakup stan informasi psikologi, pameran karya mahasiswa, serta partisipasi tenant dan komunitas.</p>
        <img class="art" data-i="orange" src="/landing-redesign/orange.webp" alt="">
        <footer><span></span><b>Status: Dalam tahap pematangan konsep</b></footer>
      </article>
    </div>
  </div>
</section>

<!-- IDENTITY (pinned, scroll-scrubbed) -->
<section class="id" id="identitas">
  <div class="pin">
    <div class="wrap g">
      <div class="stage" data-cursor="Tarik">
        <div class="asm" id="asm-id" style="--lw:1377;--lh:739" role="img" aria-label="Logo Artphoria dengan percikan tujuh warna"><img class="purple" src="/landing-redesign/purple.webp" alt="" style="left:58.16993%;top:4.05954%;width:13.07190%"><img class="pink" src="/landing-redesign/pink.webp" alt="" style="left:67.17502%;top:8.52503%;width:25.85330%"><img class="green" src="/landing-redesign/green.webp" alt="" style="left:6.31808%;top:11.36671%;width:14.08860%"><img class="pinkS" src="/landing-redesign/pinkS.webp" alt="" style="left:3.84895%;top:34.37077%;width:4.50254%"><img class="greenS" src="/landing-redesign/greenS.webp" alt="" style="left:90.26870%;top:35.18268%;width:5.37400%"><img class="blue" src="/landing-redesign/blue.webp" alt="" style="left:86.27451%;top:40.86604%;width:11.54684%"><img class="blueS" src="/landing-redesign/blueS.webp" alt="" style="left:4.21206%;top:43.43708%;width:4.86565%"><img class="orange" src="/landing-redesign/orange.webp" alt="" style="left:2.17865%;top:54.53315%;width:9.87654%"><img class="pinkM" src="/landing-redesign/pinkM.webp" alt="" style="left:22.65795%;top:60.08119%;width:6.02760%"><img class="yellow" src="/landing-redesign/yellow.webp" alt="" style="left:12.63617%;top:63.73478%;width:17.13871%"><img class="teal" src="/landing-redesign/teal.webp" alt="" style="left:27.08787%;top:65.76455%;width:24.25563%"><img class="star" src="/landing-redesign/star.webp" alt="" style="left:74.21932%;top:29.76996%;width:5.37400%"><img class="word" src="/landing-redesign/word.webp" alt="" style="left:9.00508%;top:25.71042%;width:77.05156%"></div>
        <div class="cap">Simbol Gema &amp; Percikan Emosi</div>
      </div>
      <div>
        <div class="eyebrow">Identitas Visual</div>
        <h2 class="disp">Spektrum warna yang <em>merangkul</em> setiap perasaan</h2>
        <p>Tipografi Artphoria dirancang organik dengan percikan warna-warni yang merepresentasikan ragam emosi manusia—dari ketenangan, kegelisahan, hingga harapan. Sebagaimana psikologi memandang setiap perasaan memiliki makna, seluruh spektrum warna ini menyatu sebagai lambang keutuhan diri.</p>
        <div class="hint">Arahkan kursor ke warna ↓</div>
        <div class="sw" id="sw">
          <button style="--c:var(--purple)" data-b="word" data-cursor><i></i>Ungu Utama</button>
          <button style="--c:var(--magenta)" data-b="pink,pinkS,pinkM" data-cursor><i></i>Magenta</button>
          <button style="--c:var(--teal)" data-b="teal" data-cursor><i></i>Teal</button>
          <button style="--c:#e8bd12" data-b="yellow,star" data-cursor><i></i>Kuning Kilau</button>
          <button style="--c:var(--orange)" data-b="orange" data-cursor><i></i>Oranye</button>
          <button style="--c:var(--green)" data-b="green,greenS" data-cursor><i></i>Hijau</button>
          <button style="--c:var(--blue)" data-b="blue,blueS" data-cursor><i></i>Biru</button>
        </div>
        <a class="ulink" href="/galeri" data-cursor style="font-weight:600">Jelajahi galeri dan di balik layar <span class="arrow">↗</span></a>
      </div>
    </div>
  </div>
</section>

<!-- TIMELINE -->
<section class="tl" id="timeline">
  <div class="wrap">
    <div class="sec-h"><div><div class="eyebrow" style="color:var(--teal)">Peta Kegiatan</div><h2 class="disp">Alur Pelaksanaan<br><span class="serif" style="text-transform:none;color:var(--purple);font-size:.8em">Artphoria</span></h2></div><a class="ulink" href="/timeline" data-cursor style="font-weight:600">Lihat detail peta kegiatan <span class="arrow">↗</span></a></div>
    <div class="list" id="list">
      <svg class="line" id="tlsvg"><defs><linearGradient id="gl" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#57438a"/><stop offset=".3" stop-color="#3fa39b"/><stop offset=".6" stop-color="#d8517f"/><stop offset="1" stop-color="#4e9e6e"/></linearGradient></defs><path id="tlbase" fill="none" stroke="var(--line)" stroke-width="2"/><path id="tlpath" fill="none" stroke="url(#gl)" stroke-width="4" stroke-linecap="round"/></svg>
      <div class="step" style="--c:var(--purple)" data-cursor><div class="no"><small>TAHAP</small>01</div><h3>Persiapan &amp; Publikasi Identitas</h3><div><p>Pengenalan tema "Echoes of the Mind", sosialisasi kolaborasi KemapsiBaraya × KBU, dan pembukaan informasi awal.</p><span class="st">Menunggu konfirmasi jadwal</span></div></div>
      <div class="step" style="--c:var(--teal)" data-cursor><div class="no"><small>TAHAP</small>02</div><h3>Kompetisi &amp; Program Pendukung</h3><div><p>Penerimaan karya Poster Competition, siaran Podcast Artphoria, dan diseminasi materi psikoedukasi.</p><span class="st">Menunggu konfirmasi jadwal</span></div></div>
      <div class="step" style="--c:var(--magenta)" data-cursor><div class="no"><small>TAHAP</small>03</div><h3>Puncak Hari Pelaksanaan (Main Event)</h3><div><p>Pementasan Musical Drama, pameran karya Poster Competition, dan pembukaan Booth Area kreatif.</p><span class="st">Menunggu konfirmasi jadwal</span></div></div>
      <div class="step" style="--c:var(--green)" data-cursor><div class="no"><small>TAHAP</small>04</div><h3>Pasca-Acara &amp; Dokumentasi</h3><div><p>Publikasi dokumentasi panggung, pengumuman hasil kompetisi, dan perilisan arsip kegiatan festival.</p><span class="st">Menunggu konfirmasi jadwal</span></div></div>
    </div>
  </div>
</section>

<!-- PARTNERSHIP -->
<section class="part" id="kemitraan">
  <img class="bl" data-d="0.18" data-i="teal" src="/landing-redesign/teal.webp" style="width:min(24vw,340px);left:-4%;bottom:-8%;transform:rotate(-12deg)" alt="">
  <img class="bl" data-d="-0.12" data-i="pink" src="/landing-redesign/pink.webp" style="width:min(22vw,320px);right:-3%;top:-6%;transform:rotate(14deg)" alt="">
  <div class="g">
    <div>
      <div class="eyebrow" style="color:var(--yellow)">Kemitraan</div>
      <h2 class="disp" style="margin-top:16px">Membangun ruang bersama <em>melalui kemitraan</em></h2>
      <p>Artphoria membuka kesempatan kerja sama bagi instansi, perusahaan, media, dan komunitas yang ingin berpartisipasi dalam menggaungkan kesadaran kesehatan mental melalui pendekatan seni.</p>
      <a class="btn white" href="/partnership" data-cursor data-mag>Pelajari bentuk kemitraan <span class="arrow">↗</span></a>
      <div class="links"><a class="ulink" href="/partnership/sponsorship" data-cursor>Laman sponsorship ↗</a><a class="ulink" href="/partnership/media-partner" data-cursor>Laman media partner ↗</a><a class="ulink" href="#kontak" data-cursor>Atau hubungi panitia →</a></div>
    </div>
    <div class="spin">
      <svg viewBox="0 0 400 400" id="spinsvg"><defs><path id="circ" d="M200,200 m-150,0 a150,150 0 1,1 300,0 a150,150 0 1,1 -300,0"/></defs><text><textPath href="#circ" textLength="936" lengthAdjust="spacing">Artphoria · Echoes of the Mind · Kemitraan · Seni &amp; Psikologi · </textPath></text></svg>
      <div class="mag"><img data-i="mark" src="/landing-redesign/mark.webp" alt="" style="width:84%"></div>
    </div>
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
      <div><h4>Navigasi</h4><ul><li><a class="ulink" href="#top">Beranda</a></li><li><a class="ulink" href="#tentang">Tentang Artphoria</a></li><li><a class="ulink" href="#kegiatan">Kegiatan &amp; Main Event</a></li><li><a class="ulink" href="#timeline">Peta &amp; Timeline</a></li><li><a class="ulink" href="#kemitraan">Partnership</a><ul><li>↳ <a href="/partnership/sponsorship">Laman Sponsorship</a></li><li>↳ <a href="/partnership/media-partner">Laman Media Partner</a></li></ul></li><li><a class="ulink" href="/galeri">Galeri &amp; Dokumentasi</a></li><li><a class="ulink" href="/kontak">Kontak &amp; FAQ</a></li></ul></div>
      <div><h4>Kanal Informasi</h4><p class="desc" style="margin-bottom:14px">Ikuti publikasi resmi untuk pembaruan jadwal, pendaftaran kompetisi, dan pengumuman acara.</p><ul><li><a class="ulink" href="https://instagram.com" target="_blank" rel="noopener noreferrer" data-cursor>Instagram Resmi ↗</a></li><li><a class="ulink" href="https://tiktok.com" target="_blank" rel="noopener noreferrer" data-cursor>TikTok Resmi ↗</a></li></ul></div>
    </div>
    <div class="big" role="img" aria-label="Logo Artphoria dengan bintang dan percikan warna"><div class="footer-art"><img class="purple" src="/landing-redesign/purple.webp" alt="" style="left:63.80773%;top:-58.82353%;width:16.96513%"><img class="pink" src="/landing-redesign/pink.webp" alt="" style="left:75.49482%;top:-46.69118%;width:33.55325%"><img class="green" src="/landing-redesign/green.webp" alt="" style="left:-3.48728%;top:-38.97059%;width:18.28464%"><img class="pinkS" src="/landing-redesign/pinkS.webp" alt="" style="left:-6.69180%;top:23.52941%;width:5.84354%"><img class="greenS" src="/landing-redesign/greenS.webp" alt="" style="left:105.46654%;top:25.73529%;width:6.97455%"><img class="blue" src="/landing-redesign/blue.webp" alt="" style="left:100.28275%;top:41.17647%;width:14.98586%"><img class="blueS" src="/landing-redesign/blueS.webp" alt="" style="left:-6.22055%;top:48.16176%;width:6.31480%"><img class="orange" src="/landing-redesign/orange.webp" alt="" style="left:-8.85957%;top:78.30882%;width:12.81810%"><img class="pinkM" src="/landing-redesign/pinkM.webp" alt="" style="left:17.71913%;top:93.38235%;width:7.82281%"><img class="yellow" src="/landing-redesign/yellow.webp" alt="" style="left:4.71254%;top:103.30882%;width:22.24317%"><img class="teal" src="/landing-redesign/teal.webp" alt="" style="left:23.46843%;top:108.82353%;width:31.47974%"><img class="word" src="/landing-redesign/word.webp" alt="" style="left:0.00000%;top:0.00000%;width:100.00000%"><img class="star" src="/landing-redesign/star.webp" alt="" style="left:84.63713%;top:11.02941%;width:6.97455%"></div></div>
    <div class="base"><span>© 2026 Artphoria · Festival Psikologi &amp; Seni.</span><span>Tema: Echoes of the Mind</span></div>
  </div>
</footer>
<button class="totop" id="totop" aria-label="Kembali ke atas" data-cursor>↑</button>

`;
