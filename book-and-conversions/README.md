# Convert cover pic

magick cover-src.jpg -colorspace sRGB -resize '1600x2560>' \
  -strip -interlace Plane -sampling-factor 4:2:0 -quality 85 cover.jpg

# Convert to epub

pandoc "input.docx" -o WhatsRightWithYou.epub \
--lua-filter=format-book.lua \
--css=epub.css \
--metadata title="What's Right With You?" \
--metadata author="Thomas Isebeck" \
--metadata date="2026" \
--epub-cover-image=cover.jpg

