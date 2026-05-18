import { Link } from 'react-router-dom';
import Header from '../components/layout/Header';

export default function Home() {
  return (
    <div style={{ minHeight: '100vh', backgroundColor: 'var(--bg)', display: 'flex', flexDirection: 'column' }}>
      <Header />

      <main style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        <div style={{ maxWidth: 480, width: '100%', padding: '0 24px', textAlign: 'center' }}>
          <div style={{
            width: 44, height: 44,
            background: 'var(--accent)',
            borderRadius: 10,
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            margin: '0 auto 24px',
          }}>
            <span style={{ fontSize: 16, fontWeight: 700, color: '#fff' }}>DA</span>
          </div>

          <h1 style={{ fontSize: 28, fontWeight: 600, color: 'var(--text-primary)', marginBottom: 12, lineHeight: 1.25 }}>
            Digital Assets Store
          </h1>

          <p style={{ fontSize: 14, color: 'var(--text-secondary)', lineHeight: 1.6, marginBottom: 32, maxWidth: 360, margin: '0 auto 32px' }}>
            Зберігайте, організовуйте та діліться цифровими ресурсами вашої команди в одному місці.
          </p>

          <div style={{ display: 'flex', gap: 8, justifyContent: 'center' }}>
            <Link to="/catalog" className="btn btn-primary btn-lg">
              Переглянути каталог
            </Link>
            <Link to="/register" className="btn btn-ghost btn-lg">
              Створити акаунт
            </Link>
          </div>
        </div>
      </main>

      <footer style={{ borderTop: '1px solid var(--border-header)', padding: '20px 24px' }}>
        <div style={{ maxWidth: 1200, margin: '0 auto', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <span style={{ fontSize: 13, color: 'var(--text-secondary)' }}>Digital Assets Store</span>
          <span style={{ fontSize: 12, color: 'var(--text-disabled)' }}>© 2026</span>
        </div>
      </footer>
    </div>
  );
}
