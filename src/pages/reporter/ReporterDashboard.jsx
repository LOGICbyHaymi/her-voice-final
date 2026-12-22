import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { FileText, Clock, Search, CheckCircle, Plus, Eye } from 'lucide-react'
import DashboardLayout from '../../layouts/DashboardLayout'
import StatCard from '../../components/StatCard'
import StatusBadge from '../../components/StatusBadge'
import EmptyState from '../../components/EmptyState'
import LoadingSpinner from '../../components/LoadingSpinner'
import { complaintsAPI } from '../../services/api'
import { useAuth } from '../../context/AuthContext'
import { formatDate, truncate } from '../../utils/helpers'

export default function ReporterDashboard() {
  const { user } = useAuth()
  const [complaints, setComplaints] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    complaintsAPI.getByReporter(user.id)
      .then(r => setComplaints(r.data))
      .catch(() => {})
      .finally(() => setLoading(false))
  }, [user.id])

  const counts = {
    total: complaints.length,
    submitted: complaints.filter(c => c.status === 'SUBMITTED').length,
    underReview: complaints.filter(c => ['UNDER REVIEW', 'ASSIGNED TO INVESTIGATOR', 'INVESTIGATION IN PROGRESS', 'REPORT SUBMITTED', 'AWAITING PRESIDENTIAL APPROVAL'].includes(c.status)).length,
    completed: complaints.filter(c => c.status === 'RECOMMENDATION APPROVED').length,
  }

  return (
    <DashboardLayout title="Reporter Dashboard">
      <div style={{ marginBottom: 28, display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
        <div>
          <h2 style={{ fontSize: 22, fontWeight: 700, color: 'var(--color-text-primary)' }}>
            Welcome back, {user.name.split(' ')[0]} 👋
          </h2>
          <p style={{ color: 'var(--color-text-muted)', fontSize: 14, marginTop: 4 }}>
            Track and manage your complaint submissions here.
          </p>
        </div>
        <Link to="/reporter/submit" className="btn btn-primary" aria-label="Submit a complaint">
          <Plus size={16} /> Submit Complaint
        </Link>
      </div>

      {/* Stats */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: 16, marginBottom: 32 }}>
        <StatCard icon={<FileText size={22} />} label="Total Complaints" value={counts.total} color="#0f2d5e" bg="#eff6ff" />
        <StatCard icon={<Clock size={22} />} label="Submitted" value={counts.submitted} color="#3b82f6" bg="#eff6ff" />
        <StatCard icon={<Search size={22} />} label="Under Review" value={counts.underReview} color="#7c3aed" bg="#f5f3ff" />
        <StatCard icon={<CheckCircle size={22} />} label="Resolved" value={counts.completed} color="#16a34a" bg="#dcfce7" />
      </div>

      {/* Recent complaints */}
      <div className="card">
        <div style={{ padding: '20px 24px', borderBottom: '1px solid var(--color-border)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <h3 style={{ fontSize: 15, fontWeight: 700, color: 'var(--color-text-primary)' }}>My Complaints</h3>
          <Link to="/reporter/complaints" aria-label="View all my complaints" style={{ fontSize: 13, color: 'var(--color-secondary)', fontWeight: 600 }}>View all</Link>
        </div>
        {loading ? <LoadingSpinner message="Loading complaints…" /> : complaints.length === 0 ? (
          <EmptyState title="No complaints yet" message="You haven't submitted any complaints. Click 'Submit Complaint' to get started." />
        ) : (
          <div style={{ overflowX: 'auto' }}>
            <table className="data-table">
              <caption style={{ position: 'absolute', width: 1, height: 1, padding: 0, margin: -1, overflow: 'hidden', clip: 'rect(0, 0, 0, 0)', whiteSpace: 'nowrap', border: 0 }}>
                Recent complaints submitted by this reporter
              </caption>
              <thead>
                <tr>
                  <th>Reference</th>
                  <th>Title</th>
                  <th>Submitted</th>
                  <th>Status</th>
                  <th>Action</th>
                </tr>
              </thead>
              <tbody>
                {complaints.slice(0, 5).map(c => (
                  <tr key={c.id}>
                    <td><code style={{ fontSize: 12, background: 'var(--color-bg)', padding: '2px 6px', borderRadius: 4 }}>{c.referenceNumber}</code></td>
                    <td style={{ maxWidth: 200 }}>{truncate(c.title, 50)}</td>
                    <td>{formatDate(c.submittedAt)}</td>
                    <td><StatusBadge status={c.status} /></td>
                    <td>
                      <Link to={`/reporter/complaints/${c.id}`} aria-label={`View complaint ${c.referenceNumber}`} className="btn btn-ghost btn-sm" style={{ display: 'inline-flex', alignItems: 'center', gap: 4 }}>
                        <Eye size={13} /> View
                      </Link>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </DashboardLayout>
  )
}
