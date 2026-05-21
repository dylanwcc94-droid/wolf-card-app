# Performance Optimization Guide

The business card app is optimized for fast loading, but here are some tips to ensure the best performance.

## Why Might Cards Take Time to Load?

1. **First Load**: Takes longer because the app is initializing
2. **Large Images**: Background images and logos are transferred over the network
3. **Network Speed**: Mobile WiFi is slower than desktop WiFi
4. **Desktop App**: Must be running and responsive for cards to load

## Optimization Tips

### For Desktop App:
- ✅ Keep the desktop app running while sharing cards
- ✅ Use smaller image files (under 2MB recommended)
- ✅ Close other apps to free up resources
- ✅ Ensure stable WiFi connection
- ✅ Restart the app if it seems slow: `launch.bat`

### For Images:
- 📷 **Logo**: Recommended max 500KB (keeps loading fast)
- 🖼️ **Background**: Recommended max 1MB (balance between quality and speed)
- ✅ **Tip**: Use PNG or JPG formats
- ✅ **Tip**: Compress images using free online tools:
  - https://tinypng.com/ (PNG/JPG)
  - https://imagecompressor.com/

### For Mobile:
- 📱 Be on the same WiFi network as the desktop computer
- 📱 Use 5GHz WiFi if available (faster than 2.4GHz)
- 📱 Close other apps on phone
- 📱 Give the page 3-5 seconds to load the first time

### Network Connection:
- ✅ Keep WiFi strong and stable
- ✅ Stay within range of your router
- ✅ Avoid interference from other devices

## Expected Load Times

| Scenario | Time | Notes |
|----------|------|-------|
| First load (fresh browser) | 3-5 sec | App loading + images |
| Subsequent loads | 1-2 sec | Cached by browser |
| With small images (<500KB) | 2-3 sec | Optimal performance |
| With large images (>2MB) | 5-10 sec | Consider compressing |
| Same device (0ms latency) | <1 sec | Fastest possible |
| Across WiFi (normal) | 2-4 sec | Typical real-world |

## Troubleshooting Slow Loads

### If card takes >10 seconds to load:

1. **Check desktop app is running:**
   ```
   Run: launch.bat
   Check: VIEW_LOGS.bat
   ```

2. **Check image sizes:**
   - In desktop app, edit the card
   - Look at image file sizes
   - If >2MB, compress images

3. **Check network:**
   - Mobile and desktop on same WiFi?
   - Run speed test: https://speedtest.net/
   - Try with a phone closer to router

4. **Check WiFi quality:**
   - Restart your WiFi router
   - Move away from interference (microwaves, cordless phones)
   - Use 5GHz WiFi if available

5. **Check logs:**
   - Run: `VIEW_LOGS.bat`
   - Look for `[HTML]` messages showing load times
   - Look for `[API]` messages from desktop app

### If you get "Connection Interrupted":

1. **WiFi disconnected:**
   - Reconnect to WiFi network
   - Try again

2. **Desktop app stopped:**
   - Make sure `launch.bat` is still running
   - Restart it if needed

3. **Network timeout (>30 sec):**
   - Check if desktop app is responding
   - Run: `curl http://localhost:3001/api/health`
   - Restart the app if needed

## Advanced: Rebuilding Everything

If performance seems degraded:

```batch
REBUILD_DATABASE.bat
launch.bat
```

This clears old data and resets everything fresh.

## Performance Monitoring

Check logs to see actual load times:

```batch
VIEW_LOGS.bat
```

Look for these log entries:

- `[SAVE] ✓ Card saved in XXXms` - How long save takes
- `[UPLOAD] ✓ Complete in XXXms` - Image upload time
- `[HTML] ✓ Found card in desktop app (XXXms)` - Card retrieval time
- `[API] Card found: XXXms` - API response time

## Summary

**Fastest Setup:**
- ✅ Small images (500KB logo, 1MB background)
- ✅ Desktop and mobile on same 5GHz WiFi
- ✅ Both devices close to router
- ✅ Nothing else using the network
- ✅ Desktop app running

**Expected Result:** 1-3 seconds to load a card

---

## Still Having Issues?

1. Check `NETWORK_ACCESS.md` for network setup troubleshooting
2. Check `SETUP.md` for installation issues  
3. Look at `VIEW_LOGS.bat` output for specific errors
4. Run `REBUILD_DATABASE.bat` to reset everything
