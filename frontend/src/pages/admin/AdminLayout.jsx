import { useState, useEffect } from 'react';
import { Link, Outlet, useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../../contexts/AuthContext';
import {
  LayoutDashboard, LayoutTemplate, FolderOpen, Wrench, Image, MessageSquare, Settings,
  LogOut, ExternalLink, Menu, X
} from 'lucide-react';
import api from '../../lib/api';

const siteNavItems = [
  { label: 'Özet (Dashboard)', icon: LayoutDashboard, to: '/admin', exact: true },
  { label: 'Site İçeriği & Yazılar', icon: LayoutTemplate, to: '/admin/icerik' },
  { label: 'Projeler', icon: FolderOpen, to: '/admin/projeler' },
  { label: 'Hizmetler', icon: Wrench, to: '/admin/hizmetler' },
  { label: 'Medya Kütüphanesi', icon: Image, to: '/admin/medya' },
];

const accountNavItems = [
  { label: 'Gelen Mesajlar', icon: MessageSquare, to: '/admin/mesajlar', badge: true },
  { label: 'Site & Şifre Ayarları', icon: Settings, to: '/admin/ayarlar' },
];

const mobileBottomItems = [
  { label: 'Özet', icon: LayoutDashboard, to: '/admin', exact: true },
  { label: 'Projeler', icon: FolderOpen, to: '/admin/projeler' },
  { label: 'Medya', icon: Image, to: '/admin/medya' },
  { label: 'Mesajlar', icon: MessageSquare, to: '/admin/mesajlar', badge: true },
  { label: 'Ayarlar', icon: Settings, to: '/admin/ayarlar' },
];

export default function AdminLayout() {
  const { user, logout } = useAuth();
  const location = useLocation();
  const navigate = useNavigate();
  const [unread, setUnread] = useState(0);
  const [sidebarOpen, setSidebarOpen] = useState(false);

  useEffect(() => {
    setSidebarOpen(false);
    api.get('/contact').then(r => setUnread(r.data.unread || 0)).catch(() => {});
  }, [location.pathname]);

  const handleLogout = () => {
    logout();
    navigate('/admin/login');
  };

  const isActive = (item) => {
    if (item.exact) return location.pathname === item.to;
    return location.pathname.startsWith(item.to);
  };

  return (
    <div className="admin-layout">
      {/* Mobile Header Bar (Only visible on <= 768px) */}
      <div className="admin-mobile-header">
        <button
          type="button"
          className="admin-mobile-menu-btn"
          onClick={() => setSidebarOpen(o => !o)}
          aria-label="Menüyü Aç"
        >
          {sidebarOpen ? <X size={20} /> : <Menu size={20} />}
          <span>Menü</span>
        </button>

        <Link to="/admin" style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <img src="/logo.png" alt="MŞ Kalıp Duvar Yapı" style={{ height: '40px', width: 'auto' }} />
        </Link>

        <a
          href="/"
          target="_blank"
          rel="noreferrer"
          style={{
            color: 'rgba(255,255,255,0.85)',
            padding: '8px 10px',
            borderRadius: '10px',
            background: 'rgba(255,255,255,0.07)',
            border: '1px solid rgba(255,255,255,0.1)',
            display: 'inline-flex',
            alignItems: 'center',
            gap: '5px',
            fontSize: '12px',
            fontWeight: 600,
          }}
        >
          <ExternalLink size={15} />
          Site
        </a>
      </div>

      {/* Mobile Backdrop */}
      {sidebarOpen && (
        <div
          className="admin-sidebar-backdrop"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Sidebar */}
      <aside className={`admin-sidebar ${sidebarOpen ? 'open' : ''}`}>
        <div className="admin-sidebar-header" style={{ position: 'relative' }}>
          <Link to="/admin" className="logo" style={{ flexDirection: 'column', alignItems: 'center', textAlign: 'center', gap: '8px' }}>
            <img src="/logo.png" alt="MŞ Kalıp Duvar Yapı" className="admin-sidebar-logo-img" />
            <div className="site-panel">Yönetim Paneli</div>
          </Link>
          <button
            type="button"
            className="admin-sidebar-close-btn"
            onClick={() => setSidebarOpen(false)}
            aria-label="Menüyü Kapat"
          >
            <X size={20} />
          </button>
        </div>

        <nav className="admin-nav">
          <div className="admin-nav-section">
            <div className="admin-nav-section-label">Site Yönetimi</div>
            {siteNavItems.map(item => (
              <Link
                key={item.to}
                to={item.to}
                className={`admin-nav-link ${isActive(item) ? 'active' : ''}`}
              >
                <item.icon size={18} />
                <span>{item.label}</span>
              </Link>
            ))}
          </div>

          <div className="admin-nav-section">
            <div className="admin-nav-section-label">Müşteri &amp; Ayarlar</div>
            {accountNavItems.map(item => (
              <Link
                key={item.to}
                to={item.to}
                className={`admin-nav-link ${isActive(item) ? 'active' : ''}`}
              >
                <item.icon size={18} />
                <span>{item.label}</span>
                {item.badge && unread > 0 && (
                  <span className="admin-nav-badge">{unread}</span>
                )}
              </Link>
            ))}
          </div>

          <div className="admin-nav-section">
            <div className="admin-nav-section-label">Hızlı Erişim</div>
            <a
              href="/"
              target="_blank"
              rel="noreferrer"
              className="admin-nav-link"
            >
              <ExternalLink size={18} />
              <span>Canlı Siteyi Aç</span>
            </a>
          </div>
        </nav>

        <div className="admin-sidebar-footer">
          <div className="admin-user-info">
            <div className="admin-avatar">
              {user?.full_name?.[0] || user?.username?.[0] || 'A'}
            </div>
            <div>
              <div className="admin-user-name">{user?.full_name || user?.username}</div>
              <div className="admin-user-role">Yönetici</div>
            </div>
          </div>
          <button className="admin-logout-btn" onClick={handleLogout}>
            <LogOut size={16} />
            Güvenli Çıkış Yap
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="admin-main">
        <Outlet />
      </main>

      {/* Mobile Bottom Tab Bar (Only visible on <= 768px) */}
      <nav className="admin-mobile-bottom-nav" aria-label="Hızlı Yönetim Menüsü">
        {mobileBottomItems.map((item) => (
          <Link
            key={item.to}
            to={item.to}
            className={`admin-bottom-nav-item ${isActive(item) ? 'active' : ''}`}
          >
            <div style={{ position: 'relative', display: 'inline-flex' }}>
              <item.icon size={20} />
              {item.badge && unread > 0 && (
                <span className="admin-bottom-nav-badge">{unread}</span>
              )}
            </div>
            <span>{item.label}</span>
          </Link>
        ))}
      </nav>
    </div>
  );
}
