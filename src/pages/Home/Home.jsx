import { useState, useEffect, useRef } from 'react'
import { Link } from 'react-router-dom'
import { Swiper, SwiperSlide } from 'swiper/react'
import { Autoplay, Pagination, EffectFade } from 'swiper/modules'
import 'swiper/css'
import 'swiper/css/pagination'
import 'swiper/css/effect-fade'
import { getFeaturedProducts, getCategories } from '../../api/products'
import { useCart } from '../../context/CartContext'
import { useToast } from '../../components/Toast'
import { useScreenSize } from '../../components/Grid'
import {
  FiShoppingBag, FiArrowRight, FiTruck,
  FiShield, FiRefreshCw, FiStar, FiArrowUpRight
} from 'react-icons/fi'

const useReveal = () => {
  useEffect(() => {
    const observe = () => {
      const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) entry.target.classList.add('visible')
        })
      }, { threshold: 0.1 })
      document.querySelectorAll('.reveal, .reveal-left, .reveal-right, .reveal-scale')
        .forEach(el => observer.observe(el))
      return observer
    }

    const observer = observe()

    // Re-observe après 1 seconde pour les éléments chargés en async
    const timer = setTimeout(() => {
      observer.disconnect()
      observe()
    }, 1000)

    return () => {
      observer.disconnect()
      clearTimeout(timer)
    }
  }, [])
}

const useCursor = () => {
  useEffect(() => {
    const cursor = document.querySelector('.cursor')
    const follower = document.querySelector('.cursor-follower')
    if (!cursor || !follower) return
    let mouseX = 0, mouseY = 0
    let followerX = 0, followerY = 0
    const moveCursor = (e) => {
      mouseX = e.clientX
      mouseY = e.clientY
      cursor.style.left = mouseX + 'px'
      cursor.style.top  = mouseY + 'px'
    }
    const animateFollower = () => {
      followerX += (mouseX - followerX) * 0.12
      followerY += (mouseY - followerY) * 0.12
      follower.style.left = followerX + 'px'
      follower.style.top  = followerY + 'px'
      requestAnimationFrame(animateFollower)
    }
    const addHover = () => { cursor.classList.add('hover'); follower.classList.add('hover') }
    const removeHover = () => { cursor.classList.remove('hover'); follower.classList.remove('hover') }
    document.addEventListener('mousemove', moveCursor)
    document.querySelectorAll('a, button, .tilt-card').forEach(el => {
      el.addEventListener('mouseenter', addHover)
      el.addEventListener('mouseleave', removeHover)
    })
    animateFollower()
    return () => document.removeEventListener('mousemove', moveCursor)
  }, [])
}

const useTilt = (ref) => {
  useEffect(() => {
    const el = ref.current
    if (!el) return
    const handleMove = (e) => {
      const rect = el.getBoundingClientRect()
      const x = e.clientX - rect.left
      const y = e.clientY - rect.top
      const centerX = rect.width / 2
      const centerY = rect.height / 2
      const rotateX = ((y - centerY) / centerY) * -8
      const rotateY = ((x - centerX) / centerX) * 8
      el.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.02, 1.02, 1.02)`
    }
    const handleLeave = () => {
      el.style.transform = 'perspective(1000px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)'
    }
    el.addEventListener('mousemove', handleMove)
    el.addEventListener('mouseleave', handleLeave)
    return () => {
      el.removeEventListener('mousemove', handleMove)
      el.removeEventListener('mouseleave', handleLeave)
    }
  }, [])
}

const useCounter = (target, duration = 2000) => {
  const [count, setCount] = useState(0)
  const ref = useRef(null)
  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        let start = 0
        const step = target / (duration / 16)
        const timer = setInterval(() => {
          start += step
          if (start >= target) { setCount(target); clearInterval(timer) }
          else { setCount(Math.floor(start)) }
        }, 16)
        observer.disconnect()
      }
    }, { threshold: 0.5 })
    if (ref.current) observer.observe(ref.current)
    return () => observer.disconnect()
  }, [target])
  return [count, ref]
}

const heroSlides = [
  {
    bg: 'linear-gradient(135deg, #0a0a0a 0%, #1a0a12 100%)',
    image: '/hero1.jpg',
    label: 'MODE LAKHASSAY',
    title: 'Élégance\n& Pudeur',
    subtitle: 'Des tenues pensés pour allier style, confort',
    cta: 'Voir la boutique',
    ctaLink: '/boutique',
    accent: '#E91E8C',
  },
  {
    bg: 'linear-gradient(135deg, #0a0a0a 0%, #0a0a1a 100%)',
    image: '/hero2.jpg',
    label: 'STYLE QUOTIDIEN',
    title: 'Confort\n& Raffinement',
    subtitle: 'Des tenues faciles à porter au quotidien, sans compromis sur le style',
    cta: 'Explorer',
    ctaLink: '/boutique',
    accent: '#C9A84C',
  },
  {
    bg: 'linear-gradient(135deg, #0a0a0a 0%, #1a0a0a 100%)',
    image: '/hero3.jpg',
    label: 'OCCASIONS SPÉCIALES',
    title: 'Grâce\n& Élégance',
    subtitle: 'Des pièces parfaites pour vos événements et moments importants',
    cta: 'Découvrir',
    ctaLink: '/boutique',
    accent: '#E91E8C',
  },
]

const marqueeCategories = [
  'Robes', 'Ensembles', 'Abaya & Khimar', 'Box Cadeaux',
  'Himar & Voiles', 'Robes de Cérémonie', 'Nouvelle Collection', 'Accessoires',
  'Robes', 'Ensembles', 'Abaya & Khimar', 'Box Cadeaux',
  'Himar & Voiles', 'Robes de Cérémonie', 'Nouvelle Collection', 'Accessoires',
]

const Home = () => {
  const [featured, setFeatured] = useState([])
  const [cats, setCats]         = useState([])
  const [loading, setLoading]   = useState(true)
  const { addItem }             = useCart()
  const { isMobile }            = useScreenSize()

  useReveal()
  useCursor()

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [featRes, catRes] = await Promise.all([
          getFeaturedProducts(),
          getCategories(),
        ])
        setFeatured(Array.isArray(featRes.data) ? featRes.data : [])
        setCats(Array.isArray(catRes.data) ? catRes.data : [])
      } catch (err) {
        console.error('Erreur fetch:', err)
        setFeatured([])
        setCats([])
      } finally {
        setLoading(false)
      }
    }
    fetchData()
  }, [])

  const [count1, ref1] = useCounter(500)
  const [count2, ref2] = useCounter(7)
  const [count3, ref3] = useCounter(98)
  const [count4, ref4] = useCounter(3)

  return (
    <div style={{ backgroundColor: '#FAF8F5' }}>

      {!isMobile && (
        <>
          <div className="cursor" />
          <div className="cursor-follower" />
        </>
      )}

      {/* TICKER */}
      <div className="ticker-wrap">
        <div className="ticker-inner">
          {Array(6).fill(null).map((_, i) => (
            <span key={i}>
              &nbsp;&nbsp;&nbsp;✦&nbsp;&nbsp;&nbsp;
              LIVRAISON DAKAR 6 JOURS
              &nbsp;&nbsp;&nbsp;✦&nbsp;&nbsp;&nbsp;
              NOUVELLE COLLECTION DISPONIBLE
              &nbsp;&nbsp;&nbsp;✦&nbsp;&nbsp;&nbsp;
              PAIEMENT WAVE &amp; ORANGE MONEY
              &nbsp;&nbsp;&nbsp;✦&nbsp;&nbsp;&nbsp;
              FADHILOU HIJAB — MODE MODESTE &amp; ÉLÉGANTE
              &nbsp;&nbsp;&nbsp;✦&nbsp;&nbsp;&nbsp;
              LIVRAISON GRATUITE DÈS 25 000 FCFA
            </span>
          ))}
        </div>
      </div>

      {/* HERO SLIDER */}
      <section style={{
        height: isMobile ? '100vh' : '96vh',
        position: 'relative',
        overflow: 'hidden',
      }}>
        <Swiper
          modules={[Autoplay, Pagination, EffectFade]}
          effect="fade"
          autoplay={{ delay: 6000, disableOnInteraction: false }}
          pagination={{ clickable: true }}
          loop={true}
          style={{ width: '100%', height: '100%' }}
        >
          {heroSlides.map((slide, i) => (
            <SwiperSlide key={i}>
              <div style={{
                width: '100%', height: '100%',
                background: slide.bg,
                display: 'flex',
                alignItems: 'center',
                position: 'relative',
                overflow: 'hidden',
              }}>
                {/* Photo côté droit */}
                <div style={{
                  position: 'absolute',
                  right: 0, top: 0,
                  width: isMobile ? '100%' : '58%',
                  height: '100%',
                  zIndex: 0,
                }}>
                  <img
                    src={slide.image}
                    alt={slide.label}
                    style={{
                      width: '100%', height: '100%',
                      objectFit: 'cover',
                      objectPosition: 'center top',
                    }}
                  />
                  <div style={{
                    position: 'absolute', inset: 0,
                    background: isMobile
                      ? 'linear-gradient(to top, rgba(0,0,0,0.95) 0%, rgba(0,0,0,0.6) 40%, rgba(0,0,0,0.2) 70%, transparent 100%)'
                      : 'linear-gradient(to right, rgba(10,10,10,1) 0%, rgba(10,10,10,0.7) 25%, rgba(10,10,10,0.2) 60%, transparent 100%)',
                  }} />
                  <div style={{
                    position: 'absolute', inset: 0,
                    background: 'linear-gradient(to top, rgba(10,10,10,0.9) 0%, transparent 35%)',
                  }} />
                </div>

                {!isMobile && (
                  <div style={{
                    position: 'absolute',
                    left: 0, top: 0,
                    width: '45%', height: '100%',
                    background: slide.bg,
                    zIndex: 0,
                  }} />
                )}

                <div style={{
                  position: 'absolute',
                  right: isMobile ? '-10%' : '3%',
                  top: '50%',
                  transform: 'translateY(-50%)',
                  width: isMobile ? '300px' : '520px',
                  height: isMobile ? '300px' : '520px',
                  border: `1px solid ${slide.accent}15`,
                  borderRadius: '50%',
                  zIndex: 1,
                  pointerEvents: 'none',
                }} />

                <div className="container" style={{ position: 'relative', zIndex: 2 }}>
                  <div style={{ maxWidth: isMobile ? '100%' : '560px' }}>
                    <div className="hero-text-anim" style={{
                      display: 'inline-block',
                      fontSize: '11px', fontWeight: '600',
                      letterSpacing: '4px', color: slide.accent,
                      marginBottom: '20px', textTransform: 'uppercase',
                      borderBottom: `1px solid ${slide.accent}`,
                      paddingBottom: '8px',
                    }}>
                      {slide.label}
                    </div>

                    <h1 className="hero-text-anim delay-1" style={{
                      fontFamily: 'var(--font-display)',
                      fontSize: isMobile ? 'clamp(40px, 10vw, 56px)' : 'clamp(56px, 7vw, 92px)',
                      fontWeight: '700', color: '#FFFFFF',
                      lineHeight: '1.05', letterSpacing: '-2px',
                      marginBottom: '20px', whiteSpace: 'pre-line',
                      textShadow: '0 2px 20px rgba(0,0,0,0.5)',
                    }}>
                      {slide.title}
                    </h1>

                    <p className="hero-text-anim delay-2" style={{
                      fontSize: isMobile ? '14px' : '16px',
                      color: 'rgba(255,255,255,0.75)',
                      marginBottom: '40px', letterSpacing: '0.5px',
                      lineHeight: '1.8', maxWidth: '420px',
                    }}>
                      {slide.subtitle}
                    </p>

                    <div className="hero-text-anim delay-3" style={{
                      display: 'flex', gap: '16px', flexWrap: 'wrap',
                      flexDirection: isMobile ? 'column' : 'row',
                    }}>
                      <Link to={slide.ctaLink} className="btn-hero">
                        <span>{slide.cta}</span>
                        <FiArrowUpRight size={16} />
                      </Link>
                      <Link to="/boutique" className="btn-hero-outline">
                        Toute la boutique
                      </Link>
                    </div>
                  </div>
                </div>

                {!isMobile && (
                  <div style={{
                    position: 'absolute', right: '40px', bottom: '80px',
                    display: 'flex', alignItems: 'center', gap: '12px',
                    color: 'rgba(255,255,255,0.4)', fontSize: '12px',
                    letterSpacing: '2px', zIndex: 2,
                  }}>
                    <span style={{
                      fontFamily: 'var(--font-display)',
                      fontSize: '36px', color: slide.accent,
                      fontWeight: '700', lineHeight: 1,
                    }}>
                      0{i + 1}
                    </span>
                    <span>/</span>
                    <span>0{heroSlides.length}</span>
                  </div>
                )}

                {!isMobile && (
                  <div style={{
                    position: 'absolute', right: '40px', top: '32px',
                    zIndex: 2,
                    backgroundColor: 'rgba(255,255,255,0.08)',
                    border: '1px solid rgba(255,255,255,0.15)',
                    padding: '10px 20px',
                    display: 'flex', alignItems: 'center', gap: '10px',
                  }}>
                    <img
                      src="/logo.png"
                      alt="Fadhilou Hijab"
                      style={{ height: '28px', objectFit: 'contain', filter: 'brightness(0) invert(1)' }}
                      onError={e => e.target.style.display = 'none'}
                    />
                  </div>
                )}
              </div>
            </SwiperSlide>
          ))}
        </Swiper>

        <div style={{
          position: 'absolute', bottom: '32px', left: '50%',
          transform: 'translateX(-50%)',
          display: 'flex', flexDirection: 'column',
          alignItems: 'center', gap: '8px', zIndex: 10,
        }}>
          <div style={{
            width: '1px', height: '48px',
            background: 'linear-gradient(to bottom, transparent, rgba(255,255,255,0.5))',
            animation: 'scrollPulse 2s ease infinite',
          }} />
        </div>
      </section>

      {/* MARQUEE */}
      <div className="marquee-wrap">
        <div className="marquee-inner">
          {marqueeCategories.map((cat, i) => (
            <span key={i} style={{ display: 'flex', alignItems: 'center', gap: '48px' }}>
              <Link
                to={`/boutique?category=${cat.toLowerCase().replace(/ & /g, '-').replace(/ /g, '-')}`}
                className="marquee-item"
              >
                {cat}
              </Link>
              <span className="marquee-dot" />
            </span>
          ))}
        </div>
      </div>

      {/* COLLECTIONS */}
      <section style={{ padding: isMobile ? '60px 0' : '100px 0' }}>
        <div className="container">
          <div style={{
            display: 'flex', justifyContent: 'space-between',
            alignItems: 'flex-end', marginBottom: isMobile ? '32px' : '56px',
            flexWrap: 'wrap', gap: '20px',
          }}>
            <div className="reveal">
              <span className="section-label">Nos articles</span>
              <h2 className="section-title-display">
                Explorez notre<br />
                <em style={{ color: '#E91E8C' }}>univers</em>
              </h2>
            </div>
            <Link to="/boutique" className="reveal delay-2" style={{
              display: 'flex', alignItems: 'center', gap: '8px',
              fontSize: '13px', fontWeight: '600', letterSpacing: '1px',
              color: '#0D0D0D', textTransform: 'uppercase',
              borderBottom: '1px solid #0D0D0D', paddingBottom: '2px',
            }}>
              Tout voir <FiArrowRight size={14} />
            </Link>
          </div>

          <div style={{
            display: 'grid',
            gridTemplateColumns: isMobile ? '1fr 1fr' : '2fr 1fr 1fr',
            gridTemplateRows: isMobile ? 'auto' : '280px 280px',
            gap: '12px',
          }}>
            <CollectionCard slug="robes"          name="Robes"              desc="Élégance & Modestie"       bg="linear-gradient(160deg, #1a0a12, #3d1128)" index={0} image="/collection-robes.jpg"      style={{ gridRow: isMobile ? 'auto' : '1 / 3', height: isMobile ? '200px' : '100%' }} />
            <CollectionCard slug="voiles"          name="Voiles"             desc="Douceur & Raffinement"     bg="linear-gradient(160deg, #0a0a1a, #1a1a3d)" index={1} image="/collection-voiles.jpg"     style={{ height: isMobile ? '150px' : '100%' }} />
            <CollectionCard slug="ensembles"       name="Ensembles"          desc="Style Coordonné"           bg="linear-gradient(160deg, #0a1a0a, #1a3d1a)" index={2} image="/collection-ensembles.jpg"  style={{ height: isMobile ? '150px' : '100%' }} />
            <CollectionCard slug="robes-ceremonie" name="Tenues de Cérémonie" desc="Pour vos grandes occasions" bg="linear-gradient(160deg, #1a0a1a, #3d1a3d)" index={3} image="/collection-ceremonie.jpg"  style={{ height: isMobile ? '150px' : '100%' }} />
            <CollectionCard slug="lahassayes"      name="Lahassayes"         desc="Élégance & Originalité"   bg="linear-gradient(160deg, #1a1a0a, #3d3d1a)" index={4} image="/collection-lahassayes.jpg" style={{ height: isMobile ? '150px' : '100%' }} />
          </div>
        </div>
      </section>

      {/* BANNIÈRE MILIEU */}
      <section style={{
        background: 'linear-gradient(135deg, #E91E8C 0%, #C4177A 50%, #9B0F5F 100%)',
        padding: isMobile ? '56px 0' : '80px 0',
        position: 'relative', overflow: 'hidden',
      }}>
        <div style={{
          position: 'absolute', inset: 0,
          backgroundImage: 'radial-gradient(circle at 0% 100%, rgba(255,255,255,0.08) 0%, transparent 50%)',
        }} />
        <div className="container" style={{ position: 'relative', zIndex: 1 }}>
          <div style={{
            display: 'flex', alignItems: 'center',
            justifyContent: 'space-between', flexWrap: 'wrap', gap: '32px',
          }}>
            <div className="reveal-left">
              <p style={{
                fontSize: '12px', letterSpacing: '3px',
                color: 'rgba(255,255,255,0.6)',
                textTransform: 'uppercase', marginBottom: '12px',
              }}>
                Votre style, en toute simplicité
              </p>
              <h2 style={{
                fontFamily: 'var(--font-display)',
                fontSize: isMobile ? '28px' : '48px',
                fontWeight: '700', color: '#fff',
                lineHeight: '1.1', letterSpacing: '-1px',
              }}>
                Élégance au quotidien<br /><em>à Dakar</em>
              </h2>
              <p style={{ color: 'rgba(255,255,255,0.7)', fontSize: '15px', marginTop: '12px' }}>
                Des hijabs et tenues faciles à porter, livrés rapidement chez vous
              </p>
            </div>
            <div className="reveal-right">
              <Link to="/boutique" style={{
                display: 'inline-flex', alignItems: 'center', gap: '12px',
                backgroundColor: '#fff', color: '#E91E8C',
                padding: isMobile ? '14px 28px' : '18px 40px',
                fontSize: '13px', fontWeight: '700',
                letterSpacing: '2px', textTransform: 'uppercase',
              }}>
                Commander maintenant <FiArrowUpRight size={16} />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* PRODUITS VEDETTE */}
      <section style={{ padding: isMobile ? '60px 0' : '100px 0', backgroundColor: '#fff' }}>
        <div className="container">
          <div style={{
            display: 'flex', justifyContent: 'space-between',
            alignItems: 'flex-end', marginBottom: isMobile ? '32px' : '56px',
            flexWrap: 'wrap', gap: '20px',
          }}>
            <div className="reveal">
              <span className="section-label">Sélection</span>
              <h2 className="section-title-display">
                Nos pièces<br />
                <em style={{ color: '#E91E8C' }}>favorites</em>
              </h2>
            </div>
            <Link to="/boutique" className="reveal delay-2" style={{
              display: 'flex', alignItems: 'center', gap: '8px',
              fontSize: '13px', fontWeight: '600', letterSpacing: '1px',
              color: '#0D0D0D', textTransform: 'uppercase',
              borderBottom: '1px solid #0D0D0D', paddingBottom: '2px',
            }}>
              Voir tout <FiArrowRight size={14} />
            </Link>
          </div>

          {loading ? (
            <div style={{
              display: 'grid',
              gridTemplateColumns: isMobile ? 'repeat(2, 1fr)' : 'repeat(auto-fill, minmax(260px, 1fr))',
              gap: isMobile ? '12px' : '20px',
            }}>
              {Array(4).fill(0).map((_, i) => (
                <div key={i} style={{
                  height: isMobile ? '280px' : '400px',
                  backgroundColor: '#F3F4F6',
                }} className="animate-pulse" />
              ))}
            </div>
          ) : featured.length === 0 ? (
            <div style={{
              textAlign: 'center', padding: '60px 20px',
              border: '1px dashed #E5E7EB', backgroundColor: '#F9F5F0',
            }}>
              <p style={{ fontSize: '48px', marginBottom: '16px' }}>⭐</p>
              <p style={{
                fontFamily: 'var(--font-display)',
                fontSize: '22px', fontStyle: 'italic', color: '#9CA3AF',
                marginBottom: '12px',
              }}>
                Aucun produit en vedette
              </p>
              <p style={{ color: '#9CA3AF', fontSize: '14px' }}>
                Cochez "Mettre en avant ⭐" dans l'admin pour afficher vos produits ici
              </p>
            </div>
          ) : (
            <div style={{
              display: 'grid',
              gridTemplateColumns: isMobile
                ? 'repeat(2, 1fr)'
                : featured.length === 1 ? '1fr'
                : featured.length === 2 ? 'repeat(2, 1fr)'
                : 'repeat(auto-fill, minmax(260px, 1fr))',
              gap: isMobile ? '12px' : '20px',
              maxWidth: featured.length === 1 ? '400px' : '100%',
              margin: featured.length === 1 ? '0 auto' : '0',
            }}>
              {featured.map((product, i) => (
                <PremiumProductCard
                  key={product.id}
                  product={product}
                  addItem={addItem}
                  index={i}
                  isMobile={isMobile}
                />
              ))}
            </div>
          )}
        </div>
      </section>

      {/* STATS */}
      <section style={{ padding: isMobile ? '60px 0' : '80px 0', backgroundColor: '#0D0D0D' }}>
        <div className="container">
          <div style={{
            display: 'grid',
            gridTemplateColumns: isMobile ? 'repeat(2, 1fr)' : 'repeat(4, 1fr)',
            gap: isMobile ? '32px' : '40px',
          }}>
            {[
              { ref: ref1, count: count1, suffix: '+', label: 'Clientes satisfaites'  },
              { ref: ref2, count: count2, suffix: '',  label: 'Collections exclusives' },
              { ref: ref3, count: count3, suffix: '%', label: 'Clientes fidèles'       },
              { ref: ref4, count: count4, suffix: '',  label: "Années d'expérience"    },
            ].map((stat, i) => (
              <div key={i} ref={stat.ref} className="reveal" style={{
                textAlign: 'center', padding: '20px',
                borderLeft: i > 0 && !isMobile ? '1px solid rgba(255,255,255,0.08)' : 'none',
              }}>
                <div className="stat-number">{stat.count}{stat.suffix}</div>
                <p style={{
                  color: 'rgba(255,255,255,0.5)', fontSize: '12px',
                  letterSpacing: '1.5px', textTransform: 'uppercase', marginTop: '8px',
                }}>
                  {stat.label}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* AVANTAGES */}
      <section style={{ padding: isMobile ? '60px 0' : '80px 0', backgroundColor: '#FAF8F5' }}>
        <div className="container">
          <div style={{
            display: 'grid',
            gridTemplateColumns: isMobile ? 'repeat(2, 1fr)' : 'repeat(4, 1fr)',
            gap: '2px', border: '1px solid #E5E7EB',
          }}>
            {[
              { icon: <FiTruck size={24} />,     title: 'Livraison Dakar',   sub: '6 jours ouvrables',    num: '01' },
              { icon: <FiShield size={24} />,    title: 'Paiement sécurisé', sub: 'Wave & Orange Money',  num: '02' },
              { icon: <FiRefreshCw size={24} />, title: 'Retours faciles',   sub: '7 jours pour changer', num: '03' },
              { icon: <FiStar size={24} />,      title: 'Qualité garantie',  sub: 'Sélection rigoureuse', num: '04' },
            ].map((item, i) => (
              <div key={i} className="reveal" style={{
                padding: isMobile ? '24px 16px' : '40px 32px',
                backgroundColor: '#fff',
                borderRight: i < 3 && !isMobile ? '1px solid #E5E7EB' : 'none',
                borderBottom: isMobile && i < 2 ? '1px solid #E5E7EB' : 'none',
                transition: 'background 0.3s',
              }}
              onMouseEnter={e => e.currentTarget.style.backgroundColor = '#FDF0F7'}
              onMouseLeave={e => e.currentTarget.style.backgroundColor = '#fff'}
              >
                <div style={{
                  display: 'flex', justifyContent: 'space-between',
                  alignItems: 'flex-start', marginBottom: '16px',
                }}>
                  <div style={{ color: '#E91E8C' }}>{item.icon}</div>
                  <span style={{
                    fontFamily: 'var(--font-display)',
                    fontSize: '11px', color: '#D1D5DB', letterSpacing: '1px',
                  }}>
                    {item.num}
                  </span>
                </div>
                <p style={{ fontWeight: '700', fontSize: '15px', marginBottom: '6px' }}>{item.title}</p>
                <p style={{ color: '#6B7280', fontSize: '13px' }}>{item.sub}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA FINAL */}
      <section style={{
        padding: isMobile ? '80px 0' : '120px 0',
        backgroundColor: '#FAF8F5', textAlign: 'center',
      }}>
        <div className="container">
          <span className="section-label reveal" style={{ display: 'inline-block', marginBottom: '20px' }}>
            Fadhilou Hijab
          </span>
          <h2 className="reveal delay-1" style={{
            fontFamily: 'var(--font-display)',
            fontSize: isMobile ? '36px' : 'clamp(48px, 8vw, 80px)',
            fontWeight: '700', color: '#0D0D0D',
            lineHeight: '1.05', letterSpacing: '-2px', marginBottom: '24px',
          }}>
            Mode sublime,<br />
            <em style={{ color: '#E91E8C' }}>et élégant</em>
          </h2>
          <p className="reveal delay-2" style={{
            color: '#6B7280', fontSize: isMobile ? '15px' : '18px',
            maxWidth: '480px', margin: '0 auto 40px', lineHeight: '1.8',
          }}>
            Découvrez nos robes, ensembles, voiles et accessoires pour la femme moderne à Dakar.
          </p>
          <div className="reveal delay-3" style={{
            display: 'flex', gap: '16px',
            justifyContent: 'center', flexWrap: 'wrap',
          }}>
            <Link to="/boutique" className="btn-primary">
              <span>Explorer la boutique</span>
              <FiArrowUpRight size={16} />
            </Link>
            <Link to="/register" className="btn-secondary">
              Créer un compte
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}

const CollectionCard = ({ slug, name, desc, style, bg, emoji, index, image }) => (
  <Link
    to={`/boutique?category=${slug}`}
    className={`reveal-scale delay-${index + 1}`}
    style={{
      display: 'block', background: bg,
      position: 'relative', overflow: 'hidden', ...style,
    }}
    onMouseEnter={e => {
      const img = e.currentTarget.querySelector('img.col-img')
      if (img) img.style.transform = 'scale(1.08)'
    }}
    onMouseLeave={e => {
      const img = e.currentTarget.querySelector('img.col-img')
      if (img) img.style.transform = 'scale(1)'
    }}
  >
    {image && (
      <img className="col-img" src={image} alt={name} style={{
        position: 'absolute', inset: 0,
        width: '100%', height: '100%',
        objectFit: 'cover', objectPosition: 'center top',
        transition: 'transform 0.7s ease',
      }} />
    )}
    <div style={{
      position: 'absolute', inset: 0,
      background: image
        ? 'linear-gradient(to top, rgba(0,0,0,0.88) 0%, rgba(0,0,0,0.4) 50%, rgba(0,0,0,0.05) 100%)'
        : 'linear-gradient(to top, rgba(0,0,0,0.7) 0%, transparent 60%)',
      zIndex: 1,
    }} />
    <div style={{
      position: 'absolute', inset: 0,
      display: 'flex', flexDirection: 'column',
      justifyContent: 'flex-end', padding: '20px', zIndex: 2,
    }}>
      {!image && (
        <div style={{ position: 'absolute', top: '16px', right: '16px', fontSize: '28px', opacity: 0.4 }}>
          {emoji}
        </div>
      )}
      <p style={{
        fontSize: '10px', color: 'rgba(255,255,255,0.65)',
        letterSpacing: '2px', textTransform: 'uppercase', marginBottom: '5px',
      }}>
        {desc}
      </p>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <h3 style={{
          fontFamily: 'var(--font-display)',
          fontSize: '20px', fontWeight: '600', color: '#fff',
          textShadow: '0 2px 12px rgba(0,0,0,0.8)',
        }}>
          {name}
        </h3>
        <div style={{
          width: '32px', height: '32px',
          backgroundColor: 'rgba(255,255,255,0.15)',
          border: '1px solid rgba(255,255,255,0.3)',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
        }}>
          <FiArrowUpRight size={14} color="#fff" />
        </div>
      </div>
    </div>
  </Link>
)

const PremiumProductCard = ({ product, addItem, index, isMobile }) => {
  const [added, setAdded]  = useState(false)
  const { success, error } = useToast()
  const tiltRef            = useRef(null)
  useTilt(tiltRef)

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
    <div ref={tiltRef} className={`product-card tilt-card reveal delay-${(index % 4) + 1}`}>
      <Link to={`/produit/${product.slug}`}>
        <div className="card-img" style={{ height: isMobile ? '220px' : '340px' }}>
          {product.image ? (
            <img src={`http://localhost:8000/storage/${product.image}`} alt={product.name} />
          ) : (
            <div style={{
              width: '100%', height: '100%', backgroundColor: '#FDF0F7',
              display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '64px',
            }}>
              {getCategoryEmoji(product.category?.slug)}
            </div>
          )}
          <div className="card-overlay" />
          <div style={{
            position: 'absolute', top: '14px', left: '14px',
            display: 'flex', flexDirection: 'column', gap: '6px',
          }}>
            {product.stock === 0 && (
              <span style={{
                backgroundColor: '#0D0D0D', color: '#fff',
                padding: '4px 10px', fontSize: '10px',
                fontWeight: '700', letterSpacing: '1.5px', textTransform: 'uppercase',
              }}>ÉPUISÉ</span>
            )}
            {product.is_featured && product.stock > 0 && (
              <span style={{
                backgroundColor: '#E91E8C', color: '#fff',
                padding: '4px 10px', fontSize: '10px',
                fontWeight: '700', letterSpacing: '1.5px', textTransform: 'uppercase',
              }}>FAVORI</span>
            )}
          </div>
          <div className="card-quick-add">
            <button onClick={handleAdd} disabled={product.stock === 0} style={{
              backgroundColor: added ? '#10B981' : '#fff',
              color: added ? '#fff' : '#0D0D0D',
              border: 'none', padding: '12px 24px',
              fontSize: '11px', fontWeight: '700',
              letterSpacing: '1.5px', textTransform: 'uppercase',
              cursor: product.stock === 0 ? 'not-allowed' : 'pointer',
              display: 'flex', alignItems: 'center',
              justifyContent: 'center', gap: '8px',
              width: '100%', transition: 'all 0.3s',
              opacity: product.stock === 0 ? 0.6 : 1,
            }}>
              <FiShoppingBag size={13} />
              {added ? 'Ajouté !' : 'Ajouter au panier'}
            </button>
          </div>
        </div>
      </Link>
      <div style={{ padding: '16px 20px' }}>
        <div style={{
          display: 'flex', justifyContent: 'space-between',
          alignItems: 'flex-start', gap: '8px',
        }}>
          <div style={{ flex: 1 }}>
            <p style={{
              fontSize: '10px', color: '#E91E8C', fontWeight: '700',
              letterSpacing: '1.5px', textTransform: 'uppercase', marginBottom: '4px',
            }}>
              {product.category?.name}
            </p>
            <Link to={`/produit/${product.slug}`}>
              <h3 style={{
                fontFamily: 'var(--font-display)',
                fontSize: isMobile ? '15px' : '17px',
                fontWeight: '600', color: '#0D0D0D', lineHeight: '1.3',
              }}>
                {product.name}
              </h3>
            </Link>
          </div>
          <p style={{
            fontFamily: 'var(--font-display)',
            fontSize: isMobile ? '15px' : '17px',
            fontWeight: '700', color: '#0D0D0D', whiteSpace: 'nowrap',
          }}>
            {Number(product.price).toLocaleString()}
            <span style={{ fontSize: '11px', fontWeight: '400' }}> FCFA</span>
          </p>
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
    'robes-ceremonie': '💍', 'abaya-khimar': '🌺',
    'himar-voiles': '🧕', 'box-cadeaux': '🎁',
  }
  return map[slug] || '🛍️'
}

export default Home