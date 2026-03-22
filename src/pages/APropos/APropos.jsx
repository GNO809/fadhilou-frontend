import { useEffect } from 'react'
import { Link } from 'react-router-dom'
import { useScreenSize } from '../../components/Grid'
import { FiArrowUpRight, FiHeart, FiStar, FiUsers, FiPackage } from 'react-icons/fi'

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

const APropos = () => {
  const { isMobile } = useScreenSize()
  useReveal()

  const values = [
    {
      icon: <FiHeart size={28} />,
      title: 'Passion & Authenticité',
      desc: 'Chaque pièce est sélectionnée avec amour par Dior pour refléter l\'élégance de la femme moderne et modeste.',
    },
    {
      icon: <FiStar size={28} />,
      title: 'Qualité Premium',
      desc: 'Nous ne proposons que des articles de qualité, soigneusement choisis pour leur coupe, leur tissu et leur finition.',
    },
    {
      icon: <FiUsers size={28} />,
      title: 'Communauté',
      desc: 'Fadhilou Hijab c\'est avant tout une communauté de femmes élégantes et confiantes à Dakar et au Sénégal.',
    },
    {
      icon: <FiPackage size={28} />,
      title: 'Service Personnalisé',
      desc: 'Livraison soignée, paiement facile via Wave et Orange Money, et un service client attentionné.',
    },
  ]

  const team = [
    {
      name: 'Dior Ndiaye',
      role: 'Fondatrice & Directrice Créative',
      initial: 'D',
      desc: 'Passionnée de mode modeste, Dior a créé Fadhilou Hijab pour offrir aux femmes sénégalaises des tenues élégantes et abordables.',
    },
  ]

  return (
    <div style={{ backgroundColor: '#FAF8F5' }}>

      {/* Hero À Propos */}
      <section style={{
        background: 'linear-gradient(135deg, #1a0a12 0%, #2d0f1f 50%, #1a0a12 100%)',
        padding: isMobile ? '80px 0' : '120px 0',
        position: 'relative',
        overflow: 'hidden',
      }}>
        <div style={{
          position: 'absolute', inset: 0,
          backgroundImage: 'radial-gradient(circle at 20% 50%, rgba(233,30,140,0.15) 0%, transparent 50%), radial-gradient(circle at 80% 20%, rgba(201,168,76,0.08) 0%, transparent 40%)',
        }} />
        <div style={{
          position: 'absolute',
          right: isMobile ? '-20%' : '10%',
          top: '50%',
          transform: 'translateY(-50%)',
          width: isMobile ? '300px' : '500px',
          height: isMobile ? '300px' : '500px',
          border: '1px solid rgba(233,30,140,0.15)',
          borderRadius: '50%',
        }} />

        <div className="container" style={{ position: 'relative', zIndex: 2 }}>
          <p style={{
            fontSize: '11px', fontWeight: '600', letterSpacing: '4px',
            color: '#E91E8C', textTransform: 'uppercase',
            borderBottom: '1px solid #E91E8C',
            display: 'inline-block', paddingBottom: '8px', marginBottom: '20px',
          }}>
            Notre histoire
          </p>
          <h1 style={{
            fontFamily: 'var(--font-display)',
            fontSize: isMobile ? '42px' : 'clamp(56px, 8vw, 96px)',
            fontWeight: '700',
            color: '#fff',
            lineHeight: '1.05',
            letterSpacing: '-2px',
            marginBottom: '24px',
          }}>
            Fadhilou<br />
            <em style={{ color: '#E91E8C' }}>Hijab</em>
          </h1>
          <p style={{
            color: 'rgba(255,255,255,0.6)',
            fontSize: isMobile ? '15px' : '18px',
            maxWidth: '520px',
            lineHeight: '1.8',
          }}>
            Une boutique née de la passion pour la mode modeste et l'élégance féminine, basée à Dakar, Thiaroye.
          </p>
        </div>
      </section>

      {/* Histoire */}
      <section style={{ padding: isMobile ? '60px 0' : '100px 0' }}>
        <div className="container">
          <div style={{
            display: 'grid',
            gridTemplateColumns: isMobile ? '1fr' : '1fr 1fr',
            gap: isMobile ? '40px' : '80px',
            alignItems: 'center',
          }}>
            <div className="reveal-left">
              <span className="section-label">Notre histoire</span>
              <h2 className="section-title-display" style={{ marginBottom: '24px' }}>
                Née d'une<br />
                <em style={{ color: '#E91E8C' }}>passion</em>
              </h2>
              <p style={{
                color: '#6B7280', fontSize: '16px', lineHeight: '1.9',
                marginBottom: '20px',
              }}>
                Fadhilou Hijab est née de la vision de <strong style={{ color: '#0D0D0D' }}>Dior Ndiaye</strong>, une femme passionnée de mode modeste basée à Dakar. Face au manque de boutiques proposant des vêtements à la fois élégants, modestes et abordables, elle a décidé de créer sa propre boutique.
              </p>
              <p style={{
                color: '#6B7280', fontSize: '16px', lineHeight: '1.9',
                marginBottom: '32px',
              }}>
                Depuis sa création, Fadhilou Hijab propose une sélection soignée de robes, ensembles, lahassayes, kamil, sidiada, voiles et accessoires pour la femme moderne qui ne veut pas sacrifier son style pour sa modestie.
              </p>
              <Link to="/boutique" style={{
                display: 'inline-flex', alignItems: 'center', gap: '10px',
                backgroundColor: '#E91E8C', color: '#fff',
                padding: '14px 32px', fontSize: '12px', fontWeight: '700',
                letterSpacing: '2px', textTransform: 'uppercase',
              }}>
                Découvrir la boutique <FiArrowUpRight size={15} />
              </Link>
            </div>

            <div className="reveal-right" style={{ position: 'relative' }}>
              <div style={{
                backgroundColor: '#FDF0F7',
                padding: isMobile ? '40px 24px' : '60px 48px',
                position: 'relative',
              }}>
                <div style={{
                  position: 'absolute',
                  top: '-12px', left: '-12px',
                  width: '100%', height: '100%',
                  border: '2px solid #E91E8C',
                  zIndex: 0,
                }} />
                <div style={{ position: 'relative', zIndex: 1, textAlign: 'center' }}>
                  <img
                    src="/logo.png"
                    alt="Fadhilou Hijab"
                    style={{
                      width: isMobile ? '180px' : '240px',
                      margin: '0 auto 24px',
                      objectFit: 'contain',
                    }}
                    onError={e => {
                      e.target.style.display = 'none'
                    }}
                  />
                  <p style={{
                    fontFamily: 'var(--font-display)',
                    fontSize: '18px',
                    fontStyle: 'italic',
                    color: '#E91E8C',
                    lineHeight: '1.6',
                  }}>
                    "Mode modeste & élégante,<br />sans compromis."
                  </p>
                  <p style={{
                    fontSize: '12px', color: '#9CA3AF',
                    letterSpacing: '2px', marginTop: '16px',
                    textTransform: 'uppercase',
                  }}>
                    — Dior Ndiaye, Fondatrice
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Valeurs */}
      <section style={{
        padding: isMobile ? '60px 0' : '100px 0',
        backgroundColor: '#fff',
      }}>
        <div className="container">
          <div style={{ textAlign: 'center', marginBottom: isMobile ? '40px' : '64px' }}>
            <span className="section-label reveal" style={{ display: 'inline-block' }}>
              Ce qui nous définit
            </span>
            <h2 className="section-title-display reveal delay-1" style={{ marginTop: '8px' }}>
              Nos <em style={{ color: '#E91E8C' }}>valeurs</em>
            </h2>
          </div>

          <div style={{
            display: 'grid',
            gridTemplateColumns: isMobile ? '1fr' : 'repeat(2, 1fr)',
            gap: '2px',
            border: '1px solid #E5E7EB',
          }}>
            {values.map((val, i) => (
              <div
                key={i}
                className={`reveal delay-${i + 1}`}
                style={{
                  padding: isMobile ? '32px 24px' : '48px 40px',
                  backgroundColor: '#fff',
                  borderRight: i % 2 === 0 && !isMobile ? '1px solid #E5E7EB' : 'none',
                  borderBottom: i < 2 ? '1px solid #E5E7EB' : 'none',
                  transition: 'background 0.3s',
                }}
                onMouseEnter={e => e.currentTarget.style.backgroundColor = '#FDF0F7'}
                onMouseLeave={e => e.currentTarget.style.backgroundColor = '#fff'}
              >
                <div style={{ color: '#E91E8C', marginBottom: '20px' }}>{val.icon}</div>
                <h3 style={{
                  fontFamily: 'var(--font-display)',
                  fontSize: '22px',
                  fontWeight: '600',
                  marginBottom: '12px',
                }}>
                  {val.title}
                </h3>
                <p style={{ color: '#6B7280', fontSize: '15px', lineHeight: '1.8' }}>
                  {val.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Équipe */}
      <section style={{ padding: isMobile ? '60px 0' : '100px 0', backgroundColor: '#FAF8F5' }}>
        <div className="container">
          <div style={{ textAlign: 'center', marginBottom: isMobile ? '40px' : '64px' }}>
            <span className="section-label reveal" style={{ display: 'inline-block' }}>
              Derrière la boutique
            </span>
            <h2 className="section-title-display reveal delay-1" style={{ marginTop: '8px' }}>
              La <em style={{ color: '#E91E8C' }}>fondatrice</em>
            </h2>
          </div>

          <div style={{
            maxWidth: '600px',
            margin: '0 auto',
          }}>
            {team.map((member, i) => (
              <div
                key={i}
                className="reveal-scale"
                style={{
                  backgroundColor: '#fff',
                  padding: isMobile ? '32px 24px' : '48px',
                  border: '1px solid #E5E7EB',
                  textAlign: 'center',
                  position: 'relative',
                }}
              >
                <div style={{
                  position: 'absolute',
                  top: '-2px', left: '50%',
                  transform: 'translateX(-50%)',
                  width: '60px', height: '2px',
                  backgroundColor: '#E91E8C',
                }} />
                <div style={{
                  width: '80px', height: '80px',
                  backgroundColor: '#E91E8C',
                  borderRadius: '50%',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  color: '#fff',
                  fontFamily: 'var(--font-display)',
                  fontSize: '32px', fontWeight: '700',
                  margin: '0 auto 20px',
                }}>
                  {member.initial}
                </div>
                <h3 style={{
                  fontFamily: 'var(--font-display)',
                  fontSize: '24px', fontWeight: '600',
                  marginBottom: '6px',
                }}>
                  {member.name}
                </h3>
                <p style={{
                  fontSize: '12px', color: '#E91E8C',
                  letterSpacing: '2px', textTransform: 'uppercase',
                  marginBottom: '20px',
                }}>
                  {member.role}
                </p>
                <p style={{
                  color: '#6B7280', fontSize: '15px',
                  lineHeight: '1.8', fontStyle: 'italic',
                }}>
                  "{member.desc}"
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section style={{
        padding: isMobile ? '60px 0' : '100px 0',
        background: 'linear-gradient(135deg, #E91E8C 0%, #C4177A 100%)',
        textAlign: 'center',
      }}>
        <div className="container">
          <h2 className="reveal" style={{
            fontFamily: 'var(--font-display)',
            fontSize: isMobile ? '32px' : '52px',
            fontWeight: '700',
            color: '#fff',
            marginBottom: '16px',
            letterSpacing: '-1px',
          }}>
            Rejoignez notre communauté
          </h2>
          <p className="reveal delay-1" style={{
            color: 'rgba(255,255,255,0.75)',
            fontSize: '16px', marginBottom: '32px',
          }}>
            Découvrez nos nouvelles collections et commandez facilement depuis Dakar.
          </p>
          <div className="reveal delay-2" style={{
            display: 'flex', gap: '16px',
            justifyContent: 'center', flexWrap: 'wrap',
          }}>
            <Link to="/boutique" style={{
              backgroundColor: '#fff', color: '#E91E8C',
              padding: '14px 32px', fontSize: '12px',
              fontWeight: '700', letterSpacing: '2px',
              textTransform: 'uppercase',
              display: 'inline-flex', alignItems: 'center', gap: '8px',
            }}>
              Voir la boutique <FiArrowUpRight size={14} />
            </Link>
            <Link to="/register" style={{
              backgroundColor: 'transparent', color: '#fff',
              padding: '13px 30px', fontSize: '12px',
              fontWeight: '700', letterSpacing: '2px',
              textTransform: 'uppercase',
              border: '1px solid rgba(255,255,255,0.6)',
              display: 'inline-flex', alignItems: 'center', gap: '8px',
            }}>
              Créer un compte
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}

export default APropos