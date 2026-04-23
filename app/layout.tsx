import './globals.css'

export const metadata = {
  title: 'Webshop',
  description: 'En simpel webshop bygget med Next.js',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="da">
      <body>{children}</body>
    </html>
  )
}