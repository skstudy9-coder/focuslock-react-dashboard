// App owns the student data; this component displays one student and reports clicks.
function StudentRow({ student, sessionLive, onToggleLock }) {
  const action = student.lock === 'Locked' ? 'Unlock' : 'Lock'

  return (
    <div className="table-row" role="row">
      <div className="student-cell"><div className={`avatar avatar-${student.id % 3}`}>{student.initials}</div><span><strong>{student.name}</strong><small>{student.attendance} · {student.signal} signal</small></span></div>
      <span className="device-name">{student.device}</span>
      <span className="battery"><i style={{ width: `${student.battery}%` }} />{student.battery}%</span>
      <span className="focus"><b><i style={{ width: `${student.focus}%` }} /></b>{student.focus}%</span>
      <span className={`status ${student.lock === 'Locked' ? 'locked' : 'unlocked'}`}><i />{student.lock}</span>
      <button
        className="row-action"
        aria-label={`${action} ${student.name}'s device`}
        disabled={!sessionLive}
        onClick={() => onToggleLock(student.id)}
      >
        {action}
      </button>
    </div>
  )
}

export default StudentRow
