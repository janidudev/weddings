/**
 * The site is a preview unless it is explicitly marked live. Vercel preview
 * deployments stay in preview even if they inherit production variables.
 */
export function isLiveStage(env: NodeJS.ProcessEnv = process.env) {
  return (
    env.SITE_STAGE === "live" &&
    (!env.VERCEL_ENV || env.VERCEL_ENV === "production")
  );
}
