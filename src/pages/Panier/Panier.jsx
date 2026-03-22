import { Link, useNavigate } from 'react-router-dom'
import { useCart } from '../../context/CartContext'
import { useAuth } from '../../context/AuthContext'
import { useToast } from '../../components/Toast'
import { useScreenSize } from '../../components/Grid'
import { FiTrash2, FiShoppingBag, FiArrowLeft, FiArrowRight } from 'react-icons/fi'

const Panier = () => {
  const { cartItems, cartTotal, cartCount, updateItem, removeItem, emptyCart, loading } = useCart()
  const { user }    = useAuth()
  const navigate    = useNavigate()
  const { success } = useToast()
  const { isMobile } = useScreenSize()

  const handleRemove = async (itemId) => {
    await removeItem(itemId)
    success('Article retiré !')
  }

  const handleEmpty = async () => {
    await emptyCart()
    success('Panier vidé !')
  }

  if (loading) return (
    <div style={{ textAlign: 'center', padding: '100px 20px', color: '#E91E8C' }}>
      <div className="spinner" style={{ margin: '0 auto 16px' }} />
      Chargement...
    </div>
  )

  return (
    <div style={{ backgroundColor: '#F9F5F0', minHeight: '100vh', padding: isMobile ? '20px 0' : '32px 0' }}>
      <div className="container">

        <div style={{ marginBottom: '24px' }}>
          <button
            onClick={() => navigate(-1)}
            style={{
              display: 'flex', alignItems: 'center', gap: '8px',
              color: '#6B7280', background: 'none', border: 'none',
              cursor: 'pointer', fontSize: '14px', marginBottom: '10px', padding: 0,
            }}
          >
            <FiArrowLeft /> Continuer mes achats
          </button>
          <h1 style={{
            fontSize: isMobile ? '26px' : '32px',
            fontWeight: '800', color: '#1A1A1A', fontFamily: 'Georgia, serif',
          }}>
            Mon <span style={{ color: '#E91E8C' }}>Panier</span>
            {cartCount > 0 && (
              <span style={{ fontSize: '15px', fontWeight: '600', color: '#6B7280', marginLeft: '10px' }}>
                ({cartCount} article{cartCount > 1 ? 's' : ''})
              </span>
            )}
          </h1>
        </div>

        {cartItems.length === 0 ? (
          <div style={{
            textAlign: 'center', padding: '60px 20px',
            backgroundColor: '#fff', borderRadius: '20px', border: '1px solid #F3F4F6',
          }}>
            <p style={{ fontSize: '52px', marginBottom: '14px' }}>🛍️</p>
            <h2 style={{ fontSize: '20px', fontWeight: '700', marginBottom: '10px' }}>
              Votre panier est vide
            </h2>
            <p style={{ color: '#6B7280', marginBottom: '24px', fontSize: '14px' }}>
              Découvrez nos collections !
            </p>
            <Link to="/boutique" style={{
              backgroundColor: '#E91E8C', color: '#fff',
              padding: '13px 28px', borderRadius: '25px',
              fontSize: '14px', fontWeight: '600',
              display: 'inline-flex', alignItems: 'center', gap: '8px',
            }}>
              <FiShoppingBag /> Découvrir la boutique
            </Link>
          </div>
        ) : (
          <div style={{
            display: 'grid',
            gridTemplateColumns: isMobile ? '1fr' : '1fr 340px',
            gap: '16px',
            alignItems: 'flex-start',
          }}>

            {/* Liste articles */}
            <div style={{
              backgroundColor: '#fff', borderRadius: '18px',
              border: '1px solid #F3F4F6', overflow: 'hidden',
            }}>
              <div style={{
                display: 'flex', justifyContent: 'space-between', alignItems: 'center',
                padding: '16px 18px', borderBottom: '1px solid #F3F4F6',
              }}>
                <h3 style={{ fontWeight: '700', fontSize: '15px' }}>
                  Articles ({cartCount})
                </h3>
                <button onClick={handleEmpty} style={{
                  color: '#EF4444', background: 'none', border: 'none',
                  cursor: 'pointer', fontSize: '13px', fontWeight: '600',
                  display: 'flex', alignItems: 'center', gap: '4px',
                }}>
                  <FiTrash2 size={13} /> Vider
                </button>
              </div>

              {cartItems.map((item, index) => (
                <div key={item.id} style={{
                  display: 'flex', gap: '12px',
                  padding: isMobile ? '14px 16px' : '16px 18px',
                  borderBottom: index < cartItems.length - 1 ? '1px solid #F9F5F0' : 'none',
                  alignItems: 'center',
                }}>
                  <Link to={`/produit/${item.product.slug}`}>
                    <div style={{
                      width: isMobile ? '70px' : '80px',
                      height: isMobile ? '70px' : '80px',
                      borderRadius: '10px', backgroundColor: '#FDF0F7',
                      overflow: 'hidden', flexShrink: 0,
                      display: 'flex', alignItems: 'center', justifyContent: 'center',
                    }}>
                      {item.product.image ? (
                        <img
                          src={`http://localhost:8000/storage/${item.product.image}`}
                          alt={item.product.name}
                          style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                        />
                      ) : (
                        <span style={{ fontSize: '26px' }}>🛍️</span>
                      )}
                    </div>
                  </Link>

                  <div style={{ flex: 1, minWidth: 0 }}>
                    <Link to={`/produit/${item.product.slug}`}>
                      <h4 style={{
                        fontSize: isMobile ? '13px' : '14px',
                        fontWeight: '700', color: '#1A1A1A', marginBottom: '4px',
                        whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis',
                      }}>
                        {item.product.name}
                      </h4>
                    </Link>
                    <div style={{ display: 'flex', gap: '5px', marginBottom: '8px', flexWrap: 'wrap' }}>
                      {item.size  && <span style={variantBadgeStyle}>T: {item.size}</span>}
                      {item.color && <span style={variantBadgeStyle}>{item.color}</span>}
                    </div>
                    <div style={{
                      display: 'flex', alignItems: 'center',
                      justifyContent: 'space-between', flexWrap: 'wrap', gap: '8px',
                    }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                        <button
                          onClick={() => updateItem(item.id, item.quantity - 1)}
                          disabled={item.quantity <= 1}
                          style={qtyBtnStyle}
                        >−</button>
                        <span style={{ fontWeight: '700', fontSize: '14px', minWidth: '18px', textAlign: 'center' }}>
                          {item.quantity}
                        </span>
                        <button
                          onClick={() => updateItem(item.id, item.quantity + 1)}
                          style={qtyBtnStyle}
                        >+</button>
                      </div>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                        <span style={{
                          fontSize: isMobile ? '13px' : '15px',
                          fontWeight: '800', color: '#E91E8C',
                        }}>
                          {(item.quantity * Number(item.product.price)).toLocaleString()} FCFA
                        </span>
                        <button
                          onClick={() => handleRemove(item.id)}
                          style={{
                            background: 'none', border: 'none', cursor: 'pointer',
                            color: '#9CA3AF', display: 'flex', alignItems: 'center',
                            padding: '4px', borderRadius: '6px', transition: 'color 0.2s',
                          }}
                          onMouseEnter={e => e.currentTarget.style.color = '#EF4444'}
                          onMouseLeave={e => e.currentTarget.style.color = '#9CA3AF'}
                        >
                          <FiTrash2 size={14} />
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Récap */}
            <div style={{
              backgroundColor: '#fff', borderRadius: '18px',
              border: '1px solid #F3F4F6', padding: '18px',
              position: isMobile ? 'relative' : 'sticky',
              top: isMobile ? 'auto' : '90px',
            }}>
              <h3 style={{
                fontSize: '15px', fontWeight: '700',
                marginBottom: '14px', paddingBottom: '12px', borderBottom: '1px solid #F3F4F6',
              }}>
                Récapitulatif
              </h3>

              <div style={{ marginBottom: '12px' }}>
                {cartItems.map(item => (
                  <div key={item.id} style={{
                    display: 'flex', justifyContent: 'space-between',
                    marginBottom: '6px', fontSize: '13px', gap: '8px',
                  }}>
                    <span style={{ color: '#6B7280', flex: 1, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                      {item.product.name} × {item.quantity}
                    </span>
                    <span style={{ fontWeight: '600', whiteSpace: 'nowrap' }}>
                      {(item.quantity * Number(item.product.price)).toLocaleString()} FCFA
                    </span>
                  </div>
                ))}
              </div>

              <div style={{ borderTop: '1px solid #F3F4F6', paddingTop: '12px', marginBottom: '18px' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '6px' }}>
                  <span style={{ color: '#6B7280', fontSize: '13px' }}>Sous-total</span>
                  <span style={{ fontWeight: '600', fontSize: '13px' }}>
                    {Number(cartTotal).toLocaleString()} FCFA
                  </span>
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '12px' }}>
                  <span style={{ color: '#6B7280', fontSize: '13px' }}>Livraison</span>
                  <span style={{
                    color: cartTotal >= 25000 ? '#10B981' : '#1A1A1A',
                    fontWeight: '600', fontSize: '13px',
                  }}>
                    {cartTotal >= 25000 ? 'Gratuite 🎉' : 'À confirmer'}
                  </span>
                </div>
                <div style={{
                  display: 'flex', justifyContent: 'space-between', alignItems: 'center',
                  padding: '10px 0', borderTop: '2px solid #F3F4F6',
                }}>
                  <span style={{ fontSize: '14px', fontWeight: '700' }}>Total</span>
                  <span style={{ fontSize: '20px', fontWeight: '800', color: '#E91E8C' }}>
                    {Number(cartTotal).toLocaleString()} FCFA
                  </span>
                </div>
              </div>

              {user ? (
                <Link to="/checkout" style={{
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  gap: '8px', backgroundColor: '#E91E8C', color: '#fff',
                  padding: '14px', borderRadius: '12px', fontSize: '15px',
                  fontWeight: '700', width: '100%', textAlign: 'center',
                }}>
                  Commander <FiArrowRight />
                </Link>
              ) : (
                <Link to="/login" style={{
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  gap: '8px', backgroundColor: '#E91E8C', color: '#fff',
                  padding: '14px', borderRadius: '12px', fontSize: '15px',
                  fontWeight: '700', width: '100%', textAlign: 'center',
                }}>
                  Se connecter pour commander
                </Link>
              )}

              <Link to="/boutique" style={{
                display: 'block', textAlign: 'center',
                color: '#6B7280', fontSize: '13px', marginTop: '10px', padding: '8px',
              }}>
                Continuer mes achats
              </Link>

              <div style={{
                marginTop: '12px', padding: '10px',
                backgroundColor: '#F9F5F0', borderRadius: '10px',
                textAlign: 'center', fontSize: '12px', color: '#6B7280',
              }}>
                🔒 Paiement sécurisé Wave & Orange Money
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

const qtyBtnStyle = {
  width: '30px', height: '30px', borderRadius: '8px',
  border: '1.5px solid #E5E7EB', backgroundColor: '#fff',
  fontSize: '16px', fontWeight: '700', cursor: 'pointer',
  display: 'flex', alignItems: 'center', justifyContent: 'center',
  color: '#1A1A1A', flexShrink: 0,
}

const variantBadgeStyle = {
  backgroundColor: '#FDF0F7', color: '#E91E8C',
  padding: '2px 8px', borderRadius: '20px',
  fontSize: '11px', fontWeight: '600',
}

export default Panier