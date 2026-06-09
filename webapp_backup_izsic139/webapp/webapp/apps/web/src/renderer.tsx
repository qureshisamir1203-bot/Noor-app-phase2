import { jsxRenderer } from 'hono/jsx-renderer'

export const renderer = jsxRenderer(({ children }) => {
  return (
    <html lang="en">
      <head>
        <meta charset="UTF-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
        <title>Ummah Connect — Design System</title>
        <link
          rel="icon"
          href="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'%3E%3Crect width='100' height='100' rx='22' fill='%230E5C4A'/%3E%3Ctext x='50' y='68' font-size='58' text-anchor='middle' fill='%23C9A24B' font-family='serif'%3E%E2%98%AA%3C/text%3E%3C/svg%3E"
        />
        <meta name="theme-color" content="#0E5C4A" />
        {/* Nusuk × Ummah Connect type set: Syne (UI) · Amiri (serif) · JetBrains Mono */}
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin="" />
        <link
          href="https://fonts.googleapis.com/css2?family=Syne:wght@400;600;700;800&family=Amiri:wght@400;700&family=JetBrains+Mono:wght@400;500;700&display=swap"
          rel="stylesheet"
        />
        <link
          href="https://cdn.jsdelivr.net/npm/@fortawesome/fontawesome-free@6.4.0/css/all.min.css"
          rel="stylesheet"
        />
        {/* Compiled Tailwind (design-tokens preset) */}
        <link href="/static/app.css" rel="stylesheet" />
      </head>
      <body>{children}</body>
    </html>
  )
})
