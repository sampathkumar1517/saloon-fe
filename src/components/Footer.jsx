import React from 'react'

const Footer = () => {
  return (
    <footer style={{ background: '#0f1720', color: '#fff', padding: '2rem', marginTop: '2rem' }}>
      <div style={{ maxWidth: 1100, margin: '0 auto', textAlign: 'center' }}>
        <p style={{ marginBottom: 8 }}>© {new Date().getFullYear()} SK Men's Saloon</p>
        <small>Built with React + Vite</small>
      </div>
    </footer>
  )
}

export default Footer
