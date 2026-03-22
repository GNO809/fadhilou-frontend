import { useState, useEffect } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import { getProducts, getCategories } from '../../api/products'
import { useCart } from '../../context/CartContext'
import { useToast } from '../../components/Toast'
import { useScreenSize } from '../../components/Grid'
import {
  FiShoppingBag, FiFilter, FiX,
  FiArrowUpRight, FiChevronDown, FiSearch
} from 'react-icons/fi'

const useReveal = () => {
  useEffect(() => {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) entry.target.classList.add('visible')
      })
    }, { threshold: 0.08 })
    document.querySelectorAll('.reveal, .reveal-left, .reveal-right, .reveal-scale')
      .forEach(el => observer.observe(el))
    return () => observer.disconnect()
  }, [])
}

const Boutique = () => {
  const [products, setProducts]         = useState([])
  const [categories, setCategories]     = useState([])
  const [loading, setLoading]           = useState(true)
  const [totalPages, setTotalPages]     = useState(1)
  const [filterOpen, setFilterOpen]     = useState(false)
  const [searchParams, setSearchParams] = useSearchParams()
  const { addItem }    = useCart()
  const { isMobile }   = useScreenSize()
  useReveal()

  const currentCategory = searchParams.get('category') || ''
  const currentSearch   = searchParams.get('search')   || ''
  const currentSort     = searchParams.get('sort')     || ''
  const currentPage     = parseInt(searchParams.get('page') || '1')

  useEffect(() => { fetchProducts() }, [searchParams])
  useEffect(() => {
    getCategories().then(res => setCategories(res.data))
  }, [])

  const fetchProducts = async () => {
    setLoading(true)
    try {
      const res = await getProducts({
        category: currentCategory,
        search:   currentSearch,
        sort:     currentSort,
        page:     currentPage,
      })
      setProducts(res.data.data)
      setTotalPages(res.data.last_page)
    } catch (err) {
      console.error(err)
    } finally {
      setLoading(false)
    }
  }

  const updateFilter = (key, value) => {
    const params = new URLSearchParams(searchParams)
    if (value) { params.set(key, value) } else { params.delete(key) }
    params.delete('page')
    setSearchParams(params)
  }

  const clearFilters = () => setSearchParams({})
  const hasFilters   = currentCategory || currentSearch || currentSort

  const currentCatName = categories.find(c => c.slug === currentCategory)?.name

  return (
    <div style={{ backgroundColor: '#FAF8F5', minHeight: '100vh' }}>

      {/* Hero Boutique */}
      <section style={{
        background: 'linear-gradient(135deg, #1a0a12 0%, #2d0f1f 60%, #1a0a12 100%)',
        padding: isMobile ? '56px 0' : '80px 0',
        position: 'relative',
        overflow: 'hidden',
      }}>
        <div style={{
          position: 'absolute', inset: 0,
          backgroundImage: 'radial-gradient(circle at 80% 50%, rgba(233,30,140,0.12) 0%, transparent 50%)',
        }} />

        {/* Marquee catégories en fond */}
        <div style={{
          position: 'absolute',
          bottom: '0',
          left: 0, right: 0,
          overflow: 'hidden',
          opacity: 0.06,
          fontSize: '80px',
          fontFamily: 'var(--font-display)',
          fontWeight: '700',
          color: '#fff',
          whiteSpace: 'nowrap',
          letterSpacing: '-2px',
        }}>
          ROBES · VOILES · ENSEMBLES · ACCESSOIRES · KAMIL · SIDIADA ·&nbsp;
          ROBES · VOILES · ENSEMBLES · ACCESSOIRES · KAMIL · SIDIADA ·
        </div>

        <div className="container" style={{ position: 'relative', zIndex: 2 }}>
          <div style={{
            display: 'flex',
            alignItems: 'flex-end',
            justifyContent: 'space-between',
            flexWrap: 'wrap',
            gap: '20px',
          }}>
            <div>
              <p style={{
                fontSize: '11px', fontWeight: '600', letterSpacing: '4px',
                color: '#E91E8C', textTransform: 'uppercase',
                borderBottom: '1px solid #E91E8C',
                display: 'inline-block', paddingBottom: '6px', marginBottom: '16px',
              }}>
                {currentCatName || 'Toutes nos articles'}
              </p>
              <h1 style={{
                fontFamily: 'var(--font-display)',
                fontSize: isMobile ? '36px' : 'clamp(42px, 6vw, 72px)',
                fontWeight: '700', color: '#fff',
                lineHeight: '1.05', letterSpacing: '-2px',
              }}>
                {currentCatName ? (
                  <>La collection<br /><em style={{ color: '#E91E8C' }}>{currentCatName}</em></>
                ) : (
                  <>Notre<br /><em style={{ color: '#E91E8C' }}>Boutique</em></>
                )}
              </h1>
            </div>

            {/* Filtre rapide desktop */}
            {!isMobile && (
              <div style={{
                display: 'flex',
                gap: '8px',
                flexWrap: 'wrap',
                maxWidth: '400px',
                justifyContent: 'flex-end',
              }}>
                {categories.slice(0, 4).map(cat => (
                  <button
                    key={cat.id}
                    onClick={() => updateFilter('category', currentCategory === cat.slug ? '' : cat.slug)}
                    style={{
                      padding: '8px 16px',
                      fontSize: '11px',
                      fontWeight: '600',
                      letterSpacing: '1.5px',
                      textTransform: 'uppercase',
                      backgroundColor: currentCategory === cat.slug ? '#E91E8C' : 'transparent',
                      color: currentCategory === cat.slug ? '#fff' : 'rgba(255,255,255,0.6)',
                      border: currentCategory === cat.slug ? '1px solid #E91E8C' : '1px solid rgba(255,255,255,0.2)',
                      cursor: 'pointer',
                      transition: 'all 0.3s',
                    }}
                    onMouseEnter={e => {
                      if (currentCategory !== cat.slug) {
                        e.currentTarget.style.borderColor = 'rgba(255,255,255,0.6)'
                        e.currentTarget.style.color = '#fff'
                      }
                    }}
                    onMouseLeave={e => {
                      if (currentCategory !== cat.slug) {
                        e.currentTarget.style.borderColor = 'rgba(255,255,255,0.2)'
                        e.currentTarget.style.color = 'rgba(255,255,255,0.6)'
                      }
                    }}
                  >
                    {cat.name}
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>
      </section>

      <div className="container" style={{ padding: isMobile ? '24px 16px' : '40px 24px' }}>
        <div style={{ display: 'flex', gap: '32px', alignItems: 'flex-start' }}>

          {/* Sidebar desktop */}
          {!isMobile && (
            <aside style={{
              width: '240px',
              flexShrink: 0,
              position: 'sticky',
              top: '90px',
            }}>
              <SidebarFilter
                categories={categories}
                currentCategory={currentCategory}
                currentSort={currentSort}
                updateFilter={updateFilter}
                clearFilters={clearFilters}
                hasFilters={hasFilters}
              />
            </aside>
          )}

          {/* Contenu */}
          <div style={{ flex: 1, minWidth: 0 }}>

            {/* Barre outils */}
            <div style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              marginBottom: '24px',
              paddingBottom: '20px',
              borderBottom: '1px solid #E5E7EB',
              flexWrap: 'wrap',
              gap: '12px',
            }}>
              <p style={{
                fontSize: '13px',
                color: '#9CA3AF',
                letterSpacing: '1px',
                fontWeight: '500',
              }}>
                {loading
                  ? 'Chargement...'
                  : `${products.length} ARTICLE${products.length > 1 ? 'S' : ''}`}
              </p>

              <div style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
                {isMobile && (
                  <button
                    onClick={() => setFilterOpen(true)}
                    style={{
                      display: 'flex', alignItems: 'center', gap: '6px',
                      padding: '9px 16px', border: '1px solid #E5E7EB',
                      backgroundColor: '#fff', color: '#0D0D0D',
                      fontSize: '11px', fontWeight: '700',
                      letterSpacing: '1.5px', textTransform: 'uppercase',
                      cursor: 'pointer',
                    }}
                  >
                    <FiFilter size={13} /> Filtres
                  </button>
                )}
                <select
                  value={currentSort}
                  onChange={e => updateFilter('sort', e.target.value)}
                  style={{
                    padding: '9px 14px',
                    border: '1px solid #E5E7EB',
                    backgroundColor: '#fff',
                    fontSize: '11px', fontWeight: '700',
                    letterSpacing: '1px', textTransform: 'uppercase',
                    color: '#0D0D0D', cursor: 'pointer', outline: 'none',
                  }}
                >
                  <option value="">Trier</option>
                  <option value="price_asc">Prix ↑</option>
                  <option value="price_desc">Prix ↓</option>
                </select>
              </div>
            </div>

            {/* Filtres actifs */}
            {hasFilters && (
              <div style={{
                display: 'flex', gap: '8px', marginBottom: '20px',
                flexWrap: 'wrap', alignItems: 'center',
              }}>
                <span style={{ fontSize: '11px', color: '#9CA3AF', letterSpacing: '1px', textTransform: 'uppercase' }}>
                  Filtres actifs :
                </span>
                {currentCategory && (
                  <span style={filterTagStyle}>
                    {currentCatName || currentCategory}
                    <button onClick={() => updateFilter('category', '')} style={tagCloseStyle}>
                      <FiX size={10} />
                    </button>
                  </span>
                )}
                {currentSearch && (
                  <span style={filterTagStyle}>
                    "{currentSearch}"
                    <button onClick={() => updateFilter('search', '')} style={tagCloseStyle}>
                      <FiX size={10} />
                    </button>
                  </span>
                )}
                <button onClick={clearFilters} style={{
                  fontSize: '11px', color: '#E91E8C', background: 'none',
                  border: 'none', cursor: 'pointer', fontWeight: '700',
                  letterSpacing: '1px', textTransform: 'uppercase',
                }}>
                  Tout effacer
                </button>
              </div>
            )}

            {/* Grille */}
            {loading ? (
              <div style={{
                display: 'grid',
                gridTemplateColumns: isMobile
                  ? 'repeat(2, 1fr)'
                  : 'repeat(auto-fill, minmax(220px, 1fr))',
                gap: isMobile ? '12px' : '2px',
              }}>
                {Array(8).fill(0).map((_, i) => (
                  <div key={i} style={{
                    height: isMobile ? '280px' : '360px',
                    backgroundColor: '#F3F4F6',
                  }} className="animate-pulse" />
                ))}
              </div>
            ) : products.length === 0 ? (
              <div style={{
                textAlign: 'center', padding: '80px 20px',
                border: '1px solid #E5E7EB', backgroundColor: '#fff',
              }}>
                <p style={{
                  fontFamily: 'var(--font-display)',
                  fontSize: '24px', fontStyle: 'italic',
                  color: '#9CA3AF', marginBottom: '20px',
                }}>
                  Aucun article trouvé...
                </p>
                <button onClick={clearFilters} style={{
                  backgroundColor: '#E91E8C', color: '#fff',
                  padding: '12px 28px', border: 'none',
                  fontSize: '11px', fontWeight: '700',
                  letterSpacing: '2px', textTransform: 'uppercase',
                  cursor: 'pointer',
                }}>
                  Voir tout
                </button>
              </div>
            ) : (
              <>
                <div style={{
                  display: 'grid',
                  gridTemplateColumns: isMobile
                    ? 'repeat(2, 1fr)'
                    : 'repeat(auto-fill, minmax(220px, 1fr))',
                  gap: isMobile ? '12px' : '2px',
                }}>
                  {products.map((product, i) => (
                    <BoutiqueProductCard
                      key={product.id}
                      product={product}
                      addItem={addItem}
                      isMobile={isMobile}
                      index={i}
                    />
                  ))}
                </div>

                {/* Pagination */}
                {totalPages > 1 && (
                  <div style={{
                    display: 'flex',
                    justifyContent: 'center',
                    gap: '2px',
                    marginTop: '48px',
                  }}>
                    {Array(totalPages).fill(0).map((_, i) => (
                      <button
                        key={i}
                        onClick={() => updateFilter('page', String(i + 1))}
                        style={{
                          width: '44px', height: '44px',
                          border: 'none',
                          backgroundColor: currentPage === i + 1 ? '#E91E8C' : '#fff',
                          color: currentPage === i + 1 ? '#fff' : '#0D0D0D',
                          fontSize: '13px', fontWeight: '700',
                          cursor: 'pointer',
                          transition: 'all 0.2s',
                          outline: currentPage !== i + 1 ? '1px solid #E5E7EB' : 'none',
                        }}
                        onMouseEnter={e => {
                          if (currentPage !== i + 1) e.currentTarget.style.backgroundColor = '#FDF0F7'
                        }}
                        onMouseLeave={e => {
                          if (currentPage !== i + 1) e.currentTarget.style.backgroundColor = '#fff'
                        }}
                      >
                        {i + 1}
                      </button>
                    ))}
                  </div>
                )}
              </>
            )}
          </div>
        </div>
      </div>

      {/* Filtre mobile */}
      {filterOpen && (
        <div style={{
          position: 'fixed', inset: 0,
          backgroundColor: 'rgba(0,0,0,0.6)',
          zIndex: 2000,
          display: 'flex', alignItems: 'flex-end',
        }}>
          <div style={{
            backgroundColor: '#fff', width: '100%',
            maxHeight: '85vh', overflowY: 'auto',
            padding: '28px 20px',
          }}>
            <div style={{
              display: 'flex', justifyContent: 'space-between',
              alignItems: 'center', marginBottom: '24px',
            }}>
              <h3 style={{
                fontFamily: 'var(--font-display)',
                fontSize: '22px', fontWeight: '600',
              }}>
                Filtres
              </h3>
              <button onClick={() => setFilterOpen(false)} style={{
                background: 'none', border: 'none',
                cursor: 'pointer', color: '#6B7280',
              }}>
                <FiX size={24} />
              </button>
            </div>
            <SidebarFilter
              categories={categories}
              currentCategory={currentCategory}
              currentSort={currentSort}
              updateFilter={(k, v) => { updateFilter(k, v); setFilterOpen(false) }}
              clearFilters={() => { clearFilters(); setFilterOpen(false) }}
              hasFilters={hasFilters}
            />
          </div>
        </div>
      )}
    </div>
  )
}

/* ===== SIDEBAR FILTRES ===== */
const SidebarFilter = ({ categories, currentCategory, currentSort, updateFilter, clearFilters, hasFilters }) => {
  const [catsOpen, setCatsOpen] = useState(true)
  const [prixOpen, setPrixOpen] = useState(true)

  return (
    <div>
      {hasFilters && (
        <button onClick={clearFilters} style={{
          width: '100%', padding: '10px',
          backgroundColor: '#FDF0F7', color: '#E91E8C',
          border: '1px solid #E91E8C', cursor: 'pointer',
          fontSize: '11px', fontWeight: '700',
          letterSpacing: '1.5px', textTransform: 'uppercase',
          marginBottom: '20px', display: 'flex',
          alignItems: 'center', justifyContent: 'center', gap: '6px',
        }}>
          <FiX size={12} /> Effacer les filtres
        </button>
      )}

      {/* Collections */}
      <div style={{ marginBottom: '24px' }}>
        <button
          onClick={() => setCatsOpen(!catsOpen)}
          style={{
            width: '100%', display: 'flex',
            justifyContent: 'space-between', alignItems: 'center',
            padding: '0 0 12px',
            borderBottom: '1px solid #E5E7EB',
            background: 'none', border: 'none',
            borderBottom: '1px solid #E5E7EB',
            cursor: 'pointer', marginBottom: '12px',
          }}
        >
          <span style={{
            fontSize: '11px', fontWeight: '700',
            color: '#0D0D0D', letterSpacing: '2px',
            textTransform: 'uppercase',
          }}>
            Collections
          </span>
          <FiChevronDown
            size={14}
            style={{
              transform: catsOpen ? 'rotate(180deg)' : 'rotate(0)',
              transition: 'transform 0.2s',
              color: '#6B7280',
            }}
          />
        </button>

        {catsOpen && (
          <div>
            <button
              onClick={() => updateFilter('category', '')}
              style={filterBtnStyle(currentCategory === '')}
            >
              <span>Toutes</span>
              <span style={{
                fontSize: '10px',
                color: currentCategory === '' ? '#E91E8C' : '#9CA3AF',
              }}>
                {categories.reduce((sum, c) => sum + (c.products_count || 0), 0)}
              </span>
            </button>
            {categories.map(cat => (
              <button
                key={cat.id}
                onClick={() => updateFilter('category', cat.slug)}
                style={filterBtnStyle(currentCategory === cat.slug)}
              >
                <span style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <span style={{ fontSize: '14px' }}>{getCategoryEmoji(cat.slug)}</span>
                  {cat.name}
                </span>
                <span style={{
                  fontSize: '10px',
                  color: currentCategory === cat.slug ? '#E91E8C' : '#9CA3AF',
                }}>
                  {cat.products_count || 0}
                </span>
              </button>
            ))}
          </div>
        )}
      </div>

      {/* Prix */}
      <div>
        <button
          onClick={() => setPrixOpen(!prixOpen)}
          style={{
            width: '100%', display: 'flex',
            justifyContent: 'space-between', alignItems: 'center',
            padding: '0 0 12px',
            background: 'none', border: 'none',
            borderBottom: '1px solid #E5E7EB',
            cursor: 'pointer', marginBottom: '12px',
          }}
        >
          <span style={{
            fontSize: '11px', fontWeight: '700',
            color: '#0D0D0D', letterSpacing: '2px',
            textTransform: 'uppercase',
          }}>
            Prix
          </span>
          <FiChevronDown
            size={14}
            style={{
              transform: prixOpen ? 'rotate(180deg)' : 'rotate(0)',
              transition: 'transform 0.2s', color: '#6B7280',
            }}
          />
        </button>

        {prixOpen && (
          <div>
            <button
              onClick={() => updateFilter('sort', 'price_asc')}
              style={filterBtnStyle(currentSort === 'price_asc')}
            >
              Prix croissant ↑
            </button>
            <button
              onClick={() => updateFilter('sort', 'price_desc')}
              style={filterBtnStyle(currentSort === 'price_desc')}
            >
              Prix décroissant ↓
            </button>
          </div>
        )}
      </div>
    </div>
  )
}

/* ===== CARTE PRODUIT BOUTIQUE ===== */
const BoutiqueProductCard = ({ product, addItem, isMobile, index }) => {
  const [added, setAdded]  = useState(false)
  const { success, error } = useToast()

  const handleAdd = async (e) => {
    e.preventDefault()
    e.stopPropagation()
    const result = await addItem(product.id, 1, null, null)
    if (result.success) {
      setAdded(true)
      success(`${product.name} ajouté ! 🛍️`)
      setTimeout(() => setAdded(false), 2500)
    } else {
      error(result.message)
    }
  }

  return (
    <div style={{
      backgroundColor: '#fff',
      border: '1px solid #E5E7EB',
      overflow: 'hidden',
      transition: 'all 0.3s',
    }}
    onMouseEnter={e => {
      e.currentTarget.style.boxShadow = '0 12px 40px rgba(0,0,0,0.12)'
      e.currentTarget.style.transform = 'translateY(-4px)'
    }}
    onMouseLeave={e => {
      e.currentTarget.style.boxShadow = 'none'
      e.currentTarget.style.transform = 'translateY(0)'
    }}>

      <Link to={`/produit/${product.slug}`}>
        <div style={{
          height: isMobile ? '200px' : '300px',
          backgroundColor: '#FDF0F7',
          position: 'relative',
          overflow: 'hidden',
        }}>
          {product.image ? (
            <img
              src={`http://localhost:8000/storage/${product.image}`}
              alt={product.name}
              style={{
                width: '100%', height: '100%',
                objectFit: 'cover', objectPosition: 'center top',
                transition: 'transform 0.6s ease',
              }}
              onMouseEnter={e => e.currentTarget.style.transform = 'scale(1.06)'}
              onMouseLeave={e => e.currentTarget.style.transform = 'scale(1)'}
            />
          ) : (
            <div style={{
              width: '100%', height: '100%',
              display: 'flex', alignItems: 'center',
              justifyContent: 'center', fontSize: '60px',
            }}>
              {getCategoryEmoji(product.category?.slug)}
            </div>
          )}

          {/* Badges */}
          <div style={{
            position: 'absolute', top: '12px', left: '12px',
            display: 'flex', flexDirection: 'column', gap: '4px',
          }}>
            {product.stock === 0 && (
              <span style={{
                backgroundColor: '#0D0D0D', color: '#fff',
                padding: '4px 8px', fontSize: '9px',
                fontWeight: '700', letterSpacing: '1.5px',
                textTransform: 'uppercase',
              }}>
                ÉPUISÉ
              </span>
            )}
            {product.is_featured && product.stock > 0 && (
              <span style={{
                backgroundColor: '#E91E8C', color: '#fff',
                padding: '4px 8px', fontSize: '9px',
                fontWeight: '700', letterSpacing: '1.5px',
                textTransform: 'uppercase',
              }}>
                FAVORI
              </span>
            )}
          </div>

          {/* Bouton ajout au hover */}
          <div style={{
            position: 'absolute', bottom: '0',
            left: 0, right: 0,
            backgroundColor: product.stock === 0 ? '#6B7280' : '#E91E8C',
            padding: '12px',
            display: 'flex', alignItems: 'center',
            justifyContent: 'center', gap: '8px',
            transform: 'translateY(100%)',
            transition: 'transform 0.3s ease',
          }}
          className="card-add-btn"
          >
            <FiShoppingBag size={13} color="#fff" />
            <span style={{
              fontSize: '11px', fontWeight: '700',
              color: '#fff', letterSpacing: '1.5px',
              textTransform: 'uppercase',
            }}>
              {added ? 'Ajouté !' : 'Ajouter au panier'}
            </span>
          </div>
        </div>
      </Link>

      {/* Infos produit */}
      <div style={{
        padding: isMobile ? '12px' : '16px 18px',
        borderTop: '1px solid #F3F4F6',
      }}>
        <p style={{
          fontSize: '9px', color: '#E91E8C',
          fontWeight: '700', letterSpacing: '2px',
          textTransform: 'uppercase', marginBottom: '4px',
        }}>
          {product.category?.name}
        </p>
        <div style={{
          display: 'flex', justifyContent: 'space-between',
          alignItems: 'flex-start', gap: '8px',
        }}>
          <Link to={`/produit/${product.slug}`} style={{ flex: 1 }}>
            <h3 style={{
              fontFamily: 'var(--font-display)',
              fontSize: isMobile ? '13px' : '15px',
              fontWeight: '600', color: '#0D0D0D',
              lineHeight: '1.3', marginBottom: '8px',
            }}>
              {product.name}
            </h3>
          </Link>
        </div>
        <div style={{
          display: 'flex', justifyContent: 'space-between',
          alignItems: 'center',
        }}>
          <p style={{
            fontFamily: 'var(--font-display)',
            fontSize: isMobile ? '14px' : '16px',
            fontWeight: '700', color: '#0D0D0D',
          }}>
            {Number(product.price).toLocaleString()}
            <span style={{ fontSize: '10px', fontWeight: '400' }}> FCFA</span>
          </p>
          <button
            onClick={handleAdd}
            disabled={product.stock === 0}
            style={{
              backgroundColor: added ? '#10B981' : '#E91E8C',
              color: '#fff', border: 'none',
              padding: '8px 14px', fontSize: '11px',
              fontWeight: '700', letterSpacing: '1px',
              textTransform: 'uppercase',
              cursor: product.stock === 0 ? 'not-allowed' : 'pointer',
              transition: 'all 0.3s',
              opacity: product.stock === 0 ? 0.5 : 1,
              display: 'flex', alignItems: 'center', gap: '6px',
            }}
          >
            <FiShoppingBag size={12} />
            {added ? '✓' : '+'}
          </button>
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

const filterBtnStyle = (active) => ({
  display: 'flex', alignItems: 'center',
  justifyContent: 'space-between',
  width: '100%', textAlign: 'left',
  padding: '10px 12px',
  border: 'none',
  backgroundColor: active ? '#FDF0F7' : 'transparent',
  color: active ? '#E91E8C' : '#0D0D0D',
  fontWeight: active ? '700' : '400',
  fontSize: '13px', cursor: 'pointer',
  marginBottom: '2px', transition: 'all 0.15s',
  borderLeft: active ? '2px solid #E91E8C' : '2px solid transparent',
})

const filterTagStyle = {
  display: 'inline-flex', alignItems: 'center', gap: '6px',
  backgroundColor: '#0D0D0D', color: '#fff',
  padding: '4px 12px', fontSize: '10px',
  fontWeight: '700', letterSpacing: '1px',
  textTransform: 'uppercase',
}

const tagCloseStyle = {
  background: 'none', border: 'none', cursor: 'pointer',
  color: '#fff', display: 'flex', alignItems: 'center', padding: 0,
}

export default Boutique