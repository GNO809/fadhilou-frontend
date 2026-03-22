import { useState, useEffect } from 'react'
import { useParams, useNavigate, Link } from 'react-router-dom'
import { getProduct } from '../../api/products'
import { useCart } from '../../context/CartContext'
import { useAuth } from '../../context/AuthContext'
import { useToast } from '../../components/Toast'
import { useScreenSize } from '../../components/Grid'
import { FiShoppingBag, FiArrowLeft, FiCheck, FiTruck, FiShield } from 'react-icons/fi'

const Produit = () => {
  const { slug }    = useParams()
  const navigate    = useNavigate()
  const { addItem } = useCart()
  const { user }    = useAuth()
  const { success, error: toastError } = useToast()
  const { isMobile } = useScreenSize()

  const [product, setProduct]             = useState(null)
  const [loading, setLoading]             = useState(true)
  const [quantity, setQuantity]           = useState(1)
  const [selectedSize, setSelectedSize]   = useState(null)
  const [selectedColor, setSelectedColor] = useState(null)
  const [adding, setAdding]               = useState(false)
  const [added, setAdded]                 = useState(false)
  const [error, setError]                 = useState('')
  const [activeImg, setActiveImg]         = useState(0)

  useEffect(() => {
    getProduct(slug)
      .then(res => setProduct(res.data))
      .catch(() => navigate('/boutique'))
      .finally(() => setLoading(false))
  }, [slug])

  const handleAddToCart = async () => {
    if (!user) { navigate('/login'); return }
    if (product.sizes?.length > 0 && !selectedSize) {
      setError('Veuillez choisir une taille')
      return
    }
    if (product.colors?.length > 0 && !selectedColor) {
      setError('Veuillez choisir une couleur')
      return
    }
    setError('')
    setAdding(true)
    const result = await addItem(product.id, quantity, selectedSize, selectedColor)
    setAdding(false)
    if (result.success) {
      setAdded(true)
      success(`${product.name} ajouté au panier ! 🛍️`)
      setTimeout(() => setAdded(false), 3000)
    } else {
      setError(result.message)
      toastError(result.message)
    }
  }

  if (loading) return (
    <div style={{ textAlign: 'center', padding: '100px 20px', color: '#E91E8C' }}>
      <div className="spinner" style={{ margin: '0 auto 16px' }} />
      Chargement...
    </div>
  )

  if (!product) return null

  const images = product.images?.length > 0
    ? product.images
    : [product.image].filter(Boolean)

  return (
    <div style={{ backgroundColor: '#F9F5F0', minHeight: '100vh', padding: isMobile ? '20px 0' : '32px 0' }}>
      <div className="container">

        {/* Retour */}
        <button
          onClick={() => navigate(-1)}
          style={{
            display: 'flex', alignItems: 'center', gap: '8px',
            color: '#6B7280', background: 'none', border: 'none',
            cursor: 'pointer', fontSize: '14px',
            marginBottom: '20px', padding: 0,
          }}
        >
          <FiArrowLeft /> Retour
        </button>

        {/* Grille */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: isMobile ? '1fr' : '1fr 1fr',
          gap: isMobile ? '20px' : '40px',
          backgroundColor: '#fff',
          borderRadius: '20px',
          padding: isMobile ? '16px' : '32px',
          border: '1px solid #F3F4F6',
        }}>

          {/* Images */}
          <div>
            <div style={{
              height: isMobile ? '280px' : '400px',
              backgroundColor: '#FDF0F7',
              borderRadius: '16px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              overflow: 'hidden',
              marginBottom: '10px',
            }}>
              {images.length > 0 ? (
                <img
                  src={`http://localhost:8000/storage/${images[activeImg]}`}
                  alt={product.name}
                  style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                />
              ) : (
                <span style={{ fontSize: isMobile ? '60px' : '80px' }}>
                  {getCategoryEmoji(product.category?.slug)}
                </span>
              )}
            </div>

            {images.length > 1 && (
              <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
                {images.map((img, i) => (
                  <button
                    key={i}
                    onClick={() => setActiveImg(i)}
                    style={{
                      width: isMobile ? '56px' : '64px',
                      height: isMobile ? '56px' : '64px',
                      borderRadius: '10px',
                      overflow: 'hidden',
                      border: activeImg === i ? '2px solid #E91E8C' : '2px solid transparent',
                      cursor: 'pointer',
                      padding: 0,
                      backgroundColor: '#FDF0F7',
                    }}
                  >
                    <img
                      src={`http://localhost:8000/storage/${img}`}
                      alt=""
                      style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                    />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Infos */}
          <div>
            <Link
              to={`/boutique?category=${product.category?.slug}`}
              style={{
                color: '#E91E8C', fontSize: '12px',
                fontWeight: '700', textTransform: 'uppercase', letterSpacing: '1px',
              }}
            >
              {product.category?.name}
            </Link>

            <h1 style={{
              fontSize: isMobile ? '22px' : '28px',
              fontWeight: '800', color: '#1A1A1A',
              fontFamily: 'Georgia, serif',
              margin: '10px 0 8px', lineHeight: '1.3',
            }}>
              {product.name}
            </h1>

            <p style={{
              fontSize: isMobile ? '24px' : '30px',
              fontWeight: '800', color: '#E91E8C', margin: '0 0 18px',
            }}>
              {Number(product.price).toLocaleString()} FCFA
            </p>

            {product.description && (
              <p style={{
                color: '#6B7280', fontSize: '14px', lineHeight: '1.7',
                marginBottom: '20px', paddingBottom: '20px',
                borderBottom: '1px solid #F3F4F6',
              }}>
                {product.description}
              </p>
            )}

            {/* Tailles */}
            {product.sizes?.length > 0 && (
              <div style={{ marginBottom: '16px' }}>
                <p style={{ fontSize: '14px', fontWeight: '700', color: '#1A1A1A', marginBottom: '8px' }}>
                  Taille : <span style={{ color: '#E91E8C' }}>{selectedSize || 'Non sélectionnée'}</span>
                </p>
                <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
                  {product.sizes.map(size => (
                    <button
                      key={size}
                      onClick={() => setSelectedSize(size)}
                      style={{
                        padding: '8px 14px',
                        borderRadius: '10px',
                        border: selectedSize === size ? '2px solid #E91E8C' : '2px solid #E5E7EB',
                        backgroundColor: selectedSize === size ? '#FDF0F7' : '#fff',
                        color: selectedSize === size ? '#E91E8C' : '#1A1A1A',
                        fontWeight: '600', fontSize: '13px',
                        cursor: 'pointer', transition: 'all 0.2s',
                        minHeight: '40px',
                      }}
                    >
                      {size}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Couleurs */}
            {product.colors?.length > 0 && (
              <div style={{ marginBottom: '16px' }}>
                <p style={{ fontSize: '14px', fontWeight: '700', color: '#1A1A1A', marginBottom: '8px' }}>
                  Couleur : <span style={{ color: '#E91E8C' }}>{selectedColor || 'Non sélectionnée'}</span>
                </p>
                <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
                  {product.colors.map(color => (
                    <button
                      key={color}
                      onClick={() => setSelectedColor(color)}
                      style={{
                        padding: '8px 14px',
                        borderRadius: '10px',
                        border: selectedColor === color ? '2px solid #E91E8C' : '2px solid #E5E7EB',
                        backgroundColor: selectedColor === color ? '#FDF0F7' : '#fff',
                        color: selectedColor === color ? '#E91E8C' : '#1A1A1A',
                        fontWeight: '600', fontSize: '13px',
                        cursor: 'pointer', transition: 'all 0.2s',
                        minHeight: '40px',
                      }}
                    >
                      {color}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Quantité */}
            <div style={{ marginBottom: '18px' }}>
              <p style={{ fontSize: '14px', fontWeight: '700', color: '#1A1A1A', marginBottom: '8px' }}>
                Quantité
              </p>
              <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                <button
                  onClick={() => setQuantity(q => Math.max(1, q - 1))}
                  style={qtyBtnStyle}
                >−</button>
                <span style={{ fontSize: '18px', fontWeight: '700', minWidth: '28px', textAlign: 'center' }}>
                  {quantity}
                </span>
                <button
                  onClick={() => setQuantity(q => Math.min(product.stock, q + 1))}
                  style={qtyBtnStyle}
                >+</button>
                <span style={{ fontSize: '13px', color: '#6B7280' }}>
                  {product.stock} dispo
                </span>
              </div>
            </div>

            {error && (
              <div style={{
                backgroundColor: '#FEF2F2', border: '1px solid #FECACA',
                color: '#EF4444', padding: '12px 16px',
                borderRadius: '10px', fontSize: '14px', marginBottom: '14px',
              }}>
                {error}
              </div>
            )}

            <button
              onClick={handleAddToCart}
              disabled={product.stock === 0 || adding}
              style={{
                width: '100%',
                backgroundColor: added ? '#10B981' : '#E91E8C',
                color: '#fff', border: 'none',
                borderRadius: '14px',
                padding: isMobile ? '15px' : '16px',
                fontSize: isMobile ? '15px' : '16px',
                fontWeight: '700',
                cursor: product.stock === 0 ? 'not-allowed' : 'pointer',
                display: 'flex', alignItems: 'center',
                justifyContent: 'center', gap: '10px',
                transition: 'all 0.3s',
                opacity: product.stock === 0 ? 0.5 : 1,
                marginBottom: '14px', minHeight: '52px',
              }}
            >
              {added ? (
                <><FiCheck size={20} /> Ajouté au panier !</>
              ) : adding ? (
                'Ajout en cours...'
              ) : product.stock === 0 ? (
                'Rupture de stock'
              ) : (
                <><FiShoppingBag size={20} /> Ajouter au panier</>
              )}
            </button>

            <div style={{
              display: 'grid',
              gridTemplateColumns: '1fr 1fr',
              gap: '10px',
              paddingTop: '14px',
              borderTop: '1px solid #F3F4F6',
            }}>
              {[
                { icon: <FiTruck size={14} />,  text: 'Livraison Dakar 6 jours' },
                { icon: <FiShield size={14} />, text: 'Paiement sécurisé'       },
              ].map((item, i) => (
                <div key={i} style={{
                  display: 'flex', alignItems: 'center',
                  gap: '6px', color: '#6B7280', fontSize: '12px',
                }}>
                  <span style={{ color: '#E91E8C' }}>{item.icon}</span>
                  {item.text}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

const getCategoryEmoji = (slug) => {
  const map = {
    'robes': '👗', 'ensembles': '✨', 'lahassayes': '🌺',
    'kamil': '💎', 'sidiada': '🌸', 'voiles': '🧕',
    'accessoires': '👜', 'nouvelle-collection': '⭐',
  }
  return map[slug] || '🛍️'
}

const qtyBtnStyle = {
  width: '36px', height: '36px', borderRadius: '10px',
  border: '2px solid #E5E7EB', backgroundColor: '#fff',
  fontSize: '18px', fontWeight: '700', cursor: 'pointer',
  display: 'flex', alignItems: 'center', justifyContent: 'center',
  color: '#1A1A1A', transition: 'all 0.2s', flexShrink: 0,
}

export default Produit