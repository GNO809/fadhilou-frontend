import { useState, useEffect } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../../context/AuthContext'
import { useToast } from '../../components/Toast'
import ImageUpload from '../../components/ImageUpload'
import api from '../../api/axios'
import {
  FiPackage, FiShoppingBag, FiUsers, FiTrendingUp,
  FiPlus, FiEdit, FiTrash2, FiCheck, FiX
} from 'react-icons/fi'

const Admin = () => {
  const { user, isAdmin } = useAuth()
  const navigate          = useNavigate()
  const { success, error: toastError } = useToast()
  const [activeTab, setActiveTab]     = useState('dashboard')
  const [stats, setStats]             = useState(null)
  const [orders, setOrders]           = useState([])
  const [products, setProducts]       = useState([])
  const [categories, setCategories]   = useState([])
  const [loading, setLoading]         = useState(true)

  useEffect(() => {
    if (!user || !isAdmin()) { navigate('/'); return }
    fetchData()
  }, [user])

  const fetchData = async () => {
    try {
      const [ordersRes, productsRes, catsRes] = await Promise.all([
        api.get('/admin/orders'),
        api.get('/products'),
        api.get('/categories'),
      ])
      const allOrders   = ordersRes.data.data   || ordersRes.data
      const allProducts = productsRes.data.data || productsRes.data
      setOrders(allOrders)
      setProducts(allProducts)
      setCategories(catsRes.data)
      setStats({
        totalOrders:   allOrders.length,
        totalRevenue:  allOrders
          .filter(o => o.status !== 'cancelled')
          .reduce((sum, o) => sum + Number(o.total_amount), 0),
        pendingOrders: allOrders.filter(o => o.status === 'pending').length,
        totalProducts: allProducts.length,
      })
    } catch (err) {
      console.error(err)
    } finally {
      setLoading(false)
    }
  }

  if (loading) return (
    <div style={{ textAlign: 'center', padding: '100px', color: '#E91E8C' }}>
      <div className="spinner" style={{ margin: '0 auto 16px' }} />
      Chargement...
    </div>
  )

  return (
    <div style={{ display: 'flex', minHeight: '100vh', backgroundColor: '#F9F5F0' }}
      className="admin-layout">

      {/* SIDEBAR */}
      <aside className="admin-sidebar" style={{
        width: '240px', backgroundColor: '#1A1A1A',
        padding: '24px 0', flexShrink: 0,
        position: 'sticky', top: 0,
        height: '100vh', overflowY: 'auto',
      }}>
        <div style={{
          padding: '0 20px 24px',
          borderBottom: '1px solid #2D2D2D',
        }}>
          <h2 style={{
            color: '#E91E8C', fontSize: '18px',
            fontWeight: '800', fontFamily: 'Georgia, serif',
          }}>
            Fadhilou Hijab
          </h2>
          <p style={{ color: '#9CA3AF', fontSize: '12px', margin: '4px 0 0' }}>
            Admin — {user?.name}
          </p>
        </div>

        <nav style={{ padding: '16px 12px' }}>
          {[
            { key: 'dashboard',  label: 'Dashboard',  icon: <FiTrendingUp size={16} />  },
            { key: 'orders',     label: 'Commandes',  icon: <FiPackage size={16} />     },
            { key: 'products',   label: 'Produits',   icon: <FiShoppingBag size={16} /> },
            { key: 'categories', label: 'Catégories', icon: <FiUsers size={16} />       },
          ].map(tab => (
            <button key={tab.key} onClick={() => setActiveTab(tab.key)} style={{
              display: 'flex', alignItems: 'center', gap: '10px',
              width: '100%', padding: '12px 14px', borderRadius: '10px',
              border: 'none',
              backgroundColor: activeTab === tab.key ? '#E91E8C' : 'transparent',
              color: activeTab === tab.key ? '#fff' : '#9CA3AF',
              fontSize: '14px', fontWeight: activeTab === tab.key ? '700' : '400',
              cursor: 'pointer', marginBottom: '4px',
              textAlign: 'left', transition: 'all 0.2s',
            }}>
              {tab.icon} {tab.label}
            </button>
          ))}
          <div style={{ borderTop: '1px solid #2D2D2D', marginTop: '16px', paddingTop: '16px' }}>
            <Link to="/" style={{
              display: 'flex', alignItems: 'center', gap: '10px',
              padding: '12px 14px', color: '#9CA3AF', fontSize: '14px', borderRadius: '10px',
            }}>
              ← Voir la boutique
            </Link>
          </div>
        </nav>
      </aside>

      {/* CONTENU */}
      <main style={{ flex: 1, padding: '32px', overflowX: 'hidden' }}>

        {/* DASHBOARD */}
        {activeTab === 'dashboard' && (
          <div className="animate-fade">
            <h1 style={{ fontSize: '28px', fontWeight: '800', color: '#1A1A1A', marginBottom: '8px' }}>
              Bonjour Dior 👋
            </h1>
            <p style={{ color: '#6B7280', marginBottom: '32px' }}>
              Voici un aperçu de votre boutique
            </p>

            <div style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fill, minmax(200px, 1fr))',
              gap: '16px', marginBottom: '40px',
            }}>
              {[
                { label: 'Commandes totales', value: stats?.totalOrders || 0,                                          icon: <FiPackage size={24} />,    color: '#E91E8C', bg: '#FDF0F7' },
                { label: 'Revenus totaux',    value: `${(stats?.totalRevenue || 0).toLocaleString()} FCFA`,            icon: <FiTrendingUp size={24} />, color: '#10B981', bg: '#D1FAE5' },
                { label: 'En attente',        value: stats?.pendingOrders || 0,                                        icon: <FiPackage size={24} />,    color: '#F59E0B', bg: '#FEF3C7' },
                { label: 'Produits actifs',   value: stats?.totalProducts || 0,                                        icon: <FiShoppingBag size={24} />,color: '#3B82F6', bg: '#DBEAFE' },
              ].map((stat, i) => (
                <div key={i} style={{
                  backgroundColor: '#fff', borderRadius: '16px',
                  padding: '20px', border: '1px solid #F3F4F6',
                }}>
                  <div style={{
                    width: '48px', height: '48px', borderRadius: '12px',
                    backgroundColor: stat.bg, display: 'flex',
                    alignItems: 'center', justifyContent: 'center',
                    color: stat.color, marginBottom: '12px',
                  }}>
                    {stat.icon}
                  </div>
                  <p style={{ color: '#6B7280', fontSize: '13px', margin: '0 0 4px' }}>{stat.label}</p>
                  <p style={{ fontSize: '22px', fontWeight: '800', color: '#1A1A1A', margin: 0 }}>{stat.value}</p>
                </div>
              ))}
            </div>

            <div style={{
              backgroundColor: '#fff', borderRadius: '20px',
              padding: '24px', border: '1px solid #F3F4F6',
            }}>
              <div style={{
                display: 'flex', justifyContent: 'space-between',
                alignItems: 'center', marginBottom: '20px',
              }}>
                <h3 style={{ fontWeight: '700', fontSize: '16px' }}>Dernières commandes</h3>
                <button onClick={() => setActiveTab('orders')} style={{
                  color: '#E91E8C', background: 'none', border: 'none',
                  cursor: 'pointer', fontWeight: '600', fontSize: '13px',
                }}>
                  Voir tout →
                </button>
              </div>
              <OrdersTable orders={orders.slice(0, 5)} onStatusUpdate={fetchData} />
            </div>
          </div>
        )}

        {activeTab === 'orders' && (
          <div className="animate-fade">
            <h2 style={{ fontSize: '24px', fontWeight: '800', marginBottom: '24px' }}>
              Gestion des commandes
            </h2>
            <div style={{
              backgroundColor: '#fff', borderRadius: '20px',
              padding: '24px', border: '1px solid #F3F4F6',
            }}>
              <OrdersTable orders={orders} onStatusUpdate={fetchData} />
            </div>
          </div>
        )}

        {activeTab === 'products' && (
          <ProductsPanel products={products} categories={categories} onRefresh={fetchData} />
        )}

        {activeTab === 'categories' && (
          <CategoriesPanel categories={categories} onRefresh={fetchData} />
        )}
      </main>
    </div>
  )
}

// TABLEAU COMMANDES
const OrdersTable = ({ orders, onStatusUpdate }) => {
  const { success } = useToast()

  const statusColors = {
    pending:    { color: '#F59E0B', bg: '#FEF3C7' },
    paid:       { color: '#10B981', bg: '#D1FAE5' },
    processing: { color: '#3B82F6', bg: '#DBEAFE' },
    shipped:    { color: '#8B5CF6', bg: '#EDE9FE' },
    delivered:  { color: '#10B981', bg: '#D1FAE5' },
    cancelled:  { color: '#EF4444', bg: '#FEE2E2' },
  }

  const statusLabels = {
    pending:    'En attente',
    paid:       'Payé',
    processing: 'En préparation',
    shipped:    'Expédié',
    delivered:  'Livré',
    cancelled:  'Annulé',
  }

  const updateStatus = async (orderId, status) => {
    try {
      await api.put(`/admin/orders/${orderId}/status`, { status })
      success(`Statut mis à jour : ${statusLabels[status]}`)
      onStatusUpdate()
    } catch {
      alert('Erreur lors de la mise à jour')
    }
  }

  return (
    <div style={{ overflowX: 'auto' }}>
      <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '14px' }}>
        <thead>
          <tr style={{ borderBottom: '2px solid #F3F4F6' }}>
            {['Commande', 'Cliente', 'Total', 'Paiement', 'Statut', 'Date', 'Action'].map(h => (
              <th key={h} style={{
                padding: '10px 12px', textAlign: 'left',
                color: '#6B7280', fontWeight: '600',
                fontSize: '12px', textTransform: 'uppercase', letterSpacing: '0.5px',
              }}>
                {h}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {orders.map(order => {
            const sc = statusColors[order.status] || statusColors.pending
            return (
              <tr key={order.id} style={{ borderBottom: '1px solid #F9F5F0', transition: 'background 0.15s' }}
                onMouseEnter={e => e.currentTarget.style.backgroundColor = '#FAFAFA'}
                onMouseLeave={e => e.currentTarget.style.backgroundColor = 'transparent'}
              >
                <td style={{ padding: '12px' }}>
                  <span style={{ fontWeight: '700', color: '#E91E8C', fontSize: '13px' }}>
                    {order.order_number}
                  </span>
                </td>
                <td style={{ padding: '12px' }}>
                  <p style={{ margin: 0, fontWeight: '600', fontSize: '13px' }}>
                    {order.user?.name || order.guest_name || 'Invité'}
                  </p>
                  <p style={{ margin: 0, color: '#9CA3AF', fontSize: '11px' }}>{order.phone}</p>
                </td>
                <td style={{ padding: '12px', fontWeight: '700', color: '#E91E8C' }}>
                  {Number(order.total_amount).toLocaleString()} FCFA
                </td>
                <td style={{ padding: '12px', color: '#6B7280', fontSize: '12px' }}>
                  {order.payment_method === 'wave' ? '📱 Wave' :
                   order.payment_method === 'orange_money' ? '🟠 Orange' : '💵 Cash'}
                </td>
                <td style={{ padding: '12px' }}>
                  <span style={{
                    backgroundColor: sc.bg, color: sc.color,
                    padding: '4px 10px', borderRadius: '20px',
                    fontSize: '11px', fontWeight: '700',
                  }}>
                    {statusLabels[order.status]}
                  </span>
                </td>
                <td style={{ padding: '12px', color: '#6B7280', fontSize: '12px' }}>
                  {new Date(order.created_at).toLocaleDateString('fr-FR')}
                </td>
                <td style={{ padding: '12px' }}>
                  <select
                    value={order.status}
                    onChange={e => updateStatus(order.id, e.target.value)}
                    style={{
                      padding: '6px 10px', borderRadius: '8px',
                      border: '1.5px solid #E5E7EB', fontSize: '12px',
                      cursor: 'pointer', backgroundColor: '#fff',
                    }}
                  >
                    {Object.entries(statusLabels).map(([val, label]) => (
                      <option key={val} value={val}>{label}</option>
                    ))}
                  </select>
                </td>
              </tr>
            )
          })}
        </tbody>
      </table>
      {orders.length === 0 && (
        <p style={{ textAlign: 'center', color: '#6B7280', padding: '40px' }}>
          Aucune commande pour l'instant
        </p>
      )}
    </div>
  )
}

// GESTION PRODUITS
const ProductsPanel = ({ products, categories, onRefresh }) => {
  const { success, error: toastError } = useToast()
  const [showForm, setShowForm]       = useState(false)
  const [editProduct, setEditProduct] = useState(null)
  const [form, setForm] = useState({
    name: '', category_id: '', price: '', stock: '',
    description: '', is_featured: false, sizes: '', colors: '', image: '',
  })
  const [loading, setLoading] = useState(false)
  const [error, setError]     = useState('')

  const openCreate = () => {
    setEditProduct(null)
    setForm({ name: '', category_id: '', price: '', stock: '', description: '', is_featured: false, sizes: '', colors: '', image: '' })
    setShowForm(true)
  }

  const openEdit = (product) => {
    setEditProduct(product)
    setForm({
      name:        product.name,
      category_id: product.category_id,
      price:       product.price,
      stock:       product.stock,
      description: product.description || '',
      is_featured: product.is_featured,
      sizes:       product.sizes?.join(', ')  || '',
      colors:      product.colors?.join(', ') || '',
      image:       product.image || '',
    })
    setShowForm(true)
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)
    setError('')
    try {
      const data = {
        ...form,
        sizes:  form.sizes  ? form.sizes.split(',').map(s => s.trim())  : [],
        colors: form.colors ? form.colors.split(',').map(c => c.trim()) : [],
      }
      if (editProduct) {
        await api.put(`/admin/products/${editProduct.id}`, data)
        success('Produit mis à jour !')
      } else {
        await api.post('/admin/products', data)
        success('Produit créé avec succès !')
      }
      setShowForm(false)
      onRefresh()
    } catch (err) {
      const msg = err.response?.data?.message || 'Erreur lors de la sauvegarde'
      setError(msg)
      toastError(msg)
    } finally {
      setLoading(false)
    }
  }

  const handleDelete = async (id) => {
    if (!window.confirm('Désactiver ce produit ?')) return
    try {
      await api.delete(`/admin/products/${id}`)
      success('Produit désactivé !')
      onRefresh()
    } catch {
      toastError('Erreur lors de la suppression')
    }
  }

  return (
    <div className="animate-fade">
      <div style={{
        display: 'flex', justifyContent: 'space-between',
        alignItems: 'center', marginBottom: '24px',
      }}>
        <h2 style={{ fontSize: '24px', fontWeight: '800' }}>Gestion des produits</h2>
        <button onClick={openCreate} style={{
          display: 'flex', alignItems: 'center', gap: '8px',
          backgroundColor: '#E91E8C', color: '#fff', border: 'none',
          borderRadius: '12px', padding: '12px 20px',
          fontSize: '14px', fontWeight: '700', cursor: 'pointer',
        }}>
          <FiPlus size={16} /> Nouveau produit
        </button>
      </div>

      {showForm && (
        <div style={{
          backgroundColor: '#fff', borderRadius: '20px',
          padding: '28px', marginBottom: '24px',
          border: '2px solid #E91E8C',
        }}>
          <h3 style={{ fontWeight: '700', fontSize: '18px', marginBottom: '20px' }}>
            {editProduct ? '✏️ Modifier le produit' : '➕ Nouveau produit'}
          </h3>
          {error && (
            <div style={{
              backgroundColor: '#FEF2F2', color: '#EF4444',
              padding: '12px', borderRadius: '10px', marginBottom: '16px', fontSize: '14px',
            }}>
              {error}
            </div>
          )}
          <form onSubmit={handleSubmit}>
            <div style={{ marginBottom: '20px' }}>
              <ImageUpload
                value={form.image}
                onChange={(path) => setForm({ ...form, image: path })}
                label="Photo du produit"
              />
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px', marginBottom: '16px' }}>
              <div>
                <label style={labelStyle}>Nom du produit *</label>
                <input type="text" value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} required className="input" placeholder="Ex: Robe Élégance Rose" />
              </div>
              <div>
                <label style={labelStyle}>Catégorie *</label>
                <select value={form.category_id} onChange={e => setForm({ ...form, category_id: e.target.value })} required className="input">
                  <option value="">Choisir une catégorie</option>
                  {categories.map(cat => (
                    <option key={cat.id} value={cat.id}>{cat.name}</option>
                  ))}
                </select>
              </div>
              <div>
                <label style={labelStyle}>Prix (FCFA) *</label>
                <input type="number" value={form.price} onChange={e => setForm({ ...form, price: e.target.value })} required className="input" placeholder="Ex: 15000" />
              </div>
              <div>
                <label style={labelStyle}>Stock *</label>
                <input type="number" value={form.stock} onChange={e => setForm({ ...form, stock: e.target.value })} required className="input" placeholder="Ex: 10" />
              </div>
              <div>
                <label style={labelStyle}>Tailles (séparées par virgule)</label>
                <input type="text" value={form.sizes} onChange={e => setForm({ ...form, sizes: e.target.value })} className="input" placeholder="S, M, L, XL" />
              </div>
              <div>
                <label style={labelStyle}>Couleurs (séparées par virgule)</label>
                <input type="text" value={form.colors} onChange={e => setForm({ ...form, colors: e.target.value })} className="input" placeholder="Noir, Rose, Blanc" />
              </div>
            </div>
            <div style={{ marginBottom: '16px' }}>
              <label style={labelStyle}>Description</label>
              <textarea value={form.description} onChange={e => setForm({ ...form, description: e.target.value })} rows={3} className="input" style={{ resize: 'none' }} placeholder="Description du produit..." />
            </div>
            <div style={{ marginBottom: '24px' }}>
              <label style={{ display: 'flex', alignItems: 'center', gap: '10px', cursor: 'pointer', fontSize: '14px', fontWeight: '600' }}>
                <input type="checkbox" checked={form.is_featured} onChange={e => setForm({ ...form, is_featured: e.target.checked })} style={{ width: '18px', height: '18px', cursor: 'pointer' }} />
                Mettre en avant sur la page d'accueil ⭐
              </label>
            </div>
            <div style={{ display: 'flex', gap: '12px' }}>
              <button type="submit" disabled={loading} style={{
                backgroundColor: '#E91E8C', color: '#fff', border: 'none',
                borderRadius: '12px', padding: '12px 28px',
                fontSize: '15px', fontWeight: '700', cursor: 'pointer',
                opacity: loading ? 0.7 : 1,
              }}>
                {loading ? 'Sauvegarde...' : editProduct ? '✅ Modifier' : '➕ Créer'}
              </button>
              <button type="button" onClick={() => setShowForm(false)} style={{
                backgroundColor: 'transparent', color: '#6B7280',
                border: '1.5px solid #E5E7EB', borderRadius: '12px',
                padding: '12px 24px', fontSize: '15px', cursor: 'pointer',
              }}>
                Annuler
              </button>
            </div>
          </form>
        </div>
      )}

      <div style={{ backgroundColor: '#fff', borderRadius: '20px', padding: '24px', border: '1px solid #F3F4F6' }}>
        <div style={{ overflowX: 'auto' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '14px' }}>
            <thead>
              <tr style={{ borderBottom: '2px solid #F3F4F6' }}>
                {['Photo', 'Produit', 'Catégorie', 'Prix', 'Stock', 'Vedette', 'Actions'].map(h => (
                  <th key={h} style={{
                    padding: '10px 12px', textAlign: 'left',
                    color: '#6B7280', fontWeight: '600',
                    fontSize: '12px', textTransform: 'uppercase',
                  }}>
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {products.map(product => (
                <tr key={product.id} style={{ borderBottom: '1px solid #F9F5F0' }}
                  onMouseEnter={e => e.currentTarget.style.backgroundColor = '#FAFAFA'}
                  onMouseLeave={e => e.currentTarget.style.backgroundColor = 'transparent'}
                >
                  <td style={{ padding: '12px' }}>
                    <div style={{
                      width: '48px', height: '48px', borderRadius: '8px',
                      backgroundColor: '#FDF0F7', overflow: 'hidden',
                      display: 'flex', alignItems: 'center', justifyContent: 'center',
                    }}>
                      {product.image ? (
                        <img src={`http://localhost:8000/storage/${product.image}`} alt={product.name} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                      ) : (
                        <span style={{ fontSize: '20px' }}>{getCategoryEmoji(product.category?.slug)}</span>
                      )}
                    </div>
                  </td>
                  <td style={{ padding: '12px' }}>
                    <p style={{ fontWeight: '700', margin: 0, fontSize: '14px' }}>{product.name}</p>
                  </td>
                  <td style={{ padding: '12px', color: '#6B7280', fontSize: '13px' }}>
                    {product.category?.name}
                  </td>
                  <td style={{ padding: '12px', fontWeight: '700', color: '#E91E8C' }}>
                    {Number(product.price).toLocaleString()} FCFA
                  </td>
                  <td style={{ padding: '12px' }}>
                    <span style={{
                      backgroundColor: product.stock > 0 ? '#D1FAE5' : '#FEE2E2',
                      color: product.stock > 0 ? '#065F46' : '#991B1B',
                      padding: '3px 10px', borderRadius: '20px',
                      fontSize: '12px', fontWeight: '700',
                    }}>
                      {product.stock > 0 ? `${product.stock} dispo` : 'Rupture'}
                    </span>
                  </td>
                  <td style={{ padding: '12px' }}>
                    {product.is_featured
                      ? <span style={{ color: '#E91E8C', fontWeight: '700' }}>⭐ Oui</span>
                      : <span style={{ color: '#9CA3AF' }}>Non</span>}
                  </td>
                  <td style={{ padding: '12px' }}>
                    <div style={{ display: 'flex', gap: '8px' }}>
                      <button onClick={() => openEdit(product)} style={{
                        backgroundColor: '#EDE9FE', color: '#7C3AED',
                        border: 'none', borderRadius: '8px',
                        padding: '7px 10px', cursor: 'pointer',
                        display: 'flex', alignItems: 'center',
                      }}>
                        <FiEdit size={13} />
                      </button>
                      <button onClick={() => handleDelete(product.id)} style={{
                        backgroundColor: '#FEE2E2', color: '#EF4444',
                        border: 'none', borderRadius: '8px',
                        padding: '7px 10px', cursor: 'pointer',
                        display: 'flex', alignItems: 'center',
                      }}>
                        <FiTrash2 size={13} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          {products.length === 0 && (
            <p style={{ textAlign: 'center', color: '#6B7280', padding: '40px' }}>
              Aucun produit — créez votre premier produit !
            </p>
          )}
        </div>
      </div>
    </div>
  )
}

// GESTION CATÉGORIES
const CategoriesPanel = ({ categories, onRefresh }) => {
  const { success, error: toastError } = useToast()
  const [showForm, setShowForm] = useState(false)
  const [editCat, setEditCat]   = useState(null)
  const [form, setForm]         = useState({ name: '', description: '' })
  const [loading, setLoading]   = useState(false)

  const openCreate = () => {
    setEditCat(null)
    setForm({ name: '', description: '' })
    setShowForm(true)
  }

  const openEdit = (cat) => {
    setEditCat(cat)
    setForm({ name: cat.name, description: cat.description || '' })
    setShowForm(true)
  }

  const handleDelete = async (cat) => {
    if (!window.confirm(`Supprimer la catégorie "${cat.name}" ?`)) return
    try {
      await api.delete(`/admin/categories/${cat.id}`)
      success('Catégorie supprimée !')
      onRefresh()
    } catch {
      toastError('Impossible de supprimer cette catégorie')
    }
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)
    try {
      if (editCat) {
        await api.put(`/admin/categories/${editCat.id}`, form)
        success('Catégorie mise à jour !')
      } else {
        await api.post('/admin/categories', form)
        success('Catégorie créée !')
      }
      setShowForm(false)
      setEditCat(null)
      setForm({ name: '', description: '' })
      onRefresh()
    } catch {
      toastError('Erreur lors de la sauvegarde')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="animate-fade">
      <div style={{
        display: 'flex', justifyContent: 'space-between',
        alignItems: 'center', marginBottom: '24px',
      }}>
        <h2 style={{ fontSize: '24px', fontWeight: '800' }}>Catégories</h2>
        <button onClick={openCreate} style={{
          display: 'flex', alignItems: 'center', gap: '8px',
          backgroundColor: '#E91E8C', color: '#fff', border: 'none',
          borderRadius: '12px', padding: '12px 20px',
          fontSize: '14px', fontWeight: '700', cursor: 'pointer',
        }}>
          <FiPlus size={16} /> Nouvelle catégorie
        </button>
      </div>

      {showForm && (
        <div style={{
          backgroundColor: '#fff', borderRadius: '20px',
          padding: '24px', marginBottom: '24px',
          border: '2px solid #E91E8C',
        }}>
          <h3 style={{ fontWeight: '700', fontSize: '18px', marginBottom: '20px' }}>
            {editCat ? '✏️ Modifier la catégorie' : '➕ Nouvelle catégorie'}
          </h3>
          <form onSubmit={handleSubmit}>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px', marginBottom: '16px' }}>
              <div>
                <label style={labelStyle}>Nom *</label>
                <input
                  type="text" value={form.name} required
                  onChange={e => setForm({ ...form, name: e.target.value })}
                  className="input" placeholder="Ex: Robes de Cérémonie"
                />
              </div>
              <div>
                <label style={labelStyle}>Description</label>
                <input
                  type="text" value={form.description}
                  onChange={e => setForm({ ...form, description: e.target.value })}
                  className="input" placeholder="Description de la catégorie"
                />
              </div>
            </div>
            <div style={{ display: 'flex', gap: '12px' }}>
              <button type="submit" disabled={loading} style={{
                backgroundColor: '#E91E8C', color: '#fff', border: 'none',
                borderRadius: '12px', padding: '11px 24px',
                fontWeight: '700', cursor: 'pointer', fontSize: '14px',
                opacity: loading ? 0.7 : 1,
              }}>
                {loading ? 'Sauvegarde...' : editCat ? '✅ Modifier' : '➕ Créer'}
              </button>
              <button type="button" onClick={() => { setShowForm(false); setEditCat(null) }} style={{
                backgroundColor: 'transparent', color: '#6B7280',
                border: '1.5px solid #E5E7EB', borderRadius: '12px',
                padding: '11px 20px', cursor: 'pointer', fontSize: '14px',
              }}>
                Annuler
              </button>
            </div>
          </form>
        </div>
      )}

      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fill, minmax(180px, 1fr))',
        gap: '16px',
      }}>
        {categories.map(cat => (
          <div key={cat.id} style={{
            backgroundColor: '#fff', borderRadius: '16px',
            padding: '20px', border: '1px solid #F3F4F6',
            textAlign: 'center', transition: 'all 0.2s',
            position: 'relative', cursor: 'default',
          }}
          onMouseEnter={e => {
            e.currentTarget.style.borderColor = '#E91E8C'
            e.currentTarget.style.transform = 'translateY(-3px)'
            e.currentTarget.style.boxShadow = '0 8px 24px rgba(233,30,140,0.1)'
          }}
          onMouseLeave={e => {
            e.currentTarget.style.borderColor = '#F3F4F6'
            e.currentTarget.style.transform = 'translateY(0)'
            e.currentTarget.style.boxShadow = 'none'
          }}>

            {/* Boutons */}
            <div style={{
              position: 'absolute', top: '10px', right: '10px',
              display: 'flex', gap: '6px',
            }}>
              <button
                onClick={() => openEdit(cat)}
                title="Modifier"
                style={{
                  backgroundColor: '#EDE9FE', color: '#7C3AED',
                  border: 'none', borderRadius: '8px',
                  padding: '6px 8px', cursor: 'pointer',
                  display: 'flex', alignItems: 'center',
                  transition: 'all 0.2s',
                }}
                onMouseEnter={e => e.currentTarget.style.backgroundColor = '#DDD6FE'}
                onMouseLeave={e => e.currentTarget.style.backgroundColor = '#EDE9FE'}
              >
                <FiEdit size={12} />
              </button>
              <button
                onClick={() => handleDelete(cat)}
                title="Supprimer"
                style={{
                  backgroundColor: '#FEE2E2', color: '#EF4444',
                  border: 'none', borderRadius: '8px',
                  padding: '6px 8px', cursor: 'pointer',
                  display: 'flex', alignItems: 'center',
                  transition: 'all 0.2s',
                }}
                onMouseEnter={e => e.currentTarget.style.backgroundColor = '#FECACA'}
                onMouseLeave={e => e.currentTarget.style.backgroundColor = '#FEE2E2'}
              >
                <FiTrash2 size={12} />
              </button>
            </div>

            <p style={{ fontSize: '32px', marginBottom: '8px', marginTop: '8px' }}>
              {getCategoryEmoji(cat.slug)}
            </p>
            <p style={{ fontWeight: '700', fontSize: '15px', margin: '0 0 4px' }}>
              {cat.name}
            </p>
            <p style={{ color: '#E91E8C', fontSize: '13px', margin: 0 }}>
              {cat.products_count || 0} produits
            </p>
          </div>
        ))}
      </div>
    </div>
  )
}

const getCategoryEmoji = (slug) => {
  const map = {
    'robes':               '',
    'ensembles':           '',
    'lahassayes':          '',
    'kamil':               '',
    'sidiada':             '',
    'voiles':              '',
    'accessoires':         '',
    'nouvelle-collection': '',
    'robes-ceremonie':     '',
    'abaya-khimar':        '',
    'himar-voiles':        '',
    'box-cadeaux':         '',
  }
  
}

const labelStyle = {
  display: 'block', fontSize: '14px',
  fontWeight: '600', color: '#1A1A1A', marginBottom: '6px',
}

export default Admin