import { psychodramaIllustration } from './psychodramaIllustration';

export const kegiatanMarkup = `
<div id="cur"><div class="r"></div><div class="d"></div></div>
<div class="progress" id="prog"></div>

<nav class="top" id="nav" aria-label="Navigasi utama">
  <a class="brand" href="/" data-cursor><img data-i="mark" src="/landing-redesign/mark.webp" alt=""><span>Artphoria<small>Echoes of the Mind</small></span></a>
  <button class="menu-toggle" id="menu-toggle" aria-label="Buka menu" aria-controls="links" aria-expanded="false"><span></span><span></span><span></span></button>
  <div class="links" id="links">
    <a href="/">Beranda</a><a href="/tentang">Tentang</a><a href="/kegiatan" class="on" aria-current="page">Kegiatan</a><a href="/timeline">Timeline</a><a href="/f">Form &amp; Ujian</a><a href="/partnership">Partnership</a><a href="/galeri">Galeri</a><a href="/kontak">Kontak &amp; FAQ</a>
  </div>
  <button class="tg" id="theme" aria-label="Ganti tema">
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><circle cx="12" cy="12" r="4.2" id="sun"/><path id="rays" d="M12 2v2.4M12 19.6V22M4.9 4.9l1.7 1.7M17.4 17.4l1.7 1.7M2 12h2.4M19.6 12H22M4.9 19.1l1.7-1.7M17.4 6.6l1.7-1.7"/></svg>
  </button>
  <a class="btn solid pill" href="/kontak" data-cursor data-mag>Hubungi Panitia</a>
</nav>

<div id="top">
<section class="hero kh" id="hero">
  <div class="aurora" id="aurora"><i></i><i></i><i></i><i></i><i></i></div>
  <div class="hb" data-d="0.5" style="left:72%;top:12%;width:min(15vw,240px)"><img style="--t:10s;--r0:-8deg;--r1:6deg" data-i="orange" alt="" src="/landing-redesign/orange.webp"></div>
  <div class="hb" data-d="0.8" style="left:62%;top:44%;width:min(8vw,120px)"><img style="--t:8s;--d:-2s" data-i="pink" alt="" src="/landing-redesign/pink.webp"></div>
  <div class="hb hide-m" data-d="-0.5" style="left:82%;top:60%;width:min(14vw,220px)"><img style="--t:9s;--d:-4s" data-i="teal" alt="" src="/landing-redesign/teal.webp"></div>
  <div class="hb hide-m" data-d="0.7" style="left:55%;top:10%;width:min(6vw,90px)"><img style="--t:7s" data-i="yellow" alt="" src="/landing-redesign/yellow.webp"></div>
  <div class="hb" data-d="-0.8" style="left:93%;top:26%;width:min(5vw,76px)"><img style="--t:9s;--d:-3s" data-i="blue" alt="" src="/landing-redesign/blue.webp"></div>
  <div class="hb" data-d="0.4" style="left:6%;top:82%;width:min(5vw,70px)"><img style="--t:6s;--d:-1s" data-i="purple" alt="" src="/landing-redesign/purple.webp"></div>
  <div class="wrap">
    <nav class="crumb reveal" data-delay="100" aria-label="Breadcrumb"><a class="ulink" href="/" data-cursor>Beranda</a><span>/</span><b>Kegiatan</b></nav>
    <div class="eyebrow" style="margin:26px 0 22px"><i></i>Program Acara</div>
    <h1 class="disp kh1" id="h1">
      <span class="row"><span class="ln"><span style="--i:0">Kegiatan utama</span></span></span>
      <span class="row"><span class="ln amp"><span style="--i:1">&amp;</span></span> <span class="ln"><span style="--i:2">program</span></span></span>
      <span class="row"><span class="ln"><span style="--i:3">pendukung</span></span></span>
    </h1>
    <p class="lead reveal" data-delay="800" style="max-width:56ch;font-size:19px;margin-top:30px">Rangkaian kegiatan Artphoria dirancang untuk mempertemukan edukasi psikologi dengan eksplorasi seni, memberikan ruang refleksi sekaligus pengalaman interaktif yang bermakna bagi pengunjung.</p>
    <div class="qlinks reveal" data-delay="1000">
      <a href="#c1" style="--c:var(--purple)" data-cursor><b>01</b>Musical Drama</a><a href="#c2" style="--c:var(--magenta)" data-cursor><b>02</b>Poster Competition</a><a href="#c3" style="--c:var(--orange)" data-cursor><b>03</b>Booth Area</a>
      <a href="#p1" style="--c:var(--teal)" data-cursor><b>04</b>Podcast Artphoria</a><a href="#p2" style="--c:var(--green)" data-cursor><b>05</b>Psikoedukasi</a><a href="#p3" style="--c:var(--blue)" data-cursor><b>06</b>Kelas Psikodrama</a>
    </div>
  </div>
  <div class="scrollcue"><i></i>Gulir</div>
</section>

<section class="part1" id="bagian1">
  <div class="wrap">
    <div class="bh"><span class="roman">I</span><div><div class="eyebrow">Bagian I</div><h2 class="disp">Kegiatan Utama<br><span class="serif" style="text-transform:none;color:var(--magenta);font-size:.82em">(Main Event)</span></h2><p class="sub">Program inti yang diselenggarakan pada puncak pelaksanaan festival Artphoria.</p></div></div>
    <div class="stack" id="stack">
      <article class="sc" id="c1" style="--c:var(--purple);--k:0" data-cursor>
        <div class="scl">
          <div class="tags"><span class="tg1">Kolaborasi Teater Musikal</span><span class="pill">Menunggu konfirmasi jadwal</span></div>
          <h3 class="disp">Musical<br>Drama</h3>
          <p>Pertunjukan kolaborasi antara KemapsiBaraya dan Kabaretungu Unisba (KBU). Pementasan ini memadukan akting, musik, olah vokal, gerak tubuh, penokohan, dan tata visual panggung untuk mengangkat perjalanan karakter serta konflik batin yang lekat dengan isu psikologi. Isu kesehatan mental tidak sekadar disampaikan lewat materi kata, tetapi dihadirkan nyata melalui empati pertunjukan.</p>
          <dl><div><dt>Penyelenggara</dt><dd>Kolaborasi KemapsiBaraya × Kabaretungu Unisba</dd></div><div><dt>Ketentuan Menonton</dt><dd>Menunggu pengumuman tiket &amp; registrasi</dd></div></dl>
        </div>
        <div class="scr"><div class="stage" id="stage">
          <div class="actors"><img data-i="purple" style="left:10%;bottom:14%;width:22%" alt="" src="/landing-redesign/purple.webp"><img data-i="pink" style="left:32%;bottom:30%;width:34%" alt="" src="/landing-redesign/pink.webp"><img data-i="yellow" style="left:60%;bottom:10%;width:20%" alt="" src="/landing-redesign/yellow.webp"><img data-i="teal" style="left:70%;bottom:34%;width:26%" alt="" src="/landing-redesign/teal.webp"></div>
          <i class="note" style="left:22%;animation-delay:0s">♪</i><i class="note" style="left:48%;animation-delay:-2s">♫</i><i class="note" style="left:74%;animation-delay:-4s">♪</i><i class="note" style="left:60%;animation-delay:-1s">♬</i>
          <div class="spot" id="spot"></div>
          <div class="curt l"></div><div class="curt r"></div>
          <div class="floor"></div>
        </div></div>
      </article>
      <article class="sc" id="c2" style="--c:var(--magenta);--k:1" data-cursor>
        <div class="scl">
          <div class="tags"><span class="tg1">Kompetisi Seni Visual</span><span class="pill">Menunggu pembukaan pendaftaran</span></div>
          <h3 class="disp">Poster<br>Competition</h3>
          <p>Ajang kompetisi bagi peserta untuk menyampaikan gagasan dan kepedulian terhadap isu psikologi melalui media visual. Peserta menggabungkan pesan edukasi yang mendalam dengan estetika desain poster yang komunikatif, terarah, dan mudah dipahami publik.</p>
          <dl><div><dt>Sasaran</dt><dd>Mahasiswa dan masyarakat umum</dd></div><div><dt>Petunjuk Teknis</dt><dd>Akan diumumkan melalui kanal resmi Artphoria</dd></div></dl>
        </div>
        <div class="scr"><div class="posters" id="posters">
          <div class="po" style="--bg:#f7d9e4;--r:-14deg;--x:-34%"><img data-i="pink" alt="" src="/landing-redesign/pink.webp"><u></u><u></u></div>
          <div class="po" style="--bg:#d9ecea;--r:-5deg;--x:-12%"><img data-i="teal" alt="" src="/landing-redesign/teal.webp"><u></u><u></u></div>
          <div class="po" style="--bg:#fbeec1;--r:5deg;--x:12%"><img data-i="yellow" alt="" src="/landing-redesign/yellow.webp"><u></u><u></u></div>
          <div class="po" style="--bg:#e2dcf2;--r:14deg;--x:34%"><img data-i="purple" alt="" src="/landing-redesign/purple.webp"><u></u><u></u></div>
        </div></div>
      </article>
      <article class="sc" id="c3" style="--c:var(--orange);--k:2" data-cursor>
        <div class="scl">
          <div class="tags"><span class="tg1">Eksibisi Hari-H</span><span class="pill">Dalam tahap pematangan konsep</span></div>
          <h3 class="disp">Booth<br>Area</h3>
          <p>Area yang direncanakan untuk menghadirkan stan informasi edukatif, pameran karya, serta partisipasi mitra tenant dan komunitas pada hari pelaksanaan festival.</p>
          <dl><div><dt>Fokus Area</dt><dd>Stan informasi psikologi, pameran karya, dan tenant komunitas</dd></div><div><dt>Status</dt><dd>Dalam tahap pematangan konsep &amp; penjaringan tenant</dd></div></dl>
        </div>
        <div class="scr"><div class="booths" id="booths">
          <svg class="path" viewBox="0 0 400 300" preserveAspectRatio="none"><path id="walk" d="M20,150 C80,40 140,40 200,150 S320,260 380,150" fill="none" stroke="rgba(29,21,48,.25)" stroke-width="2" stroke-dasharray="3 8" stroke-linecap="round"/></svg>
          <div class="bt" style="--c:var(--orange);left:6%;top:8%;width:38%;height:34%"><span>Stan Informasi<br>Psikologi</span></div>
          <div class="bt" style="--c:var(--magenta);left:56%;top:18%;width:38%;height:30%"><span>Pameran<br>Karya</span></div>
          <div class="bt" style="--c:var(--teal);left:20%;top:58%;width:56%;height:30%"><span>Tenant Komunitas</span></div>
          <i class="vis" data-v="0"></i><i class="vis" data-v="1"></i><i class="vis" data-v="2"></i><i class="vis" data-v="3"></i>
        </div></div>
      </article>
    </div>
  </div>
</section>

<section class="part2" id="bagian2">
  <div class="wrap">
    <div class="bh"><span class="roman">II</span><div><div class="eyebrow">Bagian II</div><h2 class="disp">Program Pendukung<br><span class="serif" style="text-transform:none;color:var(--teal);font-size:.8em">(Departemen &amp; BSO)</span></h2><p class="sub">Program kerja dari departemen dan Badan Semi Otonom (BSO) KemapsiBaraya di bawah payung Artphoria.</p></div></div>
    <div class="prows" id="prows">
      <article class="prow on" id="p1" role="button" tabindex="0" aria-expanded="true" aria-controls="p1-panel" style="--c:var(--teal)" data-cursor>
        <header><span class="pn">Program 01</span><h3 class="disp">Podcast Artphoria</h3><i class="chev">+</i></header>
        <div class="pb" id="p1-panel"><div class="pbi"><p>Kanal percakapan audio-visual yang mengulas topik psikologi, cerita pengalaman hidup, dan fenomena sehari-hari dengan pembawaan santai dan reflektif.</p><div class="eq" aria-hidden="true"><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i></div></div></div>
      </article>
      <article class="prow" id="p2" role="button" tabindex="0" aria-expanded="false" aria-controls="p2-panel" style="--c:var(--green)" data-cursor>
        <header><span class="pn">Program 02</span><h3 class="disp">Psikoedukasi</h3><i class="chev">+</i></header>
        <div class="pb" id="p2-panel"><div class="pbi"><p>Program diseminasi informasi psikologi praktis kepada masyarakat secara lugas, ilmiah, dan mudah diterapkan dalam pengelolaan kesehatan mental harian.</p>
          <svg class="net" viewBox="0 0 400 120" aria-hidden="true"><g stroke="currentColor" stroke-width="1.4" opacity=".4"><path d="M40 60L130 25L220 70L310 30L370 80M130 25L150 100L220 70M150 100L260 95L310 30M260 95L370 80"/></g><g fill="currentColor"><circle class="nd" cx="40" cy="60" r="7"/><circle class="nd" cx="130" cy="25" r="9" style="animation-delay:-.6s"/><circle class="nd" cx="220" cy="70" r="11" style="animation-delay:-1.2s"/><circle class="nd" cx="310" cy="30" r="8" style="animation-delay:-1.8s"/><circle class="nd" cx="370" cy="80" r="7" style="animation-delay:-2.4s"/><circle class="nd" cx="150" cy="100" r="7" style="animation-delay:-.9s"/><circle class="nd" cx="260" cy="95" r="8" style="animation-delay:-1.5s"/></g></svg></div></div>
      </article>
      <article class="prow" id="p3" role="button" tabindex="0" aria-expanded="false" aria-controls="p3-panel" style="--c:var(--blue)" data-cursor>
        <header><span class="pn">Program 03</span><h3 class="disp">Kelas Psikodrama</h3><i class="chev">+</i></header>
        <div class="pb" id="p3-panel"><div class="pbi"><p>Sesi edukatif khusus yang memadukan psikologi dan metode drama, difasilitasi oleh psikolog untuk membantu peserta mengeksplorasi emosi dan dinamika diri.</p>
          ${psychodramaIllustration}</div></div>
      </article>
    </div>
  </div>
</section>

<section class="endcta">
  <div class="wrap">
    <h2 class="disp">Lihat semuanya<br><span class="serif" style="text-transform:none;color:var(--magenta)">dalam satu peta</span></h2>
    <div class="cta2"><a class="btn out" href="/tentang" data-cursor data-mag><span class="arrow" style="transform:none">←</span> Kembali ke Tentang</a><a class="btn solid" href="/timeline" data-cursor data-mag>Lihat Peta Kegiatan &amp; Timeline <span class="arrow">↗</span></a></div>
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
