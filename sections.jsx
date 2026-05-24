/* global React */
const { useState, useEffect } = React;

// ===== Icons =====
function Icon({ name, size = 18 }) {
  const s = size;
  const common = { width: s, height: s, viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: 2.2, strokeLinecap: "round", strokeLinejoin: "round" };
  switch (name) {
    case "arrow-right": return <svg {...common}><line x1="5" y1="12" x2="19" y2="12" /><polyline points="12 5 19 12 12 19" /></svg>;
    case "play": return <svg width={s} height={s} viewBox="0 0 24 24" fill="currentColor"><polygon points="6 4 20 12 6 20 6 4" /></svg>;
    case "check": return <svg {...common}><polyline points="20 6 9 17 4 12" /></svg>;
    case "x": return <svg {...common}><line x1="18" y1="6" x2="6" y2="18" /><line x1="6" y1="6" x2="18" y2="18" /></svg>;
    case "whatsapp": return <svg width={s} height={s} viewBox="0 0 24 24" fill="currentColor"><path d="M17.5 14.4c-.3-.1-1.7-.8-2-.9-.3-.1-.5-.1-.7.1-.2.3-.7.9-.9 1.1-.2.2-.3.2-.6.1-.3-.1-1.2-.4-2.3-1.4-.9-.8-1.4-1.7-1.6-2-.2-.3 0-.5.1-.6.1-.1.3-.3.4-.5.1-.2.2-.3.3-.5.1-.2 0-.4 0-.5 0-.1-.7-1.6-.9-2.2-.2-.6-.5-.5-.7-.5h-.6c-.2 0-.5.1-.7.4-.3.3-1 1-.9 2.4.1 1.4 1 2.8 1.2 3 .1.2 2 3.2 5 4.4.7.3 1.2.5 1.6.6.7.2 1.3.2 1.8.1.5-.1 1.7-.7 1.9-1.4.2-.7.2-1.2.2-1.4-.1-.1-.3-.2-.6-.3zM12 2C6.5 2 2 6.5 2 12c0 1.9.5 3.7 1.5 5.3L2 22l4.8-1.5C8.4 21.5 10.1 22 12 22c5.5 0 10-4.5 10-10S17.5 2 12 2z" /></svg>;
    case "instagram": return <svg {...common}><rect x="2" y="2" width="20" height="20" rx="5" /><path d="M16 11.4A4 4 0 1 1 12.6 8 4 4 0 0 1 16 11.4z" /><line x1="17.5" y1="6.5" x2="17.51" y2="6.5" /></svg>;
    case "tiktok": return <svg width={s} height={s} viewBox="0 0 24 24" fill="currentColor"><path d="M19.6 6.3c-1 0-1.9-.4-2.6-1.1-.7-.6-1.1-1.5-1.2-2.5h-3.2v13.2c0 1.2-.9 2.1-2.1 2.1-.6 0-1.1-.2-1.5-.6-.4-.4-.6-.9-.6-1.5s.2-1.1.6-1.5c.4-.4.9-.6 1.5-.6.2 0 .4 0 .6.1V10.6c-.2 0-.4 0-.6 0-1.5 0-2.9.6-3.9 1.7-1 1-1.6 2.4-1.6 3.9 0 1.5.6 2.9 1.6 3.9 1 1 2.4 1.6 3.9 1.6 1.5 0 2.9-.6 3.9-1.6 1-1 1.6-2.4 1.6-3.9V9.5c1.2.8 2.7 1.3 4.2 1.3v-3.2c-.2 0-.4-.2-.6-.3z" /></svg>;
    case "mail": return <svg {...common}><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" /><polyline points="22,6 12,13 2,6" /></svg>;
    case "clock": return <svg {...common}><circle cx="12" cy="12" r="10" /><polyline points="12 6 12 12 16 14" /></svg>;
    case "users": return <svg {...common}><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" /><circle cx="9" cy="7" r="4" /><path d="M23 21v-2a4 4 0 0 0-3-3.87" /><path d="M16 3.13a4 4 0 0 1 0 7.75" /></svg>;
    default: return null;
  }
}

// ===== Urgency / Countdown bar =====
function UrgencyBar() {
  // counts down to the next Saturday 19:00 in viewer's local time
  const target = (() => {
    const now = new Date();
    const t = new Date(now);
    const day = t.getDay();
    const daysUntilSat = (6 - day + 7) % 7 || 7;
    t.setDate(t.getDate() + daysUntilSat);
    t.setHours(19, 0, 0, 0);
    return t;
  })();

  const [now, setNow] = useState(new Date());
  useEffect(() => {
    const id = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(id);
  }, []);

  const diff = Math.max(0, target - now);
  const d = Math.floor(diff / 86400000);
  const h = Math.floor((diff % 86400000) / 3600000);
  const m = Math.floor((diff % 3600000) / 60000);
  const s = Math.floor((diff % 60000) / 1000);
  const pad = n => String(n).padStart(2, "0");

  return (
    <div className="urgency">
      <span className="pulse"></span>
      <span className="hide-sm">⚡ WEBINAR GRATIS DIMULAI DALAM</span>
      <span>WEBINAR DIMULAI:</span>
      <span className="countdown">
        <b>{pad(d)}<small>HR</small></b>
        <b>{pad(h)}<small>JM</small></b>
        <b>{pad(m)}<small>MN</small></b>
        <b>{pad(s)}<small>DT</small></b>
      </span>
    </div>
  );
}

// ===== Nav =====
function Nav({ onCTA }) {
  return (
    <nav className="nav">
      <div className="logo">
        <div className="logo-mark">K</div>
        <span>Kunyah<span style={{ color: "var(--red)" }}>.id</span></span>
      </div>
      <button className="nav-cta" onClick={onCTA}>Daftar Webinar</button>
    </nav>
  );
}

// ===== Hero =====
function Hero({ onPlay, onRegister }) {
  return (
    <section className="hero" data-screen-label="01 Hero">
      <div className="wrap hero-grid">
        <div>
          <span className="eyebrow"><span className="dot"></span>WEBINAR GRATIS · LIVE ONLINE</span>
          <h1>
            LUPAKAN <span className="red">DIET EKSTREM!</span><br />
            Mulai <span className="ink-block">LANGSING</span><br />
            dengan <span className="underline">Mengunyah</span>.
          </h1>
          <p className="lead">
            Bukan soal <b>APA</b> yang Anda makan — tapi <b>BAGAIMANA</b> cara Anda memakannya.
            Ribuan orang berusia 25–50 sudah membuktikan: turun berat badan tanpa kelaparan, tanpa olahraga ekstrem,
            cukup ubah cara mengunyah Anda.
          </p>
          <div className="btn-row">
            <button className="btn-primary" onClick={onRegister}>
              DAFTAR WEBINAR GRATIS <span className="arr"><Icon name="arrow-right" size={20} /></span>
            </button>
            <button className="btn-ghost" onClick={onPlay}>
              <span className="play"><Icon name="play" size={14} /></span>
              Lihat Preview (2 menit)
            </button>
          </div>
          <div className="micro-trust">
            <div className="avatars">
              <span style={{ background: "#C2410C" }}>SR</span>
              <span style={{ background: "#0E7490" }}>DK</span>
              <span style={{ background: "#15803D" }}>YN</span>
              <span style={{ background: "#7C2D12" }}>+</span>
            </div>
            <span><b style={{ color: "var(--ink)" }}>30.247 orang</b> sudah daftar bulan ini</span>
          </div>
          <div className="hero-stats">
            <div className="stat">
              <div className="num">7</div>
              <div className="lbl">Protokol Hidup<br />Sehat Berkhidmat</div>
            </div>
            <div className="stat">
              <div className="num">-8kg</div>
              <div className="lbl">Rata-rata turun<br />dalam 90 hari</div>
            </div>
            <div className="stat">
              <div className="num">0</div>
              <div className="lbl">Olahraga<br />dibutuhkan</div>
            </div>
          </div>
        </div>

        <div className="hero-media">
          <div className="hero-frame">
            <img
              src="https://images.unsplash.com/photo-1490645935967-10de6ba17061?w=900&q=80"
              alt="Healthy meal — mindful eating"
              loading="eager"
            />
            <div className="play-overlay">
              <button className="play-btn" onClick={onPlay} aria-label="Play preview video">
                <Icon name="play" size={32} />
              </button>
            </div>
          </div>
          <div className="badge-sticker">
            <span>GRATIS<br /><b>100%</b>NORMAL Rp 297K</span>
          </div>
        </div>
      </div>
    </section>
  );
}

// ===== Problem Hook =====
function ProblemHook() {
  return (
    <section className="problem" data-screen-label="02 Problem Hook">
      <div className="wrap problem-inner">
        <h2>
          PERNAH MIKIR NGGAK?<br />
          Gimana kalau <span className="scribble">RAHASIA</span> tubuh<br />
          sehat & ideal itu BUKAN <span className="red">'APA'</span><br />
          yang Anda makan, tapi <span className="red">'GIMANA'</span><br />
          cara Anda memakannya?
        </h2>

        <div className="problem-bullets">
          <div className="pbullet">
            <div className="x">×</div>
            <h4>Sudah diet ketat tetap gemuk</h4>
            <p>Mengurangi nasi, hindari gorengan, tapi timbangan nggak gerak. Bahkan naik lagi setelah lebaran.</p>
          </div>
          <div className="pbullet">
            <div className="x">×</div>
            <h4>Olahraga keras, badan loyo</h4>
            <p>Habis gym malah jadi lapar 2× lipat. Energi drop, mood berantakan, susah tidur.</p>
          </div>
          <div className="pbullet">
            <div className="x">×</div>
            <h4>Yo-yo terus, frustrasi</h4>
            <p>Turun 5kg, naik 7kg. Capek nyoba detox, OCD, keto, intermittent — semua gagal di bulan ke-3.</p>
          </div>
        </div>

        <div className="answer">
          <span className="tag">Jawabannya 👇</span>
          <h3>Para ahli gizi sudah lama tahu: tubuh kita didesain mengunyah <span style={{ color: "var(--red)" }}>32× per suapan</span>. Tapi rata-rata orang modern hanya 5–8×.</h3>
          <p>
            Akibatnya? Sinyal kenyang telat sampai ke otak. Hormon leptin tidak bekerja optimal.
            Pankreas dipaksa kerja keras. Berat badan naik, energi turun, dan diet apapun jadi sia-sia.
            <strong style={{ color: "var(--ink)" }}> Inilah yang kami sebut "The Power of Mengunyah".</strong>
          </p>
          <div className="signature">
            <img
              src="https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=200&q=80"
              alt="Ahli gizi"
            />
            <div>
              <div className="name">— Tim Ahli Gizi Kunyah.id</div>
              <div className="role">Disusun bersama praktisi gizi & dokter umum</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

// ===== Mid CTA (yellow band) =====
function MidCTA({ onRegister }) {
  return (
    <section className="mid-cta" data-screen-label="03 Mid CTA">
      <div className="wrap mid-cta-inner">
        <div>
          <h3>JANGAN TUNGGU SAMPAI BESOK<br />UNTUK MERASA LEBIH BAIK.</h3>
          <p>Webinar GRATIS Sabtu malam ini, 19:00 WIB. Hanya tersedia untuk 500 peserta — sisa kursi terbatas.</p>
          <div className="bar"><span></span></div>
          <div className="seats">
            <span className="num-left">63</span>
            <span>kursi terakhir dari 500</span>
          </div>
          <div className="small">⚠ Daftar sekarang sebelum link ditutup</div>
        </div>
        <div style={{ textAlign: "center" }}>
          <button className="btn-primary" onClick={onRegister} style={{ width: "100%", justifyContent: "center", padding: "22px 24px", fontSize: 18 }}>
            AMANKAN KURSI SAYA
            <Icon name="arrow-right" size={20} />
          </button>
          <div style={{ marginTop: 12, fontSize: 12, fontWeight: 700, opacity: 0.65 }}>
            ✓ Tanpa kartu kredit · ✓ Tanpa biaya tersembunyi
          </div>
        </div>
      </div>
    </section>
  );
}

// ===== Testimoni =====
function Testi() {
  const data = [
    { name: "Sari R.", loc: "Bandung, 34", color: "#C2410C", result: "Turun 9 kg / 2 bulan", stars: 5,
      q: "Selama ini diet aku selalu gagal di minggu ke-3. Sejak ikut webinar Kunyah.id, aku <b>tinggal ubah cara makan</b> — bukan apa yang dimakan. 9 kg hilang tanpa kelaparan." },
    { name: "Dimas K.", loc: "Jakarta, 41", color: "#0E7490", result: "Turun 12 kg / 3 bulan", stars: 5,
      q: "Sebagai bapak 2 anak yang super sibuk, aku <b>nggak punya waktu gym</b>. Metode ini cocok — cuma butuh fokus saat makan. Kolesterol turun, badan enteng." },
    { name: "Yanti N.", loc: "Surabaya, 49", color: "#15803D", result: "Turun 6 kg / 6 minggu", stars: 5,
      q: "Awalnya skeptis. Tapi setelah 2 minggu praktik 7 Protokol, <b>gula darah aku stabil</b>, dan bisa turun 6 kg tanpa minum obat pelangsing." },
  ];
  return (
    <section className="testi" data-screen-label="04 Testimoni">
      <div className="wrap">
        <div className="testi-head">
          <div className="label">
            <span>★</span><span>★</span><span>★</span><span>★</span><span>★</span>
          </div>
          <h2>30.000+ orang sudah <span style={{ color: "var(--red)" }}>membuktikan</span></h2>
          <p>Cerita nyata, tanpa skenario, tanpa fee endorse.</p>
        </div>
        <div className="testi-grid">
          {data.map((t, i) => (
            <div className="tcard" key={i}>
              <div className="stars">{"★".repeat(t.stars)}</div>
              <blockquote dangerouslySetInnerHTML={{ __html: `"${t.q}"` }} />
              <div className="result">
                <Icon name="check" size={14} />
                <span>{t.result}</span>
              </div>
              <div className="who">
                <div className="av" style={{ background: t.color }}>{t.name.split(" ").map(s => s[0]).join("")}</div>
                <div className="meta">
                  <div className="n">{t.name}</div>
                  <div className="l">{t.loc} tahun</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ===== Final CTA =====
function FinalCTA({ onRegister }) {
  return (
    <section className="final" data-screen-label="05 Final CTA">
      <div className="wrap">
        <div className="final-card">
          <div className="final-inner">
            <h2>
              JANGAN MENYERAH.<br />
              <span className="hl">Ada kabar gembira</span><br />
              untuk Anda semua.
            </h2>
            <p>
              Webinar GRATIS "The Power of Mengunyah" — Anda akan dapat blueprint 7 Protokol Hidup Sehat
              Berkhidmat yang sudah membantu &gt;30.000 orang turun berat badan secara permanen, tanpa diet ekstrem.
            </p>
            <ul className="checklist" style={{ listStyle: "none", padding: 0 }}>
              <li><span className="ck"><Icon name="check" size={12} /></span>7 Protokol Lengkap (PDF panduan)</li>
              <li><span className="ck"><Icon name="check" size={12} /></span>Live Q&amp;A 90 menit bersama tim ahli</li>
              <li><span className="ck"><Icon name="check" size={12} /></span>Bonus: meal-log harian 30 hari</li>
              <li><span className="ck"><Icon name="check" size={12} /></span>Akses komunitas WA 30.000+ alumni</li>
            </ul>
            <button className="btn-primary" onClick={onRegister}>
              YA, SAYA MAU IKUT GRATIS <Icon name="arrow-right" size={20} />
            </button>
            <div style={{ marginTop: 16, fontSize: 13, opacity: 0.85 }}>
              ⏰ Sabtu 19:00 WIB · 📍 Live via Zoom · 🎁 Bonus berakhir saat countdown habis
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

// ===== Footer =====
function Footer() {
  return (
    <footer className="footer" data-screen-label="06 Footer">
      <div className="wrap">
        <div className="footer-grid">
          <div>
            <div className="logo"><div className="logo-mark">K</div><span>Kunyah<span style={{ color: "var(--red)" }}>.id</span></span></div>
            <p>Komunitas edukasi gizi terbesar di Indonesia. Membantu Anda hidup sehat & ideal — tanpa diet ekstrem, tanpa obat pelangsing.</p>
            <p style={{ marginTop: 16, fontSize: 12, opacity: 0.5 }}>PT Kunyah Indonesia Sehat · NIB 1234567890</p>
          </div>
          <div>
            <h5>Hubungi Kami</h5>
            <ul>
              <li><a href="#" onClick={e => e.preventDefault()}><Icon name="whatsapp" size={16} />WhatsApp Admin: +62 812-3456-789</a></li>
              <li><a href="#" onClick={e => e.preventDefault()}><Icon name="mail" size={16} />halo@kunyah.id</a></li>
              <li><a href="#" onClick={e => e.preventDefault()}><Icon name="clock" size={16} />Senin–Sabtu, 09:00–18:00 WIB</a></li>
            </ul>
          </div>
          <div>
            <h5>Ikuti Kami</h5>
            <ul>
              <li><a href="#" onClick={e => e.preventDefault()}><Icon name="instagram" size={16} />@kunyah.id</a></li>
              <li><a href="#" onClick={e => e.preventDefault()}><Icon name="tiktok" size={16} />@kunyah.id</a></li>
              <li><a href="#" onClick={e => e.preventDefault()}><Icon name="whatsapp" size={16} />Komunitas Alumni</a></li>
            </ul>
          </div>
        </div>
        <div className="footer-bottom">
          <div>© 2026 Kunyah.id. All rights reserved.</div>
          <div>Syarat & Ketentuan · Kebijakan Privasi</div>
        </div>
      </div>
    </footer>
  );
}

// ===== Floating WA =====
function WAFloat() {
  return (
    <a className="wa-float" href="https://wa.me/6281234567890" target="_blank" rel="noreferrer">
      <span className="ic"><Icon name="whatsapp" size={22} /></span>
      <span>Chat Admin</span>
    </a>
  );
}

Object.assign(window, { Icon, UrgencyBar, Nav, Hero, ProblemHook, MidCTA, Testi, FinalCTA, Footer, WAFloat });
