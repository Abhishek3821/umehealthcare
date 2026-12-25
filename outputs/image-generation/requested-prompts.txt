# Images for the UmeHealthTech website

Generate every image below and save it under `public/images/` in this project, with exactly the file name given. Do not edit any code.

## Rules for all images

- Format: `.webp`, quality about 85, at the size given.
- No text, letters, numbers, logos, watermarks, arrows or labels inside any image.
- No Red Cross emblem.
- Brand colours as accents only: deep indigo `#240483`, teal `#02d6c2`, pale blue-white `#e9eefb`.
- Keep the important subject inside the middle 80%, because the site crops the edges.
- People are fictional Indian adults. Nobody may resemble a real or famous person.

## A. Photographs

Add this to every prompt in section A:

> Photorealistic editorial healthcare photograph, natural daylight, 50mm lens, shallow depth of field, real skin texture, correct hands, calm and reassuring expressions, modern clean Indian hospital, soft indigo and teal accents, not staged, not glossy stock.

| File | Size | Prompt |
|---|---|---|
| `home-hero.webp` | 1600×1600 | A woman doctor in a white coat with a stethoscope sits talking with a male patient in a bright consultation room, both faces clearly visible, waist-up, subjects in the lower two thirds. |
| `about.webp` | 1600×1600 | A thoughtful woman patient in her thirties holding a folder, listening to a doctor seen partly from behind. |
| `hospitals.webp` | 2400×1000 | Wide view of a modern multi-storey hospital entrance with glass facade, trees and a few people walking, clear morning sky, no signboard text. |
| `step-enquiry.webp` | 1200×1200 | A young man at home filling in a form on his smartphone, screen not readable. |
| `step-call.webp` | 1200×1200 | A friendly woman care coordinator with a headset speaking on a call at a tidy desk. |
| `step-exam.webp` | 1200×1200 | A doctor examining a seated, fully clothed patient's forearm in a consultation room. |
| `step-decide.webp` | 1200×1200 | A patient and a family member sitting together at home, calmly discussing papers. |
| `contact.webp` | 1600×1200 | A smiling receptionist at a hospital front desk answering a phone. |
| `guides/liposuction-or-tummy-tuck.webp` | 1600×1000 | A doctor explaining to a clothed patient, using an anatomical model of the abdominal layers. |
| `guides/questions-to-ask-your-surgeon.webp` | 1600×1000 | A patient writing questions in a notebook across the desk from a surgeon. |
| `guides/preparing-for-surgery.webp` | 1600×1000 | A packed overnight bag, medical file, water bottle and slippers on a neat bed. |
| `guides/is-it-piles.webp` | 1600×1000 | A male patient in private conversation with a doctor, serious and reassuring mood. |
| `guides/is-this-lump-a-lipoma.webp` | 1600×1000 | Close view of a doctor's gloved fingers gently checking a patient's upper back near the shoulder. |

## B. Surgery before and after (medical 3D renders, not photographs)

These explain what each operation changes. They must look like anatomical illustrations, never like a real patient's result.

Add this to every prompt in section B:

> Realistic 3D medical illustration, smooth matte anatomical model, soft studio lighting, plain pale blue-white #e9eefb background, textbook accuracy, clearly an illustration and not a photograph, adult anatomy, no nudity.

All files are 1200×1200 in `public/images/surgery/`.

**Important:** make each `-before` image first. Make its `-after` image by **editing the before image**, changing only what is described. Camera, framing, pose, lighting and colours must stay identical, because the site slides one over the other.

| Name | `<name>-before.webp` | `<name>-after.webp` (edit of before) |
|---|---|---|
| `breast-augmentation` | Side view of an adult woman's torso, neck to waist, no face, wearing an opaque indigo sports bra, small bust. | Moderately fuller bust, with a faint translucent implant outline showing its position. |
| `breast-reduction` | Side view of an adult woman's torso, neck to waist, no face, wearing an opaque indigo sports bra, large heavy bust sitting low. | Smaller bust sitting higher, same sports bra. |
| `rhinoplasty` | Left side profile of an adult head, eyes closed, nose with a visible hump on the bridge, nasal bone and cartilage faintly visible through the skin. | Straight, natural bridge; bone and cartilage reshaped to match. |
| `liposuction` | Front view of an adult abdomen and waist in plain white briefs and a teal top, fuller flanks and lower belly, fat layer softly highlighted. | Slimmer, natural waist contour, highlight gone. |
| `lipoma-removal` | Cross-section block of skin showing epidermis, dermis, fat and muscle, with a round encapsulated yellow lipoma raising the skin. | Lipoma gone, skin flat, a short neat line of stitches. |
| `piles-surgery` | Textbook coronal cross-section of the anal canal with sphincter muscles and two swollen purple haemorrhoidal cushions. | Cushions returned to normal small size. |
| `fistula-surgery` | Textbook coronal cross-section of the anal canal with sphincter muscles and an inflamed tunnel running from the canal to the skin, holding a thin teal drainage thread. | Tunnel healed and closed, thread gone. |

## When finished

List the files you created and any that came out anatomically wrong or with a changed framing between before and after.
