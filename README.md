# Ad Player System - Deployment Guide

## Overview
A production-ready, responsive HTML5 video advertisement player with advanced controls, analytics, and error handling.

## ✨ Features
- **Responsive Design** - Works on desktop, tablet, and mobile
- **Advanced Controls** - Play, pause, next, mute/unmute, progress seeking
- **Video Queue** - Automatic playlist looping and sequential playback
- **Error Handling** - Graceful error messages and recovery
- **Analytics Ready** - Built-in analytics tracking (configurable)
- **Modern UI** - Professional gradient design with smooth animations
- **Video Stats** - Shows current video, duration, and player status

## 🚀 Quick Start

### Local Testing
1. Open `index.html` in a modern web browser
2. Videos should autoplay (muted initially for browser policies)
3. Use controls to play, pause, and navigate

### Deployment Options

#### Option 1: Static Hosting (Easiest)
- **GitHub Pages**: Push to a GitHub repo and enable Pages
- **Vercel**: Connect GitHub repo for auto-deployment
- **Netlify**: Drag & drop `index.html` or connect repo
- **AWS S3 + CloudFront**: Upload to S3 bucket, CDN distribution

#### Option 2: Traditional Hosting
- Upload `index.html` to any web server (Apache, Nginx, IIS)
- Ensure CORS headers are configured if videos are from different domain

#### Option 3: Docker Deploy
```bash
# Dockerfile example
FROM nginx:alpine
COPY index.html /usr/share/nginx/html/
EXPOSE 80
```

## ⚙️ Configuration

Edit the `CONFIG` object in `index.html`:

```javascript
const CONFIG = {
    videos: [
        "https://your-media-bucket.s3.region.amazonaws.com/video1.mp4",
        "https://your-media-bucket.s3.region.amazonaws.com/video2.mp4"
    ],
    autoplay: true,           // Auto-start video playback
    loopPlaylist: true,       // Loop back to first video after last
    enableAnalytics: true     // Enable analytics events
};
```

## 📊 Analytics Integration

To connect analytics, uncomment and customize the fetch call in `sendAnalytics()`:

```javascript
fetch('/api/analytics', { 
    method: 'POST', 
    body: JSON.stringify(payload) 
});
```

Events tracked:
- `session_end` - When user leaves with total plays and videos seen

## 🔧 Customization

### Change Colors
Modify the gradient colors in CSS:
```css
background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
```

### Add More Videos
Simply add URLs to the `CONFIG.videos` array:
```javascript
videos: [
    "video1.mp4",
    "video2.mp4",
    "video3.mp4"
]
```

### Custom Button Text
Edit button HTML to change labels and emojis

## 🌐 Browser Support
- Chrome/Edge 90+
- Firefox 88+
- Safari 14+
- Mobile browsers (iOS Safari 14+, Chrome Android)

## ⚠️ Important Notes

### CORS & S3 Buckets
If using AWS S3:
1. Enable public read access
2. Configure CORS policy:
```json
[
    {
        "AllowedMethods": ["GET"],
        "AllowedOrigins": ["*"],
        "AllowedHeaders": ["*"]
    }
]
```

### HTTPS Requirement
Most browsers require HTTPS for autoplay with sound. Keep videos muted on autoplay or use HTTPS.

### Video Format Support
- Recommended: MP4 (H.264 video, AAC audio)
- Supported: WebM, Ogg, HLS streams
- Avoid: AVI, WMV, MKV (limited browser support)

## 📝 License
Free to use and modify

## 🤝 Support
Review browser console for error messages and debugging info
