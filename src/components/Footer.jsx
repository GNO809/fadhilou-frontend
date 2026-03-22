import { Link } from 'react-router-dom'
import { FiInstagram, FiPhone, FiMail } from 'react-icons/fi'

const Footer = () => {
  return (
    <footer style={{
      backgroundColor: '#1A1A1A',
      color: '#F9F5F0',
      padding: '48px 0 24px',
      marginTop: '80px',
    }}>
      <div className="container">
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
          gap: '40px',
          marginBottom: '40px',
        }}>

          {/* Logo + description */}
          <div>
            <h3 style={{ color: '#E91E8C', fontSize: '22px', marginBottom: '12px' }}>
              Fadhilou Hijab
            </h3>
            <p style={{ color: '#9CA3AF', fontSize: '14px', lineHeight: '1.8' }}>
              Votre boutique mode modeste à Dakar Thiaroye. Robes, ensembles, voiles et accessoires pour la femme élégante.
            </p>
          </div>

          {/* Navigation */}
          <div>
            <h4 style={{ marginBottom: '16px', fontSize: '16px' }}>Boutique</h4>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
              <Link to="/boutique?category=robes" style={footerLinkStyle}>Robes</Link>
              <Link to="/boutique?category=ensembles" style={footerLinkStyle}>Ensembles</Link>
              <Link to="/boutique?category=voiles" style={footerLinkStyle}>Voiles</Link>
              <Link to="/boutique?category=accessoires" style={footerLinkStyle}>Accessoires</Link>
            </div>
          </div>

          {/* Aide */}
          <div>
            <h4 style={{ marginBottom: '16px', fontSize: '16px' }}>Aide</h4>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
              <Link to="/commandes" style={footerLinkStyle}>Mes commandes</Link>
              <Link to="/login" style={footerLinkStyle}>Mon compte</Link>
            </div>
          </div>

          {/* Contact */}
          <div>
            <h4 style={{ marginBottom: '16px', fontSize: '16px' }}>Contact</h4>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
              <a href="tel:+221000000000" style={footerLinkStyle}>
                <FiPhone size={14} style={{ marginRight: '8px' }} />
                Dakar, Thiaroye
              </a>
              <a href="mailto:ndiayedior72@gmail.com" style={footerLinkStyle}>
                <FiMail size={14} style={{ marginRight: '8px' }} />
                ndiayedior72@gmail.com
              </a>
              <a href="https://instagram.com" style={{ ...footerLinkStyle, color: '#E91E8C' }}>
                <FiInstagram size={14} style={{ marginRight: '8px' }} />
                @fadhilouhijab
              </a>
            </div>
          </div>
        </div>

        {/* Bas du footer */}
        <div style={{
          borderTop: '1px solid #374151',
          paddingTop: '24px',
          textAlign: 'center',
          color: '#6B7280',
          fontSize: '13px',
        }}>
          © {new Date().getFullYear()} Fadhilou Hijab — Tous droits réservés · Dakar, Sénégal
        </div>
      </div>
    </footer>
  )
}

const footerLinkStyle = {
  color: '#9CA3AF',
  fontSize: '14px',
  transition: 'color 0.2s',
  display: 'flex',
  alignItems: 'center',
}

export default Footer