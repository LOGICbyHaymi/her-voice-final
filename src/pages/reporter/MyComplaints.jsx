import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { Plus, Eye, Search } from 'lucide-react'
import DashboardLayout from '../../layouts/DashboardLayout'
import StatusBadge from '../../components/StatusBadge'
import EmptyState from '../../components/EmptyState'
import LoadingSpinner from '../../components/LoadingSpinner'
import { complaintsAPI } from '../../services/api'
import { useAuth } from '../../context/AuthContext'
import { formatDate, truncate } from '../../utils/helpers'

export default function MyComplaints() {
  const { user } = useAuth()
  const [complaints, setComplaints] = useState([])
  const [loading, setLoading] = useState(true)
  const [search, setSearch] = useState('')

  useEffect(() => {
    complaintsAPI.getByReporter(user.id)
      .then(r => setComplaints(r.data))
      .finally(() => setLoading(false))
  }, [user.id])

  const filtered = complaints.filter(c =>
    c.title.toLowerCase().includes(search.toLowerCase()) ||
    c.referenceNumber.toLowerCase().includes(search.toLowerCase())
  )

  return (
    <DashboardLayout title="My Complaints">
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 24 }}>
        <div>
          <h2 style={{ fontSize: 20, fontWeight: 700, color: 'var(--color-text-primary)' }}>My Complaint History</h2>
          <p style={{ color: 'var(--color-text-muted)', fontSize: 13, marginTop: 4 }}>All complaints you have submitted</p>
        </div>
        <Link to="/reporter/submit" className="btn btn-primary" aria-label="Submit a new complaint"><Plus size={15} /> New Complaint</Link>
      </div>

      <div className="card">
        <div style={{ padding: '16px 20px', borderBottom: '1px solid var(--color-border)' }}>
          <div style={{ position: 'relative', maxWidth: 320 }}>
            <Search size={15} style={{ position: 'absolute', left: 10, top: '50%', transform: 'translateY(-50%)', color: 'var(--color-text-muted)' }} />
            <label htmlFor="complaint-search" style={{ position: 'absolute', width: 1, height: 1, padding: 0, margin: -1, overflow: 'hidden', clip: 'rect(0, 0, 0, 0)', whiteSpace: 'nowrap', border: 0 }}>Search complaints</label>
            <input id="complaint-search" name="complaint-search" className="form-input" style={{ paddingLeft: 32, fontSize: 13 }}
              placeholder="Search by title or reference…"
              value={search} onChange={e => setSearch(e.target.value)} />
          </div>
        </div>

        {loading ? <LoadingSpinner /> : filtered.length === 0 ? (
          <EmptyState
            title={search ? 'No matching complaints' : 'No complaints yet'}
            message={search ? 'Try a different search term.' : 'Submit your first complaint to get started.'}
          />
        ) : (
          <div style={{ overflowX: 'auto' }}>
            <table className="data-table">
              <caption style={{ position: 'absolute', width: 1, height: 1, padding: 0, margin: -1, overflow: 'hidden', clip: 'rect(0, 0, 0, 0)', whiteSpace: 'nowrap', border: 0 }}>Reporter complaint history</caption>
              <thead>
                <tr>
                  <th>Reference No.</th>
                  <th>Title</th>
                  <th>Incident Date</th>
                  <th>Submitted</th>
                  <th>Status</th>
                  <th>Action</th>
                </tr>
              </thead>
              <tbody>
                {filtered.map(c => (
                  <tr key={c.id}>
                    <td><code style={{ fontSize: 11, background: 'var(--color-bg)', padding: '2px 6px', borderRadius: 4 }}>{c.referenceNumber}</code></td>
                    <td>{truncate(c.title, 55)}</td>
                    <td>{formatDate(c.incidentDate)}</td>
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
