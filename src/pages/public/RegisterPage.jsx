import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../../context/AuthContext'
import { Shield, User, Mail, Lock, Eye, EyeOff, AlertCircle } from 'lucide-react'

export default function RegisterPage() {
  const { register, loading } = useAuth()
  const navigate = useNavigate()
  const [form, setForm] = useState({
    name: '',
    email: '',
    password: '',
    confirm: '',
  })
  const [showPass, setShowPass] = useState(false)
  const [errors, setErrors] = useState({})
  const [serverError, setServerError] = useState('')

  const validate = () => {
    const validationErrors = {}

    if (!form.name.trim()) {
      validationErrors.name = 'Full name is required.'
    }

    if (!form.email.trim()) {
      validationErrors.email = 'Email is required.'
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      validationErrors.email = 'Enter a valid email.'
    }

    if (!form.password) {
      validationErrors.password = 'Password is required.'
    } else if (form.password.length < 6) {
      validationErrors.password = 'Password must be at least 6 characters.'
    }

    if (form.password !== form.confirm) {
      validationErrors.confirm = 'Passwords do not match.'
    }

    return validationErrors
  }

  const handleSubmit = async (event) => {
    event.preventDefault()
    setServerError('')

    const validationErrors = validate()
    setErrors(validationErrors)

    if (Object.keys(validationErrors).length > 0) return

    try {
      await register(form.name.trim(), form.email.trim(), form.password)
      navigate('/reporter/dashboard')
    } catch (error) {
      setServerError(error.message)
    }
  }

  const set = (field) => (event) => {
    setForm((current) => ({
      ...current,
      [field]: event.target.value,
    }))
  }

  return (
    <div style={{
      minHeight: '100vh',
      background: 'linear-gradient(135deg, var(--color-primary) 0%, #1a4080 60%, #0d6b60 100%)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      padding: 24,
    }}>
      <div style={{ width: '100%', maxWidth: 460 }}>
        <div style={{ textAlign: 'center', marginBottom: 28 }}>
          <div style={{
            width: 56,
            height: 56,
            borderRadius: 16,
            background: 'rgba(255,255,255,0.15)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            margin: '0 auto 12px',
          }}>
            <Shield size={28} color="#fff" />
          </div>
          <h1 style={{ color: '#fff', fontSize: 22, fontWeight: 800, margin: 0 }}>
            Create an Account
          </h1>
          <div style={{ color: 'rgba(255,255,255,0.6)', fontSize: 13, marginTop: 4 }}>
            Register as a Reporter
          </div>
        </div>

        <div style={{
          background: '#fff',
          borderRadius: 20,
          padding: 36,
          boxShadow: '0 20px 60px rgba(0,0,0,0.25)',
        }}>
          <form
            onSubmit={handleSubmit}
            style={{ display: 'flex', flexDirection: 'column', gap: 16 }}
            noValidate
          >
            {serverError && (
              <div
                role="alert"
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: 8,
                  background: '#fee2e2',
                  border: '1px solid #fca5a5',
                  borderRadius: 8,
                  padding: '10px 14px',
                  fontSize: 13,
                  color: '#b91c1c',
                }}
              >
                <AlertCircle size={15} />
                {serverError}
              </div>
            )}

            <div className="form-group">
              <label className="form-label" htmlFor="register-name">
                Full Name <span>*</span>
              </label>
              <div style={{ position: 'relative' }}>
                <User
                  size={16}
                  style={{
                    position: 'absolute',
                    left: 12,
                    top: '50%',
                    transform: 'translateY(-50%)',
                    color: 'var(--color-text-muted)',
                  }}
                />
                <input
                  id="register-name"
                  name="name"
                  className="form-input"
                  style={{ paddingLeft: 38 }}
                  placeholder="Your full name"
                  value={form.name}
                  onChange={set('name')}
                  autoComplete="name"
                  aria-invalid={Boolean(errors.name)}
                  aria-describedby={errors.name ? 'register-name-error' : undefined}
                />
              </div>
              {errors.name && (
                <span id="register-name-error" className="form-error">
                  <AlertCircle size={12} />
                  {errors.name}
                </span>
              )}
            </div>

            <div className="form-group">
              <label className="form-label" htmlFor="register-email">
                Email Address <span>*</span>
              </label>
              <div style={{ position: 'relative' }}>
                <Mail
                  size={16}
                  style={{
                    position: 'absolute',
                    left: 12,
                    top: '50%',
                    transform: 'translateY(-50%)',
                    color: 'var(--color-text-muted)',
                  }}
                />
                <input
                  id="register-email"
                  name="email"
                  className="form-input"
                  style={{ paddingLeft: 38 }}
                  type="email"
                  placeholder="your@email.com"
                  value={form.email}
                  onChange={set('email')}
                  autoComplete="email"
                  aria-invalid={Boolean(errors.email)}
                  aria-describedby={errors.email ? 'register-email-error' : undefined}
                />
              </div>
              {errors.email && (
                <span id="register-email-error" className="form-error">
                  <AlertCircle size={12} />
                  {errors.email}
                </span>
              )}
            </div>

            <div className="form-group">
              <label className="form-label" htmlFor="register-password">
                Password <span>*</span>
              </label>
              <div style={{ position: 'relative' }}>
                <Lock
                  size={16}
                  style={{
                    position: 'absolute',
                    left: 12,
                    top: '50%',
                    transform: 'translateY(-50%)',
                    color: 'var(--color-text-muted)',
                  }}
                />
                <input
                  id="register-password"
                  name="password"
                  className="form-input"
                  style={{ paddingLeft: 38, paddingRight: 42 }}
                  type={showPass ? 'text' : 'password'}
                  placeholder="Min. 6 characters"
                  value={form.password}
                  onChange={set('password')}
                  autoComplete="new-password"
                  aria-invalid={Boolean(errors.password)}
                  aria-describedby={errors.password ? 'register-password-error' : undefined}
                />
                <button
                  type="button"
                  aria-label={showPass ? 'Hide passwords' : 'Show passwords'}
                  onClick={() => setShowPass((current) => !current)}
                  style={{
                    position: 'absolute',
                    right: 12,
                    top: '50%',
                    transform: 'translateY(-50%)',
                    background: 'none',
                    border: 'none',
                    cursor: 'pointer',
                    color: 'var(--color-text-muted)',
                    display: 'flex',
                  }}
                >
                  {showPass ? <EyeOff size={16} /> : <Eye size={16} />}
                </button>
              </div>
              {errors.password && (
                <span id="register-password-error" className="form-error">
                  <AlertCircle size={12} />
                  {errors.password}
                </span>
              )}
            </div>

            <div className="form-group">
              <label className="form-label" htmlFor="register-confirm">
                Confirm Password <span>*</span>
              </label>
              <div style={{ position: 'relative' }}>
                <Lock
                  size={16}
                  style={{
                    position: 'absolute',
                    left: 12,
                    top: '50%',
                    transform: 'translateY(-50%)',
                    color: 'var(--color-text-muted)',
                  }}
                />
                <input
                  id="register-confirm"
                  name="confirm"
                  className="form-input"
                  style={{ paddingLeft: 38 }}
                  type={showPass ? 'text' : 'password'}
                  placeholder="Repeat password"
                  value={form.confirm}
                  onChange={set('confirm')}
                  autoComplete="new-password"
                  aria-invalid={Boolean(errors.confirm)}
                  aria-describedby={errors.confirm ? 'register-confirm-error' : undefined}
                />
              </div>
              {errors.confirm && (
                <span id="register-confirm-error" className="form-error">
                  <AlertCircle size={12} />
                  {errors.confirm}
                </span>
              )}
            </div>

            <button
              type="submit"
              className="btn btn-primary w-full"
              disabled={loading}
              style={{ justifyContent: 'center', marginTop: 4 }}
            >
              {loading ? 'Creating Account…' : 'Create Account'}
            </button>
          </form>

          <div style={{
            textAlign: 'center',
            marginTop: 20,
            fontSize: 13,
            color: 'var(--color-text-muted)',
          }}>
            Already have an account?{' '}
            <Link
              to="/login"
              style={{ color: 'var(--color-secondary)', fontWeight: 600 }}
            >
              Sign in
            </Link>
          </div>
        </div>

        <div style={{ textAlign: 'center', marginTop: 20 }}>
          <Link
            to="/"
            style={{ color: 'rgba(255,255,255,0.6)', fontSize: 13 }}
          >
            ← Back to Awareness Page
          </Link>
        </div>
      </div>
    </div>
  )
}