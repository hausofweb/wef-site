import { init, serveTunnelIntegration } from "@sentry/nextjs";

init({
  dsn: process.env.SENTRY_DSN,
  environment: process.env.VERCEL_ENV,
  integrations: [serveTunnelIntegration()],
  tracesSampleRate: 1,
});
