import { useEffect, useState } from 'react'
import focuslockLogo from './focuslockLogo'

const students = [
  { id: 1, name: 'Aarav Sharma', initials: 'AS', device: 'Pixel 7', battery: 82, focus: 94, attendance: 'Present', lock: 'Locked', signal: 'Strong' },
  { id: 2, name: 'Meera Patel', initials: 'MP', device: 'Galaxy A54', battery: 64, focus: 91, attendance: 'Present', lock: 'Locked', signal: 'Strong' },
  { id: 3, name: 'Kabir Singh', initials: 'KS', device: 'OnePlus Nord', battery: 48, focus: 88, attendance: 'Present', lock: 'Locked', signal: 'Good' },
  { id: 4, name: 'Isha Verma', initials: 'IV', device: 'Redmi Note 12', battery: 73, focus: 86, attendance: 'Present', lock: 'Locked', signal: 'Strong' },
  { id: 5, name: 'Vihaan Gupta', initials: 'VG', device: 'Moto G84', battery: 31, focus: 76, attendance: 'Present', lock: 'Unlocked', signal: 'Good' },
  { id: 6, name: 'Ananya Rao', initials: 'AR', device: 'Pixel 6a', battery: 67, focus: 90, attendance: 'Present', lock: 'Locked', signal: 'Strong' },
  { id: 7, name: 'Rohan Das', initials: 'RD', device: 'Galaxy M34', battery: 55, focus: 69, attendance: 'Late', lock: 'Unlocked', signal: 'Weak' },
  { id: 8, name: 'Tanya Mehta', initials: 'TM', device: 'Galaxy A34', battery: 89, focus: 96, attendance: 'Present', lock: 'Locked', signal: 'Strong' },
]

const navItems = [
  ['Overview', '⌂', 'overview'],
  ['Live session', '◉', 'session'],
  ['Students', '♙', 'students'],
  ['Attendance', '✓', 'attendance'],
  ['Focus activity', '▥', 'activity'],
]

const weeklyActivity = [58, 69, 45, 80, 72, 89, 64]

function Icon({ children, className = '' }) {
  return <span aria-hidden="true" className={`icon ${className}`}>{children}</span>
}

function App() {
  const [sessionLive, setSessionLive] = useState(true)
  const [studentList, setStudentList] = useState(students)
  const [query, setQuery] = useState('')
  const [filter, setFilter] = useState('All students')
  const [seconds, setSeconds] = useState(0)
  const [showGuide, setShowGuide] = useState(false)

  // Keep the timer separate from the displayed text so it is easy to pause.
  useEffect(() => {
    if (!sessionLive) return
    const timer = window.setInterval(() => setSeconds((time) => time + 1), 1000)
    return () => window.clearInterval(timer)
  }, [sessionLive])

  const searchText = query.trim().toLowerCase()
  const shownStudents = studentList.filter((student) => {
    const matchesQuery = student.name.toLowerCase().includes(searchText) || student.device.toLowerCase().includes(searchText)
    const matchesFilter = filter === 'All students' || (filter === 'Locked devices' && student.lock === 'Locked') || (filter === 'Unlocked devices' && student.lock === 'Unlocked') || (filter === 'Needs attention' && (student.focus < 80 || student.signal === 'Weak'))
    return matchesQuery && matchesFilter
  })

  const lockedCount = studentList.filter((student) => student.lock === 'Locked').length
  const presentCount = studentList.filter((student) => student.attendance === 'Present').length
  const lateCount = studentList.filter((student) => student.attendance === 'Late').length
  const presentPercent = Math.round((presentCount / studentList.length) * 100)
  const averageFocus = Math.round(studentList.reduce((total, student) => total + student.focus, 0) / studentList.length)
  const timeDisplay = [Math.floor(seconds / 3600), Math.floor((seconds % 3600) / 60), seconds % 60]
    .map((part) => String(part).padStart(2, '0')).join(':')
  const today = new Date().toLocaleDateString('en-IN', { weekday: 'short', day: 'numeric', month: 'short' })

  const lockDevices = () => {
    setStudentList((current) => current.map((student) => ({ ...student, lock: 'Locked' })))
  }

  const unlockDevices = () => {
    setStudentList((current) => current.map((student) => ({ ...student, lock: 'Unlocked' })))
  }

  const toggleStudentLock = (id) => {
    setStudentList((current) => current.map((student) => student.id === id
      ? { ...student, lock: student.lock === 'Locked' ? 'Unlocked' : 'Locked' }
      : student))
  }

  const toggleSession = () => {
    if (sessionLive) {
      unlockDevices()
      setSessionLive(false)
    } else {
      setSeconds(0)
      setSessionLive(true)
    }
  }

  // Create a simple spreadsheet-compatible report from the current data.
  const downloadReport = () => {
    const rows = [
      ['Student', 'Device', 'Attendance', 'Lock status', 'Focus score'],
      ...studentList.map((student) => [student.name, student.device, student.attendance, student.lock, `${student.focus}%`]),
    ]
    const csv = rows.map((row) => row.map((value) => `"${String(value).replaceAll('"', '""')}"`).join(',')).join('\n')
    const url = URL.createObjectURL(new Blob([csv], { type: 'text/csv;charset=utf-8' }))
    const link = document.createElement('a')
    link.href = url
    link.download = 'focuslock-attendance.csv'
    link.click()
    URL.revokeObjectURL(url)
  }

  return (
    <main className="app-shell">
      <aside className="sidebar" aria-label="Dashboard navigation">
        <div className="brand">
          <img className="brand-logo" src={focuslockLogo} alt="FocusLock" />
        </div>

        <nav className="nav-list">
          <p className="nav-label">Workspace</p>
          {navItems.map(([name, symbol, target]) => (
            <a
              className="nav-item"
              key={name}
              href={`#${target}`}
            >
              <Icon>{symbol}</Icon>{name}
              {name === 'Live session' && sessionLive && <span className="live-dot" aria-label="Live session" />}
            </a>
          ))}
        </nav>

        <div className="sidebar-foot">
          <div className="help-card">
            <div className="help-icon">?</div>
            <p>Need a hand?</p>
            <span>View the teacher guide</span>
            <button onClick={() => setShowGuide(!showGuide)} aria-expanded={showGuide}>{showGuide ? 'Close guide' : 'Open guide'} <span>→</span></button>
            {showGuide && <p className="guide-text">Start a session, use the lock buttons to update devices, and download the attendance report. This demo uses sample data.</p>}
          </div>
          <div className="profile">
            <div className="avatar avatar-teal">S</div>
            <span><strong>Shubham</strong><small>Faculty</small></span>
          </div>
        </div>
      </aside>

      <section className="dashboard">
        <header className="topbar">
          <div className="crumb"><span>Teacher portal</span><b>/</b><strong>Overview</strong></div>
          <div className="top-actions">
            <span className="date-button"><Icon>▣</Icon> {today}</span>
          </div>
        </header>

        <div className="page-content" id="overview">
          <section className="welcome-row">
            <div>
              <p className="eyebrow">{sessionLive ? 'LIVE CLASSROOM CONTROL' : 'SESSION PAUSED'}</p>
              <h1>Welcome, Shubham <span>👋</span></h1>
              <p className="subheading">Keep your classroom focused, connected, and on track.</p>
              <p className="demo-label">Demo mode · sample student data</p>
            </div>
            <button className={`session-button ${sessionLive ? 'end' : 'start'}`} onClick={toggleSession}>
              <span className="pulse-dot" /> {sessionLive ? 'End session' : 'Start session'}
            </button>
          </section>

          <section className="session-hero" id="session">
            <div className="hero-glow one" /><div className="hero-glow two" />
            <div className="session-main">
              <div className="session-heading">
                <div className="session-icon"><Icon>◉</Icon></div>
                <div><p>{sessionLive ? 'Active session' : 'Session ended'}</p><h2>Computer Networks · B.Tech CSE 4B</h2></div>
              </div>
              <div className="session-meta">
                <span><Icon>◷</Icon> {sessionLive ? 'Session running' : 'Start a new session'}</span>
                <span><Icon>♙</Icon> {studentList.length} enrolled</span>
                <span><Icon>⌖</Icon> Lab 203</span>
              </div>
            </div>
            <div className="session-timer"><span>Session duration</span><strong>{timeDisplay}</strong><small><i /> {sessionLive ? 'Live now' : 'Ended'}</small></div>
          </section>

          <section className="metrics-grid" aria-label="Session summary">
            <article className="metric-card">
              <div className="metric-icon indigo">♙</div><div><span>Students present</span><strong>{presentCount}<span className="slash">/{studentList.length}</span></strong><small className="neutral">{lateCount} marked late</small></div>
            </article>
            <article className="metric-card">
              <div className="metric-icon mint">⌁</div><div><span>Devices connected</span><strong>{studentList.length}<span className="slash">/{studentList.length}</span></strong><small className="neutral">Sample devices</small></div>
            </article>
            <article className="metric-card">
              <div className="metric-icon violet">▣</div><div><span>Focus score</span><strong>{averageFocus}<span className="percent">%</span></strong><small className="neutral">Class average</small></div>
            </article>
            <article className="metric-card">
              <div className="metric-icon amber">◷</div><div><span>Devices locked</span><strong>{lockedCount}<span className="slash">/{studentList.length}</span></strong><small className="neutral">Updates with controls</small></div>
            </article>
          </section>

          <section className="content-grid">
            <article className="panel device-panel" id="students">
              <div className="panel-heading">
                <div><h2>Connected devices <span className="count">{studentList.length}</span></h2><p>Try the controls with sample student devices.</p></div>
                <div className="device-actions"><button className="secondary-button" disabled={!sessionLive} onClick={unlockDevices}>Unlock all</button><button className="primary-button" disabled={!sessionLive} onClick={lockDevices}>⌁ Lock all devices</button></div>
              </div>
              <div className="table-tools">
                <label className="search"><Icon>⌕</Icon><input aria-label="Search students" value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search students or devices" /></label>
                <label className="filter"><span>⌄</span><select aria-label="Filter students" value={filter} onChange={(event) => setFilter(event.target.value)}><option>All students</option><option>Locked devices</option><option>Unlocked devices</option><option>Needs attention</option></select></label>
              </div>
              <p className="result-count" role="status">Showing {shownStudents.length} of {studentList.length} students</p>
              <div className="student-table" role="table" aria-label="Connected student devices">
                <div className="table-head" role="row"><span>Student</span><span>Device</span><span>Battery</span><span>Focus</span><span>Status</span><span>Action</span></div>
                {shownStudents.map((student) => (
                  <div className="table-row" role="row" key={student.id}>
                    <div className="student-cell"><div className={`avatar avatar-${student.id % 3}`}>{student.initials}</div><span><strong>{student.name}</strong><small>{student.attendance} · {student.signal} signal</small></span></div>
                    <span className="device-name">{student.device}</span>
                    <span className="battery"><i style={{ width: `${student.battery}%` }} />{student.battery}%</span>
                    <span className="focus"><b><i style={{ width: `${student.focus}%` }} /></b>{student.focus}%</span>
                    <span className={`status ${student.lock === 'Locked' ? 'locked' : 'unlocked'}`}><i />{student.lock}</span>
                    <button
                      className="row-action"
                      aria-label={`${student.lock === 'Locked' ? 'Unlock' : 'Lock'} ${student.name}'s device`}
                      disabled={!sessionLive}
                      onClick={() => toggleStudentLock(student.id)}
                    >
                      {student.lock === 'Locked' ? 'Unlock' : 'Lock'}
                    </button>
                  </div>
                ))}
                {shownStudents.length === 0 && <p className="empty-state">No students match your search or filter.</p>}
              </div>
              <button className="view-all" onClick={() => { setQuery(''); setFilter('All students') }}>Show all {studentList.length} students <span>→</span></button>
            </article>

            <div className="right-column">
              <article className="panel attendance-card" id="attendance">
                <div className="panel-heading compact"><div><h2>Attendance</h2><p>Sample attendance for this class.</p></div></div>
                <div className="donut-layout">
                  <div className="donut" style={{ background: `conic-gradient(#55c3a3 0 ${presentPercent}%, #ecc973 ${presentPercent}% 100%)` }}><div><strong>{presentPercent}<span>%</span></strong><small>present</small></div></div>
                  <div className="attendance-legend"><p><i className="present" /> Present <strong>{presentCount}</strong></p><p><i className="late" /> Late <strong>{lateCount}</strong></p></div>
                </div>
                <button className="text-button" onClick={downloadReport}>Download attendance CSV <span>↓</span></button>
              </article>

              <article className="panel activity-card" id="activity">
                <div className="panel-heading compact"><div><h2>Focus activity</h2><p>Example data · last 7 sessions</p></div><span className="period">Weekly</span></div>
                <div className="chart" aria-label="Weekly focus activity bar chart">
                  {weeklyActivity.map((height, index) => <div className="bar-wrap" key={height}><div className={`bar ${index === 5 ? 'highlight' : ''}`} style={{ height: `${height}%` }}><span>{height}%</span></div><small>{['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'][index]}</small></div>)}
                </div>
                <div className="insight"><Icon>✦</Icon><span><strong>Best focus day:</strong> Saturday · 89% average</span></div>
              </article>
            </div>
          </section>
        </div>
      </section>
    </main>
  )
}

export default App
