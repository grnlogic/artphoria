export const kontakMarkup = `
<div class="progress" id="prog"></div>
<nav class="top" id="nav" aria-label="Navigasi utama">
  <a class="brand" href="/"><img alt="" src="/landing-redesign/mark.webp"><span>Artphoria<small>Echoes of the Mind</small></span></a>
  <button class="menu-toggle" id="menu-toggle" aria-label="Buka menu" aria-controls="links" aria-expanded="false"><span></span><span></span><span></span></button>
  <div class="links" id="links">
    <a href="/">Beranda</a><a href="/tentang">Tentang</a><a href="/kegiatan">Kegiatan</a><a href="/timeline">Timeline</a><a href="/pendaftaran">Pendaftaran</a><a href="/f">Form &amp; Ujian</a><a href="/partnership">Partnership ▾</a><a href="/galeri">Galeri</a><a href="/rekap-2025">Acara Sebelumnya</a><a href="/kontak" class="on" aria-current="page">Kontak &amp; FAQ</a>
  </div>
  <button class="tg" id="theme" aria-label="Ganti tema">
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><circle cx="12" cy="12" r="4.2" id="sun"/><path id="rays" d="M12 2v2.4M12 19.6V22M4.9 4.9l1.7 1.7M17.4 17.4l1.7 1.7M2 12h2.4M19.6 12H22M4.9 19.1l1.7-1.7M17.4 6.6l1.7-1.7"/></svg>
  </button>
  <a class="btn solid pill" href="#form" data-mag>Hubungi Panitia</a>
</nav>

<div id="top">
<section class="hero kc" id="hero">
  <div class="wrap">
    <div class="kc-copy">
      <nav class="crumb reveal" data-delay="60" aria-label="Breadcrumb"><a class="ulink" href="/">Beranda</a><span aria-hidden="true">/</span><b>Kontak &amp; FAQ</b></nav>
      <div class="eyebrow reveal" data-delay="120"><i></i>Bantuan &amp; Narahubung</div>
      <h1 class="disp kh1" id="h1">
        <span class="row"><span class="ln"><span style="--i:0">Kontak panitia</span></span></span>
        <span class="row"><span class="ln amp"><span style="--i:1">&amp;</span></span> <span class="ln"><span style="--i:2">ruang tanya</span></span></span>
      </h1>
      <p class="lead reveal" data-delay="260">Jawaban ringkas seputar jadwal, kegiatan, dan kemitraan Artphoria—atau hubungi tim panitia langsung melalui kanal resmi.</p>
      <div class="qlinks reveal" data-delay="360">
        <a href="#faq" style="--c:var(--purple)"><b>01</b><span>Pertanyaan Umum</span></a>
        <a href="#narahubung" style="--c:var(--magenta)"><b>02</b><span>Narahubung &amp; Venue</span></a>
        <a href="#form" style="--c:var(--teal)"><b>03</b><span>Tulis Pertanyaan</span></a>
      </div>
    </div>
  </div>
</section>

<section class="faq-s" id="faq">
  <div class="wrap g2">
    <div class="lab">
      <span class="no">01</span>
      <div class="eyebrow"><i></i>FAQ</div>
      <h2 class="disp">Pertanyaan<br>Umum</h2>
      <p class="sub">Ringkasan informasi konsep, kegiatan, jadwal, dan alur partisipasi festival.</p>
      <div class="ftabs" id="ftabs" role="tablist" aria-label="Filter kategori FAQ">
        <button type="button" class="ftab on" role="tab" aria-selected="true" data-cat="all">Semua <span class="fcount">6</span></button>
        <button type="button" class="ftab" role="tab" aria-selected="false" data-cat="acara">Acara &amp; Tema <span class="fcount">2</span></button>
        <button type="button" class="ftab" role="tab" aria-selected="false" data-cat="akses">Jadwal &amp; Akses <span class="fcount">2</span></button>
        <button type="button" class="ftab" role="tab" aria-selected="false" data-cat="mitra">Lomba &amp; Mitra <span class="fcount">2</span></button>
      </div>
    </div>

    <div class="faq-list" id="faq-list" role="region" aria-live="polite">
      <article class="fq on" data-cat="acara" style="--c:var(--purple)">
        <h3>
          <button type="button" class="fq-btn" aria-expanded="true" aria-controls="fq-a-1" id="fq-q-1">
            <span class="fq-num">01</span>
            <span class="fq-title">Apa itu festival Artphoria?</span>
            <span class="fq-ico" aria-hidden="true"></span>
          </button>
        </h3>
        <div class="fq-panel" id="fq-a-1" role="region" aria-labelledby="fq-q-1">
          <div class="fq-inner">
            <p>Artphoria adalah festival psikologi yang memadukan edukasi, seni pertunjukan, pameran, dan ruang interaksi. Kolaborasi antara KemapsiBaraya (Fakultas Psikologi Unisba) dan Kabaretungu Unisba (KBU) ini menghadirkan psikologi secara lebih kreatif dan dekat dengan kehidupan sehari-hari.</p>
          </div>
        </div>
      </article>

      <article class="fq" data-cat="acara" style="--c:var(--magenta)">
        <h3>
          <button type="button" class="fq-btn" aria-expanded="false" aria-controls="fq-a-2" id="fq-q-2">
            <span class="fq-num">02</span>
            <span class="fq-title">Apa makna tema “Echoes of the Mind”?</span>
            <span class="fq-ico" aria-hidden="true"></span>
          </button>
        </h3>
        <div class="fq-panel" id="fq-a-2" role="region" aria-labelledby="fq-q-2">
          <div class="fq-inner">
            <p>Tema ini menggambarkan jejak pengalaman hidup yang meninggalkan gema di pikiran dan perasaan—mulai dari kenangan masa lalu, overthinking, emosi yang belum tersampaikan, hingga harapan yang masih terus diperjuangkan.</p>
          </div>
        </div>
      </article>

      <article class="fq" data-cat="akses" style="--c:var(--teal)">
        <h3>
          <button type="button" class="fq-btn" aria-expanded="false" aria-controls="fq-a-3" id="fq-q-3">
            <span class="fq-num">03</span>
            <span class="fq-title">Kapan dan di mana Artphoria diselenggarakan?</span>
            <span class="fq-ico" aria-hidden="true"></span>
          </button>
        </h3>
        <div class="fq-panel" id="fq-a-3" role="region" aria-labelledby="fq-q-3">
          <div class="fq-inner">
            <p>Tanggal pelaksanaan dan lokasi venue sedang dalam tahap finalisasi perizinan panitia. Pembaruan resmi akan diumumkan serentak melalui website ini serta akun Instagram dan TikTok Artphoria.</p>
          </div>
        </div>
      </article>

      <article class="fq" data-cat="akses" style="--c:var(--orange)">
        <h3>
          <button type="button" class="fq-btn" aria-expanded="false" aria-controls="fq-a-4" id="fq-q-4">
            <span class="fq-num">04</span>
            <span class="fq-title">Apakah rangkaian kegiatan terbuka untuk umum?</span>
            <span class="fq-ico" aria-hidden="true"></span>
          </button>
        </h3>
        <div class="fq-panel" id="fq-a-4" role="region" aria-labelledby="fq-q-4">
          <div class="fq-inner">
            <p>Ya. Sebagian besar kegiatan seperti area booth pameran dan pementasan Musical Drama terbuka bagi mahasiswa maupun masyarakat umum sesuai ketentuan pendaftaran yang akan diumumkan.</p>
          </div>
        </div>
      </article>

      <article class="fq" data-cat="mitra" style="--c:var(--green)">
        <h3>
          <button type="button" class="fq-btn" aria-expanded="false" aria-controls="fq-a-5" id="fq-q-5">
            <span class="fq-num">05</span>
            <span class="fq-title">Bagaimana alur pendaftaran Poster Competition?</span>
            <span class="fq-ico" aria-hidden="true"></span>
          </button>
        </h3>
        <div class="fq-panel" id="fq-a-5" role="region" aria-labelledby="fq-q-5">
          <div class="fq-inner">
            <p>Petunjuk teknis lomba, tema khusus, batas pengiriman karya, dan tautan pendaftaran akan dibuka serentak pada periode registrasi resmi melalui pengumuman terpadu panitia.</p>
          </div>
        </div>
      </article>

      <article class="fq" data-cat="mitra" style="--c:var(--blue)">
        <h3>
          <button type="button" class="fq-btn" aria-expanded="false" aria-controls="fq-a-6" id="fq-q-6">
            <span class="fq-num">06</span>
            <span class="fq-title">Bagaimana prosedur pengajuan sponsorship atau media partner?</span>
            <span class="fq-ico" aria-hidden="true"></span>
          </button>
        </h3>
        <div class="fq-panel" id="fq-a-6" role="region" aria-labelledby="fq-q-6">
          <div class="fq-inner">
            <p>Calon mitra dapat meninjau skema kerja sama pada laman <a class="ulink" href="/partnership/sponsorship">Sponsorship</a> atau <a class="ulink" href="/partnership/media-partner">Media Partner</a>, lalu menghubungi narahubung kemitraan melalui kanal resmi di bawah.</p>
          </div>
        </div>
      </article>
    </div>
  </div>
</section>

<section class="nh" id="narahubung">
  <div class="wrap">
    <div class="sec-h">
      <div>
        <span class="no">02</span>
        <div class="eyebrow"><i></i>Narahubung &amp; Venue</div>
        <h2 class="disp">Kanal Resmi<br>&amp; Info Lokasi</h2>
      </div>
      <p class="sub">Gunakan kanal resmi panitia untuk pertanyaan umum, kerja sama, dan pembaruan jadwal maupun denah lokasi.</p>
    </div>

    <div class="ig">
      <article class="ic reveal" style="--c:var(--purple)">
        <div class="ic-head">
          <span class="ic-dot" aria-hidden="true"></span>
          <small>Narahubung Panitia</small>
        </div>
        <h3>Kanal Komunikasi Resmi</h3>
        <p>Untuk pertanyaan program, konfirmasi kemitraan, dan informasi terbaru seputar kegiatan.</p>

        <dl class="ic-dl">
          <div>
            <dt>Penyelenggara</dt>
            <dd>KemapsiBaraya (Fakultas Psikologi Unisba) × Kabaretungu Unisba</dd>
          </div>
          <div>
            <dt>Korespondensi Kemitraan</dt>
            <dd>Melalui narahubung resmi panitia yang disepakati</dd>
          </div>
        </dl>

        <div class="soc-list">
          <div class="soc-row">
            <a class="soc-link" href="https://www.instagram.com/artphoria_vol.01/" target="_blank" rel="noopener noreferrer">
              <span class="soc-name">Instagram Resmi <span class="soc-arr" aria-hidden="true">↗</span></span>
              <span class="soc-handle">@artphoria_vol.01</span>
            </a>
            <button type="button" class="copy-btn" data-copy="@artphoria_vol.01" aria-label="Salin akun Instagram @artphoria_vol.01">Salin</button>
          </div>
          <div class="soc-row">
            <a class="soc-link" href="https://www.tiktok.com/@artphoria_vol01?_r=1&amp;_t=ZS-9C0UgX4E23F" target="_blank" rel="noopener noreferrer">
              <span class="soc-name">TikTok Resmi <span class="soc-arr" aria-hidden="true">↗</span></span>
              <span class="soc-handle">@artphoria_vol01</span>
            </a>
            <button type="button" class="copy-btn" data-copy="@artphoria_vol01" aria-label="Salin akun TikTok @artphoria_vol01">Salin</button>
          </div>
        </div>
      </article>

      <article class="ic reveal" data-delay="100" style="--c:var(--green)">
        <div class="ic-head">
          <span class="ic-dot" aria-hidden="true"></span>
          <small>Venue Acara</small>
        </div>
        <h3>Lokasi Pelaksanaan</h3>
        <p>Tempat pementasan Musical Drama, area pameran karya, dan stan komunitas pada hari pelaksanaan.</p>

        <ul class="venue-list">
          <li>
            <span>Alamat &amp; Titik Peta Venue</span>
            <span class="v-tag">Segera diumumkan</span>
          </li>
          <li>
            <span>Rute Transportasi &amp; Area Parkir</span>
            <span class="v-tag">Menunggu finalisasi</span>
          </li>
          <li>
            <span>Sketsa Pembagian Zona Area</span>
            <a class="ulink" href="/timeline#tata">Lihat peta ↗</a>
          </li>
        </ul>

        <div class="notice">
          <b>Status perizinan venue:</b> Panitia sedang merampungkan konfirmasi lokasi. Petunjuk rute lengkap akan ditayangkan di sini begitu lokasi ditetapkan.
        </div>
      </article>
    </div>
  </div>
</section>

<section class="frm" id="form">
  <div class="wrap g2">
    <div class="lab">
      <span class="no">03</span>
      <div class="eyebrow"><i></i>Formulir Pesan</div>
      <h2 class="disp">Tulis<br>Pertanyaan</h2>
      <p class="sub">Sampaikan pertanyaan jika topik Anda belum terjawab di bagian FAQ. Pesan Anda diteruskan langsung ke panel panitia Artphoria.</p>
      <div class="notice notice-soft">
        <b>Tanggapan panitia:</b> Pastikan alamat email aktif agar tim panitia dapat mengirimkan jawaban ke kotak masuk Anda.
      </div>
    </div>

    <form class="fc" id="fc" novalidate>
      <div class="hp-field" aria-hidden="true">
        <label for="contact-hp">Jangan isi kolom ini</label>
        <input id="contact-hp" name="_contact_hp" type="text" tabindex="-1" autocomplete="off">
      </div>

      <div class="f-row">
        <div class="field">
          <label for="f1">Nama Lengkap</label>
          <input id="f1" name="nama" type="text" maxlength="120" autocomplete="name" placeholder="Contoh: Raka Pratama" aria-describedby="f1-err">
          <span class="ferr" id="f1-err" role="alert"></span>
        </div>
        <div class="field">
          <label for="f2">Alamat Email</label>
          <input id="f2" name="email" type="email" maxlength="160" autocomplete="email" placeholder="nama@email.com" aria-describedby="f2-err">
          <span class="ferr" id="f2-err" role="alert"></span>
        </div>
      </div>

      <fieldset class="rc">
        <legend>Kategori Pertanyaan</legend>
        <div class="rc-grid">
          <label><input type="radio" name="cat" value="general" checked><span>Informasi Umum</span></label>
          <label><input type="radio" name="cat" value="competition"><span>Poster Competition</span></label>
          <label><input type="radio" name="cat" value="musical"><span>Musical Drama</span></label>
          <label><input type="radio" name="cat" value="partnership"><span>Sponsorship &amp; Mitra</span></label>
          <label><input type="radio" name="cat" value="other"><span>Lainnya</span></label>
        </div>
      </fieldset>

      <div class="field">
        <div class="field-top">
          <label for="f3">Isi Pertanyaan</label>
          <span class="char-count" id="char-count">0 / 3000</span>
        </div>
        <textarea id="f3" name="pesan" rows="5" maxlength="3000" placeholder="Tuliskan pertanyaan atau kebutuhan informasi Anda secara singkat..." aria-describedby="f3-err"></textarea>
        <span class="ferr" id="f3-err" role="alert"></span>
      </div>

      <div class="f-actions">
        <button type="submit" class="btn solid sub" id="fsub" data-mag>Kirimkan Pertanyaan <span class="arrow">↗</span></button>
        <a class="btn out" href="https://www.instagram.com/artphoria_vol.01/" target="_blank" rel="noopener noreferrer">DM Instagram Resmi ↗</a>
      </div>

      <div class="toast" id="toast" role="status" aria-live="polite"></div>
    </form>
  </div>
</section>

<section class="endcta">
  <div class="wrap">
    <p class="eyebrow end-eyebrow"><i></i>Artphoria · Echoes of the Mind</p>
    <h2 class="disp end-title" id="end-title">
      <span class="end-solid">Sampai</span>
      <span class="end-stroke serif">bertemu</span>
    </h2>
    <div class="cta2">
      <a class="btn out" href="/galeri" data-mag><span class="arrow" style="transform:none">←</span> Kembali ke Galeri</a>
      <a class="btn solid" href="/" data-mag>Kembali ke Beranda <span class="arrow">↗</span></a>
    </div>
  </div>
</section>
</div>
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
      <div><h4>Navigasi</h4><ul><li><a class="ulink" href="/">Beranda</a></li><li><a class="ulink" href="/tentang">Tentang Artphoria</a></li><li><a class="ulink" href="/kegiatan">Kegiatan &amp; Main Event</a></li><li><a class="ulink" href="/timeline">Peta &amp; Timeline</a></li><li><a class="ulink" href="/partnership">Partnership</a><ul><li>↳ <a href="/partnership/sponsorship">Laman Sponsorship</a></li><li>↳ <a href="/partnership/media-partner">Laman Media Partner</a></li></ul></li><li><a class="ulink" href="/galeri">Galeri &amp; Dokumentasi</a></li><li><a class="ulink" href="/kontak">Kontak &amp; FAQ</a></li></ul></div>
      <div><h4>Kanal Informasi</h4><p class="desc" style="margin-bottom:14px">Ikuti publikasi resmi untuk pembaruan jadwal, pendaftaran kompetisi, dan pengumuman acara.</p><ul><li><a class="ulink" href="https://www.instagram.com/artphoria_vol.01/" target="_blank" rel="noopener noreferrer">Instagram Resmi ↗</a></li><li><a class="ulink" href="https://www.tiktok.com/@artphoria_vol01?_r=1&amp;_t=ZS-9C0UgX4E23F" target="_blank" rel="noopener noreferrer">TikTok Resmi ↗</a></li></ul></div>
    </div>
    <div class="base"><span>© 2026 Artphoria · Festival Psikologi &amp; Seni.</span><span>Tema: Echoes of the Mind</span></div>
  </div>
</footer>
<button class="totop" id="totop" aria-label="Kembali ke atas">↑</button>
`;
