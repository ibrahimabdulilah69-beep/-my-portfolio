# Deployment Guide

This architecture portfolio can be deployed to multiple platforms. Follow the instructions below based on your preferred platform.

## Prerequisites

- Node.js 18+ installed locally
- Git installed
- GitHub account (for GitHub Actions)

## Local Development

```bash
npm install
npm run dev
```

Visit `http://localhost:5173` in your browser.

## Building

```bash
npm run build
```

This creates a production-ready build in the `dist/` directory.

## Deployment Options

### 1. Vercel (Recommended - Zero Configuration)

Vercel is optimized for Vite projects and requires minimal setup.

#### Steps:
1. Push your code to GitHub
2. Go to [vercel.com](https://vercel.com)
3. Click "New Project" and select your repository
4. Vercel auto-detects the Vite configuration
5. Click "Deploy"

**Automatic deployments** are enabled - every push to `main` triggers a new deployment.

Configuration: `vercel.json`

### 2. Netlify

#### Steps:
1. Push your code to GitHub
2. Go to [netlify.com](https://netlify.com)
3. Click "New site from Git" and select your repository
4. Build command: `npm run build`
5. Publish directory: `dist`
6. Click "Deploy site"

**Automatic deployments** are enabled with Git integration.

Configuration: `netlify.toml`

### 3. GitHub Pages

#### Steps:
1. Update `vite.config.ts` to set the base path:
   ```typescript
   export default defineConfig({
     base: '/your-repo-name/',
     // ... other config
   });
   ```
2. Commit and push
3. GitHub Actions automatically builds and deploys to `gh-pages` branch

### 4. Docker Deployment

#### Build and run locally:
```bash
docker build -t architecture-portfolio .
docker run -p 3000:3000 architecture-portfolio
```

#### Using Docker Compose:
```bash
docker-compose up
```

Visit `http://localhost:3000`

#### Deploy to Docker registry:
```bash
docker build -t your-registry/architecture-portfolio:latest .
docker push your-registry/architecture-portfolio:latest
```

### 5. Self-Hosted (VPS/Server)

#### Steps:
1. SSH into your server
2. Clone the repository:
   ```bash
   git clone <your-repo-url>
   cd architecture-portfolio
   ```
3. Install dependencies and build:
   ```bash
   npm install
   npm run build
   ```
4. Serve with a production server:
   ```bash
   npm install -g serve
   serve -s dist -l 3000
   ```
5. (Optional) Set up with PM2 for process management:
   ```bash
   npm install -g pm2
   pm2 start "serve -s dist -l 3000" --name "portfolio"
   pm2 save
   ```

### 6. AWS Amplify

#### Steps:
1. Push code to GitHub
2. Go to [AWS Amplify Console](https://console.aws.amazon.com/amplify)
3. Click "New app" → "Host web app"
4. Select GitHub and your repository
5. Configure build settings:
   - Build command: `npm run build`
   - Start command: N/A (static site)
   - Base directory: `dist`
6. Click "Save and deploy"

### 7. Firebase Hosting

#### Steps:
1. Install Firebase CLI:
   ```bash
   npm install -g firebase-tools
   ```
2. Initialize Firebase:
   ```bash
   firebase init hosting
   ```
3. Configure to use `dist` as public directory
4. Build and deploy:
   ```bash
   npm run build
   firebase deploy
   ```

## Environment Variables

Create a `.env` file for environment-specific variables:

```
VITE_API_URL=https://api.example.com
VITE_ANALYTICS_ID=your-analytics-id
```

Access in code: `import.meta.env.VITE_API_URL`

## CI/CD with GitHub Actions

The `.github/workflows/deploy.yml` workflow:
- Runs on every push to `main` or `master`
- Installs dependencies
- Runs TypeScript type checking
- Builds the project
- Deploys to Vercel (if secrets are configured)

#### Setup GitHub Actions Deployment:
1. Add secrets to GitHub repository settings:
   - `VERCEL_TOKEN`: Your Vercel API token
   - `VERCEL_ORG_ID`: Your Vercel organization ID
   - `VERCEL_PROJECT_ID`: Your Vercel project ID

2. Commit and push - deployment starts automatically

## Performance & Security

All deployment configurations include:
- ✅ Production-grade caching headers
- ✅ Security headers (X-Frame-Options, CSP, etc.)
- ✅ Gzip compression
- ✅ Automatic HTTPS
- ✅ Image optimization
- ✅ SPA routing configuration (hash-based URLs fallback)

## Domain Setup

Once deployed, add your custom domain:

**Vercel:** Settings → Domains  
**Netlify:** Site settings → Domain management  
**AWS Amplify:** App settings → Domain management  
**Firebase:** Custom domain in Hosting settings  

## Monitoring & Analytics

- **Vercel Analytics** - Built-in performance monitoring
- **Netlify Analytics** - Site analytics in Netlify dashboard
- **Google Analytics** - Add to your app for user tracking

## Troubleshooting

### Build Fails
- Check Node.js version: `node --version` (should be 18+)
- Clear cache: `rm -rf node_modules && npm install`

### Blank page after deployment
- Check browser console for errors
- Verify base path is correct in `vite.config.ts`
- Ensure `index.html` is in the root

### 404 errors on SPA routes
- Verify `vercel.json` or `netlify.toml` redirects are configured
- These configs automatically handle SPA routing

## Production Checklist

- [ ] Update domain in `index.html` (og:url, canonical)
- [ ] Add production analytics
- [ ] Configure custom domain
- [ ] Set up email/contact form backend
- [ ] Enable HTTPS (automatic on all platforms)
- [ ] Test on multiple devices
- [ ] Set up automated backups
- [ ] Monitor uptime/performance

For questions or issues, check the deployment platform's documentation.
