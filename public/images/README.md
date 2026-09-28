# Chhavi's Birthday Website - Image Directory Structure

Place your images in the following directories:

## Profile Photo
```
/public/images/chhavi/profile.jpg
```
Reserved for a profile/hero image; it is not used by the current app.

## Memory Photos (Chapter 1, 2, 3, 4)
```
/public/images/memories/memory-01.jpeg
/public/images/memories/memory-02.jpg
/public/images/memories/memory-03.jpg
/public/images/memories/memory-04.jpg
/public/images/memories/memory-05.jpg
/public/images/memories/memory-06.jpg
/public/images/memories/memory-07.jpg
/public/images/memories/memory-08.jpeg
```
These are the main memory photographs referenced in `birthdayContent.js`.
- Recommended aspect ratio: 3:4 (portrait)
- Recommended size: 800x1067px or 1200x1600px
- Format: JPG or WebP

## 27 Moments (Optional - Chapter 4)
```
/public/images/memories/moment-01.jpg
/public/images/memories/moment-02.jpg
...
/public/images/memories/moment-27.jpg
```
One photo for each year of her life (1-27). These are optional data placeholders and are not displayed by the current chapter flow.
- Recommended aspect ratio: 3:4 (portrait)
- Recommended size: 600x800px

## Place Photos (Chapter 4)
```
/public/images/places/place-01.jpg
/public/images/places/place-02.jpg
/public/images/places/place-03.jpeg
```
Photos of meaningful places.
- Recommended aspect ratio: 4:3 (landscape)
- Recommended size: 1000x750px

## Chapter Background/Atmosphere Images (Optional)
```
/public/images/chapters/magic.jpg
/public/images/chapters/jjk.jpg
/public/images/chapters/survival.jpg
/public/images/chapters/book.jpg
```
Atmospheric background images for each chapter if desired.

---

## Image Optimization Tips

1. **Compress images** - Use tools like:
   - TinyPNG / TinyJPG
   - Squoosh.app (Google)
   - ImageOptim (Mac)

2. **Target file sizes:**
   - Memory photos: 100-200 KB each
   - Moment photos: 50-100 KB each
   - Place photos: 150-300 KB each

3. **Naming convention:** Use lowercase with hyphens (e.g., `memory-01.jpg`, not `Memory 01.JPG`)

4. **WebP format** - Consider converting to WebP for smaller files:
   ```bash
   # Using cwebp (Google's WebP encoder)
   cwebp -q 80 memory-01.jpg -o memory-01.webp
   ```
   Then update the paths in `birthdayContent.js` to use `.webp` extension.

---

## Editing Content

All personal content is in:
```
/src/data/birthdayContent.js
```

Edit this file to customize:
- Name, age, birthday
- All text content for each chapter
- Memory captions, locations, dates
- Place names, dates, captions
- Survival kit messages
- Things you admire
- Final birthday message
- 27 moments data

No code changes needed - just edit the JavaScript object and add your photos!