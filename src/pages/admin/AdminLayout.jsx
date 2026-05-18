import { Link, Outlet, useLocation } from 'react-router-dom';
import {
  PhotoIcon,
  FolderIcon,
  HomeIcon,
  ArrowLeftOnRectangleIcon,
} from '@heroicons/react/24/outline';
import useAuth from '../../hooks/useAuth';

export default function AdminLayout() {
  const location = useLocation();
  const { logout, user } = useAuth();

  const navItems = [
    { path: '/admin/assets',     label: 'Файли',      icon: PhotoIcon },
    { path: '/admin/categories', label: 'Категорії',  icon: FolderIcon },
  ];

  return (
    <div style={{ minHeight: '100vh', backgroundColor: 'var(--bg)', display: 'flex' }}>
      {/* Sidebar */}
      <aside className="sidebar" style={{ display: 'flex', flexDirection: 'column', minHeight: '100vh', flexShrink: 0 }}>
        {/* Logo area */}
        <div style={{ padding: '16px 16px 12px', borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 4 }}>
            <div style={{ width: 28, height: 28, background: 'var(--accent)', borderRadius: 6, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <span style={{ fontSize: 11, fontWeight: 700, color: '#fff' }}>DA</span>
            </div>
            <span style={{ fontSize: 13, fontWeight: 600, color: 'var(--text-primary)' }}>Адмін-панель</span>
          </div>
          {user && (
            <p style={{ fontSize: 12, color: 'var(--text-secondary)', margin: 0, paddingLeft: 36 }}>
              {user.firstName || user.email}
            </p>
          )}
        </div>

        {/* Nav */}
        <nav style={{ padding: '12px 8px', flex: 1, display: 'flex', flexDirection: 'column', gap: 2 }}>
          {navItems.map(({ path, label, icon: Icon }) => {
            const active = location.pathname === path;
            return (
              <Link
                key={path}
                to={path}
                className={`sidebar-item ${active ? 'active' : ''}`}
                style={{ textDecoration: 'none' }}
              >
                <Icon style={{ width: 16, height: 16, flexShrink: 0 }} />
                <span>{label}</span>
              </Link>
            );
          })}
        </nav>

        {/* Footer */}
        <div style={{ padding: '8px', borderTop: '1px solid rgba(255,255,255,0.05)', display: 'flex', flexDirection: 'column', gap: 2 }}>
          <Link to="/" className="sidebar-item" style={{ textDecoration: 'none' }}>
            <HomeIcon style={{ width: 16, height: 16 }} />
            <span>На головну</span>
          </Link>
          <button onClick={logout} className="sidebar-item">
            <ArrowLeftOnRectangleIcon style={{ width: 16, height: 16 }} />
            <span>Вихід</span>
          </button>
        </div>
      </aside>

      {/* Main */}
      <main style={{ flex: 1, overflowY: 'auto' }}>
        <div style={{ padding: '24px 32px' }}>
          <Outlet />
        </div>
      </main>
    </div>
  );
}
