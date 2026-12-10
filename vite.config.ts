import { defineConfig, loadEnv, type Plugin } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';

declare const process: {
  cwd(): string;
  env: Record<string, string | undefined>;
};

function localVercelApiPlugin(env: Record<string, string>): Plugin {
  return {
    name: 'local-vercel-api-dev',
    configureServer(server) {
      for (const key of [
        'TWILIO_ACCOUNT_SID',
        'TWILIO_AUTH_TOKEN',
        'TWILIO_FROM_NUMBER',
      ]) {
        if (env[key] && !process.env[key]) {
          process.env[key] = env[key];
        }
      }

      server.middlewares.use(async (req, res, next) => {
        const path = (req as { url?: string }).url?.split('?')[0];
        if (path !== '/api/send-sms' && path !== '/api/enroll') {
          next();
          return;
        }

        try {
          const modulePath =
            path === '/api/send-sms' ? '/api/send-sms.ts' : '/api/enroll.ts';
          const mod = await server.ssrLoadModule(modulePath);
          await mod.default(req, res);
        } catch (err) {
          res.statusCode = 500;
          res.setHeader('Content-Type', 'application/json');
          res.end(
            JSON.stringify({
              ok: false,
              error: err instanceof Error ? err.message : 'Dev API error',
            })
          );
        }
      });
    },
  };
}

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), '');
  return {
    plugins: [react(), tailwindcss(), localVercelApiPlugin(env)],
  };
});
