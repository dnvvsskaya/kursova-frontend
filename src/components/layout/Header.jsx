import { Link } from 'react-router-dom';
import { MagnifyingGlassIcon } from '@heroicons/react/24/outline';
import useAuth from '../../hooks/useAuth';

export default function Header({ onSearch, searchQuery }) {
  const { isAuthenticated, isAdmin, user, logout } = useAuth();

  return (
    <header className="site-header">
      <div style={{ display: 'flex', alignItems: 'center', gap: 16, height: '100%', padding: '0 20px' }}>
        {/* Logo */}
        <Link
          to="/"
          style={{ display: 'flex', alignItems: 'center', gap: 8, textDecoration: 'none', flexShrink: 0 }}
        >
          <div style={{
            width: 28, height: 28,
            background: 'var(--accent)',
            borderRadius: 6,
            display: 'flex', alignItems: 'center', justifyContent: 'center',
          }}>
            <span style={{ fontSize: 11, fontWeight: 700, color: '#fff', letterSpacing: '-0.5px' }}>DA</span>
          </div>
          <span style={{ fontSize: 13, fontWeight: 600, color: 'var(--text-primary)' }}>
            Digital Assets
          </span>
        </Link>

        {/* Search */}
        {onSearch && (
          <div style={{ flex: 1, maxWidth: 400, position: 'relative' }}>
            <MagnifyingGlassIcon style={{
              position: 'absolute', left: 10, top: '50%', transform: 'translateY(-50%)',
              width: 16, height: 16, color: 'var(--text-disabled)',
            }} />
            <input
              type="text"
              placeholder="Пошук..."
              value={searchQuery || ''}
              onChange={(e) => onSearch(e.target.value)}
              className="input"
              style={{ paddingLeft: 32 }}
            />
          </div>
        )}

        {/* Spacer */}
        <div style={{ flex: 1 }} />

        {/* Nav */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
          {isAuthenticated ? (
            <>
              {isAdmin && (
                <Link to="/admin" className="btn btn-ghost btn-sm">
                  Адмін
                </Link>
              )}
              <span style={{ fontSize: 13, color: 'var(--text-secondary)', padding: '0 8px' }}>
                {user?.firstName}
              </span>
              <button onClick={logout} className="btn btn-ghost btn-sm">
                Вихід
              </button>
            </>
          ) : (
            <>
              <Link to="/login" className="btn btn-ghost btn-sm">
                Вхід
              </Link>
              <Link to="/register" className="btn btn-primary btn-sm">
                Реєстрація
              </Link>
            </>
          )}
        </div>
      </div>
    </header>
  );
}
