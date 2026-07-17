import { defineConfig } from 'vite'

export default defineConfig({
  // Base path for CloudFront port forwarding
  // base: '/ports/5173/',

  // Development server with security headers (SECURITY-04)
  server: {
    allowedHosts: ['dmptv6mzmg5xs.cloudfront.net'],
    headers: {
      'X-Content-Type-Options': 'nosniff',
      'X-Frame-Options': 'DENY',
      'Referrer-Policy': 'strict-origin-when-cross-origin',
    },
    hmr: {
      // HMR WebSocket connects via CloudFront
      host: 'dmptv6mzmg5xs.cloudfront.net',
      protocol: 'wss',
      clientPort: 443,
      path: '/ports/5173/', 
    },
  },

  // plugins: [
  //   {
  //     name: 'inject-base-tag',
  //     transformIndexHtml(html) {
  //       // Add <base> tag so absolute paths like /@vite/client resolve correctly
  //       return html.replace(
  //         '<head>',
  //         '<head>\n    <base href="/ports/5174/" />'
  //       )
  //     },
  //   },
  // ],

  // Production build settings
  build: {
    // No source maps in production (SECURITY-09)
    sourcemap: false,
    // Target last 2 major versions of modern browsers (NFR-03)
    target: ['chrome90', 'firefox88', 'safari14', 'edge90'],
    emptyOutDir: true,
  },
})
