// The homepage is served from public/index.html (see next.config.js).
// This layout only wraps Next's own fallback pages, such as 404.
export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}
