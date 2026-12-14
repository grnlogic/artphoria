export const sponsorshipMarkup = `
<div class="progress" id="prog"></div>
<nav class="top" id="nav" aria-label="Navigasi utama">
  <a class="brand" href="/"><img alt="" src="/landing-redesign/mark.webp"><span>Artphoria<small>Echoes of the Mind</small></span></a>
  <button class="menu-toggle" id="menu-toggle" aria-label="Buka menu" aria-controls="links" aria-expanded="false"><span></span><span></span><span></span></button>
  <div class="links" id="links">
    <a href="/">Beranda</a><a href="/tentang">Tentang</a><a href="/kegiatan">Kegiatan</a><a href="/timeline">Timeline</a><a href="/pendaftaran">Pendaftaran</a><a href="/f">Form &amp; Ujian</a><a href="/partnership" class="on" aria-current="page">Partnership ▾</a><a href="/galeri">Galeri</a><a href="/rekap-2025">Acara Sebelumnya</a><a href="/kontak">Kontak &amp; FAQ</a>
  </div>
  <button class="tg" id="theme" aria-label="Ganti tema">
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><circle cx="12" cy="12" r="4.2" id="sun"/><path id="rays" d="M12 2v2.4M12 19.6V22M4.9 4.9l1.7 1.7M17.4 17.4l1.7 1.7M2 12h2.4M19.6 12H22M4.9 19.1l1.7-1.7M17.4 6.6l1.7-1.7"/></svg>
  </button>
  <a class="btn solid pill" href="#form" data-mag>Ajukan Sponsorship</a>
</nav>

<div id="top">
<section class="hero sp-hero" id="hero">
  <div class="wrap">
    <div class="sp-copy">
      <nav class="crumb reveal" data-delay="60" aria-label="Breadcrumb"><a class="ulink" href="/">Beranda</a><span aria-hidden="true">/</span><a class="ulink" href="/partnership">Partnership</a><span aria-hidden="true">/</span><b>Sponsorship</b></nav>
      <div class="eyebrow reveal" data-delay="120"><i></i>Partnership · Sponsorship</div>
      <h1 class="disp kh1" id="h1">
        <span class="row"><span class="ln"><span style="--i:0">Laman sponsorship</span></span></span>
        <span class="row"><span class="ln amp"><span style="--i:1">Artphoria</span></span></span>
      </h1>
      <p class="lead reveal" data-delay="260">Ruang kemitraan bagi perusahaan, lembaga, dan merek untuk turut menyuarakan kesadaran kesehatan mental melalui festival psikologi dan seni pertunjukan.</p>
      <div class="sp-status reveal" data-delay="320">
        <span class="status-pill"><i aria-hidden="true"></i>Status: Paket dan rincian sponsorship sedang disusun oleh tim panitia</span>
      </div>
      <div class="qlinks reveal" data-delay="400">
        <a href="#skema" style="--c:var(--magenta)"><b>01</b><span>Bentuk Dukungan</span></a>
        <a href="#eksposur" style="--c:var(--purple)"><b>02</b><span>Hak Eksposur</span></a>
        <a href="#alur" style="--c:var(--orange)"><b>03</b><span>Alur &amp; Proposal</span></a>
        <a href="#form" style="--c:var(--teal)"><b>04</b><span>Formulir Minat</span></a>
      </div>
    </div>
  </div>
</section>

<section class="sp-sec" id="skema">
  <div class="wrap">
    <div class="sec-h">
      <div>
        <span class="no">01</span>
        <div class="eyebrow"><i></i>Skema Dukungan</div>
        <h2 class="disp">Bentuk Dukungan<br>yang Dapat Diajukan</h2>
      </div>
      <p class="sub">Pilih salah satu skema untuk melihat fokus kontribusi, cakupan program, dan opsi kolaborasi yang dapat disesuaikan.</p>
    </div>

    <div class="skema-grid">
      <div class="skema-tabs" id="skema-tabs" role="tablist" aria-label="Bentuk dukungan sponsorship">
        <button type="button" class="skema-tab on" role="tab" aria-selected="true" data-skema="0" style="--c:var(--magenta)">
          <span class="st-num">01</span>
          <span class="st-text"><small>Skema 01</small><b>Dukungan Finansial</b></span>
          <span class="st-arr" aria-hidden="true">→</span>
        </button>
        <button type="button" class="skema-tab" role="tab" aria-selected="false" data-skema="1" style="--c:var(--purple)">
          <span class="st-num">02</span>
          <span class="st-text"><small>Skema 02</small><b>Barang &amp; Jasa (In-Kind)</b></span>
          <span class="st-arr" aria-hidden="true">→</span>
        </button>
        <button type="button" class="skema-tab" role="tab" aria-selected="false" data-skema="2" style="--c:var(--orange)">
          <span class="st-num">03</span>
          <span class="st-text"><small>Skema 03</small><b>Aktivasi Brand &amp; Ruang Stan</b></span>
          <span class="st-arr" aria-hidden="true">→</span>
        </button>
      </div>

      <div class="skema-stage" id="skema-stage" role="tabpanel" aria-live="polite" style="--c:var(--magenta)"></div>
    </div>
  </div>
</section>

<section class="sp-exp" id="eksposur">
  <div class="wrap">
    <div class="sec-h">
      <div>
        <span class="no">02</span>
        <div class="eyebrow"><i></i>Kontraprestasi</div>
        <h2 class="disp">Gambaran Hak Eksposur<br>&amp; Kontraprestasi</h2>
      </div>
      <p class="sub">Bentuk eksposur di bawah ini disesuaikan dengan kategori paket dan kesepakatan bersama tim panitia.</p>
    </div>

    <div class="exp-grid">
      <article class="exp-card reveal" style="--c:var(--magenta)">
        <div class="exp-glare" aria-hidden="true"></div>
        <div class="exp-top">
          <span class="exp-num">01</span>
          <span class="exp-tag">Digital &amp; Venue</span>
        </div>
        <h3>Pencantuman Logo Resmi</h3>
        <p>Penempatan logo mitra pada materi publikasi digital, backdrop panggung, banner lokasi, dan perangkat visual resmi Artphoria.</p>
      </article>

      <article class="exp-card reveal" data-delay="80" style="--c:var(--purple)">
        <div class="exp-glare" aria-hidden="true"></div>
        <div class="exp-top">
          <span class="exp-num">02</span>
          <span class="exp-tag">Panggung &amp; Sosmed</span>
        </div>
        <h3>Penyebutan pada Sesi Acara</h3>
        <p>Ad-libs dan penyebutan resmi oleh pembawa acara (MC) selama rangkaian kegiatan serta kredit pada materi publikasi media sosial.</p>
      </article>

      <article class="exp-card reveal" data-delay="140" style="--c:var(--orange)">
        <div class="exp-glare" aria-hidden="true"></div>
        <div class="exp-top">
          <span class="exp-num">03</span>
          <span class="exp-tag">Area Booth Hari-H</span>
        </div>
        <h3>Ruang Stan Eksibisi</h3>
        <p>Kesempatan menghadirkan stan promosi, distribusi produk, atau aktivitas interaksi langsung dengan peserta dan pengunjung.</p>
      </article>

      <article class="exp-card reveal" data-delay="200" style="--c:var(--teal)">
        <div class="exp-glare" aria-hidden="true"></div>
        <div class="exp-top">
          <span class="exp-num">04</span>
          <span class="exp-tag">Pasca-Acara</span>
        </div>
        <h3>Dokumentasi &amp; Laporan</h3>
        <p>Penyampaian dokumentasi pelaksanaan eksposur dan ringkasan kegiatan sebagai bentuk pertanggungjawaban kepada pihak sponsor.</p>
      </article>
    </div>
  </div>
</section>

<section class="sp-sec" id="alur">
  <div class="wrap">
    <div class="sec-h">
      <div>
        <span class="no">03</span>
        <div class="eyebrow"><i></i>Alur Kerja Sama</div>
        <h2 class="disp">Alur Pengajuan<br>Sponsorship</h2>
      </div>
      <div class="step-ctrl" aria-label="Navigasi tahap pengajuan">
        <span class="step-readout" id="step-readout">Tahap 01 / 04</span>
        <button type="button" class="step-nav" id="step-prev" aria-label="Tahap sebelumnya">←</button>
        <button type="button" class="step-nav" id="step-next" aria-label="Tahap berikutnya">→</button>
      </div>
    </div>

    <div class="step-rail" aria-hidden="true"><span id="step-bar"></span></div>

    <div class="step-grid" id="step-grid">
      <button type="button" class="st-card on" data-step="0" aria-pressed="true" style="--c:var(--magenta)">
        <span class="st-badge">Tahap 01</span>
        <h3>Pengajuan Minat &amp; Permintaan Proposal</h3>
        <p>Calon sponsor menghubungi narahubung atau mengisi formulir minat untuk memperoleh dokumen proposal resmi Artphoria.</p>
      </button>
      <button type="button" class="st-card" data-step="1" aria-pressed="false" style="--c:var(--purple)">
        <span class="st-badge">Tahap 02</span>
        <h3>Diskusi Skema &amp; Kontraprestasi</h3>
        <p>Tim panitia bersama calon sponsor menyepakati bentuk dukungan (finansial, barang/jasa, atau aktivasi) serta rincian hak eksposur.</p>
      </button>
      <button type="button" class="st-card" data-step="2" aria-pressed="false" style="--c:var(--orange)">
        <span class="st-badge">Tahap 03</span>
        <h3>Konfirmasi &amp; Kesepakatan Kerja Sama</h3>
        <p>Penyelesaian dokumen kesepakatan kemitraan (MoU/SPK) serta pengiriman aset logo dan panduan merek dari pihak sponsor.</p>
      </button>
      <button type="button" class="st-card" data-step="3" aria-pressed="false" style="--c:var(--teal)">
        <span class="st-badge">Tahap 04</span>
        <h3>Pelaksanaan &amp; Pelaporan</h3>
        <p>Implementasi seluruh hak eksposur selama masa publikasi hingga hari pelaksanaan acara, ditutup dengan laporan dokumentasi.</p>
      </button>
    </div>

    <div class="prop-box reveal" id="proposal">
      <div class="prop-deck" id="prop-deck" aria-hidden="true">
        <div class="pd-sheet pd-3"><span>Hak Eksposur</span><u></u><u></u></div>
        <div class="pd-sheet pd-2"><span>Skema Paket</span><u></u><u></u><u></u></div>
        <div class="pd-cover">
          <div class="pd-head">
            <div class="pd-logo"><img src="/landing-redesign/mark.webp" alt=""></div>
            <span class="pd-tag">Segera Rilis</span>
          </div>
          <div class="pd-copy">
            <small>Dokumen Resmi</small>
            <b>Proposal<br>Sponsorship</b>
            <em>Artphoria 2026</em>
          </div>
        </div>
      </div>

      <div class="prop-text">
        <small>Dokumen Proposal</small>
        <h3 class="disp">Permintaan Proposal<br>Sponsorship Resmi</h3>
        <p>Untuk mendapatkan salinan proposal sponsorship lengkap beserta opsi paket yang tersedia, silakan hubungi narahubung kemitraan Artphoria secara langsung atau siapkan draf minat melalui formulir di bawah.</p>
        <div class="prop-btns">
          <a class="btn white" href="/kontak" data-mag>Minta Proposal via Kontak <span class="arrow">↗</span></a>
          <a class="btn prop-ghost" href="#form">Siapkan Draf Minat ↓</a>
        </div>
        <span class="prop-note">Unduhan langsung proposal akan diaktifkan setelah rilis dokumen final panitia.</span>
      </div>
    </div>
  </div>
</section>

<section class="frm" id="form">
  <div class="wrap g2">
    <div class="lab">
      <span class="no">04</span>
      <div class="eyebrow"><i></i>Formulir Minat</div>
      <h2 class="disp">Formulir Minat<br>Sponsorship</h2>
      <p class="sub">Isi rincian singkat perusahaan atau instansi Anda untuk mengajukan minat sponsorship langsung ke tim Partnership Artphoria.</p>
      <div class="notice">
        <b>Pengajuan langsung:</b> Data yang Anda kirimkan akan langsung masuk ke panel panitia Artphoria untuk ditindaklanjuti bersama dokumen proposal sponsorship resmi.
      </div>
    </div>

    <form class="fc" id="fc" novalidate>
      <div class="hp-field" aria-hidden="true">
        <label for="partner-hp">Jangan isi kolom ini</label>
        <input id="partner-hp" name="_partner_hp" type="text" tabindex="-1" autocomplete="off">
      </div>
      <div class="f-row">
        <div class="field">
          <label for="sp-pic">Nama Lengkap Narahubung (PIC)</label>
          <input id="sp-pic" name="pic" type="text" maxlength="120" autocomplete="name" placeholder="Contoh: Nadia Pratama" aria-describedby="sp-pic-err">
          <span class="ferr" id="sp-pic-err" role="alert"></span>
        </div>
        <div class="field">
          <label for="sp-company">Nama Perusahaan / Merek / Instansi</label>
          <input id="sp-company" name="company" type="text" maxlength="160" autocomplete="organization" placeholder="Contoh: PT Harmoni Nusantara" aria-describedby="sp-company-err">
          <span class="ferr" id="sp-company-err" role="alert"></span>
        </div>
      </div>

      <div class="field">
        <label for="sp-email">Alamat Email Resmi</label>
        <input id="sp-email" name="email" type="email" maxlength="255" autocomplete="email" placeholder="nama@perusahaan.com" aria-describedby="sp-email-err">
        <span class="ferr" id="sp-email-err" role="alert"></span>
      </div>

      <fieldset class="rc">
        <legend>Bentuk Dukungan yang Diminati</legend>
        <div class="rc-grid">
          <label><input type="radio" name="scheme" value="Dukungan Finansial (Dana Produksi)" data-skema-val="0" checked><span>Dukungan Finansial</span></label>
          <label><input type="radio" name="scheme" value="Dukungan Barang / Jasa (In-Kind)" data-skema-val="1"><span>Barang &amp; Jasa (In-Kind)</span></label>
          <label><input type="radio" name="scheme" value="Aktivasi Brand & Ruang Stan" data-skema-val="2"><span>Aktivasi Brand &amp; Stan</span></label>
          <label><input type="radio" name="scheme" value="Skema Kustom / Kombinasi" data-skema-val="3"><span>Skema Kustom</span></label>
        </div>
      </fieldset>

      <div class="field">
        <div class="field-top">
          <label for="sp-notes">Kebutuhan Proposal atau Catatan Tambahan</label>
          <span class="char-count" id="char-count">0 / 3000</span>
        </div>
        <textarea id="sp-notes" name="notes" rows="5" maxlength="3000" placeholder="Tuliskan kebutuhan eksposur, pertanyaan, atau rencana kolaborasi sponsorship..." aria-describedby="sp-notes-err"></textarea>
        <span class="ferr" id="sp-notes-err" role="alert"></span>
      </div>

      <div class="f-actions">
        <button type="submit" class="btn solid sub" id="fsub" data-mag>Kirimkan Pengajuan Sponsorship <span class="arrow">↗</span></button>
        <a class="btn out" href="/kontak">Hubungi Narahubung ↗</a>
      </div>

      <div class="toast" id="toast" role="status" aria-live="polite"></div>
    </form>
  </div>
</section>

<section class="endcta">
  <div class="wrap">
    <p class="eyebrow end-eyebrow"><i></i>Partnership · Artphoria 2026</p>
    <h2 class="disp end-title">
      <span class="end-solid">Berkolaborasi</span>
      <span class="end-stroke serif">bersama</span>
    </h2>
    <div class="cta2">
      <a class="btn out" href="/partnership" data-mag><span class="arrow" style="transform:none">←</span> Kembali ke Ringkasan Partnership</a>
      <a class="btn solid" href="/partnership/media-partner" data-mag>Lihat Laman Media Partner <span class="arrow">→</span></a>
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

