import node from '@astrojs/node';
import vercel from '@astrojs/vercel';
import { defineConfig } from 'astro/config';

// Endereço público do site: SITE_URL manda; sem ela vale o domínio de produção que a Vercel informa.
const site =
  process.env.SITE_URL ||
  (process.env.VERCEL_PROJECT_PRODUCTION_URL ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}` : 'https://jogaeapp.com.br');

export default defineConfig({
  site,
  // Tudo é estático, menos o que declara `prerender = false`: convites (precisam do código no HTML
  // para o preview do WhatsApp) e os arquivos .well-known (precisam de Content-Type exato).
  output: 'static',
  // Na Vercel usa o adaptador dela; em qualquer outro lugar (local, Fly, VPS) vira um servidor Node.
  // Web Analytics da Vercel: sem cookies, script servido pelo próprio domínio (/_vercel/insights).
  // Só existe no build da Vercel — fora dela o site continua sem script de medição nenhum.
  adapter: process.env.VERCEL ? vercel({ webAnalytics: { enabled: true } }) : node({ mode: 'standalone' }),
  trailingSlash: 'never',
  server: { port: 4321 },
  devToolbar: { enabled: false },
});
