import React from 'react'

const AppButton = ({ children, onClick, style }) => {
  return (
    <button onClick={onClick} style={{ background: '#E1BE04', border: 'none', padding: '0.8rem 1.2rem', borderRadius: 8, fontWeight: 700, cursor: 'pointer', ...style }}>
      {children}
    </button>
  )
}

export default AppButton
