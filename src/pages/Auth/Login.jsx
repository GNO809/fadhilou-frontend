import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { login } from '../../api/auth'
import { useAuth } from '../../context/AuthContext'
import { useToast } from '../../components/Toast'
import { FiMail, FiLock, FiEye, FiEyeOff } from 'react-icons/fi'

const Login = () => {
  const [form, setForm]         = useState({ email: '', password: '' })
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
    setLoading(true)
    try {
      const res = await login(form)
      loginCtx(res.data.user, res.data.token)
      success(`Bienvenue ${res.data.user.name.split(' ')[0]} ! 👋`)
      navigate('/')
    } catch (err) {
      const msg = err.response?.data?.message || 'Email ou mot de passe incorrect'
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
        <div style={{ textAlign: 'center', marginBottom: '32px' }}>
          <Link to="/">
            <img
              src="/logo.png"
              alt="Fadhilou Hijab"
              style={{ height: '60px', objectFit: 'contain', margin: '0 auto 12px' }}
              onError={e => e.target.style.display = 'none'}
            />
            <h1 style={{
              fontSize: '28px',
              fontWeight: '800',
              fontFamily: 'Georgia, serif',
              margin: '0 0 6px',
            }}>
              <span style={{ color: '#E91E8C' }}>Fadhilou</span>
              <span style={{ color: '#1A1A1A' }}> Hijab</span>
            </h1>
          </Link>
          <p style={{ color: '#6B7280', fontSize: '14px' }}>
            Connectez-vous à votre compte
          </p>
        </div>

        {/* Carte */}
        <div style={{
          backgroundColor: '#fff',
          borderRadius: '24px',
          padding: '32px 28px',
          border: '1px solid #F3F4F6',
          boxShadow: '0 4px 24px rgba(233,30,140,0.08)',
        }}
        className="auth-card animate-fade">

          <h2 style={{
            fontSize: '20px',
            fontWeight: '800',
            color: '#1A1A1A',
            marginBottom: '20px',
          }}>
            Connexion
          </h2>

          {error && (
            <div style={{
              backgroundColor: '#FEF2F2',
              border: '1px solid #FECACA',
              color: '#EF4444',
              padding: '11px 14px',
              borderRadius: '10px',
              fontSize: '13px',
              marginBottom: '18px',
            }}>
              ⚠️ {error}
            </div>
          )}

          <form onSubmit={handleSubmit}>
            <div style={{ marginBottom: '14px' }}>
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

            <div style={{ marginBottom: '22px' }}>
              <label style={labelStyle}>Mot de passe</label>
              <div style={{ position: 'relative' }}>
                <FiLock size={15} style={iconStyle} />
                <input
                  type={showPass ? 'text' : 'password'}
                  name="password"
                  value={form.password}
                  onChange={handleChange}
                  placeholder="••••••••"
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
              {loading ? 'Connexion...' : 'Se connecter'}
            </button>
          </form>

          <p style={{
            textAlign: 'center',
            marginTop: '18px',
            fontSize: '14px',
            color: '#6B7280',
          }}>
            Pas encore de compte ?{' '}
            <Link to="/register" style={{ color: '#E91E8C', fontWeight: '700' }}>
              Créer un compte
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

export default Login