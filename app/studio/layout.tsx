import React from 'react'

export const metadata = {
  title: 'Sanity Studio',
  description: 'Панель керування контентом',
}

export default function StudioLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="uk">
      <body style={{ margin: 0 }}>
        {children}
      </body>
    </html>
  )
}