# 🚀 Quick Start Guide

## Instant Deploy (Choose One)

### ⚡ Fastest: Vercel (30 seconds)
```bash
npm install -g vercel
vercel
```
Your app goes live immediately!

### 🎯 GitHub Pages (Free + Simple)
```bash
git push
# Enable Pages in GitHub Settings
```

### 🌐 Netlify (Drag & Drop)
1. Go to netlify.com
2. Drag `index.html` into deploy area
3. Done!

---

## Local Testing

### Python (easiest)
```bash
python -m http.server 8000
# Open http://localhost:8000
```

### Node.js
```bash
npm install
npm start
```

### Docker
```bash
docker-compose up
# Open http://localhost
```

---

## What's Included

✅ **Production-ready HTML5 video player**
- Responsive design (mobile, tablet, desktop)
- Advanced controls (play, pause, next, mute)
- Error handling & status messages
- Analytics tracking ready

✅ **Deployment configs for:**
- Vercel (`vercel.json`)
- Netlify (`netlify.toml`)
- Docker (`Dockerfile`, `docker-compose.yml`)
- Traditional servers

✅ **Documentation:**
- `README.md` - Features & configuration
- `DEPLOYMENT.md` - Detailed deployment guide
- `analytics-endpoint-example.js` - Backend setup

---

## Configure Your Videos

Edit `index.html` and update this section:

```javascript
const CONFIG = {
    videos: [
        "https://your-bucket.s3.amazonaws.com/video1.mp4",
        "https://your-bucket.s3.amazonaws.com/video2.mp4"
    ],
    autoplay: true,
    loopPlaylist: true,
    enableAnalytics: true
};
```

---

## Key Features

| Feature | Status |
|---------|--------|
| Responsive Design | ✅ |
| Autoplay | ✅ |
| Video Queue/Playlist | ✅ |
| Mute Control | ✅ |
| Progress Bar | ✅ |
| Mobile Support | ✅ |
| Error Handling | ✅ |
| Analytics Ready | ✅ |
| Browser Support | Chrome, Firefox, Safari, Edge |

---

## First Deploy Checklist

1. **Test locally first**
   ```bash
   python -m http.server 8000
   ```
   Open http://localhost:8000 - ensure videos play

2. **Verify video URLs work**
   - Test URLs in browser
   - Check CORS if cross-origin
   - Ensure videos are public

3. **Choose deployment platform**
   - See DEPLOYMENT.md for options

4. **Deploy**
   ```bash
   git add .
   git commit -m "Deploy ad player"
   git push
   # Or: vercel / netlify deploy
   ```

5. **Test in production**
   - Check on mobile
   - Test all buttons
   - Monitor console for errors

---

## Troubleshooting

**Videos don't play?**
→ Check browser console for errors
→ Verify video URLs are public
→ Test CORS headers if using S3

**Autoplay doesn't work?**
→ Most browsers require HTTPS
→ Keep autoplay muted initially
→ User interaction may be required

**Need more help?**
→ See [README.md](./README.md)
→ See [DEPLOYMENT.md](./DEPLOYMENT.md)
→ Check console for error messages

---

## Next Steps

1. ✅ Play with different video URLs
2. ✅ Customize colors and styling
3. ✅ Add your own analytics
4. ✅ Deploy to production
5. ✅ Monitor viewer engagement

---

**Ready to deploy?** → See [DEPLOYMENT.md](./DEPLOYMENT.md)
