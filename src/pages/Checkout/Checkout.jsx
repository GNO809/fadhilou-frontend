import { useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import { useCart } from '../../context/CartContext'
import { useAuth } from '../../context/AuthContext'
import { useToast } from '../../components/Toast'
import { useScreenSize } from '../../components/Grid'
import { createOrder, createGuestOrder } from '../../api/orders'
import { FiArrowLeft, FiCheck } from 'react-icons/fi'

const Checkout = () => {
  const { cartItems, cartTotal, emptyCart, isGuest, localCart } = useCart()
  const { user }     = useAuth()
  const navigate     = useNavigate()
  const { success, error: toastError } = useToast()
  const { isMobile } = useScreenSize()

  const [step, setStep]       = useState(1)
  const [loading, setLoading] = useState(false)
  const [order, setOrder]     = useState(null)
  const [error, setError]     = useState('')

  const [form, setForm] = useState({
    shipping_address: user?.address || '',
    phone:            user?.phone   || '',
    city:             user?.city    || 'Dakar',
    notes:            '',
    payment_method:   'wave',
    guest_name:       '',
    guest_email:      '',
  })

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value })

  const handleSubmit = async () => {
    setError('')
    if (!form.shipping_address || !form.phone) {
      setError('Veuillez remplir tous les champs obligatoires')
      return
    }
    if (isGuest && !form.guest_name) {
      setError('Veuillez entrer votre nom')
      return
    }
    setLoading(true)
    try {
      let res
      if (isGuest) {
        res = await createGuestOrder({
          ...form,
          cart_items: localCart.map(item => ({
            product_id: item.product_id,
            quantity:   item.quantity,
            size:       item.size,
            color:      item.color,
          })),
        })
      } else {
        res = await createOrder(form)
      }
      setOrder(res.data.order)
      setStep(3)
      emptyCart()
      success('Commande passée avec succès ! 🎉')
    } catch (err) {
      const msg = err.response?.data?.message || 'Erreur lors de la commande'
      setError(msg)
      toastError(msg)
    } finally {
      setLoading(false)
    }
  }

  if (cartItems.length === 0 && !order) {
    return (
      <div style={{
        textAlign: 'center', padding: '80px 20px',
        backgroundColor: '#FAF8F5', minHeight: '60vh',
        display: 'flex', flexDirection: 'column',
        alignItems: 'center', justifyContent: 'center',
      }}>
        <p style={{
          fontFamily: 'var(--font-display)',
          fontSize: '32px', fontStyle: 'italic',
          color: '#9CA3AF', marginBottom: '24px',
        }}>
          Votre panier est vide
        </p>
        <Link to="/boutique" style={{
          backgroundColor: '#E91E8C', color: '#fff',
          padding: '14px 32px', fontSize: '12px',
          fontWeight: '700', letterSpacing: '2px',
          textTransform: 'uppercase',
        }}>
          Retour à la boutique
        </Link>
      </div>
    )
  }

  return (
    <div style={{ backgroundColor: '#FAF8F5', minHeight: '100vh', padding: isMobile ? '24px 0' : '48px 0' }}>
      <div className="container" style={{ maxWidth: '960px' }}>

        {/* Retour */}
        <button
          onClick={() => step === 1 ? navigate('/panier') : setStep(step - 1)}
          style={{
            display: 'flex', alignItems: 'center', gap: '8px',
            color: '#9CA3AF', background: 'none', border: 'none',
            cursor: 'pointer', fontSize: '12px', fontWeight: '600',
            letterSpacing: '1.5px', textTransform: 'uppercase',
            marginBottom: '24px', padding: 0, transition: 'color 0.2s',
          }}
          onMouseEnter={e => e.currentTarget.style.color = '#0D0D0D'}
          onMouseLeave={e => e.currentTarget.style.color = '#9CA3AF'}
        >
          <FiArrowLeft size={14} />
          {step === 1 ? 'Retour au panier' : 'Étape précédente'}
        </button>

        <h1 style={{
          fontFamily: 'var(--font-display)',
          fontSize: isMobile ? '28px' : '42px',
          fontWeight: '700', color: '#0D0D0D',
          letterSpacing: '-1px', marginBottom: '32px',
        }}>
          {step === 3 ? 'Commande confirmée ✓' : 'Finaliser ma commande'}
        </h1>

        {/* Étapes */}
        {step < 3 && (
          <div style={{ display: 'flex', alignItems: 'center', marginBottom: '40px' }}>
            {['Livraison', 'Paiement'].map((label, i) => (
              <div key={i} style={{ display: 'flex', alignItems: 'center', flex: 1 }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                  <div style={{
                    width: '32px', height: '32px',
                    backgroundColor: step > i + 1 ? '#10B981' : step === i + 1 ? '#E91E8C' : '#E5E7EB',
                    color: '#fff', display: 'flex', alignItems: 'center',
                    justifyContent: 'center', fontWeight: '700', fontSize: '13px',
                    flexShrink: 0, transition: 'all 0.3s',
                  }}>
                    {step > i + 1 ? <FiCheck size={15} /> : i + 1}
                  </div>
                  <span style={{
                    fontSize: isMobile ? '12px' : '13px',
                    fontWeight: step === i + 1 ? '700' : '400',
                    color: step === i + 1 ? '#E91E8C' : '#9CA3AF',
                    letterSpacing: '1px', textTransform: 'uppercase',
                  }}>
                    {label}
                  </span>
                </div>
                {i < 1 && (
                  <div style={{
                    flex: 1, height: '1px',
                    backgroundColor: step > i + 1 ? '#E91E8C' : '#E5E7EB',
                    margin: '0 16px', transition: 'background 0.3s',
                  }} />
                )}
              </div>
            ))}
          </div>
        )}

        {/* ===== CONFIRMATION ===== */}
        {step === 3 && order && (
          <div style={{ animation: 'fadeIn 0.5s ease' }}>

            <div style={{
              backgroundColor: '#fff', padding: isMobile ? '32px 20px' : '48px',
              border: '1px solid #E5E7EB', textAlign: 'center',
              marginBottom: '20px', position: 'relative',
            }}>
              <div style={{
                position: 'absolute', top: 0, left: 0, right: 0,
                height: '3px',
                background: 'linear-gradient(90deg, #E91E8C, #C4177A)',
              }} />
              <div style={{
                width: '72px', height: '72px', backgroundColor: '#D1FAE5',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                margin: '0 auto 20px',
              }}>
                <FiCheck size={32} color="#10B981" />
              </div>
              <h2 style={{
                fontFamily: 'var(--font-display)',
                fontSize: isMobile ? '22px' : '28px',
                fontWeight: '700', marginBottom: '10px',
              }}>
                Merci pour votre commande !
              </h2>
              <p style={{ color: '#6B7280', marginBottom: '20px', fontSize: '14px' }}>
                Votre commande a été enregistrée avec succès.
              </p>
              <div style={{
                display: 'inline-block',
                border: '1px solid #E5E7EB',
                padding: '16px 40px',
              }}>
                <p style={{
                  fontSize: '10px', color: '#9CA3AF',
                  letterSpacing: '2px', textTransform: 'uppercase',
                  margin: '0 0 6px',
                }}>
                  Numéro de commande
                </p>
                <p style={{
                  fontFamily: 'var(--font-display)',
                  fontSize: isMobile ? '20px' : '28px',
                  fontWeight: '700', color: '#E91E8C',
                  letterSpacing: '2px', margin: 0,
                }}>
                  {order.order_number}
                </p>
              </div>
            </div>

            {/* Instructions paiement */}
            {order.payment_method !== 'cash_on_delivery' && (
              <div style={{ marginBottom: '20px', border: '1px solid #E5E7EB' }}>
                <div style={{
                  backgroundColor: order.payment_method === 'wave' ? '#1E90FF' : '#FF6600',
                  padding: '16px 24px', display: 'flex', alignItems: 'center', gap: '12px',
                }}>
                  <span style={{ fontSize: '28px' }}>
                    {order.payment_method === 'wave' ? '📱' : '🟠'}
                  </span>
                  <div>
                    <p style={{ color: '#fff', fontWeight: '700', fontSize: '16px', margin: 0 }}>
                      {order.payment_method === 'wave' ? 'Paiement Wave' : 'Paiement Orange Money'}
                    </p>
                    <p style={{ color: 'rgba(255,255,255,0.8)', fontSize: '12px', margin: 0 }}>
                      Suivez les étapes ci-dessous
                    </p>
                  </div>
                </div>

                <div style={{ padding: '24px', backgroundColor: '#fff' }}>
                  {[
                    {
                      num: '01',
                      title: `Ouvrez ${order.payment_method === 'wave' ? 'Wave' : 'Orange Money'}`,
                      desc: 'Lancez l\'application sur votre téléphone',
                      highlight: false,
                    },
                    {
                      num: '02',
                      title: 'Envoyez le montant exact',
                      desc: `${Number(order.total_amount).toLocaleString()} FCFA`,
                      highlight: true,
                    },
                    {
                      num: '03',
                      title: 'Au numéro de Fadhilou Hijab',
                      desc: '+221 76 338 74 96',
                      highlight: true,
                    },
                    {
                      num: '04',
                      title: 'Indiquez votre référence',
                      desc: order.order_number,
                      highlight: true,
                    },
                    {
                      num: '05',
                      title: 'Envoyez la capture à Dior',
                      desc: 'Via WhatsApp au +221 76 338 74 96',
                      highlight: false,
                    },
                  ].map((s, i) => (
                    <div key={i} style={{
                      display: 'flex', gap: '16px',
                      marginBottom: i < 4 ? '20px' : '0',
                      paddingBottom: i < 4 ? '20px' : '0',
                      borderBottom: i < 4 ? '1px solid #F3F4F6' : 'none',
                    }}>
                      <div style={{
                        width: '36px', height: '36px', flexShrink: 0,
                        backgroundColor: s.highlight ? '#E91E8C' : '#F3F4F6',
                        color: s.highlight ? '#fff' : '#6B7280',
                        display: 'flex', alignItems: 'center', justifyContent: 'center',
                        fontFamily: 'var(--font-display)',
                        fontSize: '12px', fontWeight: '700',
                      }}>
                        {s.num}
                      </div>
                      <div>
                        <p style={{ fontWeight: '700', fontSize: '14px', margin: '0 0 4px', color: '#0D0D0D' }}>
                          {s.title}
                        </p>
                        <p style={{
                          fontSize: '15px', margin: 0,
                          color: s.highlight ? '#E91E8C' : '#6B7280',
                          fontWeight: s.highlight ? '700' : '400',
                          fontFamily: s.highlight ? 'var(--font-display)' : 'inherit',
                        }}>
                          {s.desc}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>

                <div style={{
                  backgroundColor: '#F9F5F0', padding: '14px 24px',
                  display: 'flex', alignItems: 'center', gap: '10px',
                  borderTop: '1px solid #E5E7EB',
                }}>
                  <span style={{ fontSize: '16px' }}>⏱️</span>
                  <p style={{ fontSize: '12px', color: '#6B7280', margin: 0 }}>
                    Confirmation sous <strong style={{ color: '#0D0D0D' }}>30 minutes</strong> après réception
                  </p>
                </div>
              </div>
            )}

            {/* Cash */}
            {order.payment_method === 'cash_on_delivery' && (
              <div style={{ marginBottom: '20px', border: '1px solid #E5E7EB' }}>
                <div style={{
                  backgroundColor: '#10B981', padding: '16px 24px',
                  display: 'flex', alignItems: 'center', gap: '12px',
                }}>
                  <span style={{ fontSize: '28px' }}>💵</span>
                  <div>
                    <p style={{ color: '#fff', fontWeight: '700', fontSize: '16px', margin: 0 }}>
                      Paiement à la livraison
                    </p>
                    <p style={{ color: 'rgba(255,255,255,0.8)', fontSize: '12px', margin: 0 }}>
                      Préparez le montant exact
                    </p>
                  </div>
                </div>
                <div style={{ padding: '20px 24px', backgroundColor: '#fff' }}>
                  <p style={{ fontSize: '14px', color: '#6B7280', lineHeight: '1.8', margin: 0 }}>
                    Notre équipe vous contactera pour confirmer. Préparez{' '}
                    <strong style={{ color: '#0D0D0D' }}>
                      {Number(order.total_amount).toLocaleString()} FCFA
                    </strong>{' '}
                    en espèces à la réception.
                  </p>
                </div>
              </div>
            )}

            {/* Boutons */}
            <div style={{
              display: 'flex', gap: '12px', flexWrap: 'wrap',
              justifyContent: isMobile ? 'center' : 'flex-start',
            }}>
              {!isGuest && (
                <Link to={`/commandes/${order.order_number}`} style={{
                  backgroundColor: '#E91E8C', color: '#fff',
                  padding: '14px 32px', fontSize: '12px',
                  fontWeight: '700', letterSpacing: '2px',
                  textTransform: 'uppercase',
                  display: 'inline-flex', alignItems: 'center', gap: '8px',
                }}>
                  Suivre ma commande
                </Link>
              )}
              <Link to="/boutique" style={{
                backgroundColor: 'transparent', color: '#0D0D0D',
                padding: '13px 28px', fontSize: '12px',
                fontWeight: '700', letterSpacing: '2px',
                textTransform: 'uppercase',
                border: '1px solid #E5E7EB',
                display: 'inline-flex', alignItems: 'center', gap: '8px',
              }}>
                Continuer mes achats
              </Link>
              {isGuest && (
                <Link to="/register" style={{
                  backgroundColor: '#0D0D0D', color: '#fff',
                  padding: '14px 28px', fontSize: '12px',
                  fontWeight: '700', letterSpacing: '2px',
                  textTransform: 'uppercase',
                  display: 'inline-flex', alignItems: 'center', gap: '8px',
                }}>
                  Créer un compte →
                </Link>
              )}
            </div>
          </div>
        )}

        {/* ===== FORMULAIRE ===== */}
        {step < 3 && (
          <div style={{
            display: 'grid',
            gridTemplateColumns: isMobile ? '1fr' : '1fr 340px',
            gap: '20px', alignItems: 'flex-start',
          }}>

            <div style={{
              backgroundColor: '#fff', border: '1px solid #E5E7EB',
              position: 'relative',
            }}>
              <div style={{
                position: 'absolute', top: 0, left: 0,
                width: '60px', height: '2px', backgroundColor: '#E91E8C',
              }} />

              <div style={{ padding: isMobile ? '24px 20px' : '36px 40px' }}>

                {/* ÉTAPE 1 */}
                {step === 1 && (
                  <>
                    <h3 style={{
                      fontFamily: 'var(--font-display)',
                      fontSize: '22px', fontWeight: '600', marginBottom: '28px',
                    }}>
                      Adresse de livraison
                    </h3>

                    {/* Champs invité */}
                    {isGuest && (
                      <div style={{
                        padding: '16px 20px',
                        backgroundColor: '#FDF0F7',
                        borderLeft: '3px solid #E91E8C',
                        marginBottom: '24px',
                      }}>
                        <p style={{
                          fontSize: '11px', fontWeight: '700',
                          color: '#E91E8C', letterSpacing: '1.5px',
                          textTransform: 'uppercase', marginBottom: '16px',
                        }}>
                          Commander sans compte
                        </p>
                        <div style={{
                          display: 'grid',
                          gridTemplateColumns: isMobile ? '1fr' : '1fr 1fr',
                          gap: '16px',
                        }}>
                          <div>
                            <label style={labelStyle}>Votre nom *</label>
                            <input
                              type="text" name="guest_name"
                              value={form.guest_name} onChange={handleChange}
                              placeholder="Votre nom complet"
                              className="input" required
                            />
                          </div>
                          <div>
                            <label style={labelStyle}>Email (optionnel)</label>
                            <input
                              type="email" name="guest_email"
                              value={form.guest_email} onChange={handleChange}
                              placeholder="Pour recevoir la confirmation"
                              className="input"
                            />
                          </div>
                        </div>
                        <p style={{ fontSize: '12px', color: '#9CA3AF', marginTop: '10px' }}>
                          Ou{' '}
                          <Link to="/login" style={{ color: '#E91E8C', fontWeight: '700' }}>
                            connectez-vous
                          </Link>{' '}
                          pour suivre vos commandes facilement
                        </p>
                      </div>
                    )}

                    <div style={{ marginBottom: '20px' }}>
                      <label style={labelStyle}>Adresse complète *</label>
                      <input
                        type="text" name="shipping_address"
                        value={form.shipping_address} onChange={handleChange}
                        placeholder="Ex: Thiaroye Fallou Warga, Rue 12"
                        className="input" required
                      />
                    </div>

                    <div style={{
                      display: 'grid',
                      gridTemplateColumns: isMobile ? '1fr' : '1fr 1fr',
                      gap: '16px', marginBottom: '20px',
                    }}>
                      <div>
                        <label style={labelStyle}>Ville *</label>
                        <select name="city" value={form.city} onChange={handleChange} className="input">
                          <option value="Dakar">Dakar</option>
                          <option value="Pikine">Pikine</option>
                          <option value="Guédiawaye">Guédiawaye</option>
                          <option value="Rufisque">Rufisque</option>
                          <option value="Thiès">Thiès</option>
                          <option value="Autre">Autre</option>
                        </select>
                      </div>
                      <div>
                        <label style={labelStyle}>Téléphone *</label>
                        <input
                          type="tel" name="phone"
                          value={form.phone} onChange={handleChange}
                          placeholder="77 123 45 67"
                          className="input" required
                        />
                      </div>
                    </div>

                    <div style={{ marginBottom: '28px' }}>
                      <label style={labelStyle}>Notes (optionnel)</label>
                      <textarea
                        name="notes" value={form.notes} onChange={handleChange}
                        placeholder="Ex: Livrer après 18h, sonner 2 fois..."
                        rows={3} className="input" style={{ resize: 'none' }}
                      />
                    </div>

                    {error && <div style={errorStyle}>{error}</div>}

                    <button
                      onClick={() => {
                        if (!form.shipping_address || !form.phone) {
                          setError('Veuillez remplir tous les champs obligatoires')
                          return
                        }
                        if (isGuest && !form.guest_name) {
                          setError('Veuillez entrer votre nom')
                          return
                        }
                        setError('')
                        setStep(2)
                      }}
                      style={btnStyle}
                    >
                      Continuer vers le paiement →
                    </button>
                  </>
                )}

                {/* ÉTAPE 2 */}
                {step === 2 && (
                  <>
                    <h3 style={{
                      fontFamily: 'var(--font-display)',
                      fontSize: '22px', fontWeight: '600', marginBottom: '28px',
                    }}>
                      Mode de paiement
                    </h3>

                    <div style={{
                      display: 'flex', flexDirection: 'column',
                      gap: '12px', marginBottom: '28px',
                    }}>
                      {[
                        {
                          value: 'wave',
                          label: 'Wave',
                          desc: 'Paiement rapide via l\'application Wave',
                          emoji: '📱',
                          color: '#1E90FF',
                        },
                        {
                          value: 'orange_money',
                          label: 'Orange Money',
                          desc: 'Paiement via Orange Money',
                          emoji: '🟠',
                          color: '#FF6600',
                        },
                        {
                          value: 'cash_on_delivery',
                          label: 'Paiement à la livraison',
                          desc: 'Payez en espèces à la réception',
                          emoji: '💵',
                          color: '#10B981',
                        },
                      ].map(method => (
                        <label
                          key={method.value}
                          style={{
                            display: 'flex', alignItems: 'center', gap: '16px',
                            padding: '16px 20px', cursor: 'pointer',
                            border: form.payment_method === method.value
                              ? `2px solid ${method.color}`
                              : '1px solid #E5E7EB',
                            backgroundColor: form.payment_method === method.value
                              ? `${method.color}08`
                              : '#fff',
                            transition: 'all 0.2s',
                          }}
                        >
                          <input
                            type="radio" name="payment_method" value={method.value}
                            checked={form.payment_method === method.value}
                            onChange={handleChange} style={{ display: 'none' }}
                          />
                          <span style={{ fontSize: '28px' }}>{method.emoji}</span>
                          <div style={{ flex: 1 }}>
                            <p style={{
                              fontWeight: '700', fontSize: '15px',
                              color: form.payment_method === method.value ? method.color : '#0D0D0D',
                              margin: '0 0 2px',
                            }}>
                              {method.label}
                            </p>
                            <p style={{ fontSize: '12px', color: '#9CA3AF', margin: 0 }}>
                              {method.desc}
                            </p>
                          </div>
                          {form.payment_method === method.value && (
                            <div style={{
                              width: '22px', height: '22px',
                              backgroundColor: method.color,
                              display: 'flex', alignItems: 'center',
                              justifyContent: 'center', flexShrink: 0,
                            }}>
                              <FiCheck size={13} color="#fff" />
                            </div>
                          )}
                        </label>
                      ))}
                    </div>

                    {error && <div style={errorStyle}>{error}</div>}

                    <button
                      onClick={handleSubmit} disabled={loading}
                      style={{ ...btnStyle, opacity: loading ? 0.7 : 1 }}
                    >
                      {loading
                        ? 'Traitement en cours...'
                        : `Confirmer — ${Number(cartTotal).toLocaleString()} FCFA`}
                    </button>
                  </>
                )}
              </div>
            </div>

            {/* Récap */}
            <div style={{
              backgroundColor: '#fff', border: '1px solid #E5E7EB',
              position: isMobile ? 'relative' : 'sticky',
              top: isMobile ? 'auto' : '90px',
              order: isMobile ? -1 : 0,
            }}>
              <div style={{
                padding: '20px 24px', borderBottom: '1px solid #E5E7EB',
              }}>
                <p style={{
                  fontSize: '11px', fontWeight: '700',
                  letterSpacing: '2px', color: '#9CA3AF',
                  textTransform: 'uppercase',
                }}>
                  Votre commande
                </p>
              </div>

              <div style={{ padding: '20px 24px' }}>
                {cartItems.map(item => (
                  <div key={item.id} style={{
                    display: 'flex', justifyContent: 'space-between',
                    marginBottom: '12px', fontSize: '13px', gap: '8px',
                  }}>
                    <div style={{ flex: 1 }}>
                      <p style={{
                        fontWeight: '600', margin: '0 0 2px', color: '#0D0D0D',
                        fontSize: '13px', overflow: 'hidden',
                        textOverflow: 'ellipsis', whiteSpace: 'nowrap',
                      }}>
                        {item.product?.name || item.name}
                      </p>
                      <p style={{ color: '#9CA3AF', margin: 0, fontSize: '11px' }}>
                        Qté: {item.quantity}
                        {item.size  && ` · ${item.size}`}
                        {item.color && ` · ${item.color}`}
                      </p>
                    </div>
                    <span style={{
                      fontWeight: '700', color: '#0D0D0D',
                      whiteSpace: 'nowrap', fontSize: '13px',
                    }}>
                      {(item.quantity * Number(item.product?.price || item.price)).toLocaleString()} FCFA
                    </span>
                  </div>
                ))}
              </div>

              <div style={{ padding: '16px 24px', borderTop: '1px solid #E5E7EB' }}>
                <div style={{
                  display: 'flex', justifyContent: 'space-between', alignItems: 'center',
                }}>
                  <span style={{
                    fontSize: '11px', fontWeight: '700',
                    letterSpacing: '2px', textTransform: 'uppercase', color: '#0D0D0D',
                  }}>
                    Total
                  </span>
                  <span style={{
                    fontFamily: 'var(--font-display)',
                    fontSize: '22px', fontWeight: '700', color: '#E91E8C',
                  }}>
                    {Number(cartTotal).toLocaleString()}
                    <span style={{ fontSize: '12px', fontWeight: '400' }}> FCFA</span>
                  </span>
                </div>
              </div>

              <div style={{
                padding: '14px 24px', backgroundColor: '#F9F5F0',
                borderTop: '1px solid #E5E7EB',
                display: 'flex', alignItems: 'center', gap: '8px',
              }}>
                <span style={{ fontSize: '14px' }}>🔒</span>
                <p style={{ fontSize: '11px', color: '#9CA3AF', margin: 0 }}>
                  Commande sécurisée · Fadhilou Hijab
                </p>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

const labelStyle = {
  display: 'block', fontSize: '11px', fontWeight: '700',
  color: '#9CA3AF', letterSpacing: '1.5px',
  textTransform: 'uppercase', marginBottom: '8px',
}

const btnStyle = {
  width: '100%', backgroundColor: '#E91E8C', color: '#fff',
  border: 'none', padding: '16px', fontSize: '12px',
  fontWeight: '700', letterSpacing: '2px', textTransform: 'uppercase',
  cursor: 'pointer', transition: 'all 0.3s', minHeight: '52px',
}

const errorStyle = {
  backgroundColor: '#FEF2F2', border: '1px solid #FECACA',
  color: '#EF4444', padding: '12px 16px', fontSize: '13px',
  marginBottom: '16px', borderLeft: '3px solid #EF4444',
}

export default Checkout