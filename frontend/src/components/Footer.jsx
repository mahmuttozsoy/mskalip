import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Phone, Mail, MapPin, ArrowUp } from 'lucide-react';
import api from '../lib/api';
import { getInstagramUrl, getFacebookUrl, getWhatsappUrl } from '../lib/socialHelpers';

export default function Footer() {
  const currentYear = new Date().getFullYear();
  const [settings, setSettings] = useState({});
  const [showTopBtn, setShowTopBtn] = useState(false);

  useEffect(() => {
    api.get('/settings').then(r => setSettings(r.data.settings || {})).catch(() => {});
    const onScroll = () => setShowTopBtn(window.scrollY > 400);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const phone = settings.company_phone || '+90 536 869 62 51';
  const email = settings.company_email || 'info@msgroup.com';
  const address = settings.company_address || 'İstanbul, Türkiye';
  const igUrl = getInstagramUrl(settings.instagram_url);
  const fbUrl = getFacebookUrl(settings.facebook_url);
  const waUrl = getWhatsappUrl(settings.whatsapp_number || settings.company_whatsapp, phone);
  
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-grid">
          {/* Brand */}
          <div className="footer-brand">
            <Link to="/" className="logo-wrap" title="MŞ Kalıp Duvar Yapı">
              <img src="/logo.png" alt="MŞ Kalıp Duvar Yapı" className="footer-logo-img" />
            </Link>
            <p>
              {settings.footer_description ||
                '15 yılı aşkın deneyimimizle konut, ticari ve mimarlık projelerinde kalite ve güvenilirliğin adresi olmaya devam ediyoruz.'}
            </p>
            <div className="social-links">
              <a href={igUrl || 'https://www.instagram.com'} className="social-link" aria-label="Instagram" target="_blank" rel="noreferrer">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <rect x="2" y="2" width="20" height="20" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/>
                </svg>
              </a>
              <a href={fbUrl || 'https://www.facebook.com'} className="social-link" aria-label="Facebook" target="_blank" rel="noreferrer">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/>
                </svg>
              </a>
              <a href={waUrl} className="social-link" aria-label="WhatsApp" target="_blank" rel="noreferrer">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
                </svg>
              </a>
            </div>
          </div>
          
          {/* Quick Links */}
          <div className="footer-col">
            <h4>Hızlı Bağlantılar</h4>
            <nav className="footer-links">
              <Link to="/">Ana Sayfa</Link>
              <Link to="/hakkimizda">Hakkımızda</Link>
              <Link to="/hizmetler">Hizmetler</Link>
              <Link to="/projeler">Projeler</Link>
              <Link to="/galeri">Galeri</Link>
              <Link to="/iletisim">İletişim</Link>
            </nav>
          </div>
          
          {/* Services */}
          <div className="footer-col">
            <h4>Hizmetlerimiz</h4>
            <nav className="footer-links">
              <Link to="/hizmetler">Çelik Kalıp Sistemleri</Link>
              <Link to="/hizmetler">Betonarme &amp; Kaba İnşaat</Link>
              <Link to="/hizmetler">Perde Beton &amp; İstinat Duvarı</Link>
              <Link to="/hizmetler">Konut &amp; Ticari İnşaat</Link>
              <Link to="/hizmetler">Mimarlık &amp; Proje Tasarımı</Link>
              <Link to="/hizmetler">Altyapı &amp; Radye Temel</Link>
            </nav>
          </div>
          
          {/* Contact */}
          <div className="footer-col">
            <h4>İletişim</h4>
            <div className="footer-contact-items">
              <div className="footer-contact-item">
                <Phone size={16} />
                <div>
                  <a href={`tel:${phone.replace(/\s+/g, '')}`} style={{ color: 'inherit' }}>{phone}</a>
                </div>
              </div>
              <div className="footer-contact-item">
                <Mail size={16} />
                <div>
                  <a href={`mailto:${email}`} style={{ color: 'inherit' }}>{email}</a>
                </div>
              </div>
              <div className="footer-contact-item">
                <MapPin size={16} />
                <div>
                  <span>{address}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
        
        {/* Bottom */}
        <div className="footer-bottom">
          <p>
            © {currentYear} MŞ Kalıp Duvar Yapı (MŞ Kalıp • MŞ Duvar • MŞ Yapı) — Kurucu: Mustafa Şahin. Tüm hakları saklıdır.
          </p>
        </div>
      </div>

      {/* Yukarı Çık (Scroll-to-Top) Butonu */}
      {showTopBtn && (
        <button
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          aria-label="Yukarı Çık"
          title="Yukarı Çık"
          className="scroll-top-btn"
        >
          <ArrowUp size={20} />
        </button>
      )}

      {/* Tüm Sayfalarda Sabit WhatsApp Hızlı İletişim Butonu */}
      <a
        href={waUrl}
        className="whatsapp-btn"
        target="_blank"
        rel="noreferrer"
        aria-label="WhatsApp ile iletişime geç"
        title="WhatsApp'tan Hemen Yazın"
      >
        <svg width="28" height="28" viewBox="0 0 24 24" fill="currentColor">
          <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
        </svg>
      </a>
    </footer>
  );
}
