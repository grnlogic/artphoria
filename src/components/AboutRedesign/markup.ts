export const aboutMarkup = `
<div id="cur"><div class="r"></div><div class="d"></div></div>
<div class="progress" id="prog"></div>

<nav class="top" id="nav" aria-label="Navigasi utama">
  <a class="brand" href="/" data-cursor><img data-i="mark" src="/landing-redesign/mark.webp" alt=""><span>Artphoria<small>Echoes of the Mind</small></span></a>
  <button class="menu-toggle" id="menu-toggle" aria-label="Buka menu" aria-controls="links" aria-expanded="false"><span></span><span></span><span></span></button>
  <div class="links" id="links">
    <a href="/">Beranda</a><a href="/tentang" class="on" aria-current="page">Tentang</a><a href="/kegiatan">Kegiatan</a><a href="/timeline">Timeline</a><a href="/f">Form &amp; Ujian</a><a href="/partnership">Partnership</a><a href="/galeri">Galeri</a><a href="/kontak">Kontak &amp; FAQ</a>
  </div>
  <button class="tg" id="theme" aria-label="Ganti tema">
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><circle cx="12" cy="12" r="4.2" id="sun"/><path id="rays" d="M12 2v2.4M12 19.6V22M4.9 4.9l1.7 1.7M17.4 17.4l1.7 1.7M2 12h2.4M19.6 12H22M4.9 19.1l1.7-1.7M17.4 6.6l1.7-1.7"/></svg>
  </button>
  <a class="btn solid pill" href="/kontak" data-cursor data-mag>Hubungi Panitia</a>
</nav>

<div id="top">
<!-- HERO -->
<section class="hero ah" id="hero">
  <div class="aurora" id="aurora"><i></i><i></i><i></i><i></i><i></i></div>
  <div class="hb" data-d="0.5" style="left:70%;top:14%;width:min(17vw,270px)"><img style="--t:10s;--r0:-8deg;--r1:6deg" data-i="pink" alt="" src="/landing-redesign/pink.webp"></div>
  <div class="hb" data-d="0.8" style="left:60%;top:6%;width:min(7vw,110px)"><img style="--t:8s;--d:-2s" data-i="purple" alt="" src="/landing-redesign/purple.webp"></div>
  <div class="hb hide-m" data-d="-0.5" style="left:76%;top:62%;width:min(13vw,200px)"><img style="--t:9s;--d:-4s" data-i="teal" alt="" src="/landing-redesign/teal.webp"></div>
  <div class="hb hide-m" data-d="0.7" style="left:52%;top:70%;width:min(6vw,90px)"><img style="--t:7s" data-i="yellow" alt="" src="/landing-redesign/yellow.webp"></div>
  <div class="hb" data-d="-0.8" style="left:92%;top:36%;width:min(5.5vw,84px)"><img style="--t:9s;--d:-3s" data-i="blue" alt="" src="/landing-redesign/blue.webp"></div>
  <div class="hb" data-d="0.4" style="left:4%;top:76%;width:min(4vw,60px)"><img style="--t:6s;--d:-1s" data-i="orange" alt="" src="/landing-redesign/orange.webp"></div>
  <div class="wrap">
    <nav class="crumb reveal" data-delay="100" aria-label="Breadcrumb"><a class="ulink" href="/" data-cursor>Beranda</a><span>/</span><b>Tentang</b></nav>
    <div class="eyebrow" style="margin:26px 0 22px"><i></i>Tentang Artphoria</div>
    <h1 class="disp ah1" id="h1">
      <span class="row"><span class="ln"><span style="--i:0">Ruang memahami</span></span></span>
      <span class="row"><span class="ln"><span style="--i:1">manusia</span></span> <span class="ln mel"><span style="--i:2">melalui</span></span></span>
      <span class="row"><span class="ln"><span style="--i:3">psikologi</span></span> <span class="ln"><span style="--i:4">&amp; seni</span></span></span>
    </h1>
    <p class="quote reveal" data-delay="800">“Every Mind Has a Story. Every Echo Deserves to Be Heard.”</p>
  </div>
  <div class="scrollcue"><i></i>Gulir</div>
</section>

<!-- 1 PENGERTIAN -->
<section class="sx" id="pengertian">
  <div class="wrap g2">
    <div class="lab"><span class="no">01</span><div class="eyebrow">Pengertian</div><h2 class="disp">Pengertian<br>Artphoria</h2></div>
    <div>
      <div class="scrub body">
        <p>Artphoria merupakan festival psikologi yang menggabungkan psikologi, seni, edukasi, hiburan, dan interaksi dalam satu rangkaian kegiatan terpadu. Acara ini dikembangkan melalui kolaborasi antara KemapsiBaraya (Keluarga Mahasiswa Psikologi Unisba) dan Kabaretungu Unisba (KBU).</p>
      </div>
      <div class="collab" id="collab" data-cursor="Kolaborasi">
        <div class="ci a"><span>KemapsiBaraya</span><small>Keluarga Mahasiswa Psikologi Unisba</small></div>
        <div class="ci b"><span>Kabaretungu</span><small>Unisba (KBU)</small></div>
        <div class="core"><img data-i="mark" alt="Artphoria" src="/landing-redesign/mark.webp"></div>
        <img class="orb" data-orb="0" data-i="yellow" alt="" src="/landing-redesign/yellow.webp"><img class="orb" data-orb="1" data-i="teal" alt="" src="/landing-redesign/teal.webp"><img class="orb" data-orb="2" data-i="orange" alt="" src="/landing-redesign/orange.webp">
      </div>
      <div class="scrub body" style="margin-top:34px">
        <p>Artphoria tidak hanya berfokus pada penyampaian materi psikologi teoretis. Berbagai bentuk kegiatan dirancang agar psikologi dapat disampaikan melalui cerita, pertunjukan panggung, karya visual, area booth, maupun program psikoedukasi.</p>
      </div>
    </div>
  </div>
</section>

<!-- 2 LATAR BELAKANG (pinned, two worlds meet) -->
<section class="lat" id="latar">
  <div class="pin">
    <div class="wrap">
      <div class="lat-h"><span class="no">02</span><div class="eyebrow">Latar Belakang</div><h2 class="disp">Latar<br>Belakang</h2></div>
      <div class="worlds" id="worlds">
        <article class="world l" style="--c:var(--purple)"><i class="wt">Psikologi</i><p>Psikologi merupakan ilmu yang sangat lekat dengan kehidupan manusia sehari-hari. Mulai dari cara seseorang berpikir, merasakan emosi, mengambil keputusan, menjalin hubungan dengan sesama, hingga berproses saat menghadapi peristiwa hidup. Namun, pembahasan psikologi kerap kali disajikan dalam format yang sangat akademis dan formal, sehingga belum tentu terasa dekat bagi publik.</p></article>
        <article class="world r" style="--c:var(--magenta)"><i class="wt">Seni</i><p>Di sisi lain, seni memiliki kekuatan sebagai media penyampaian pengalaman manusia yang luwes dan mudah diterima. Lewat alur cerita, lantunan musik, akting panggung, dan eksplorasi visual, seseorang diajak melihat suatu persoalan batin dari sudut pandang yang lebih kaya dan berempati.</p></article>
        <div class="merge" id="merge"><img data-i="purple" alt="" src="/landing-redesign/purple.webp"><img data-i="pink" alt="" src="/landing-redesign/pink.webp"></div>
      </div>
      <p class="statement" id="statement">Artphoria hadir untuk mempertemukan kedua dunia ini dalam <em>harmoni edukatif.</em></p>
    </div>
  </div>
</section>

<!-- TEMA RESMI -->
<section class="tema" id="tema">
  <div class="rip"><i></i><i></i><i></i><i></i></div>
  <div class="wrap">
    <div class="eyebrow" style="color:var(--yellow);justify-content:center">Tema Resmi</div>
    <div class="echo" id="echo" data-cursor="Gema">
      <span class="e" aria-hidden="true">Echoes<br>of the Mind</span><span class="e" aria-hidden="true">Echoes<br>of the Mind</span><span class="e" aria-hidden="true">Echoes<br>of the Mind</span><span class="e" aria-hidden="true">Echoes<br>of the Mind</span><span class="e" aria-hidden="true">Echoes<br>of the Mind</span><span class="e" aria-hidden="true">Echoes<br>of the Mind</span>
      <h2 class="e0">“Echoes<br>of the Mind”</h2>
    </div>
    <div class="cols3">
      <p class="reveal">Tema ini menggambarkan jejak pengalaman hidup yang pernah dialami seseorang dan meninggalkan “gema” di dalam pikiran maupun perasaannya.</p>
      <p class="reveal" style="transition-delay:.12s">Gema tersebut hadir dalam beragam wujud: kenangan masa lalu, pengalaman yang membekas, emosi yang belum sempat tersampaikan, pergulatan overthinking, proses berdamai dengan diri sendiri maupun orang lain, serta harapan yang terus diperjuangkan.</p>
      <p class="reveal" style="transition-delay:.24s">Melalui tema ini, Artphoria menegaskan bahwa setiap pikiran dan perasaan memiliki ruang yang layak untuk didengarkan, dipahami, dan direfleksikan bersama.</p>
    </div>
  </div>
</section>

<!-- 3 VISI -->
<section class="visi" id="visi">
  <img class="vb" id="vb" data-i="yellow" alt="" src="/landing-redesign/yellow.webp">
  <div class="wrap">
    <div class="lab row"><span class="no">03</span><div class="eyebrow">Visi</div></div>
    <blockquote class="scrub vq">“Menjadi festival kreatif berkelanjutan yang mengintegrasikan psikologi, seni, dan berbagai pendekatan inovatif untuk meningkatkan kesadaran serta kepedulian terhadap kesehatan mental.”</blockquote>
  </div>
</section>

<!-- 4 MISI (horizontal pinned) -->
<section class="misi" id="misi">
  <div class="pin">
    <div class="mh wrap"><div><span class="no">04</span><div class="eyebrow">Misi</div><h2 class="disp">Misi<br>Artphoria</h2></div><div class="mp"><i id="mpf"></i></div></div>
    <div class="track" id="track">
      <article class="mc" style="--c:var(--purple)" data-cursor><span class="n">01</span><small>Misi 01</small><h3>Edukasi yang Inklusif</h3><p>Menghadirkan edukasi kesehatan mental melalui seni, media kreatif, dan berbagai kegiatan edukatif yang inklusif serta mudah diakses.</p><img data-i="purple" alt="" src="/landing-redesign/purple.webp"></article>
      <article class="mc" style="--c:var(--magenta)" data-cursor><span class="n">02</span><small>Misi 02</small><h3>Ruang Ekspresi &amp; Empati</h3><p>Menciptakan ruang ekspresi, apresiasi, dan refleksi untuk menumbuhkan pemahaman serta empati terhadap pengalaman psikologis manusia.</p><img data-i="pink" alt="" src="/landing-redesign/pink.webp"></article>
      <article class="mc" style="--c:var(--teal)" data-cursor><span class="n">03</span><small>Misi 03</small><h3>Kolaborasi Lintas Bidang</h3><p>Membangun kolaborasi lintas bidang, komunitas, dan institusi untuk memperluas jangkauan kampanye kesehatan mental di masyarakat.</p><img data-i="teal" alt="" src="/landing-redesign/teal.webp"></article>
      <article class="mc" style="--c:var(--orange)" data-cursor><span class="n">04</span><small>Misi 04</small><h3>Tumbuh Berkelanjutan</h3><p>Mengembangkan Artphoria sebagai festival yang adaptif dan inovatif melalui pengembangan program, kemitraan, serta regenerasi yang berkelanjutan.</p><img data-i="orange" alt="" src="/landing-redesign/orange.webp"></article>
    </div>
  </div>
</section>

<!-- 5 PILAR -->
<section class="pilar" id="pilar">
  <div class="wrap">
    <div class="sec-h"><div><span class="no">05</span><div class="eyebrow">Konsep</div><h2 class="disp">Empat Pilar<br>Konsep <span class="serif" style="text-transform:none;color:var(--magenta);font-size:.85em">Artphoria</span></h2></div><span class="hint" style="margin:0">Pilih pilar untuk membaca</span></div>
    <div class="pils" id="pils">
      <button type="button" class="pil on" style="--c:var(--purple)" data-cursor><span class="pn">01</span><h3>Edukasi</h3><div class="pd"><p>Pengetahuan psikologi dengan bahasa sederhana dan relevan.</p></div><img data-i="purple" alt="" src="/landing-redesign/purple.webp"></button>
      <button type="button" class="pil" style="--c:var(--magenta)" data-cursor><span class="pn">02</span><h3>Seni</h3><div class="pd"><p>Media ekspresi lewat teater musikal, musik, dan karya visual.</p></div><img data-i="pink" alt="" src="/landing-redesign/pink.webp"></button>
      <button type="button" class="pil" style="--c:var(--orange)" data-cursor><span class="pn">03</span><h3>Hiburan</h3><div class="pd"><p>Pengalaman festival yang berkesan dan menyenangkan.</p></div><img data-i="orange" alt="" src="/landing-redesign/orange.webp"></button>
      <button type="button" class="pil" style="--c:var(--teal)" data-cursor><span class="pn">04</span><h3>Interaksi</h3><div class="pd"><p>Aktivitas langsung yang melibatkan audiens dalam refleksi.</p></div><img data-i="teal" alt="" src="/landing-redesign/teal.webp"></button>
    </div>
  </div>
</section>

<!-- CTA -->
<section class="endcta">
  <div class="wrap">
    <h2 class="disp">Setiap gema<br>layak <span class="serif" style="text-transform:none;color:var(--magenta)">didengar</span></h2>
    <div class="cta2"><a class="btn out" href="/" data-cursor data-mag><span class="arrow" style="transform:none">←</span> Kembali ke Beranda</a><a class="btn solid" href="/kegiatan" data-cursor data-mag>Lihat Rangkaian Kegiatan <span class="arrow">↗</span></a></div>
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
