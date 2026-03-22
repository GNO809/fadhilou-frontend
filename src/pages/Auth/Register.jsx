import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { register } from '../../api/auth'
import { useAuth } from '../../context/AuthContext'
import { useToast } from '../../components/Toast'
import { FiUser, FiMail, FiLock, FiPhone, FiEye, FiEyeOff } from 'react-icons/fi'

const Register = () => {
  const [form, setForm] = useState({
    name:                  '',
    email:                 '',
    phone:                 '',
    password:              '',
    password_confirmation: '',
  })
  const [showPass, setShowPass] = useState(false)
  const [loading, setLoading]   = useState(false)
  const [error, setError]       = useState('')
  const { login: loginCtx }     = useAuth()
  const { success, error: toastError } = useToast()
  const navigate = useNavigate()

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value })

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')
    if (form.password !== form.password_confirmation) {
      setError('Les mots de passe ne correspondent pas')
      return
    }
    setLoading(true)
    try {
      const res = await register(form)
      loginCtx(res.data.user, res.data.token)
      success(`Bienvenue ${res.data.user.name.split(' ')[0]} ! 🎉`)
      navigate('/')
    } catch (err) {
      const errors = err.response?.data?.errors
      const msg = errors
        ? Object.values(errors).flat().join(' · ')
        : err.response?.data?.message || 'Erreur lors de l\'inscription'
      setError(msg)
      toastError(msg)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div style={{
      minHeight: '100vh',
      backgroundColor: '#F9F5F0',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      padding: '40px 16px',
    }}>
      <div style={{ width: '100%', maxWidth: '420px' }}>

        {/* Logo */}
        <div style={{ textAlign: 'center', marginBottom: '28px' }}>
          <Link to="/">
            <img
              src="/logo.png"
              alt="Fadhilou Hijab"
              style={{ height: '56px', objectFit: 'contain', margin: '0 auto 10px' }}
              onError={e => e.target.style.display = 'none'}
            />
            <h1 style={{
              fontSize: '26px',
              fontWeight: '800',
              fontFamily: 'Georgia, serif',
              margin: '0 0 6px',
            }}>
              <span style={{ color: '#E91E8C' }}>Fadhilou</span>
              <span style={{ color: '#1A1A1A' }}> Hijab</span>
            </h1>
          </Link>
          <p style={{ color: '#6B7280', fontSize: '14px' }}>
            Créez votre compte et commandez facilement
          </p>
        </div>

        {/* Carte */}
        <div style={{
          backgroundColor: '#fff',
          borderRadius: '24px',
          padding: '28px 24px',
          border: '1px solid #F3F4F6',
          boxShadow: '0 4px 24px rgba(233,30,140,0.08)',
        }}
        className="auth-card animate-fade">

          <h2 style={{
            fontSize: '20px',
            fontWeight: '800',
            color: '#1A1A1A',
            marginBottom: '18px',
          }}>
            Créer un compte
          </h2>

          {error && (
            <div style={{
              backgroundColor: '#FEF2F2',
              border: '1px solid #FECACA',
              color: '#EF4444',
              padding: '11px 14px',
              borderRadius: '10px',
              fontSize: '13px',
              marginBottom: '16px',
            }}>
              ⚠️ {error}
            </div>
          )}

          <form onSubmit={handleSubmit}>
            <div style={{ marginBottom: '12px' }}>
              <label style={labelStyle}>Nom complet</label>
              <div style={{ position: 'relative' }}>
                <FiUser size={15} style={iconStyle} />
                <input
                  type="text"
                  name="name"
                  value={form.name}
                  onChange={handleChange}
                  placeholder="Votre nom complet"
                  required
                  className="input"
                  style={{ paddingLeft: '40px' }}
                />
              </div>
            </div>

            <div style={{ marginBottom: '12px' }}>
              <label style={labelStyle}>Email</label>
              <div style={{ position: 'relative' }}>
                <FiMail size={15} style={iconStyle} />
                <input
                  type="email"
                  name="email"
                  value={form.email}
                  onChange={handleChange}
                  placeholder="votre@email.com"
                  required
                  className="input"
                  style={{ paddingLeft: '40px' }}
                />
              </div>
            </div>

            <div style={{ marginBottom: '12px' }}>
              <label style={labelStyle}>Téléphone (Wave / Orange Money)</label>
              <div style={{ position: 'relative' }}>
                <FiPhone size={15} style={iconStyle} />
                <input
                  type="tel"
                  name="phone"
                  value={form.phone}
                  onChange={handleChange}
                  placeholder="77 123 45 67"
                  className="input"
                  style={{ paddingLeft: '40px' }}
                />
              </div>
            </div>

            <div style={{ marginBottom: '12px' }}>
              <label style={labelStyle}>Mot de passe</label>
              <div style={{ position: 'relative' }}>
                <FiLock size={15} style={iconStyle} />
                <input
                  type={showPass ? 'text' : 'password'}
                  name="password"
                  value={form.password}
                  onChange={handleChange}
                  placeholder="Minimum 6 caractères"
                  required
                  className="input"
                  style={{ paddingLeft: '40px', paddingRight: '44px' }}
                />
                <button
                  type="button"
                  onClick={() => setShowPass(!showPass)}
                  style={{
                    position: 'absolute',
                    right: '14px',
                    top: '50%',
                    transform: 'translateY(-50%)',
                    background: 'none',
                    border: 'none',
                    cursor: 'pointer',
                    color: '#9CA3AF',
                    display: 'flex',
                    alignItems: 'center',
                    padding: 0,
                    minHeight: 'unset',
                  }}
                >
                  {showPass ? <FiEyeOff size={15} /> : <FiEye size={15} />}
                </button>
              </div>
            </div>

            <div style={{ marginBottom: '20px' }}>
              <label style={labelStyle}>Confirmer le mot de passe</label>
              <div style={{ position: 'relative' }}>
                <FiLock size={15} style={iconStyle} />
                <input
                  type="password"
                  name="password_confirmation"
                  value={form.password_confirmation}
                  onChange={handleChange}
                  placeholder="Répétez le mot de passe"
                  required
                  className="input"
                  style={{ paddingLeft: '40px' }}
                />
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              style={{
                width: '100%',
                backgroundColor: '#E91E8C',
                color: '#fff',
                border: 'none',
                borderRadius: '14px',
                padding: '14px',
                fontSize: '15px',
                fontWeight: '700',
                cursor: loading ? 'not-allowed' : 'pointer',
                opacity: loading ? 0.7 : 1,
                transition: 'all 0.3s',
                minHeight: '50px',
              }}
            >
              {loading ? 'Création...' : 'Créer mon compte'}
            </button>
          </form>

          <p style={{
            textAlign: 'center',
            marginTop: '16px',
            fontSize: '14px',
            color: '#6B7280',
          }}>
            Déjà un compte ?{' '}
            <Link to="/login" style={{ color: '#E91E8C', fontWeight: '700' }}>
              Se connecter
            </Link>
          </p>
        </div>

        <p style={{ textAlign: 'center', marginTop: '16px', fontSize: '13px' }}>
          <Link to="/" style={{ color: '#9CA3AF' }}>← Retour à la boutique</Link>
        </p>
      </div>
    </div>
  )
}

const labelStyle = {
  display: 'block',
  fontSize: '14px',
  fontWeight: '600',
  color: '#1A1A1A',
  marginBottom: '6px',
}

const iconStyle = {
  position: 'absolute',
  left: '14px',
  top: '50%',
  transform: 'translateY(-50%)',
  color: '#9CA3AF',
}

export default Register