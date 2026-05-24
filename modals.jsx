/* global React, Icon */
const { useState: useStateM, useEffect: useEffectM, useRef: useRefM } = React;

// ===== Video Modal =====
function VideoModal({ onClose }) {
  const [playing, setPlaying] = useStateM(false);
  const [progress, setProgress] = useStateM(0);
  const [elapsed, setElapsed] = useStateM(0);
  const total = 132; // 2:12

  useEffectM(() => {
    if (!playing) return;
    const id = setInterval(() => {
      setElapsed(e => {
        const next = Math.min(e + 1, total);
        setProgress((next / total) * 100);
        if (next >= total) clearInterval(id);
        return next;
      });
    }, 1000);
    return () => clearInterval(id);
  }, [playing]);

  // Esc to close
  useEffectM(() => {
    const onKey = e => { if (e.key === "Escape") onClose(); };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose]);

  const fmt = s => `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`;

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="modal video-modal" onClick={e => e.stopPropagation()}>
        <button className="modal-close" onClick={onClose} aria-label="Close"><Icon name="x" size={18} /></button>
        <div className={`video-wrap ${playing ? "playing" : ""}`}>
          <img className="poster" src="https://images.unsplash.com/photo-1490645935967-10de6ba17061?w=1200&q=80" alt="" />
          {!playing && (
            <div className="overlay-content">
              <button className="pbig" onClick={() => setPlaying(true)} aria-label="Play">
                <Icon name="play" size={32} />
              </button>
              <h4>The Power of Mengunyah — Preview</h4>
              <small>Durasi 2:12 · Bahasa Indonesia</small>
            </div>
          )}
          {playing && (
            <div className="overlay-content" style={{ opacity: 0.85 }}>
              <div style={{ fontFamily: "Montserrat", fontWeight: 900, fontSize: 28, marginBottom: 8 }}>
                "Bukan APA, tapi <span style={{ color: "var(--yellow)" }}>BAGAIMANA</span>."
              </div>
              <div style={{ opacity: 0.7, fontSize: 14 }}>— Cuplikan 0:32</div>
            </div>
          )}
        </div>
        <div className="video-bar">
          <button className="control" onClick={() => setPlaying(p => !p)} aria-label={playing ? "Pause" : "Play"}>
            {playing
              ? <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor"><rect x="6" y="5" width="4" height="14" /><rect x="14" y="5" width="4" height="14" /></svg>
              : <Icon name="play" size={14} />}
          </button>
          <div className="t">{fmt(elapsed)}</div>
          <div className="track"><span style={{ width: `${progress}%` }} /></div>
          <div className="t">{fmt(total)}</div>
        </div>
      </div>
    </div>
  );
}

// ===== Register Modal (multi-step) =====
function RegisterModal({ onClose }) {
  const [step, setStep] = useStateM(1);
  const [form, setForm] = useStateM({ nama: "", wa: "", email: "", goal: "Turun berat badan", slot: "" });
  const [errs, setErrs] = useStateM({});

  // Esc to close (only if not on success)
  useEffectM(() => {
    const onKey = e => { if (e.key === "Escape") onClose(); };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose]);

  const slots = [
    { id: "sat-19", day: "Sabtu malam ini", time: "19:00 – 21:00 WIB · Live Zoom", tag: "TINGGAL 63 KURSI", full: false },
    { id: "sun-10", day: "Minggu pagi", time: "10:00 – 12:00 WIB · Live Zoom", tag: "TERSEDIA", full: false },
    { id: "sun-19", day: "Minggu malam", time: "19:00 – 21:00 WIB · Live Zoom", tag: "PENUH", full: true },
  ];

  function validateStep1() {
    const e = {};
    if (!form.nama.trim() || form.nama.trim().length < 2) e.nama = "Nama lengkap minimal 2 huruf";
    if (!/^(\+?62|0)8[0-9]{8,12}$/.test(form.wa.replace(/[-\s]/g, ""))) e.wa = "Nomor WhatsApp Indonesia tidak valid";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) e.email = "Email tidak valid";
    setErrs(e);
    return Object.keys(e).length === 0;
  }

  function next() {
    if (step === 1 && !validateStep1()) return;
    if (step === 2 && !form.slot) {
      setErrs({ slot: "Pilih jadwal webinar dulu" });
      return;
    }
    setErrs({});
    setStep(s => s + 1);
  }
  function back() { setErrs({}); setStep(s => Math.max(1, s - 1)); }

  const selectedSlot = slots.find(s => s.id === form.slot);

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="modal" onClick={e => e.stopPropagation()}>
        <button className="modal-close" onClick={onClose} aria-label="Close"><Icon name="x" size={18} /></button>

        {step < 3 && (
          <div className="progress-dots">
            <span className={step >= 1 ? "on" : ""}></span>
            <span className={step >= 2 ? "on" : ""}></span>
          </div>
        )}

        {step === 1 && (
          <>
            <h3>Daftar Webinar GRATIS</h3>
            <p className="sub">Isi data diri Anda — kami kirim link Zoom ke WhatsApp.</p>
            <div className={`field ${errs.nama ? "err" : ""}`}>
              <label>Nama Lengkap</label>
              <input value={form.nama} onChange={e => setForm({ ...form, nama: e.target.value })} placeholder="Contoh: Sari Rahmawati" />
              {errs.nama && <div className="err-msg">{errs.nama}</div>}
            </div>
            <div className={`field ${errs.wa ? "err" : ""}`}>
              <label>Nomor WhatsApp (Aktif)</label>
              <input value={form.wa} onChange={e => setForm({ ...form, wa: e.target.value })} placeholder="08xxxxxxxxxx" inputMode="tel" />
              {errs.wa && <div className="err-msg">{errs.wa}</div>}
            </div>
            <div className={`field ${errs.email ? "err" : ""}`}>
              <label>Email</label>
              <input value={form.email} onChange={e => setForm({ ...form, email: e.target.value })} placeholder="nama@email.com" type="email" />
              {errs.email && <div className="err-msg">{errs.email}</div>}
            </div>
            <div className="field">
              <label>Tujuan Utama Anda</label>
              <select value={form.goal} onChange={e => setForm({ ...form, goal: e.target.value })}>
                <option>Turun berat badan</option>
                <option>Atasi gula darah / pra-diabetes</option>
                <option>Kolesterol & jantung lebih sehat</option>
                <option>Energi & fokus harian</option>
                <option>Lainnya</option>
              </select>
            </div>
            <div className="modal-actions">
              <button className="btn-primary" onClick={next}>
                LANJUT PILIH JADWAL <Icon name="arrow-right" size={18} />
              </button>
            </div>
          </>
        )}

        {step === 2 && (
          <>
            <h3>Pilih Jadwal Webinar</h3>
            <p className="sub">Hai <b>{form.nama.split(" ")[0]}</b>! Pilih sesi yang paling pas untuk Anda.</p>
            <div className="slot-list">
              {slots.map(s => (
                <label
                  key={s.id}
                  className={`${form.slot === s.id ? "selected" : ""} ${s.full ? "full" : ""}`}
                  onClick={() => { if (!s.full) setForm({ ...form, slot: s.id }); }}
                >
                  <div className="left">
                    <div className="day">{s.day}</div>
                    <div className="time">{s.time}</div>
                  </div>
                  <div className="seats-tag">{s.tag}</div>
                </label>
              ))}
            </div>
            {errs.slot && <div className="err-msg" style={{ marginTop: 8 }}>{errs.slot}</div>}
            <div className="modal-actions">
              <button className="btn-secondary" onClick={back}>← Kembali</button>
              <button className="btn-primary" onClick={next}>
                AMANKAN KURSI SAYA <Icon name="arrow-right" size={18} />
              </button>
            </div>
          </>
        )}

        {step === 3 && (
          <div className="success">
            <div className="badge"><Icon name="check" size={36} /></div>
            <h3>Kursi Anda Sudah Diamankan! 🎉</h3>
            <p>
              Link Zoom & reminder sudah dikirim ke WhatsApp <b>{form.wa}</b>.<br />
              Mohon save kontak admin agar pesan tidak masuk spam.
            </p>
            <div className="info-box">
              <div className="row"><span>Nama</span><b>{form.nama}</b></div>
              <div className="row"><span>WhatsApp</span><b>{form.wa}</b></div>
              <div className="row"><span>Jadwal</span><b>{selectedSlot?.day}</b></div>
              <div className="row"><span>Waktu</span><b>{selectedSlot?.time.split(" · ")[0]}</b></div>
              <div className="row"><span>Tujuan</span><b>{form.goal}</b></div>
            </div>
            <a
              className="btn-primary"
              href="https://wa.me/6281234567890?text=Halo%20Admin%20Kunyah.id%2C%20saya%20sudah%20daftar%20webinar"
              target="_blank" rel="noreferrer"
              style={{ width: "100%", justifyContent: "center" }}
            >
              <Icon name="whatsapp" size={18} /> SAVE KONTAK ADMIN
            </a>
            <button className="btn-secondary" onClick={onClose} style={{ marginTop: 10, width: "100%" }}>
              Tutup
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

Object.assign(window, { VideoModal, RegisterModal });
