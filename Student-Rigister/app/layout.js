import './globals.css'

export const metadata = {
  title: 'Student Registration',
  description: 'Student registration system with payment integration',
}

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}