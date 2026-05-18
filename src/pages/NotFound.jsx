import { Link } from 'react-router-dom';

export default function NotFound() {
  return (
    <div style={{
      minHeight: '100vh', backgroundColor: 'var(--bg)',
      display: 'flex', alignItems: 'center', justifyContent: 'center',
    }}>
      <div style={{ textAlign: 'center' }}>
        <p style={{ fontSize: 48, fontWeight: 600, color: 'var(--accent)', marginBottom: 12 }}>404</p>
        <p style={{ fontSize: 14, color: 'var(--text-secondary)', marginBottom: 24 }}>Сторінку не знайдено</p>
        <Link to="/" className="btn btn-ghost">
          На головну
        </Link>
      </div>
    </div>
  );
}
