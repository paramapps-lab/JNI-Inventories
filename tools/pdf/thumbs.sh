#!/bin/sh
# Refreshes the PDF preview images used on the site. Run after build.py. Needs pdftoppm and Pillow.
cd "$(dirname "$0")/../.." && mkdir -p assets/images/reports && t=$(mktemp -d)
for r in Inventory-Check-In Mid-Term Check-Out; do
  pdftoppm -r 72 -l 2 -png "assets/pdf/JNI-Sample-$r-Report.pdf" "$t/$r"
done
pdftoppm -r 72 -l 1 -png assets/pdf/JNI-Price-List.pdf "$t/Price-List"
python3 - "$t" <<'PY'
import sys, glob, os
from PIL import Image
for f in glob.glob(sys.argv[1] + "/*.png"):
    Image.open(f).convert("RGB").save("assets/images/reports/" + os.path.basename(f)[:-4].lower() + ".webp", quality=80)
PY
rm -r "$t"
