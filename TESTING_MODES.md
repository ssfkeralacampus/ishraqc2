# Testing Modes - Before & After Vercel Deployment

## Current Configuration

Your website now has **TWO MODES**:

### 🧪 Mode 1: Direct Script (Before Vercel Deployment)
**Current Setting:** `USE_DIRECT_SCRIPT = true`

```javascript
const USE_DIRECT_SCRIPT = true; // Currently ENABLED
```

**What it does:**
- Calls Google Apps Script directly
- ✅ Works on laptop/desktop
- ❌ May be blocked on some mobile networks
- 💡 Use this for testing before Vercel deployment

---

### 🚀 Mode 2: Vercel API (After Deployment)
**Switch to this after deploying to Vercel**

```javascript
const USE_DIRECT_SCRIPT = false; // Enable after Vercel deployment
```

**What it does:**
- Calls your Vercel API endpoint
- ✅ Works on ALL devices (laptop + mobile)
- ✅ No network blocks
- ✅ Production-ready

---

## Current Status

Right now you're getting **404 error** because:
- `USE_DIRECT_SCRIPT = false` (trying to use Vercel API)
- But you haven't deployed to Vercel yet
- So `/api/attendance` doesn't exist

## Quick Fix for Testing Now

I've updated the code. Now it will:
- ✅ Use direct Apps Script for testing (works on laptop)
- ⚠️ May still be blocked on mobile (until you deploy to Vercel)

**To test on laptop right now:**
1. Code is already updated ✅
2. Refresh your browser
3. Try submitting a number
4. Should work on laptop!

---

## After Vercel Deployment

Once you deploy to Vercel:

1. **Update the flag in `index.html`:**
```javascript
const USE_DIRECT_SCRIPT = false; // Switch to Vercel API
```

2. **Commit and push:**
```bash
git add index.html
git commit -m "Switch to Vercel API"
git push
```

3. **Vercel auto-deploys** ✅

4. **Now works on mobile too!** 📱

---

## Testing Checklist

### Before Vercel Deployment (Now):
- [x] `USE_DIRECT_SCRIPT = true`
- [x] Works on laptop ✅
- [ ] Works on mobile ❌ (may be blocked)

### After Vercel Deployment:
- [ ] Deploy to Vercel
- [ ] Change `USE_DIRECT_SCRIPT = false`
- [ ] Works on laptop ✅
- [ ] Works on mobile ✅ (no blocks!)

---

## Configuration Summary

### In `index.html`:

```javascript
// BEFORE VERCEL DEPLOYMENT
const USE_DIRECT_SCRIPT = true;  // ← Current setting

// AFTER VERCEL DEPLOYMENT  
const USE_DIRECT_SCRIPT = false; // ← Change to this
```

### In `api/attendance.js`:

```javascript
// Update this with your Apps Script URL
const APPS_SCRIPT_URL = 'https://script.google.com/macros/s/.../exec';
```

---

## What Each Mode Does

### Mode 1 (Direct Script):
```
Browser → Google Apps Script
```
- Fast for testing
- Works on laptop
- May be blocked on mobile

### Mode 2 (Vercel API):
```
Browser → Vercel API → Google Apps Script
```
- Works everywhere
- No mobile blocks
- Production ready

---

## Next Steps

1. **Test on laptop now** (should work with current settings)
2. **Deploy to Vercel** when ready
3. **Switch flag to `false`**
4. **Test on mobile** (will work after deployment!)

---

## Quick Deploy to Vercel

```bash
# 1. Update api/attendance.js with your Apps Script URL
# 2. Push to GitHub
git add .
git commit -m "Ready for Vercel"
git push

# 3. Deploy on vercel.com
# - Import GitHub repo
# - Click Deploy
# - Done!

# 4. Switch mode
# Edit index.html: USE_DIRECT_SCRIPT = false
git add index.html
git commit -m "Use Vercel API"
git push
```

---

## Troubleshooting

### "404 error on /api/attendance"
✅ **This is normal before Vercel deployment!**
- Set `USE_DIRECT_SCRIPT = true` for testing
- Or deploy to Vercel first

### "Works on laptop, not on mobile"
- Mobile network is blocking Google Apps Script
- ✅ **Solution:** Deploy to Vercel and set `USE_DIRECT_SCRIPT = false`

### "Still 404 after Vercel deployment"
- Check `api/attendance.js` exists in your repo
- Check Vercel build logs
- Make sure `vercel.json` is in root directory

---

Your code is now ready to:
1. ✅ Test on laptop immediately (Mode 1)
2. ✅ Deploy to Vercel when ready
3. ✅ Work on all devices after deployment (Mode 2)
