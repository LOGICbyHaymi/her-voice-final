import { Link } from 'react-router-dom'
import {
  Shield, AlertCircle, Users, Lock, ChevronRight,
  FileText, Search, CheckCircle, Phone, Heart, HelpCircle
} from 'lucide-react'
import './AwarenessPage.css'

export default function AwarenessPage() {
  return (
    <div className="awareness-page" style={{ fontFamily: 'var(--font-family)' }}>
      {/* Navbar */}
      <nav className="awareness-nav" style={{
        background: 'var(--color-primary)', padding: '0 40px',
        display: 'flex', alignItems: 'center', justifyContent: 'space-between',
        height: 68, position: 'sticky', top: 0, zIndex: 100,
        boxShadow: '0 2px 12px rgba(0,0,0,0.15)',
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <div style={{
            width: 36, height: 36, borderRadius: 10,
            background: 'rgba(255,255,255,0.15)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
          }}>
            <Shield size={20} color="#fff" />
          </div>
          <div>
            <div style={{ color: '#fff', fontWeight: 700, fontSize: 16 }}>HerVoice Lite</div>
            <div style={{ color: 'rgba(255,255,255,0.5)', fontSize: 10 }}>University Harassment Reporting</div>
          </div>
        </div>
        <div style={{ display: 'flex', gap: 12 }}>
          <Link to="/login" className="btn btn-outline-white btn-sm">Login</Link>
          <Link to="/register" className="btn btn-secondary btn-sm">Register</Link>
        </div>
      </nav>

      {/* Hero */}
      <section className="awareness-hero" style={{
        background: 'linear-gradient(135deg, var(--color-primary) 0%, #1a4080 50%, #0d6b60 100%)',
        padding: '80px 40px 90px', textAlign: 'center', color: '#fff',
      }}>
        <div style={{ maxWidth: 720, margin: '0 auto' }}>
          <div style={{
            display: 'inline-flex', alignItems: 'center', gap: 8,
            background: 'rgba(255,255,255,0.12)', borderRadius: 999,
            padding: '6px 16px', fontSize: 12, fontWeight: 500, marginBottom: 24,
            border: '1px solid rgba(255,255,255,0.2)',
          }}>
            <Shield size={13} /> Safe &amp; Confidential Reporting System
          </div>
          <h1 style={{ fontSize: 46, fontWeight: 800, lineHeight: 1.15, marginBottom: 20 }}>
            Your Voice Matters.<br />
            <span style={{ color: '#5eead4' }}>Speak Up Safely.</span>
          </h1>
          <p style={{ fontSize: 17, lineHeight: 1.75, opacity: 0.88, marginBottom: 36, maxWidth: 580, margin: '0 auto 36px' }}>
            HerVoice Lite provides a secure, structured platform for reporting harassment incidents
            at our university. Every complaint is handled with dignity, confidentiality, and care.
          </p>
          <div style={{ display: 'flex', gap: 14, justifyContent: 'center', flexWrap: 'wrap' }}>
            <Link to="/register" className="btn btn-secondary btn-lg" style={{ gap: 8 }}>
              <FileText size={18} /> Report an Incident
            </Link>
            <Link to="/login" className="btn btn-outline-white btn-lg">
              Login to Account
            </Link>
          </div>
        </div>
      </section>

      {/* Stats strip */}
      <div className="awareness-stats" style={{ background: '#fff', borderBottom: '1px solid var(--color-border)', padding: '24px 40px' }}>
        <div style={{ maxWidth: 900, margin: '0 auto', display: 'flex', justifyContent: 'space-around', flexWrap: 'wrap', gap: 20 }}>
          {[
            { num: '100%', label: 'Confidential Process' },
            { num: '24–48h', label: 'Initial Response Time' },
            { num: '4-Step', label: 'Review Workflow' },
            { num: 'Zero', label: 'Tolerance Policy' },
          ].map(({ num, label }) => (
            <div key={label} style={{ textAlign: 'center' }}>
              <div style={{ fontSize: 26, fontWeight: 800, color: 'var(--color-primary)' }}>{num}</div>
              <div style={{ fontSize: 12, color: 'var(--color-text-muted)', fontWeight: 500, marginTop: 2 }}>{label}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Awareness cards */}
      <section className="awareness-types" style={{ padding: '64px 40px', background: 'var(--color-off-white)' }}>
        <div style={{ maxWidth: 1100, margin: '0 auto' }}>
          <div style={{ textAlign: 'center', marginBottom: 48 }}>
            <h2 style={{ fontSize: 30, fontWeight: 800, color: 'var(--color-primary)', marginBottom: 10 }}>Understanding Harassment</h2>
            <p style={{ fontSize: 15, color: 'var(--color-text-secondary)', maxWidth: 520, margin: '0 auto' }}>
              Harassment can take many forms. Knowing how to identify it is the first step toward action.
            </p>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: 20 }}>
            {[
              { icon: AlertCircle, color: '#dc2626', bg: '#fee2e2', title: 'Verbal Harassment', desc: 'Unwanted comments, jokes, insults, or remarks targeting gender, appearance, or personal attributes.' },
              { icon: Users, color: '#7c3aed', bg: '#f5f3ff', title: 'Workplace Harassment', desc: 'Creating a hostile learning or working environment through repeated unwelcome behaviour or intimidation.' },
              { icon: Lock, color: '#0d9488', bg: '#ccfbf1', title: 'Digital Harassment', desc: 'Sending unsolicited messages, images, or making threats through email, social media, or other digital channels.' },
              { icon: Heart, color: '#db2777', bg: '#fce7f3', title: 'Physical Misconduct', desc: 'Any unwanted physical contact or touching that makes another person feel uncomfortable or unsafe.' },
            ].map(({ icon: Icon, color, bg, title, desc }) => (
              <div key={title} className="card" style={{ padding: 24 }}>
                <div style={{ width: 44, height: 44, borderRadius: 12, background: bg, display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: 16 }}>
                  <Icon size={22} color={color} />
                </div>
                <h3 style={{ fontSize: 15, fontWeight: 700, color: 'var(--color-text-primary)', marginBottom: 8 }}>{title}</h3>
                <p style={{ fontSize: 13, color: 'var(--color-text-secondary)', lineHeight: 1.65 }}>{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How it works */}
      <section className="awareness-process" style={{ padding: '64px 40px', background: '#fff' }}>
        <div style={{ maxWidth: 900, margin: '0 auto' }}>
          <div style={{ textAlign: 'center', marginBottom: 48 }}>
            <h2 style={{ fontSize: 30, fontWeight: 800, color: 'var(--color-primary)', marginBottom: 10 }}>How the Process Works</h2>
            <p style={{ fontSize: 15, color: 'var(--color-text-secondary)' }}>From submission to resolution — a clear, structured workflow.</p>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 0 }}>
            {[
              { step: '01', icon: FileText, color: '#3b82f6', title: 'Submit Your Report', desc: 'Register and log in to submit a confidential complaint. Describe the incident with as much detail as you can.' },
              { step: '02', icon: Search, color: '#7c3aed', title: 'Review by Gender Affairs', desc: 'The Gender Affairs Officer reviews your report, confirms it, and assigns a trained investigator.' },
              { step: '03', icon: ClipboardIcon, color: '#0891b2', title: 'Investigation', desc: 'The investigator gathers information, interviews parties, and writes a formal findings and recommendation report.' },
              { step: '04', icon: CheckCircle, color: '#16a34a', title: 'Presidential Approval', desc: 'The university president reviews the final report and approves the recommended course of action.' },
            ].map(({ step, icon: Icon, color, title, desc }, i, arr) => (
              <div key={step} style={{ display: 'flex', gap: 24, position: 'relative', paddingBottom: i < arr.length - 1 ? 32 : 0 }}>
                {i < arr.length - 1 && (
                  <div style={{
                    position: 'absolute', left: 22, top: 52, bottom: 0,
                    width: 2, background: 'var(--color-border)', zIndex: 0,
                  }} />
                )}
                <div style={{ flexShrink: 0, zIndex: 1 }}>
                  <div style={{
                    width: 46, height: 46, borderRadius: 12,
                    background: `${color}15`, border: `2px solid ${color}30`,
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                  }}>
                    <Icon size={20} color={color} />
                  </div>
                </div>
                <div style={{ paddingTop: 10 }}>
                  <div style={{ fontSize: 10, color, fontWeight: 700, letterSpacing: '0.08em', marginBottom: 4 }}>STEP {step}</div>
                  <h3 style={{ fontSize: 15, fontWeight: 700, color: 'var(--color-text-primary)', marginBottom: 6 }}>{title}</h3>
                  <p style={{ fontSize: 13, color: 'var(--color-text-secondary)', lineHeight: 1.65, maxWidth: 540 }}>{desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Support info */}
      <section className="awareness-support" style={{ padding: '64px 40px', background: 'var(--color-off-white)' }}>
        <div className="awareness-support-grid" style={{ maxWidth: 900, margin: '0 auto', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 24 }}>
          <div className="card" style={{ padding: 28, borderLeft: '4px solid var(--color-secondary)' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 14 }}>
              <Lock size={20} color="var(--color-secondary)" />
              <h3 style={{ fontSize: 16, fontWeight: 700, color: 'var(--color-primary)' }}>Confidentiality</h3>
            </div>
            <p style={{ fontSize: 13, color: 'var(--color-text-secondary)', lineHeight: 1.7 }}>
              All reports are handled with strict confidentiality. Your identity and complaint details
              are only shared with authorized personnel directly involved in the investigation process.
              We do not share information with unauthorised parties.
            </p>
          </div>
          <div className="card" style={{ padding: 28, borderLeft: '4px solid #db2777' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 14 }}>
              <Phone size={20} color="#db2777" />
              <h3 style={{ fontSize: 16, fontWeight: 700, color: 'var(--color-primary)' }}>Support Resources</h3>
            </div>
            <p style={{ fontSize: 13, color: 'var(--color-text-secondary)', lineHeight: 1.7 }}>
              Counseling services are available to any student who needs support during or after the
              reporting process. Contact the Gender Affairs Office at <strong>gender@university.edu.gh</strong> or
              call the student support line at <strong>+233 30 000 0000</strong>.
            </p>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="awareness-faq" style={{ padding: '64px 40px', background: '#fff' }}>
        <div style={{ maxWidth: 740, margin: '0 auto' }}>
          <div style={{ textAlign: 'center', marginBottom: 40 }}>
            <h2 style={{ fontSize: 28, fontWeight: 800, color: 'var(--color-primary)', marginBottom: 8 }}>Frequently Asked Questions</h2>
          </div>
          {[
            { q: 'Who can submit a complaint?', a: 'Any student, staff member, or faculty of the university can register and submit a harassment complaint through HerVoice Lite.' },
            { q: 'How long does the process take?', a: 'The Gender Affairs Office aims to acknowledge complaints within 24–48 hours. Full investigation timelines vary by case complexity, typically 2–4 weeks.' },
            { q: 'Will the accused be informed?', a: 'The accused may be informed during the investigation phase as part of due process. This is handled carefully to protect the reporter\'s safety.' },
            { q: 'Can I withdraw my complaint?', a: 'Yes. Contact the Gender Affairs Office directly. Note that in serious cases, the university may continue proceedings to protect the wider community.' },
          ].map(({ q, a }) => (
            <div key={q} className="card" style={{ padding: '20px 24px', marginBottom: 12 }}>
              <div style={{ display: 'flex', gap: 12 }}>
                <HelpCircle size={18} color="var(--color-secondary)" style={{ flexShrink: 0, marginTop: 1 }} />
                <div>
                  <div style={{ fontSize: 14, fontWeight: 600, color: 'var(--color-text-primary)', marginBottom: 6 }}>{q}</div>
                  <div style={{ fontSize: 13, color: 'var(--color-text-secondary)', lineHeight: 1.65 }}>{a}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="awareness-cta" style={{
        background: 'linear-gradient(135deg, var(--color-primary), #1a4080)',
        padding: '60px 40px', textAlign: 'center', color: '#fff',
      }}>
        <h2 style={{ fontSize: 28, fontWeight: 800, marginBottom: 12 }}>Ready to Report an Incident?</h2>
        <p style={{ fontSize: 15, opacity: 0.85, marginBottom: 28, maxWidth: 480, margin: '0 auto 28px' }}>
          Your report matters. Take the first step — register now and submit your complaint securely.
        </p>
        <div style={{ display: 'flex', gap: 12, justifyContent: 'center' }}>
          <Link to="/register" className="btn btn-secondary btn-lg">
            Get Started <ChevronRight size={16} />
          </Link>
          <Link to="/login" className="btn btn-outline-white">Already have an account? Login</Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="awareness-footer" style={{ background: 'var(--color-primary-dark)', padding: '24px 40px', textAlign: 'center' }}>
        <div style={{ color: 'rgba(255,255,255,0.4)', fontSize: 12 }}>
          © 2024 HerVoice Lite — University Harassment Reporting System · Academic Demonstration Project
        </div>
      </footer>
    </div>
  )
}

// small inline icon component for the how-it-works section
function ClipboardIcon(props) {
  return <FileText {...props} />
}
