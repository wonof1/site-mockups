#!/bin/zsh
# usage: run-product.sh <name> <garment-front.png> <garment-back.png> <colour words> <hex> <style words>
S=/private/tmp/claude-501/-Users-kepler-Documents-code-wonofone/c95b4adb-6c2c-455b-bcb8-4452b421b4d3/scratchpad/legs/gen
name=$1; gf=$2; gb=$3; colour=$4; hex=$5; style=$6
prompt="Use your built-in image generation tool to create exactly ONE image, then save (copy) the generated PNG to $S/out/$name-product.png and reply with only that path. Do not write code to draw it.

Image spec: ecommerce ghost-mannequin (invisible mannequin) product photo diptych, landscape 2048x1536, two equally sized portrait panels: FRONT view on the LEFT, BACK view on the RIGHT, no divider, no captions or text. Both panels show the same pair of leggings from image 1 (front) and image 2 (back), same scale, centred, waistband at the top, hems at the bottom.
Leggings: $style, colour $colour (approx $hex), matching the exact fabric shade of images 1 and 2. Keep the design exactly: the FRONT is completely plain with no logo; the BACK has the small rounded WO1 logo printed centred on the back of the waistband, exactly as in image 2. No other logos or text.
Make them three-dimensional instead of flat: filled out as if worn by an invisible body, with rounded hips and seat, cylindrical legs, a visible inside of the back waistband through the open top in the front view, natural fabric tension, soft folds at the knees and ankles, subtle realistic shading. Matte performance fabric, true colour.
Plain pure white seamless background, soft natural shadow beneath. Photorealistic studio product photography, not CGI, not a flat lay. About 6% empty margin above and below each garment."
codex exec --skip-git-repo-check -s workspace-write -C $S -i $gf -i $gb -- "$prompt" > $S/logs/$name-product.log 2>&1
ls -la $S/out/$name-product.png
