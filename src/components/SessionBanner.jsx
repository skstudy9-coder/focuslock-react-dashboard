import Icon from './Icon'

function SessionBanner({ sessionLive, studentCount, timeDisplay }) {
  return (
    <section className="session-hero" id="session">
      <div className="hero-glow one" /><div className="hero-glow two" />
      <div className="session-main">
        <div className="session-heading">
          <div className="session-icon"><Icon>◉</Icon></div>
          <div><p>{sessionLive ? 'Active session' : 'Session ended'}</p><h2>Computer Networks · B.Tech CSE 4B</h2></div>
        </div>
        <div className="session-meta">
          <span><Icon>◷</Icon> {sessionLive ? 'Session running' : 'Start a new session'}</span>
          <span><Icon>♙</Icon> {studentCount} enrolled</span>
          <span><Icon>⌖</Icon> Lab 203</span>
        </div>
      </div>
      <div className="session-timer"><span>Session duration</span><strong>{timeDisplay}</strong><small><i /> {sessionLive ? 'Live now' : 'Ended'}</small></div>
    </section>
  )
}

export default SessionBanner
