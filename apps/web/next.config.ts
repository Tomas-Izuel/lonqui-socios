import type { NextConfig } from 'next'

const nextConfig: NextConfig = {
  transpilePackages: ['@lonqui/core'],
  async headers() {
    // La llegada con el token (/entrar#t=...): sin Referer hacia terceros y sin caché.
    const entrar = [
      { key: 'Referrer-Policy', value: 'no-referrer' },
      { key: 'Cache-Control', value: 'no-store' },
    ]
    return [
      { source: '/entrar', headers: entrar },
      { source: '/entrar/:path*', headers: entrar },
    ]
  },
}

export default nextConfig
