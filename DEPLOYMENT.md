# Ad Player System - Deployment Instructions

## Quick Deploy to Popular Platforms

### 1. Vercel (Recommended - Fastest)
```bash
npm install -g vercel
vercel
# Follow prompts, project will be live in seconds
```
**Time to deploy:** 30 seconds
**Cost:** Free tier available
**URL:** https://your-project.vercel.app

### 2. Netlify
Three options:

**Option A: Drag & Drop (Easiest)**
1. Go to https://app.netlify.com
2. Drag `index.html` onto the deploy area
3. Your site goes live instantly

**Option B: GitHub Auto-Deploy**
```bash
git add .
git commit -m "Initial commit"
git push
# Connect to Netlify, auto-deploys on every push
```

**Option C: CLI**
```bash
npm install -g netlify-cli
netlify deploy --prod
```
**Time to deploy:** 1 minute
**Cost:** Free tier available
**URL:** https://your-project.netlify.app

### 3. GitHub Pages (Simplest + Free)
```bash
git init
git add .
git commit -m "Initial commit"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/ad-system.git
git push -u origin main
```
Then enable GitHub Pages in repository settings (Settings → Pages)
**Time to deploy:** 2 minutes
**Cost:** Free
**URL:** https://your-username.github.io/ad-system

### 4. AWS S3 + CloudFront
```bash
# Install AWS CLI
pip install awscli

# Configure credentials
aws configure

# Create S3 bucket
aws s3 mb s3://your-bucket-name

# Upload files
aws s3 cp index.html s3://your-bucket-name/

# Create CloudFront distribution
# Via AWS Console: CloudFront → Create Distribution → S3 origin
```
**Time to deploy:** 5-10 minutes
**Cost:** Pay per request (~$0.01/million requests)
**URL:** https://your-cloudfront-domain.cloudfront.net

### 5. Docker (For Kubernetes/Server Deployment)
```bash
# Build image
docker build -t ad-player:latest .

# Run locally
docker run -p 80:80 ad-player:latest

# Push to Docker Hub
docker tag ad-player:latest YOUR_DOCKERHUB_USERNAME/ad-player:latest
docker push YOUR_DOCKERHUB_USERNAME/ad-player:latest

# Or use docker-compose
docker-compose up -d
```
**Access:** http://localhost

### 6. Traditional Web Host (Shared Hosting)
1. Connect via FTP/SFTP
2. Upload `index.html` to `public_html/` folder
3. Navigate to your domain
**Time to deploy:** 5 minutes
**Cost:** $5-10/month typically

### 7. Heroku (Legacy - Sunset 2024)
Use Vercel or Netlify instead for better pricing.

## Environment Setup for Local Testing

### Option A: Python (Built-in)
```bash
python -m http.server 8000
# Open: http://localhost:8000
```

### Option B: Node.js
```bash
npm install
npm start
# Opens in browser automatically
```

### Option C: PHP (Built-in)
```bash
php -S localhost:8000
# Open: http://localhost:8000
```

### Option D: Docker
```bash
docker-compose up
# Open: http://localhost
```

## Post-Deployment Checklist

- [ ] Test on desktop (Chrome, Firefox, Safari, Edge)
- [ ] Test on mobile (iOS Safari, Chrome Android)
- [ ] Verify video playback works
- [ ] Check all buttons function correctly
- [ ] Test on slow network (DevTools → Network → Slow 3G)
- [ ] Verify analytics events in console
- [ ] Test CORS headers if using external videos
- [ ] Setup SSL/HTTPS (most platforms do this automatically)

## Monitoring & Analytics

### Enable Custom Analytics
Edit `CONFIG.enableAnalytics = true` in index.html

Tracked events:
- `session_end` - Includes total plays and videos seen

Send to your backend:
```javascript
fetch('https://your-api.com/analytics', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload)
});
```

### Using Third-Party Analytics

**Google Analytics:**
Add before closing `</body>`:
```html
<script async src="https://www.googletagmanager.com/gtag/js?id=GA_ID"></script>
<script>
window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
gtag('js', new Date());
gtag('config', 'GA_ID');
</script>
```

**Plausible Analytics:**
Add before closing `</body>`:
```html
<script defer data-domain="yourdomain.com" src="https://plausible.io/js/script.js"></script>
```

## Troubleshooting

### Videos won't play
- Check CORS headers on S3 bucket
- Ensure video URL is publicly accessible
- Test URL in browser directly
- Check console for error messages

### Autoplay doesn't work
- Browser requires HTTPS for sound
- Keep `muted: true` for autoplay
- User must interact with page first (browser policy)

### Slow loading
- Use CDN (CloudFront, Cloudflare)
- Compress videos (reduce bitrate)
- Consider lazy loading for multiple videos

## Cost Comparison

| Platform | Monthly Cost | Requests/Month | Setup Time |
|----------|-------------|-----------------|-----------|
| Vercel   | Free        | 100k+          | 30 sec    |
| Netlify  | Free        | Unlimited      | 1 min     |
| GitHub   | Free        | Unlimited      | 2 min     |
| AWS S3   | $0.50       | 1M             | 10 min    |
| Heroku   | Paid only   | -              | 5 min     |

## Need Help?

Check the main [README.md](./README.md) for configuration options.
