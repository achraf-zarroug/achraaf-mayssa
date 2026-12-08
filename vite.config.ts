import tailwindcss from '@tailwindcss/vite';
import vue from '@vitejs/plugin-vue';
import { defineConfig, loadEnv, type Plugin } from 'vite';

const OG_IMAGE_VERSION = '2';

function socialMetaOriginPlugin(siteOrigin: string): Plugin {
  return {
    name: 'social-meta-origin',
    transformIndexHtml(html) {
      const normalizedOrigin = siteOrigin.replace(/\/+$/, '');
      const ogImageUrl = normalizedOrigin
        ? `${normalizedOrigin}/og-image.jpg?v=${OG_IMAGE_VERSION}`
        : `/og-image.jpg?v=${OG_IMAGE_VERSION}`;
      const ogUrlTag = normalizedOrigin
        ? `<meta property="og:url" content="${normalizedOrigin}/" />\n    <link rel="canonical" href="${normalizedOrigin}/" />`
        : '';

      return html
        .replace(/__OG_IMAGE_URL__/g, ogImageUrl)
        .replace('__OG_URL_TAG__', ogUrlTag);
    },
  };
}

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, '.', '');
  const rawHost =
    env.VITE_SITE_URL ||
    env.VERCEL_PROJECT_PRODUCTION_URL ||
    env.VERCEL_URL ||
    '';

  const siteOrigin = rawHost
    ? rawHost.startsWith('http://') || rawHost.startsWith('https://')
      ? rawHost
      : `https://${rawHost}`
    : '';

  return {
    plugins: [vue(), tailwindcss(), socialMetaOriginPlugin(siteOrigin)],
    resolve: {
      alias: {
        '@': '/src',
      },
    },
  };
});
