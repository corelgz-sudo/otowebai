import Link from 'next/link';

export default function HomePage() {
  return (
    <>
      <section className="hero">
        <h1 className="hero__title">Bangun Website Servis dalam hitungan menit.</h1>
        <p className="hero__lead">
          OtowebAI menyiapkan landing untuk Servis AC, Bengkel, dan Rental Alat.
          Simple, cepat, siap lead: form → email → Google Sheet → redirect ke WhatsApp.
        </p>
        <div className="cta">
          <Link href="/demos" className="btn btn--primary">Lihat Demos</Link>
          <Link href="/contact" className="btn btn--ghost">Hubungi Kami</Link>
        </div>
      </section>

      <h2 className="section-title">Kenapa OtowebAI?</h2>
      <section className="features">
        <div className="card">
          <h3>Siap Pakai</h3>
          <p>Theme demo untuk 3 industri: Servis AC, Bengkel, Rental. Tinggal ganti logo & warna.</p>
        </div>
        <div className="card">
          <h3>Lead Flow Rapi</h3>
          <p>Form dikirim ke email & Google Sheet, lalu redirect ke WhatsApp.</p>
        </div>
        <div className="card">
          <h3>Hosting VPS</h3>
          <p>Nginx + PM2 + Next.js 15. Build cepat, stabil, & bisa di-scale.</p>
        </div>
      </section>
    </>
  );
}
