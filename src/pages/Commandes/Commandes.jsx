import { useState, useEffect } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { getOrders } from '../../api/orders'
import { useAuth } from '../../context/AuthContext'
import { FiPackage, FiArrowRight, FiClock, FiCheck, FiTruck, FiX } from 'react-icons/fi'

const statusConfig = {
  pending:    { label: 'En attente',     color: '#F59E0B', bg: '#FEF3C7', icon: <FiClock size={13} />   },
  paid:       { label: 'Payé',           color: '#10B981', bg: '#D1FAE5', icon: <FiCheck size={13} />   },
  processing: { label: 'En préparation', color: '#3B82F6', bg: '#DBEAFE', icon: <FiPackage size={13} /> },
  shipped:    { label: 'Expédié',        color: '#8B5CF6', bg: '#EDE9FE', icon: <FiTruck size={13} />   },
  delivered:  { label: 'Livré',          color: '#10B981', bg: '#D1FAE5', icon: <FiCheck size={13} />   },
  cancelled:  { label: 'Annulé',         color: '#EF4444', bg: '#FEE2E2', icon: <FiX size={13} />       },
}

const Commandes = () => {
  const [orders, setOrders]   = useState([])
  const [loading, setLoading] = useState(true)
  const { user }  = useAuth()
  const navigate  = useNavigate()

  useEffect(() => {
    if (!user) { navigate('/login'); return }
    getOrders()
      .then(res => setOrders(res.data))
      .catch(console.error)
      .finally(() => setLoading(false))
  }, [user])

  if (loading) return (
    <div style={{ textAlign: 'center', padding: '100px 20px', color: '#E91E8C' }}>
      <div className="spinner" style={{ margin: '0 auto 16px' }} />
      Chargement...
    </div>
  )

  return (
    <div style={{ backgroundColor: '#F9F5F0', minHeight: '100vh', padding: '32px 0' }}>
      <div className="container">

        <h1 style={{
          fontSize: '32px',
          fontWeight: '800',
          color: '#1A1A1A',
          fontFamily: 'Georgia, serif',
          marginBottom: '6px',
        }}>
          Mes <span style={{ color: '#E91E8C' }}>Commandes</span>
        </h1>
        <p style={{ color: '#6B7280', marginBottom: '28px', fontSize: '15px' }}>
          Bonjour {user?.name?.split(' ')[0]} — voici vos commandes
        </p>

        {orders.length === 0 ? (
          <div style={{
            textAlign: 'center',
            padding: '60px 20px',
            backgroundColor: '#fff',
            borderRadius: '24px',
            border: '1px solid #F3F4F6',
          }}>
            <p style={{ fontSize: '52px', marginBottom: '14px' }}>📦</p>
            <h2 style={{
              fontSize: '20px',
              fontWeight: '700',
              marginBottom: '10px',
            }}>
              Aucune commande pour l'instant
            </h2>
            <p style={{ color: '#6B7280', marginBottom: '24px' }}>
              Découvrez nos collections !
            </p>
            <Link to="/boutique" style={{
              backgroundColor: '#E91E8C',
              color: '#fff',
              padding: '13px 28px',
              borderRadius: '25px',
              fontWeight: '600',
              fontSize: '14px',
              display: 'inline-block',
            }}>
              Découvrir la boutique
            </Link>
          </div>
        ) : (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
            {orders.map(order => (
              <Link
                key={order.id}
                to={`/commandes/${order.order_number}`}
                style={{ textDecoration: 'none' }}
              >
                <div
                  style={{
                    backgroundColor: '#fff',
                    borderRadius: '16px',
                    padding: '18px 20px',
                    border: '1px solid #F3F4F6',
                    transition: 'all 0.2s',
                  }}
                  onMouseEnter={e => {
                    e.currentTarget.style.boxShadow = '0 4px 20px rgba(233,30,140,0.1)'
                    e.currentTarget.style.borderColor = '#F4C0D1'
                  }}
                  onMouseLeave={e => {
                    e.currentTarget.style.boxShadow = 'none'
                    e.currentTarget.style.borderColor = '#F3F4F6'
                  }}
                >
                  <div style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    flexWrap: 'wrap',
                    gap: '10px',
                  }}
                  className="commande-card">
                    <div>
                      <div style={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: '10px',
                        marginBottom: '5px',
                        flexWrap: 'wrap',
                      }}>
                        <span style={{
                          fontSize: '15px',
                          fontWeight: '800',
                          color: '#E91E8C',
                        }}>
                          {order.order_number}
                        </span>
                        <StatusBadge status={order.status} />
                      </div>
                      <p style={{ color: '#6B7280', fontSize: '12px', margin: 0 }}>
                        {new Date(order.created_at).toLocaleDateString('fr-FR', {
                          day: 'numeric', month: 'long', year: 'numeric'
                        })}
                        {' · '}
                        {order.items?.length} article{order.items?.length > 1 ? 's' : ''}
                        {' · '}
                        {order.payment_method === 'wave' ? 'Wave' :
                         order.payment_method === 'orange_money' ? 'Orange Money' : 'Cash'}
                      </p>
                    </div>
                    <div style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: '12px',
                    }}>
                      <span style={{
                        fontSize: '18px',
                        fontWeight: '800',
                        color: '#1A1A1A',
                      }}
                      className="commande-total">
                        {Number(order.total_amount).toLocaleString()} FCFA
                      </span>
                      <FiArrowRight size={18} color="#E91E8C" />
                    </div>
                  </div>

                  {/* Aperçu articles */}
                  {order.items?.length > 0 && (
                    <div style={{
                      display: 'flex',
                      gap: '6px',
                      marginTop: '12px',
                      paddingTop: '12px',
                      borderTop: '1px solid #F9F5F0',
                      flexWrap: 'wrap',
                    }}>
                      {order.items.slice(0, 3).map(item => (
                        <span key={item.id} style={{
                          backgroundColor: '#FDF0F7',
                          color: '#E91E8C',
                          padding: '3px 10px',
                          borderRadius: '20px',
                          fontSize: '11px',
                          fontWeight: '600',
                        }}>
                          {item.product?.name} × {item.quantity}
                        </span>
                      ))}
                      {order.items.length > 3 && (
                        <span style={{
                          backgroundColor: '#F3F4F6',
                          color: '#6B7280',
                          padding: '3px 10px',
                          borderRadius: '20px',
                          fontSize: '11px',
                        }}>
                          +{order.items.length - 3} autres
                        </span>
                      )}
                    </div>
                  )}
                </div>
              </Link>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}

export const StatusBadge = ({ status }) => {
  const config = statusConfig[status] || statusConfig.pending
  return (
    <span style={{
      display: 'inline-flex',
      alignItems: 'center',
      gap: '4px',
      backgroundColor: config.bg,
      color: config.color,
      padding: '3px 10px',
      borderRadius: '20px',
      fontSize: '11px',
      fontWeight: '700',
    }}>
      {config.icon} {config.label}
    </span>
  )
}

export { statusConfig }
export default Commandes