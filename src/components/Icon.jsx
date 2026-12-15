// A small component shared by the sidebar and the session banner.
function Icon({ children, className = '' }) {
  return <span aria-hidden="true" className={`icon ${className}`}>{children}</span>
}

export default Icon
