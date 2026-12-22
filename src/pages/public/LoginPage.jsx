import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../../context/AuthContext'
import { Shield, Mail, Lock, Eye, EyeOff, AlertCircle } from 'lucide-react'

const ROLE_PATHS = {
  reporter: '/reporter/dashboard',
  gender_affairs: '/gender-affairs/dashboard',
  investigator: '/investigator/dashboard',
  president: '/president/dashboard',
}

export default function LoginPage() {
  const { login, loading } = useAuth()
  const navigate = useNavigate()
  const [form, setForm] = useState({ email: '', password: '' })
  const [showPass, setShowPass] = useState(false)
  const [error, setError] = useState('')

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')
    if (!form.email || !form.password) { setError('Please fill in all fields.'); return }
    try {
      const user = await login(form.email.trim(), form.password)
      navigate(ROLE_PATHS[user.role] || '/')
    } catch (err) {
      setError(err.message)
    }
  }

  const quickLogin = (email) => setForm({ email, password: 'demo123' })

  return (
    <div style={{
      minHeight: '100vh', background: 'linear-gradient(135deg, var(--color-primary) 0%, #1a4080 60%, #0d6b60 100%)',
      display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 24,
    }}>
      <div style={{ width: '100%', maxWidth: 440 }}>
        {/* Logo */}
        <div style={{ textAlign: 'center', marginBottom: 32 }}>
          <div style={{
            width: 56, height: 56, borderRadius: 16, background: 'rgba(255,255,255,0.15)',
            display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 12px',
          }}>
            <Shield size={28} color="#fff" />
          </div>
          <div style={{ color: '#fff', fontSize: 22, fontWeight: 800 }}>HerVoice Lite</div>
          <div style={{ color: 'rgba(255,255,255,0.6)', fontSize: 13, marginTop: 4 }}>Sign in to your account</div>
        </div>

        {/* Card */}
        <div style={{ background: '#fff', borderRadius: 20, padding: 36, boxShadow: '0 20px 60px rgba(0,0,0,0.25)' }}>
          <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
            {error && (
              <div style={{
                display: 'flex', alignItems: 'center', gap: 8,
                background: '#fee2e2', border: '1px solid #fca5a5', borderRadius: 8,
                padding: '10px 14px', fontSize: 13, color: '#b91c1c',
              }}>
                <AlertCircle size={15} /> {error}
              </div>
            )}

            <div className="form-group">
              <label className="form-label" htmlFor="login-email">Email Address <span>*</span></label>
              <div style={{ position: 'relative' }}>
                <Mail size={16} style={{ position: 'absolute', left: 12, top: '50%', transform: 'translateY(-50%)', color: 'var(--color-text-muted)' }} />
                <input
                  id="login-email"
                  name="email"
                  className="form-input"
                  style={{ paddingLeft: 38 }}
                  type="email"
                  placeholder="your@email.com"
                  value={form.email}
                  onChange={e => setForm(f => ({ ...f, email: e.target.value }))}
                  autoComplete="email"
                />
              </div>
            </div>

            <div className="form-group">
              <label className="form-label" htmlFor="login-password">Password <span>*</span></label>
              <div style={{ position: 'relative' }}>
                <Lock size={16} style={{ position: 'absolute', left: 12, top: '50%', transform: 'translateY(-50%)', color: 'var(--color-text-muted)' }} />
                <input
                  id="login-password"
                  name="password"
                  className="form-input"
                  style={{ paddingLeft: 38, paddingRight: 42 }}
                  type={showPass ? 'text' : 'password'}
                  placeholder="••••••••"
                  value={form.password}
                  onChange={e => setForm(f => ({ ...f, password: e.target.value }))}
                  autoComplete="current-password"
                />
                <button type="button" aria-label={showPass ? 'Hide password' : 'Show password'} onClick={() => setShowPass(s => !s)} style={{
                  position: 'absolute', right: 12, top: '50%', transform: 'translateY(-50%)',
                  background: 'none', border: 'none', cursor: 'pointer', color: 'var(--color-text-muted)',
                  display: 'flex',
                }}>
                  {showPass ? <EyeOff size={16} /> : <Eye size={16} />}
                </button>
              </div>
            </div>

            <button type="submit" className="btn btn-primary w-full" disabled={loading} style={{ justifyContent: 'center', marginTop: 4 }}>
              {loading ? 'Signing in…' : 'Sign In'}
            </button>
          </form>

          <div style={{ textAlign: 'center', marginTop: 20, fontSize: 13, color: 'var(--color-text-muted)' }}>
            Don't have an account?{' '}
            <Link to="/register" style={{ color: 'var(--color-secondary)', fontWeight: 600 }}>Register here</Link>
          </div>
        </div>

        {/* Demo accounts */}
        <div style={{ marginTop: 20, background: 'rgba(255,255,255,0.1)', borderRadius: 14, padding: 20, border: '1px solid rgba(255,255,255,0.15)' }}>
          <div style={{ color: 'rgba(255,255,255,0.7)', fontSize: 11, fontWeight: 600, letterSpacing: '0.07em', textTransform: 'uppercase', marginBottom: 12, textAlign: 'center' }}>
            Demo Accounts (password: demo123)
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8 }}>
            {[
              { label: 'Reporter', email: 'reporter@demo.com' },
              { label: 'Gender Affairs', email: 'gender@demo.com' },
              { label: 'Investigator', email: 'investigator@demo.com' },
              { label: 'President', email: 'president@demo.com' },
            ].map(({ label, email }) => (
              <button key={email} onClick={() => quickLogin(email)} style={{
                background: 'rgba(255,255,255,0.12)', border: '1px solid rgba(255,255,255,0.2)',
                borderRadius: 8, padding: '8px 10px', cursor: 'pointer',
                color: '#fff', fontSize: 12, fontWeight: 500, textAlign: 'left',
                transition: 'background 0.15s',
              }}>
                <div style={{ fontWeight: 600 }}>{label}</div>
                <div style={{ opacity: 0.6, fontSize: 10 }}>{email}</div>
              </button>
            ))}
          </div>
        </div>

        <div style={{ textAlign: 'center', marginTop: 20 }}>
          <Link to="/" style={{ color: 'rgba(255,255,255,0.6)', fontSize: 13 }}>← Back to Awareness Page</Link>
        </div>
      </div>
    </div>
  )
}
