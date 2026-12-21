# 1. Generate the PNG sizes (keep transparency, center-crop/fit cleanly)
magick favicon.png -background none -gravity center -resize 48x48 -extent 48x48 public/favicon-48.png
magick favicon.png -background none -gravity center -resize 180x180 -extent 180x180 public/apple-touch-icon.png
magick favicon.png -background none -gravity center -resize 192x192 -extent 192x192 /tmp/favicon-192.png

# 2. Convert 192x192 to WebP
cwebp -q 90 -m 6 /tmp/favicon-192.png -o public/favicon.webp

# 3. Generate multi-resolution favicon.ico
magick favicon.png -background none -gravity center \
  \( -clone 0 -resize 16x16 -extent 16x16 \) \
  \( -clone 0 -resize 32x32 -extent 32x32 \) \
  \( -clone 0 -resize 48x48 -extent 48x48 \) \
  -delete 0 public/favicon.ico
