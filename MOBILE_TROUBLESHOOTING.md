# Mobile Device Troubleshooting Guide

## Issue: Works on Laptop but Not on Mobile

This is a common issue with several possible causes. Let's troubleshoot:

## Common Causes & Solutions

### 1. **Mobile Data / Network Issues**

**Problem**: Mobile networks (3G/4G/5G) can be slower or have restrictions

**Solutions**:
- ✅ Switch to WiFi if available
- ✅ Check mobile data is enabled
- ✅ Try moving to an area with better signal
- ✅ Restart mobile data (turn off/on)

### 2. **Mobile Browser Cache**

**Problem**: Old cached files causing issues

**Solutions**:

**For Chrome Mobile**:
1. Open Chrome menu (⋮)
2. Settings > Privacy > Clear browsing data
3. Select "Cached images and files"
4. Click "Clear data"

**For Safari (iPhone)**:
1. Settings > Safari
2. Tap "Clear History and Website Data"
3. Confirm

**For Firefox Mobile**:
1. Menu > Settings
2. Privacy > Clear private data
3. Select cache, click "Clear data"

### 3. **Mobile Browser Settings**

**Problem**: JavaScript or cookies disabled

**Solutions**:

**Check JavaScript is Enabled**:
- Chrome: Settings > Site settings > JavaScript (ensure enabled)
- Safari: Settings > Safari > Advanced > JavaScript (turn on)

**Check Cookies**:
- Chrome: Settings > Site settings > Cookies (allow)
- Safari: Settings > Safari > Block All Cookies (turn off)

### 4. **Content Blockers / Ad Blockers**

**Problem**: Ad blockers blocking the Apps Script request

**Solutions**:
- Disable ad blockers temporarily
- Add your domain to whitelist
- Try in private/incognito mode (often disables extensions)

### 5. **Mobile Browser Compatibility**

**Problem**: Some mobile browsers don't support certain features

**Solutions**:
- Try Chrome mobile (most compatible)
- Try Firefox mobile
- Update your browser to latest version
- Avoid built-in app browsers (Facebook, Instagram browsers)

### 6. **Apps Script Timeout on Slow Networks**

**Problem**: Mobile networks are slower, causing timeouts

**Solution**: I've increased the timeout to 60 seconds in the latest code. Update your website with the latest `index.html`.

### 7. **HTTPS/Security Issues**

**Problem**: Mixed content or security warnings on mobile

**Solutions**:
- Ensure your website uses HTTPS (already done: ishraqc2.ssfkeralacampus.org)
- Check for any security warnings
- Don't ignore certificate warnings

### 8. **Low Power Mode / Data Saver**

**Problem**: Mobile battery saver or data saver blocking requests

**Solutions**:
- Disable Low Power Mode (iPhone)
- Disable Battery Saver (Android)
- Disable Data Saver in Chrome

## Testing Steps

### Step 1: Network Test
1. Open any other website on mobile
2. If other sites work, it's not a general network issue

### Step 2: Browser Test
1. Try opening the site in a different mobile browser
2. If it works in one browser but not another, it's a browser-specific issue

### Step 3: Incognito/Private Mode
1. Open in private/incognito mode
2. If it works here, the issue is with cache or extensions

### Step 4: Direct URL Test
Test if Apps Script is accessible on mobile:
1. Open this URL on mobile (replace with your script URL):
```
https://script.google.com/macros/s/YOUR_SCRIPT_ID/exec
```
2. You should see: `{"success":true,"message":"Service is running","userName":null}`
3. If you don't see this, the Apps Script isn't accessible on mobile network

### Step 5: Developer Console (Advanced)
**For Android Chrome**:
1. Connect phone to laptop via USB
2. On laptop, open Chrome: `chrome://inspect`
3. Select your mobile device
4. View console errors

## Code Updates Made for Mobile

I've updated the code with these mobile-friendly improvements:

1. **Increased timeout**: 30s → 60s for slower mobile networks
2. **Better error messages**: Shows specific error types
3. **Async/defer script loading**: Better mobile browser support
4. **Script appended to `<head>`**: More reliable than `<body>` on mobile
5. **Additional error handling**: Catches more mobile-specific issues

## Most Common Solution

**90% of mobile issues are solved by**:
1. Clearing browser cache
2. Using WiFi instead of mobile data
3. Using Chrome mobile browser

## Still Not Working?

### Try This Emergency Fix:

**Option 1: Use a Different Mobile Browser**
- Chrome (recommended)
- Firefox
- Safari (iOS)
- Samsung Internet (Samsung phones)

**Option 2: Disable All Browser Features**
- Turn off data saver
- Turn off ad blocker
- Turn off reader mode
- Turn off translate

**Option 3: Check Phone Settings**
- Allow background data for browser
- Allow unrestricted data usage for browser
- Check if parental controls or work profiles are blocking

## Technical Details

### Why Mobile is Different:

1. **Network Speed**: Mobile networks are often slower
2. **Battery Optimization**: Phones may throttle background requests
3. **Data Saver**: May compress or block certain requests
4. **Different Browser Engines**: Mobile browsers work differently
5. **Touch Events**: Some JavaScript may behave differently

### What the Code Does:

```javascript
// JSONP request (no CORS issues)
const url = SCRIPT_URL + '?mobile=' + phone + '&callback=attendanceCallback';

// Script tag injection (works everywhere)
<script src="https://script.google.com/..."></script>

// Longer timeout for mobile (60 seconds)
setTimeout(() => reject(new Error('timeout')), 60000);
```

## Quick Checklist

Before testing on mobile:
- [ ] Cleared browser cache
- [ ] Using WiFi or good mobile data
- [ ] JavaScript enabled
- [ ] Cookies enabled
- [ ] No ad blockers
- [ ] Using Chrome or Firefox
- [ ] Updated to latest website code
- [ ] Apps Script is redeployed
- [ ] Not in Low Power Mode

## Support Contact

If none of these solutions work:
1. Note the exact error message
2. Note the phone model and browser
3. Note if you're on WiFi or mobile data
4. Take a screenshot of any error
5. Check the Apps Script execution logs at script.google.com

---

**Most mobile issues are network or cache related. Start with clearing cache and using WiFi!**
