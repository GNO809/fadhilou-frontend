import { useState, useEffect } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { getOrder, cancelOrder } from '../../api/orders'
import { useAuth } from '../../context/AuthContext'
import { useToast } from '../../components/Toast'
import { StatusBadge } from './Commandes'
import { FiArrowLeft, FiPackage, FiTruck, FiCheck, FiClock, FiX } from 'react-icons/fi'

const CommandeDetail = () => {
  const { orderNumber }   = useParams()
  const [order, setOrder] = useState(null)
  const [loading, setLoading]     = useState(true)
  const [cancelling, setCancelling] = useState(false)
  const { user }    = useAuth()
  const navigate    = useNavigate()
  const { success, error: toastError } = useToast()

  useEffect(() => {
    if (!user) { navigate('/login'); return }
    getOrder(orderNumber)
      .then(res => setOrder(res.data))
      .catch(() => navigate('/commandes'))
      .finally(() => setLoading(false))
  }, [orderNumber])

  const handleCancel = async () => {
    if (!window.confirm('Annuler cette commande ?')) return
    setCancelling(true)
    try {
      await cancelOrder(orderNumber)
      setOrder({ ...order, status: 'cancelled' })
      success('Commande annulée !')
    } catch (err) {
      toastError(err.response?.data?.message || 'Impossible d\'annuler')
    } finally {
      setCancelling(false)
    }
  }

  if (loading) return (
    <div style={{ textAlign: 'center', padding: '100px 20px', color: '#E91E8C' }}>
      <div className="spinner" style={{ margin: '0 auto 16px' }} />
      Chargement...
    </div>
  )

  if (!order) return null

  const steps = [
    { key: 'pending',    label: 'Reçue',        icon: <FiClock size={16} />   },
    { key: 'paid',       label: 'Payée',         icon: <FiCheck size={16} />   },
    { key: 'processing', label: 'Préparation',   icon: <FiPackage size={16} /> },
    { key: 'shipped',    label: 'Expédiée',      icon: <FiTruck size={16} />   },
    { key: 'delivered',  label: 'Livrée',        icon: <FiCheck size={16} />   },
  ]

  const stepKeys    = steps.map(s => s.key)
  const currentStep = stepKeys.indexOf(order.status)
  const isCancelled = order.status === 'cancelled'

  return (
    <div style={{ backgroundColor: '#F9F5F0', minHeight: '100vh', padding: '32px 0' }}>
      <div className="container" style={{ maxWidth: '820px' }}>

        {/* Retour */}
        <button
          onClick={() => navigate('/commandes')}
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '8px',
            color: '#6B7280',
            background: 'none',
            border: 'none',
            cursor: 'pointer',
            fontSize: '14px',
            marginBottom: '20px',
            padding: 0,
          }}
        >
          <FiArrowLeft /> Mes commandes
        </button>

        {/* En-tête */}
        <div style={{
          backgroundColor: '#fff',
          borderRadius: '20px',
          padding: '24px',
          marginBottom: '16px',
          border: '1px solid #F3F4F6',
        }}>
          <div style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'flex-start',
            flexWrap: 'wrap',
            gap: '14px',
          }}>
            <div>
              <p style={{ color: '#6B7280', fontSize: '13px', marginBottom: '4px' }}>
                Commande du {new Date(order.created_at).toLocaleDateString('fr-FR', {
                  day: 'numeric', month: 'long', year: 'numeric'
                })}
              </p>
              <h1 style={{
                fontSize: '24px',
                fontWeight: '800',
                color: '#E91E8C',
                margin: '0 0 8px',
                letterSpacing: '1px',
              }}>
                {order.order_number}
              </h1>
              <StatusBadge status={order.status} />
            </div>
            <div style={{ textAlign: 'right' }}>
              <p style={{ color: '#6B7280', fontSize: '13px', margin: '0 0 4px' }}>Total</p>
              <p style={{
                fontSize: '24px',
                fontWeight: '800',
                color: '#E91E8C',
                margin: 0,
              }}>
                {Number(order.total_amount).toLocaleString()} FCFA
              </p>
            </div>
          </div>
        </div>

        {/* Suivi */}
        {!isCancelled && (
          <div style={{
            backgroundColor: '#fff',
            borderRadius: '20px',
            padding: '24px',
            marginBottom: '16px',
            border: '1px solid #F3F4F6',
          }}>
            <h3 style={{ fontWeight: '700', fontSize: '15px', marginBottom: '24px' }}>
              Suivi de commande
            </h3>
            <div style={{ position: 'relative' }}
              className="tracking-steps">
              {/* Ligne progression */}
              <div style={{
                position: 'absolute',
                top: '17px',
                left: '17px',
                right: '17px',
                height: '3px',
                backgroundColor: '#F3F4F6',
                zIndex: 0,
              }}>
                <div style={{
                  height: '100%',
                  backgroundColor: '#E91E8C',
                  width: currentStep >= 0
                    ? `${(currentStep / (steps.length - 1)) * 100}%`
                    : '0%',
                  transition: 'width 0.5s ease',
                }} />
              </div>

              <div style={{
                display: 'flex',
                justifyContent: 'space-between',
                position: 'relative',
                zIndex: 1,
              }}>
                {steps.map((step, i) => {
                  const done    = i <= currentStep
                  const current = i === currentStep
                  return (
                    <div key={step.key} style={{
                      display: 'flex',
                      flexDirection: 'column',
                      alignItems: 'center',
                      gap: '8px',
                      flex: 1,
                    }}>
                      <div style={{
                        width: '36px',
                        height: '36px',
                        borderRadius: '50%',
                        backgroundColor: done ? '#E91E8C' : '#F3F4F6',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        color: done ? '#fff' : '#9CA3AF',
                        border: current ? '3px solid #F4C0D1' : 'none',
                        transition: 'all 0.3s',
                        boxSizing: 'border-box',
                      }}>
                        {step.icon}
                      </div>
                      <p style={{
                        fontSize: '11px',
                        textAlign: 'center',
                        fontWeight: done ? '700' : '400',
                        color: done ? '#E91E8C' : '#9CA3AF',
                        margin: 0,
                        lineHeight: '1.3',
                      }}
                      className="tracking-label">
                        {step.label}
                      </p>
                    </div>
                  )
                })}
              </div>
            </div>
          </div>
        )}

        {/* Annulée */}
        {isCancelled && (
          <div style={{
            backgroundColor: '#FEF2F2',
            border: '1px solid #FECACA',
            borderRadius: '14px',
            padding: '16px 20px',
            marginBottom: '16px',
            display: 'flex',
            alignItems: 'center',
            gap: '10px',
          }}>
            <FiX size={18} color="#EF4444" />
            <p style={{ color: '#EF4444', fontWeight: '600', margin: 0, fontSize: '14px' }}>
              Cette commande a été annulée.
            </p>
          </div>
        )}

        <div style={{
          display: 'grid',
          gridTemplateColumns: '1fr 1fr',
          gap: '16px',
        }}
        className="commande-detail-grid">

          {/* Articles */}
          <div style={{
            backgroundColor: '#fff',
            borderRadius: '16px',
            padding: '20px',
            border: '1px solid #F3F4F6',
          }}>
            <h3 style={{ fontWeight: '700', fontSize: '14px', marginBottom: '14px', color: '#6B7280', textTransform: 'uppercase', letterSpacing: '0.5px' }}>
              Articles commandés
            </h3>
            {order.items?.map(item => (
              <div key={item.id} style={{
                display: 'flex',
                gap: '10px',
                marginBottom: '14px',
                paddingBottom: '14px',
                borderBottom: '1px solid #F9F5F0',
              }}>
                <div style={{
                  width: '52px',
                  height: '52px',
                  borderRadius: '10px',
                  backgroundColor: '#FDF0F7',
                  flexShrink: 0,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  overflow: 'hidden',
                }}>
                  {item.product?.image ? (
                    <img
                      src={`http://localhost:8000/storage/${item.product.image}`}
                      alt={item.product.name}
                      style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                    />
                  ) : (
                    <span style={{ fontSize: '20px' }}>🛍️</span>
                  )}
                </div>
                <div style={{ flex: 1 }}>
                  <p style={{ fontWeight: '700', fontSize: '13px', margin: '0 0 2px' }}>
                    {item.product?.name}
                  </p>
                  <p style={{ color: '#6B7280', fontSize: '11px', margin: '0 0 4px' }}>
                    Qté: {item.quantity}
                    {item.size  && ` · ${item.size}`}
                    {item.color && ` · ${item.color}`}
                  </p>
                  <p style={{ color: '#E91E8C', fontWeight: '700', fontSize: '13px', margin: 0 }}>
                    {(item.quantity * Number(item.unit_price)).toLocaleString()} FCFA
                  </p>
                </div>
              </div>
            ))}
          </div>

          {/* Infos + actions */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
            <div style={{
              backgroundColor: '#fff',
              borderRadius: '16px',
              padding: '18px',
              border: '1px solid #F3F4F6',
            }}>
              <h4 style={{ fontWeight: '700', fontSize: '12px', marginBottom: '10px', color: '#6B7280', textTransform: 'uppercase', letterSpacing: '0.5px' }}>
                Livraison
              </h4>
              <p style={{ fontWeight: '600', margin: '0 0 4px', fontSize: '14px' }}>
                {order.shipping_address}
              </p>
              <p style={{ color: '#6B7280', fontSize: '13px', margin: 0 }}>
                Tél: {order.phone}
              </p>
              {order.notes && (
                <p style={{ color: '#6B7280', fontSize: '12px', marginTop: '6px', fontStyle: 'italic' }}>
                  {order.notes}
                </p>
              )}
            </div>

            <div style={{
              backgroundColor: '#fff',
              borderRadius: '16px',
              padding: '18px',
              border: '1px solid #F3F4F6',
            }}>
              <h4 style={{ fontWeight: '700', fontSize: '12px', marginBottom: '10px', color: '#6B7280', textTransform: 'uppercase', letterSpacing: '0.5px' }}>
                Paiement
              </h4>
              <p style={{ fontWeight: '600', margin: '0 0 8px', fontSize: '14px' }}>
                {order.payment_method === 'wave'         ? '📱 Wave'        :
                 order.payment_method === 'orange_money' ? '🟠 Orange Money' :
                 '💵 À la livraison'}
              </p>
              <div style={{
                display: 'flex',
                justifyContent: 'space-between',
                paddingTop: '8px',
                borderTop: '1px solid #F3F4F6',
              }}>
                <span style={{ color: '#6B7280', fontSize: '13px' }}>Total</span>
                <span style={{ fontWeight: '800', color: '#E91E8C', fontSize: '15px' }}>
                  {Number(order.total_amount).toLocaleString()} FCFA
                </span>
              </div>
            </div>

            {/* Annuler */}
            {!isCancelled && !['shipped', 'delivered'].includes(order.status) && (
              <button
                onClick={handleCancel}
                disabled={cancelling}
                style={{
                  backgroundColor: 'transparent',
                  color: '#EF4444',
                  border: '1.5px solid #EF4444',
                  borderRadius: '12px',
                  padding: '12px',
                  fontSize: '14px',
                  fontWeight: '600',
                  cursor: 'pointer',
                  transition: 'all 0.2s',
                  minHeight: '44px',
                }}
              >
                {cancelling ? 'Annulation...' : 'Annuler la commande'}
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}

export default CommandeDetail