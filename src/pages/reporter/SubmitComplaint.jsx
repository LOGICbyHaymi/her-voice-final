import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { FileText, AlertCircle, CheckCircle } from 'lucide-react'
import DashboardLayout from '../../layouts/DashboardLayout'
import { complaintsAPI, logsAPI, genId, generateRefNumber } from '../../services/api'
import { useAuth } from '../../context/AuthContext'

export default function SubmitComplaint() {
  const { user } = useAuth()
  const navigate = useNavigate()
  const [form, setForm] = useState({ title: '', description: '', incidentDate: '' })
  const [errors, setErrors] = useState({})
  const [loading, setLoading] = useState(false)
  const [success, setSuccess] = useState(null)

  const validate = () => {
    const e = {}
    if (!form.title.trim()) e.title = 'Title is required.'
    if (!form.description.trim()) e.description = 'Description is required.'
    else if (form.description.trim().length < 30) e.description = 'Please provide more detail (at least 30 characters).'
    if (form.incidentDate) {
      const todayDate = new Date()
      const today = `${todayDate.getFullYear()}-${String(todayDate.getMonth() + 1).padStart(2, '0')}-${String(todayDate.getDate()).padStart(2, '0')}`
      if (form.incidentDate > today) e.incidentDate = 'Incident date cannot be in the future.'
    }
    return e
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    const errs = validate()
    setErrors(errs)
    if (Object.keys(errs).length > 0) return
    setLoading(true)
    try {
      const { data: all } = await complaintsAPI.getAll()
      const ref = generateRefNumber(all.length)
      const complaint = {
        id: genId('c'),
        referenceNumber: ref,
        reporterId: user.id,
        title: form.title.trim(),
        description: form.description.trim(),
        incidentDate: form.incidentDate || null,
        submittedAt: new Date().toISOString(),
        status: 'SUBMITTED',
        assignedInvestigatorId: null,
        forwardedToPresident: false,
        approvedAt: null,
      }
      const { data: created } = await complaintsAPI.create(complaint)
      await logsAPI.create({ id: genId('l'), complaintId: created.id, action: 'Complaint submitted', performedBy: user.id, performedAt: new Date().toISOString() })
      setSuccess(ref)
    } catch {
      setErrors({ submit: 'Failed to submit complaint. Please ensure the server is running.' })
    } finally {
      setLoading(false)
    }
  }

  if (success) {
    return (
      <DashboardLayout title="Submit Complaint">
        <div style={{ maxWidth: 540, margin: '0 auto', textAlign: 'center', paddingTop: 40 }}>
          <div style={{
            width: 72, height: 72, borderRadius: '50%',
            background: '#dcfce7', display: 'flex', alignItems: 'center',
            justifyContent: 'center', margin: '0 auto 24px',
          }}>
            <CheckCircle size={36} color="#16a34a" />
          </div>
          <h2 style={{ fontSize: 22, fontWeight: 800, color: 'var(--color-text-primary)', marginBottom: 10 }}>Complaint Submitted</h2>
          <p style={{ color: 'var(--color-text-secondary)', marginBottom: 16 }}>
            Your complaint has been successfully submitted and assigned a reference number.
          </p>
          <div style={{ background: 'var(--color-bg)', borderRadius: 10, padding: 16, marginBottom: 28, fontWeight: 700, fontSize: 18, color: 'var(--color-primary)' }}>
            {success}
          </div>
          <div style={{ display: 'flex', gap: 10, justifyContent: 'center' }}>
            <button className="btn btn-outline" onClick={() => navigate('/reporter/complaints')}>View My Complaints</button>
            <button className="btn btn-primary" onClick={() => { setSuccess(null); setForm({ title: '', description: '', incidentDate: '' }) }}>Submit Another</button>
          </div>
        </div>
      </DashboardLayout>
    )
  }

  return (
    <DashboardLayout title="Submit Complaint">
      <div style={{ maxWidth: 680, margin: '0 auto' }}>
        <div className="card card-padded">
          <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 28, paddingBottom: 20, borderBottom: '1px solid var(--color-border)' }}>
            <div style={{ width: 44, height: 44, borderRadius: 12, background: '#eff6ff', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <FileText size={22} color="var(--color-primary)" />
            </div>
            <div>
              <h2 style={{ fontSize: 18, fontWeight: 700, color: 'var(--color-primary)' }}>New Harassment Complaint</h2>
              <p style={{ fontSize: 13, color: 'var(--color-text-muted)', marginTop: 2 }}>All information is handled confidentially.</p>
            </div>
          </div>

          {errors.submit && (
            <div style={{ background: '#fee2e2', border: '1px solid #fca5a5', borderRadius: 8, padding: '10px 14px', fontSize: 13, color: '#b91c1c', marginBottom: 16, display: 'flex', gap: 8 }}>
              <AlertCircle size={15} /> {errors.submit}
            </div>
          )}

          <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
            <div className="form-group">
              <label className="form-label" htmlFor="complaint-title">Complaint Title <span>*</span></label>
              <input id="complaint-title" name="title" className="form-input" placeholder="Brief description of the incident (e.g. 'Inappropriate comments in class')"
                value={form.title} onChange={e => setForm(f => ({ ...f, title: e.target.value }))} />
              {errors.title && <span className="form-error"><AlertCircle size={12} />{errors.title}</span>}
            </div>

            <div className="form-group">
              <label className="form-label" htmlFor="incident-date">Incident Date <span style={{ color: 'var(--color-text-muted)', fontWeight: 400 }}>(optional)</span></label>
              <input id="incident-date" name="incidentDate" className="form-input" type="date" value={form.incidentDate}
                onChange={e => setForm(f => ({ ...f, incidentDate: e.target.value }))} />
              {errors.incidentDate && <span className="form-error"><AlertCircle size={12} />{errors.incidentDate}</span>}
            </div>

            <div className="form-group">
              <label className="form-label" htmlFor="complaint-description">Detailed Description <span>*</span></label>
              <textarea id="complaint-description" name="description" className="form-textarea" style={{ minHeight: 160 }}
                placeholder="Describe the incident in detail. Include what happened, who was involved (if safe to do so), where it occurred, and any other relevant information."
                value={form.description} onChange={e => setForm(f => ({ ...f, description: e.target.value }))} />
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                {errors.description ? <span className="form-error"><AlertCircle size={12} />{errors.description}</span> : <span />}
                <span style={{ fontSize: 11, color: 'var(--color-text-muted)' }}>{form.description.length} chars</span>
              </div>
            </div>

            <div style={{ background: 'var(--color-info-bg)', borderRadius: 8, padding: '12px 16px', fontSize: 13, color: 'var(--color-info)', display: 'flex', gap: 8 }}>
              <AlertCircle size={15} style={{ flexShrink: 0, marginTop: 1 }} />
              This is a demo system for academic purposes. Do not submit real personal information.
            </div>

            <div style={{ display: 'flex', gap: 10, justifyContent: 'flex-end', paddingTop: 8, borderTop: '1px solid var(--color-border)' }}>
              <button type="button" className="btn btn-ghost" onClick={() => navigate('/reporter/dashboard')}>Cancel</button>
              <button type="submit" className="btn btn-primary" disabled={loading}>
                {loading ? 'Submitting…' : 'Submit Complaint'}
              </button>
            </div>
          </form>
        </div>
      </div>
    </DashboardLayout>
  )
}
