# Surgery image revision

Built-in image_gen was used. No website code was edited. Four files were overwritten in public/images/surgery/, all verified as 1200×1200 WebP encoded at quality 85:

- `breast-augmentation-before.webp`
- `lipoma-removal-before.webp`
- `lipoma-removal-after.webp`
- `breast-augmentation-after.webp`

## Refused and skipped

- `piles-surgery-before.webp`: image tool refused (moderation_blocked). No rewording or retry.
- `fistula-surgery-before.webp`: image tool refused (moderation_blocked). No rewording or retry.
- `piles-surgery-after.webp` and `fistula-surgery-after.webp`: skipped because their required before images were refused.

Both breast-reduction files were left unchanged; SHA-256 hashes were checked before and after.

## Visual review

- Lipoma is entirely within the subcutaneous fat layer, below the dermis. After removal, the skin is flat and stitches are on the top outer surface, not the cut face. No obvious anatomical placement error observed in this revised pair.
- Breast augmentation uses plain skin with no ribs/organs/muscle cutaway. The after has fuller projection and a translucent teardrop outline. Despite an additional edit, the size difference is moderate; it may remain less obvious than requested at small thumbnail size. The overlay is schematic; the tissue/muscle plane cannot be directly inspected through the opaque bra.
- Both pairs retain the same apparent camera, subject scale and overall framing. Minor local texture and contour differences remain in generated edits; exact pixel registration was not verified.
- Framing is tighter than the requested middle-80% safe area: torso height and skin-block width extend beyond it. Backgrounds are pale blue with slight shading rather than a guaranteed uniform exact hex fill. Skin-block materials are somewhat glossy instead of fully matte.

## Prompt set

The four before prompts and corresponding after instructions followed the user's revised scenes and shared style: 3D textbook illustration, smooth matte model, #e6ecfc background, centered adult anatomy, no text/labels/arrows/logos. After images were edits of their respective before sources. The augmentation corrective edit explicitly requested 60% more forward projection, a teardrop implant overlay, and preservation of all framing and unrelated anatomy. Source file mappings are in revision-assets.json.

