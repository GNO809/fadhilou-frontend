import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import { useCart } from '../context/CartContext'
import { useScreenSize } from './Grid'
import { logout } from '../api/auth'
import {
  FiShoppingBag, FiUser, FiMenu, FiX,
  FiSearch, FiChevronDown, FiHome,
  FiGrid, FiInfo, FiPhone
} from 'react-icons/fi'

const Navbar = () => {
  const [menuOpen, setMenuOpen]         = useState(false)
  const [searchOpen, setSearchOpen]     = useState(false)
  const [userMenuOpen, setUserMenuOpen] = useState(false)
  const [boutiqueOpen, setBoutiqueOpen] = useState(false)
  const [search, setSearch]             = useState('')
  const { user, logout: logoutCtx, isAdmin } = useAuth()
  const { cartCount }  = useCart()
  const { isMobile }   = useScreenSize()
  const navigate       = useNavigate()

  const handleLogout = async () => {
    try { await logout() } catch {}
    logoutCtx()
    navigate('/')
    setUserMenuOpen(false)
    setMenuOpen(false)
  }

  const handleSearch = (e) => {
    e.preventDefault()
    if (search.trim()) {
      navigate(`/boutique?search=${search}`)
      setSearchOpen(false)
      setSearch('')
      setMenuOpen(false)
    }
  }
const collections = [
  { label: 'Nouvelle collection',  slug: 'nouvelle-collection', hot: true  },
  { label: 'Robes',                slug: 'robes'                            },
  { label: 'Tenues de Cérémonie',   slug: 'robes-ceremonie'                  },
  { label: 'Ensembles',            slug: 'ensembles'                        },
  { label: 'Lakhassayes',       slug: 'lahassayes'                       },
  { label: 'Voiles',       slug: 'voiles'                           },
  { label: 'Box Cadeaux',          slug: 'accessoires'                      },
  { label: 'Abaya et Khimar',          slug: 'Abaya et Khimar'                      },

]

  return (
    <>
      <nav style={{
        backgroundColor: '#FFFFFF',
        boxShadow: '0 2px 12px rgba(233,30,140,0.08)',
        position: 'sticky',
        top: 0,
        zIndex: 1000,
        borderBottom: '1px solid #F8BBD9',
      }}>
        <div className="container" style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          height: isMobile ? '60px' : '72px',
        }}>

          {/* Logo */}
          <Link to="/" style={{ display: 'flex', alignItems: 'center' }}>
  <img
    src="/Logo.png"
    alt="Fadhilou Hijab"
    style={{
      height: isMobile ? '44px' : '56px',
      objectFit: 'contain',
      display: 'block',
    }}
  />
</Link>

          {/* Menu Desktop */}
          {!isMobile && (
            <div style={{ display: 'flex', gap: '4px', alignItems: 'center' }}>
              <Link to="/" style={navLinkStyle}>Accueil</Link>

              {/* Boutique dropdown */}
              <div
                style={{ position: 'relative' }}
                onMouseEnter={() => setBoutiqueOpen(true)}
                onMouseLeave={() => setBoutiqueOpen(false)}
              >
                <button style={{
                  ...navLinkStyle,
                  background: 'none',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '4px',
                  color: boutiqueOpen ? '#E91E8C' : '#1A1A1A',
                  border: 'none',
                  cursor: 'pointer',
                }}>
                  Boutique
                  <FiChevronDown size={13} style={{
                    transform: boutiqueOpen ? 'rotate(180deg)' : 'rotate(0)',
                    transition: 'transform 0.2s',
                  }}/>
                </button>

                {boutiqueOpen && (
                  <div style={{
                    position: 'absolute',
                    top: '100%',
                    left: '50%',
                    transform: 'translateX(-50%)',
                    backgroundColor: '#fff',
                    boxShadow: '0 8px 30px rgba(233,30,140,0.15)',
                    borderRadius: '16px',
                    padding: '16px',
                    minWidth: '220px',
                    border: '1px solid #F8BBD9',
                    zIndex: 100,
                    animation: 'slideDown 0.2s ease',
                  }}>
                    <p style={{
                      fontSize: '11px',
                      fontWeight: '700',
                      color: '#E91E8C',
                      letterSpacing: '1.5px',
                      marginBottom: '10px',
                      paddingBottom: '8px',
                      borderBottom: '1px solid #F8BBD9',
                    }}>
                      NOS COLLECTIONS
                    </p>
                    {collections.map((col) => (
                      <Link
                        key={col.slug}
                        to={`/boutique?category=${col.slug}`}
                        style={{
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'space-between',
                          padding: '8px 10px',
                          borderRadius: '8px',
                          fontSize: '14px',
                          color: '#1A1A1A',
                          transition: 'all 0.15s',
                        }}
                        onMouseEnter={e => {
                          e.currentTarget.style.backgroundColor = '#FDF0F7'
                          e.currentTarget.style.color = '#E91E8C'
                        }}
                        onMouseLeave={e => {
                          e.currentTarget.style.backgroundColor = 'transparent'
                          e.currentTarget.style.color = '#1A1A1A'
                        }}
                        onClick={() => setBoutiqueOpen(false)}
                      >
                        {col.label}
                        {col.hot && (
                          <span style={{
                            backgroundColor: '#E91E8C',
                            color: '#fff',
                            fontSize: '10px',
                            fontWeight: '700',
                            padding: '2px 7px',
                            borderRadius: '20px',
                          }}>NEW</span>
                        )}
                      </Link>
                    ))}
                    <div style={{
                      marginTop: '10px',
                      paddingTop: '10px',
                      borderTop: '1px solid #F8BBD9',
                    }}>
                      <Link
                        to="/boutique"
                        onClick={() => setBoutiqueOpen(false)}
                        style={{
                          display: 'block',
                          textAlign: 'center',
                          backgroundColor: '#E91E8C',
                          color: '#fff',
                          padding: '9px',
                          borderRadius: '10px',
                          fontSize: '13px',
                          fontWeight: '600',
                        }}
                      >
                        Voir toute la boutique →
                      </Link>
                    </div>
                  </div>
                )}
              </div>

              <Link to="/a-propos" style={navLinkStyle}>À Propos</Link>
              <Link to="/contact"  style={navLinkStyle}>Contact</Link>
            </div>
          )}

          {/* Icônes droite */}
          <div style={{ display: 'flex', alignItems: 'center', gap: isMobile ? '4px' : '8px' }}>

            {/* Recherche */}
            <button
              onClick={() => { setSearchOpen(!searchOpen); setMenuOpen(false) }}
              style={iconBtnStyle}
            >
              <FiSearch size={isMobile ? 19 : 20} />
            </button>

            {/* Panier */}
            <Link to="/panier" style={{ ...iconBtnStyle, position: 'relative' }}>
              <FiShoppingBag size={isMobile ? 19 : 20} />
              {cartCount > 0 && (
                <span style={{
                  position: 'absolute',
                  top: '-4px',
                  right: '-4px',
                  backgroundColor: '#E91E8C',
                  color: '#fff',
                  borderRadius: '50%',
                  width: '16px',
                  height: '16px',
                  fontSize: '9px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontWeight: '700',
                }}>
                  {cartCount}
                </span>
              )}
            </Link>

            {/* Compte — desktop seulement */}
            {!isMobile && user && (
              <div style={{ position: 'relative' }}>
                <button
                  style={{
                    ...iconBtnStyle,
                    backgroundColor: '#E91E8C',
                    color: '#fff',
                    borderRadius: '50%',
                    width: '36px',
                    height: '36px',
                    justifyContent: 'center',
                    fontSize: '14px',
                    fontWeight: '700',
                  }}
                  onClick={() => setUserMenuOpen(!userMenuOpen)}
                >
                  {user.name.charAt(0).toUpperCase()}
                </button>
                {userMenuOpen && (
                  <div style={{
                    position: 'absolute',
                    right: 0,
                    top: '48px',
                    backgroundColor: '#fff',
                    boxShadow: '0 8px 30px rgba(0,0,0,0.12)',
                    borderRadius: '16px',
                    padding: '8px',
                    minWidth: '200px',
                    border: '1px solid #F8BBD9',
                    zIndex: 100,
                    animation: 'slideDown 0.2s ease',
                  }}>
                    <p style={{
                      padding: '10px 14px',
                      fontSize: '13px',
                      color: '#6B7280',
                      borderBottom: '1px solid #F3F4F6',
                      marginBottom: '4px',
                    }}>
                      Bonjour, {user.name.split(' ')[0]} 👋
                    </p>
                    <Link
                      to="/commandes"
                      style={dropdownItemStyle}
                      onClick={() => setUserMenuOpen(false)}
                    >
                      Mes commandes
                    </Link>
                    {isAdmin() && (
                      <Link
                        to="/admin"
                        style={{ ...dropdownItemStyle, color: '#E91E8C', fontWeight: '600' }}
                        onClick={() => setUserMenuOpen(false)}
                      >
                        Dashboard Admin ✨
                      </Link>
                    )}
                    <button
                      onClick={handleLogout}
                      style={{
                        ...dropdownItemStyle,
                        width: '100%',
                        textAlign: 'left',
                        color: '#EF4444',
                        background: 'none',
                        border: 'none',
                        cursor: 'pointer',
                      }}
                    >
                      Se déconnecter
                    </button>
                  </div>
                )}
              </div>
            )}

            {/* Connexion desktop */}
            {!isMobile && !user && (
              <Link to="/login" style={{
                backgroundColor: '#E91E8C',
                color: '#fff',
                padding: '9px 20px',
                borderRadius: '25px',
                fontSize: '14px',
                fontWeight: '600',
              }}>
                Connexion
              </Link>
            )}

            {/* Burger mobile */}
            {isMobile && (
              <button
                onClick={() => { setMenuOpen(!menuOpen); setSearchOpen(false) }}
                style={iconBtnStyle}
              >
                {menuOpen ? <FiX size={22} /> : <FiMenu size={22} />}
              </button>
            )}
          </div>
        </div>

        {/* Barre recherche */}
        {searchOpen && (
          <div style={{
            backgroundColor: '#FDF0F7',
            padding: '12px 16px',
            borderTop: '1px solid #F8BBD9',
            animation: 'slideDown 0.2s ease',
          }}>
            <form onSubmit={handleSearch} style={{
              display: 'flex',
              maxWidth: '560px',
              margin: '0 auto',
              gap: '8px',
            }}>
              <input
                type="text"
                value={search}
                onChange={e => setSearch(e.target.value)}
                placeholder="Rechercher une robe, un voile..."
                className="input"
                style={{ paddingLeft: '16px' }}
                autoFocus
              />
              <button type="submit" style={{
                backgroundColor: '#E91E8C',
                color: '#fff',
                padding: '0 20px',
                borderRadius: '12px',
                fontSize: '14px',
                fontWeight: '600',
                border: 'none',
                cursor: 'pointer',
                whiteSpace: 'nowrap',
                minHeight: '46px',
              }}>
                Chercher
              </button>
            </form>
          </div>
        )}
      </nav>

      {/* ===== MENU MOBILE SIDEBAR ===== */}
      {isMobile && menuOpen && (
        <>
          {/* Overlay */}
          <div
            onClick={() => setMenuOpen(false)}
            style={{
              position: 'fixed',
              inset: 0,
              backgroundColor: 'rgba(0,0,0,0.5)',
              zIndex: 1998,
            }}
          />

          {/* Drawer */}
          <div style={{
            position: 'fixed',
            top: 0,
            right: 0,
            width: '280px',
            height: '100vh',
            backgroundColor: '#fff',
            zIndex: 1999,
            overflowY: 'auto',
            boxShadow: '-8px 0 30px rgba(0,0,0,0.15)',
            animation: 'slideDown 0.3s ease',
          }}>

            {/* Header drawer */}
            <div style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              padding: '16px 20px',
              borderBottom: '1px solid #F8BBD9',
              backgroundColor: '#FDF0F7',
            }}>
              <span style={{
                fontSize: '16px',
                fontWeight: '800',
                color: '#E91E8C',
                fontFamily: 'Georgia, serif',
              }}>
                Fadhilou Hijab
              </span>
              <button
                onClick={() => setMenuOpen(false)}
                style={{ background: 'none', border: 'none', cursor: 'pointer', color: '#6B7280' }}
              >
                <FiX size={22} />
              </button>
            </div>

            {/* Profil utilisateur */}
            {user && (
              <div style={{
                padding: '16px 20px',
                backgroundColor: '#FDF0F7',
                borderBottom: '1px solid #F8BBD9',
                display: 'flex',
                alignItems: 'center',
                gap: '12px',
              }}>
                <div style={{
                  width: '44px',
                  height: '44px',
                  borderRadius: '50%',
                  backgroundColor: '#E91E8C',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: '#fff',
                  fontWeight: '800',
                  fontSize: '18px',
                  flexShrink: 0,
                }}>
                  {user.name.charAt(0).toUpperCase()}
                </div>
                <div>
                  <p style={{ fontWeight: '700', fontSize: '14px', margin: 0 }}>{user.name}</p>
                  <p style={{ color: '#6B7280', fontSize: '12px', margin: 0 }}>{user.email}</p>
                </div>
              </div>
            )}

            {/* Navigation */}
            <nav style={{ padding: '12px' }}>
              {[
                { to: '/',        label: 'Accueil',   icon: <FiHome size={18} />  },
                { to: '/boutique', label: 'Boutique', icon: <FiGrid size={18} />  },
                { to: '/a-propos', label: 'À Propos', icon: <FiInfo size={18} />  },
                { to: '/contact',  label: 'Contact',  icon: <FiPhone size={18} /> },
              ].map(item => (
                <Link
                  key={item.to}
                  to={item.to}
                  onClick={() => setMenuOpen(false)}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '12px',
                    padding: '14px 16px',
                    borderRadius: '12px',
                    fontSize: '15px',
                    fontWeight: '600',
                    color: '#1A1A1A',
                    marginBottom: '4px',
                    transition: 'all 0.15s',
                  }}
                  onMouseEnter={e => {
                    e.currentTarget.style.backgroundColor = '#FDF0F7'
                    e.currentTarget.style.color = '#E91E8C'
                  }}
                  onMouseLeave={e => {
                    e.currentTarget.style.backgroundColor = 'transparent'
                    e.currentTarget.style.color = '#1A1A1A'
                  }}
                >
                  <span style={{ color: '#E91E8C' }}>{item.icon}</span>
                  {item.label}
                </Link>
              ))}

              {/* Collections mobile */}
              <div style={{
                margin: '8px 0',
                padding: '14px 16px',
                backgroundColor: '#F9F5F0',
                borderRadius: '12px',
              }}>
                <p style={{
                  fontSize: '11px',
                  fontWeight: '700',
                  color: '#E91E8C',
                  letterSpacing: '1.2px',
                  marginBottom: '10px',
                  textTransform: 'uppercase',
                }}>
                  Collections
                </p>
                <div style={{
                  display: 'grid',
                  gridTemplateColumns: '1fr 1fr',
                  gap: '6px',
                }}>
                  {collections.map(col => (
                    <Link
                      key={col.slug}
                      to={`/boutique?category=${col.slug}`}
                      onClick={() => setMenuOpen(false)}
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: '4px',
                        padding: '8px 10px',
                        borderRadius: '8px',
                        fontSize: '12px',
                        fontWeight: '600',
                        color: '#1A1A1A',
                        backgroundColor: '#fff',
                        transition: 'all 0.15s',
                      }}
                    >
                      {col.label}
                      {col.hot && (
                        <span style={{
                          backgroundColor: '#E91E8C',
                          color: '#fff',
                          fontSize: '9px',
                          fontWeight: '700',
                          padding: '1px 5px',
                          borderRadius: '10px',
                        }}>N</span>
                      )}
                    </Link>
                  ))}
                </div>
              </div>
            </nav>

            {/* Actions compte */}
            <div style={{
              padding: '12px',
              borderTop: '1px solid #F3F4F6',
              marginTop: 'auto',
            }}>
              {user ? (
                <>
                  <Link
                    to="/commandes"
                    onClick={() => setMenuOpen(false)}
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: '10px',
                      padding: '13px 16px',
                      borderRadius: '12px',
                      fontSize: '14px',
                      fontWeight: '600',
                      color: '#1A1A1A',
                      marginBottom: '6px',
                      backgroundColor: '#F9F5F0',
                    }}
                  >
                    <FiShoppingBag size={16} color="#E91E8C" />
                    Mes commandes
                  </Link>
                  {isAdmin() && (
                    <Link
                      to="/admin"
                      onClick={() => setMenuOpen(false)}
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: '10px',
                        padding: '13px 16px',
                        borderRadius: '12px',
                        fontSize: '14px',
                        fontWeight: '600',
                        color: '#E91E8C',
                        marginBottom: '6px',
                        backgroundColor: '#FDF0F7',
                      }}
                    >
                      ✨ Dashboard Admin
                    </Link>
                  )}
                  <button
                    onClick={handleLogout}
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: '10px',
                      padding: '13px 16px',
                      borderRadius: '12px',
                      fontSize: '14px',
                      fontWeight: '600',
                      color: '#EF4444',
                      width: '100%',
                      textAlign: 'left',
                      backgroundColor: '#FEF2F2',
                      border: 'none',
                      cursor: 'pointer',
                    }}
                  >
                    Se déconnecter
                  </button>
                </>
              ) : (
                <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                  <Link
                    to="/login"
                    onClick={() => setMenuOpen(false)}
                    style={{
                      backgroundColor: '#E91E8C',
                      color: '#fff',
                      padding: '14px',
                      borderRadius: '12px',
                      fontSize: '15px',
                      fontWeight: '700',
                      textAlign: 'center',
                      display: 'block',
                    }}
                  >
                    Se connecter
                  </Link>
                  <Link
                    to="/register"
                    onClick={() => setMenuOpen(false)}
                    style={{
                      backgroundColor: 'transparent',
                      color: '#E91E8C',
                      padding: '13px',
                      borderRadius: '12px',
                      fontSize: '15px',
                      fontWeight: '700',
                      textAlign: 'center',
                      display: 'block',
                      border: '2px solid #E91E8C',
                    }}
                  >
                    Créer un compte
                  </Link>
                </div>
              )}
            </div>
          </div>
        </>
      )}
    </>
  )
}

const navLinkStyle = {
  color: '#1A1A1A',
  fontSize: '15px',
  fontWeight: '500',
  padding: '8px 12px',
  borderRadius: '8px',
  transition: 'all 0.2s',
  display: 'inline-block',
}

const iconBtnStyle = {
  background: 'none',
  border: 'none',
  cursor: 'pointer',
  color: '#1A1A1A',
  display: 'flex',
  alignItems: 'center',
  padding: '6px',
  borderRadius: '8px',
  transition: 'all 0.2s',
  position: 'relative',
}

const dropdownItemStyle = {
  display: 'block',
  padding: '10px 14px',
  fontSize: '14px',
  color: '#1A1A1A',
  borderRadius: '10px',
  cursor: 'pointer',
  transition: 'background 0.15s',
}

export default Navbar