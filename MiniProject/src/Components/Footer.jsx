import React from 'react'

export default function Footer() {
  return (
    <footer className="bg-gradient-to-r from-purple-700 to-teal-600 mt-10 p-4 text-center text-sm text-white/85 border-t">
      <p>© {new Date().getFullYear()} Propertyfinder. All rights reserved.</p>
    </footer>

  )
}

