import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { useScreenSize } from '../../components/Grid'
import { useToast } from '../../components/Toast'
import {
  FiMapPin, FiMail, FiPhone, FiInstagram,
  FiArrowUpRight, FiSend, FiClock
} from 'react-icons/fi'

const useReveal = () => {
  useEffect(() => {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) entry.target.classList.add('visible')
      })
    }, { threshold: 0.1 })
    document.querySelectorAll('.reveal, .reveal-left, .reveal-right, .reveal-scale')
      .forEach(el => observer.observe(el))
    return () => observer.disconnect()
  }, [])
}

const Contact = () => {
  const { isMobile } = useScreenSize()
  const { success, error } = useToast()
  useReveal()

  const [form, setForm] = useState({
    name: '', email: '', phone: '', subject: '', message: '',
  })
  const [loading, setLoading] = useState(false)

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value })

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (!form.name || !form.email || !form.message) {
      error('Veuillez remplir tous les champs obligatoires')
      return
    }
    setLoading(true)
    setTimeout(() => {
      success('Message envoyé ! Dior vous répondra bientôt 🌸')
      setForm({ name: '', email: '', phone: '', subject: '', message: '' })
      setLoading(false)
    }, 1500)
  }

  const infos = [
    {
      icon: <FiMapPin size={22} />,
      title: 'Adresse',
      lines: ['Dakar, Thiaroye Fallou Warga', 'Sénégal'],
    },
    {
      icon: <FiMail size={22} />,
      title: 'Email',
      lines: ['ndiayedior72@gmail.com'],
      link: 'mailto:ndiayedior72@gmail.com',
    },
    {
      icon: <FiInstagram size={22} />,
      title: 'Instagram',
      lines: ['@fadhilouhijab'],
      link: 'https://instagram.com/fadhilouhijab',
    },
    {
      icon: <FiClock size={22} />,
      title: 'Disponibilité',
      lines: ['Lun — Sam : 9h à 20h', 'Réponse sous 24h'],
    },
  ]

  return (
    <div style={{ backgroundColor: '#FAF8F5' }}>

      {/* Hero */}
      <section style={{
        background: 'linear-gradient(135deg, #0a0a1a 0%, #1a0a12 50%, #0a0a1a 100%)',
        padding: isMobile ? '80px 0' : '120px 0',
        position: 'relative',
        overflow: 'hidden',
      }}>
        <div style={{
          position: 'absolute', inset: 0,
          backgroundImage: 'radial-gradient(circle at 70% 50%, rgba(233,30,140,0.12) 0%, transparent 50%)',
        }} />
        <div style={{
          position: 'absolute',
          left: isMobile ? '-20%' : '5%',
          top: '50%',
          transform: 'translateY(-50%)',
          width: '400px', height: '400px',
          border: '1px solid rgba(233,30,140,0.1)',
          borderRadius: '50%',
        }} />

        <div className="container" style={{ position: 'relative', zIndex: 2 }}>
          <p style={{
            fontSize: '11px', fontWeight: '600', letterSpacing: '4px',
            color: '#E91E8C', textTransform: 'uppercase',
            borderBottom: '1px solid #E91E8C',
            display: 'inline-block', paddingBottom: '8px', marginBottom: '20px',
          }}>
            Contactez-nous
          </p>
          <h1 style={{
            fontFamily: 'var(--font-display)',
            fontSize: isMobile ? '42px' : 'clamp(56px, 8vw, 96px)',
            fontWeight: '700', color: '#fff',
            lineHeight: '1.05', letterSpacing: '-2px',
            marginBottom: '24px',
          }}>
            Parlons<br />
            <em style={{ color: '#E91E8C' }}>ensemble</em>
          </h1>
          <p style={{
            color: 'rgba(255,255,255,0.6)',
            fontSize: isMobile ? '15px' : '18px',
            maxWidth: '480px', lineHeight: '1.8',
          }}>
            Une question sur une commande, un produit ou juste envie de nous saluer ? Dior est là pour vous répondre !
          </p>
        </div>
      </section>

      {/* Contenu principal */}
      <section style={{ padding: isMobile ? '60px 0' : '100px 0' }}>
        <div className="container">
          <div style={{
            display: 'grid',
            gridTemplateColumns: isMobile ? '1fr' : '1fr 1.6fr',
            gap: isMobile ? '48px' : '80px',
          }}>

            {/* Infos contact */}
            <div>
              <div className="reveal-left" style={{ marginBottom: '48px' }}>
                <span className="section-label">Nous joindre</span>
                <h2 className="section-title-display" style={{ fontSize: '36px', marginTop: '8px' }}>
                  On est là<br />
                  <em style={{ color: '#E91E8C' }}>pour vous</em>
                </h2>
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '0' }}>
                {infos.map((info, i) => (
                  <div
                    key={i}
                    className={`reveal delay-${i + 1}`}
                    style={{
                      padding: '24px 0',
                      borderBottom: '1px solid #E5E7EB',
                      display: 'flex',
                      gap: '20px',
                      alignItems: 'flex-start',
                    }}
                  >
                    <div style={{
                      width: '48px', height: '48px',
                      backgroundColor: '#FDF0F7',
                      display: 'flex', alignItems: 'center', justifyContent: 'center',
                      color: '#E91E8C', flexShrink: 0,
                    }}>
                      {info.icon}
                    </div>
                    <div>
                      <p style={{
                        fontSize: '11px', fontWeight: '700',
                        letterSpacing: '2px', color: '#9CA3AF',
                        textTransform: 'uppercase', marginBottom: '6px',
                      }}>
                        {info.title}
                      </p>
                      {info.lines.map((line, j) => (
                        info.link ? (
                          <a key={j} href={info.link} target="_blank" rel="noreferrer" style={{
                            display: 'block',
                            fontSize: '15px', color: '#0D0D0D',
                            fontWeight: j === 0 ? '600' : '400',
                            transition: 'color 0.2s',
                          }}
                          onMouseEnter={e => e.currentTarget.style.color = '#E91E8C'}
                          onMouseLeave={e => e.currentTarget.style.color = '#0D0D0D'}
                          >
                            {line}
                          </a>
                        ) : (
                          <p key={j} style={{
                            fontSize: '15px', color: '#0D0D0D',
                            fontWeight: j === 0 ? '600' : '400',
                          }}>
                            {line}
                          </p>
                        )
                      ))}
                    </div>
                  </div>
                ))}
              </div>

              {/* Wave / Orange Money */}
              <div className="reveal delay-5" style={{
                marginTop: '32px',
                padding: '24px',
                backgroundColor: '#FDF0F7',
                borderLeft: '3px solid #E91E8C',
              }}>
                <p style={{
                  fontSize: '12px', fontWeight: '700',
                  letterSpacing: '1.5px', color: '#E91E8C',
                  textTransform: 'uppercase', marginBottom: '10px',
                }}>
                  Commandes & Paiements
                </p>
                <p style={{ fontSize: '14px', color: '#6B7280', lineHeight: '1.7' }}>
                  Passez vos commandes directement sur notre boutique en ligne et payez facilement via <strong style={{ color: '#0D0D0D' }}>Wave</strong> ou <strong style={{ color: '#0D0D0D' }}>Orange Money</strong>.
                </p>
                <Link to="/boutique" style={{
                  display: 'inline-flex', alignItems: 'center', gap: '6px',
                  fontSize: '12px', fontWeight: '700',
                  color: '#E91E8C', letterSpacing: '1px',
                  textTransform: 'uppercase', marginTop: '12px',
                  borderBottom: '1px solid #E91E8C', paddingBottom: '2px',
                }}>
                  Commander maintenant <FiArrowUpRight size={12} />
                </Link>
              </div>
            </div>

            {/* Formulaire */}
            <div className="reveal-right">
              <div style={{
                backgroundColor: '#fff',
                padding: isMobile ? '28px 20px' : '48px',
                border: '1px solid #E5E7EB',
                position: 'relative',
              }}>
                <div style={{
                  position: 'absolute',
                  top: '-2px', left: '0',
                  width: '80px', height: '2px',
                  backgroundColor: '#E91E8C',
                }} />

                <h3 style={{
                  fontFamily: 'var(--font-display)',
                  fontSize: '28px', fontWeight: '600',
                  marginBottom: '32px', color: '#0D0D0D',
                }}>
                  Envoyez-nous<br />un message
                </h3>

                <form onSubmit={handleSubmit}>
                  <div style={{
                    display: 'grid',
                    gridTemplateColumns: isMobile ? '1fr' : '1fr 1fr',
                    gap: '20px',
                    marginBottom: '20px',
                  }}>
                    <div>
                      <label style={labelStyle}>Nom complet *</label>
                      <input
                        type="text" name="name" value={form.name}
                        onChange={handleChange} placeholder="Votre nom"
                        className="input" required
                      />
                    </div>
                    <div>
                      <label style={labelStyle}>Email *</label>
                      <input
                        type="email" name="email" value={form.email}
                        onChange={handleChange} placeholder="votre@email.com"
                        className="input" required
                      />
                    </div>
                  </div>

                  <div style={{
                    display: 'grid',
                    gridTemplateColumns: isMobile ? '1fr' : '1fr 1fr',
                    gap: '20px',
                    marginBottom: '20px',
                  }}>
                    <div>
                      <label style={labelStyle}>Téléphone</label>
                      <input
                        type="tel" name="phone" value={form.phone}
                        onChange={handleChange} placeholder="77 123 45 67"
                        className="input"
                      />
                    </div>
                    <div>
                      <label style={labelStyle}>Sujet</label>
                      <select
                        name="subject" value={form.subject}
                        onChange={handleChange} className="input"
                      >
                        <option value="">Choisir un sujet</option>
                        <option value="commande">Ma commande</option>
                        <option value="produit">Question produit</option>
                        <option value="livraison">Livraison</option>
                        <option value="retour">Retour / Échange</option>
                        <option value="autre">Autre</option>
                      </select>
                    </div>
                  </div>

                  <div style={{ marginBottom: '28px' }}>
                    <label style={labelStyle}>Message *</label>
                    <textarea
                      name="message" value={form.message}
                      onChange={handleChange}
                      placeholder="Décrivez votre demande en détail..."
                      rows={5} className="input"
                      style={{ resize: 'vertical', minHeight: '120px' }}
                      required
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={loading}
                    style={{
                      width: '100%',
                      backgroundColor: loading ? '#9CA3AF' : '#E91E8C',
                      color: '#fff', border: 'none',
                      padding: '16px',
                      fontSize: '12px', fontWeight: '700',
                      letterSpacing: '2px', textTransform: 'uppercase',
                      cursor: loading ? 'not-allowed' : 'pointer',
                      display: 'flex', alignItems: 'center',
                      justifyContent: 'center', gap: '10px',
                      transition: 'all 0.3s',
                    }}
                  >
                    <FiSend size={14} />
                    {loading ? 'Envoi en cours...' : 'Envoyer le message'}
                  </button>
                </form>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ rapide */}
      <section style={{
        padding: isMobile ? '60px 0' : '80px 0',
        backgroundColor: '#fff',
      }}>
        <div className="container">
          <div style={{ textAlign: 'center', marginBottom: '48px' }}>
            <span className="section-label reveal" style={{ display: 'inline-block' }}>
              Questions fréquentes
            </span>
            <h2 className="section-title-display reveal delay-1" style={{ marginTop: '8px' }}>
              FAQ
            </h2>
          </div>

          <div style={{
            display: 'grid',
            gridTemplateColumns: isMobile ? '1fr' : 'repeat(2, 1fr)',
            gap: '2px',
            border: '1px solid #E5E7EB',
            maxWidth: '900px',
            margin: '0 auto',
          }}>
            {[
              {
                q: 'Comment passer une commande ?',
                a: 'Choisissez vos articles, ajoutez-les au panier, puis finalisez votre commande en choisissant Wave ou Orange Money.',
              },
              {
                q: 'Quel est le délai de livraison ?',
                a: 'La livraison à Dakar prend entre 1 et 6 jours ouvrables selon votre zone.',
              },
              {
                q: 'Peut-on retourner un article ?',
                a: 'Oui, vous avez 7 jours après réception pour demander un échange ou un remboursement.',
              },
              {
                q: 'Comment payer via Wave ?',
                a: 'Après votre commande, vous recevrez les instructions pour envoyer le paiement via Wave au numéro de Fadhilou Hijab.',
              },
            ].map((faq, i) => (
              <div
                key={i}
                className={`reveal delay-${i + 1}`}
                style={{
                  padding: isMobile ? '24px' : '32px 36px',
                  backgroundColor: '#fff',
                  borderRight: i % 2 === 0 && !isMobile ? '1px solid #E5E7EB' : 'none',
                  borderBottom: i < 2 ? '1px solid #E5E7EB' : 'none',
                  transition: 'background 0.3s',
                }}
                onMouseEnter={e => e.currentTarget.style.backgroundColor = '#FDF0F7'}
                onMouseLeave={e => e.currentTarget.style.backgroundColor = '#fff'}
              >
                <p style={{
                  fontFamily: 'var(--font-display)',
                  fontSize: '17px', fontWeight: '600',
                  marginBottom: '10px', color: '#0D0D0D',
                }}>
                  {faq.q}
                </p>
                <p style={{ color: '#6B7280', fontSize: '14px', lineHeight: '1.7' }}>
                  {faq.a}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}

const labelStyle = {
  display: 'block',
  fontSize: '11px', fontWeight: '700',
  color: '#9CA3AF', letterSpacing: '1.5px',
  textTransform: 'uppercase', marginBottom: '8px',
}

export default Contact