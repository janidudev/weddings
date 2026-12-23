# Business · JaniduDev client project

Use Node 24. From this project folder run `npm ci` followed by `npm run dev`. On Windows use npm.cmd if needed. Open http://localhost:3000. The generator creates .env.local. Never commit it. In a fresh clone copy .env.example to .env.local and supply missing secrets. Use a new private Git repository for this project.

## Make it yours

Edit lib/site.ts for branding, headline, email and service text. Keep at least one offer and use unique URL-friendly lowercase slugs. Change the styling in app/style.css, the shared navigation in lib/navigation.ts, the shell in app/layout.tsx and the home page in app/page.tsx. Replace sample content, add privacy information and verify every link. Use next/image with responsive sizes and reserved dimensions for client photography. Add real content before measuring performance.

## Enquiries

Visit /services, open a service and request a quote. Use fictional data locally. To see the latest 20 demo messages run `node scripts/inbox.mjs` after submitting the first one. The SQLite file demo.sqlite is local only. The live site stores enquiries in Neon. No confirmation email is sent. If you need email, add a reliable outbox worker after saving the enquiry.

Submission shows immediate pending feedback and requires a database receipt for success. An unchanged retry within the same form instance reuses the UUID. Reloading or changing the fields starts a new request. Public service pages regenerate after 900 seconds on traffic. The list and service titles are build-time content.

## Reading live enquiries

The business profile has no dashboard. Review the enquiries table with authorized database access or integrate your client's CRM. Use the management profile when clients need a private inbox.

## Vercel deployment

1. Create a separate Neon Postgres database for this business and run schema.sql in the SQL editor before building. Give the app a restricted connection with SELECT on services and SELECT and INSERT on enquiries. Management also requires INSERT and UPDATE on services and UPDATE on enquiries. Use a sanitized database branch for previews.
2. Create an Upstash Redis database near the Neon primary. Import the generated app repository into Vercel. Choose the Next.js preset and Node 24. Configure the function region close to Neon.
3. Provide SITE_URL, DATABASE_URL, UPSTASH_REDIS_REST_URL, UPSTASH_REDIS_REST_TOKEN and CACHE_NAMESPACE. Use a distinct namespace per environment. Omit DEMO_MODE. In the management profile set new ADMIN_TOKEN and VIEWER_TOKEN values or replace the role system first. Keep secrets server-side. Build and runtime need Neon access.
4. Ensure Vercel system environment variables are available. The rate limiter uses the forwarded client IP on Vercel. A custom reverse proxy needs separate trusted IP configuration. Live submissions fail closed when Redis is unavailable. Monitor failures and test retries, invalid payloads and the ten-attempts-per-minute IP limit in staging.
5. Test on a protected preview with sample data. Confirm the enquiry appears in Neon and verify relevant cache and dashboard behavior. Configure backups, retention, privacy requirements and alerts before accepting real enquiries. Enable Speed Insights if appropriate.

## Quality checks

Stop the development server. Run the following in a clean local checkout using sample content only. The business and management smoke tests create demo records. GitHub Actions runs the same checks on push and pull request.

```sh
npm run build
npm run check
npm run budget
npm test
npm start
```

The script budget estimates gzipped external script tags from production HTML. It excludes media, inline data and runtime third parties. Check mobile and desktop performance over slow connections after deploying the actual site. Target p75 LCP at most 2.5 seconds, INP at most 200 ms and CLS at most 0.1. No specific worldwide latency is guaranteed.
