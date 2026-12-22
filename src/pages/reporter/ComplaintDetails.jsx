import { useState, useEffect } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { ArrowLeft, FileText, Calendar, Clock } from 'lucide-react'
import DashboardLayout from '../../layouts/DashboardLayout'
import StatusBadge from '../../components/StatusBadge'
import LoadingSpinner from '../../components/LoadingSpinner'
import { complaintsAPI, logsAPI, reportsAPI } from '../../services/api'
import { useAuth } from '../../context/AuthContext'
import { formatDate, formatDateTime } from '../../utils/helpers'

export default function ComplaintDetails() {
  const { id } = useParams()
  const { user } = useAuth()
  const navigate = useNavigate()
  const [complaint, setComplaint] = useState(null)
  const [logs, setLogs] = useState([])
  const [report, setReport] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    Promise.all([
      complaintsAPI.getById(id),
      logsAPI.getByComplaint(id),
      reportsAPI.getByComplaint(id),
    ]).then(([cRes, lRes, rRes]) => {
      const c = cRes.data
      if (c.reporterId !== user.id) { navigate('/reporter/complaints'); return }
      setComplaint(c)
      setLogs(lRes.data.sort((a, b) => new Date(a.performedAt) - new Date(b.performedAt)))
      setReport(rRes.data[0] || null)
    }).finally(() => setLoading(false))
  }, [id, user.id, navigate])

  if (loading) return <DashboardLayout title="Complaint Details"><LoadingSpinner /></DashboardLayout>
  if (!complaint) return null

  return (
    <DashboardLayout title="Complaint Details">
      <div style={{ maxWidth: 800, margin: '0 auto' }}>
        <button type="button" aria-label="Go back to previous page" className="btn btn-ghost btn-sm" onClick={() => navigate(-1)} style={{ marginBottom: 20 }}>
          <ArrowLeft size={15} /> Back
        </button>

        {/* Header card */}
        <div className="card card-padded" style={{ marginBottom: 20 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: 12 }}>
            <div>
              <code style={{ fontSize: 11, background: 'var(--color-bg)', padding: '3px 8px', borderRadius: 4, color: 'var(--color-text-muted)', display: 'block', marginBottom: 8 }}>
                {complaint.referenceNumber}
              </code>
              <h2 style={{ fontSize: 20, fontWeight: 700, color: 'var(--color-primary)', marginBottom: 8 }}>{complaint.title}</h2>
              <div style={{ display: 'flex', gap: 16, flexWrap: 'wrap' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 5, fontSize: 13, color: 'var(--color-text-muted)' }}>
                  <Calendar size={13} /> Incident: {formatDate(complaint.incidentDate)}
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: 5, fontSize: 13, color: 'var(--color-text-muted)' }}>
                  <Clock size={13} /> Submitted: {formatDateTime(complaint.submittedAt)}
                </div>
              </div>
            </div>
            <StatusBadge status={complaint.status} />
          </div>
        </div>

        {/* Description */}
        <div className="card card-padded" style={{ marginBottom: 20 }}>
          <h3 style={{ fontSize: 14, fontWeight: 700, color: 'var(--color-text-primary)', marginBottom: 12, display: 'flex', alignItems: 'center', gap: 8 }}>
            <FileText size={16} color="var(--color-secondary)" /> Description
          </h3>
          <p style={{ fontSize: 14, color: 'var(--color-text-secondary)', lineHeight: 1.75, whiteSpace: 'pre-wrap' }}>{complaint.description}</p>
        </div>

        {/* Investigation report (if available and approved or awaiting) */}
        {report && ['AWAITING PRESIDENTIAL APPROVAL', 'RECOMMENDATION APPROVED'].includes(complaint.status) && (
          <div className="card card-padded" style={{ marginBottom: 20, borderLeft: '4px solid var(--color-secondary)' }}>
            <h3 style={{ fontSize: 14, fontWeight: 700, color: 'var(--color-text-primary)', marginBottom: 16 }}>Investigation Report</h3>
            <div style={{ marginBottom: 16 }}>
              <div style={{ fontSize: 11, fontWeight: 600, color: 'var(--color-text-muted)', textTransform: 'uppercase', letterSpacing: '0.07em', marginBottom: 6 }}>Findings</div>
              <p style={{ fontSize: 13, color: 'var(--color-text-secondary)', lineHeight: 1.7 }}>{report.findings}</p>
            </div>
            <div>
              <div style={{ fontSize: 11, fontWeight: 600, color: 'var(--color-text-muted)', textTransform: 'uppercase', letterSpacing: '0.07em', marginBottom: 6 }}>Recommendation</div>
              <p style={{ fontSize: 13, color: 'var(--color-text-secondary)', lineHeight: 1.7 }}>{report.recommendation}</p>
            </div>
          </div>
        )}

        {/* Activity log */}
        {logs.length > 0 && (
          <div className="card card-padded">
            <h3 style={{ fontSize: 14, fontWeight: 700, color: 'var(--color-text-primary)', marginBottom: 16 }}>Case Timeline</h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 0 }}>
              {logs.map((log, i) => (
                <div key={log.id} style={{ display: 'flex', gap: 16, position: 'relative', paddingBottom: i < logs.length - 1 ? 20 : 0 }}>
                  {i < logs.length - 1 && (
                    <div style={{ position: 'absolute', left: 7, top: 20, bottom: 0, width: 2, background: 'var(--color-border)' }} />
                  )}
                  <div style={{ width: 16, height: 16, borderRadius: '50%', background: 'var(--color-secondary)', flexShrink: 0, marginTop: 2 }} />
                  <div>
                    <div style={{ fontSize: 13, fontWeight: 500, color: 'var(--color-text-primary)' }}>{log.action}</div>
                    <div style={{ fontSize: 11, color: 'var(--color-text-muted)', marginTop: 2 }}>{formatDateTime(log.performedAt)}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </DashboardLayout>
  )
}
