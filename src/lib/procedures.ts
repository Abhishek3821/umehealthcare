export type CategoryId = "breast" | "face" | "body" | "piles" | "skin";

const allCategories: { id: CategoryId; name: string; intro: string }[] = [
  { id: "breast", name: "Breast", intro: "Size, shape and comfort, planned around your frame." },
  { id: "face", name: "Nose", intro: "Small changes show on a face, so planning is done in millimetres." },
  { id: "body", name: "Fat and lumps", intro: "Contour surgery for stubborn fat, and removal of fatty lumps under the skin." },
  { id: "piles", name: "Piles and fistula", intro: "Common, treatable problems. An early examination usually means more options." },
  { id: "skin", name: "Skin and hair", intro: "Clinic treatments, most without a hospital stay." },
];

export type Procedure = {
  slug: string;
  name: string;
  category: CategoryId;
  summary: string;
  suits: string;
  method: string;
  recovery: string;
  limits: string;
  risks: string;
  /** Short answers for the recovery table. Only for published surgeries. */
  /** `days` marks the leave planner: shortest and longest time off, only where the text above states one. */
  glance?: { anaesthesia: string; backToWork: string; healing: string; days?: [number, number] };
};

/**
 * Surgeries shown on the site, in this order. More are already written in
 * `library` below: add a slug here to publish its page.
 */
const published = [
  "breast-augmentation",
  "breast-reduction",
  "rhinoplasty",
  "liposuction",
  "lipoma-removal",
  "piles-surgery",
  "fistula-surgery",
];

const library: Procedure[] = [
  {
    slug: "rhinoplasty", name: "Rhinoplasty", category: "face",
    summary: "Reshapes the nose, and can improve breathing when the septum is involved.",
    suits: "Adults whose facial growth is complete and who have a specific concern, such as a hump, a wide tip or a blocked airway.",
    method: "Usually done under general anaesthesia. Bone and cartilage are reshaped through cuts inside the nose, sometimes with one small cut on the strip of skin between the nostrils.",
    recovery: "A splint usually stays on for about a week. Most visible bruising settles in two to three weeks, while fine swelling at the tip can take a year or longer.",
    limits: "Skin thickness decides how much definition will show. A nose can be brought into better balance, but it cannot be copied from a photograph.",
    risks: "Bleeding, infection, breathing difficulty, asymmetry, and the possibility of a second operation.",
    glance: { anaesthesia: "General, in most cases", backToWork: "Splint stays on about a week", healing: "Tip swelling can take a year or more", days: [7, 7] },
  },
  {
    slug: "eyelid-surgery", name: "Eyelid surgery", category: "face",
    summary: "Removes or repositions extra skin and fat in the upper or lower eyelids.",
    suits: "People with heavy upper lids or persistent under-eye bags. Dry eye and other eye conditions need to be checked first.",
    method: "Often done under local anaesthesia with sedation. Cuts sit in the natural crease of the upper lid, or just below the lashes or inside the lower lid.",
    recovery: "Stitches usually come out in about a week. Many people feel comfortable being seen after ten to fourteen days.",
    limits: "It does not remove dark circles caused by pigment, or lift a low eyebrow.",
    risks: "Dry or irritated eyes, asymmetry, visible scarring, difficulty closing the eye, and, rarely, loss of vision.",
  },
  {
    slug: "facelift", name: "Facelift", category: "face",
    summary: "Lifts loose skin and deeper tissue along the cheeks, jawline and neck.",
    suits: "People with sagging along the jaw or neck who are in good general health and do not smoke, or can stop well before surgery.",
    method: "Cuts run around the ear and into the hairline. The deeper layer is tightened before extra skin is removed.",
    recovery: "Expect two to three weeks before most social plans. Tightness and numbness can take some months to fade.",
    limits: "It does not change skin texture or stop ageing.",
    risks: "Bleeding under the skin, infection, poor healing, hair loss near the scar, and nerve injury.",
  },
  {
    slug: "chin-and-neck-contouring", name: "Chin and neck contouring", category: "face",
    summary: "Defines the area under the chin with liposuction, or balances a small chin with an implant or filler.",
    suits: "People with fullness under the chin and reasonably firm skin, or a chin that sits back from the rest of the profile.",
    method: "Fat is removed through very small cuts. Chin projection is planned separately from your profile measurements.",
    recovery: "A support garment is worn for a short period. Swelling usually improves over a few weeks.",
    limits: "Loose neck skin may need a lift instead. Liposuction alone can make looseness more obvious.",
    risks: "Bruising, uneven contour, numbness, infection, and temporary weakness of the lower lip.",
  },
  {
    slug: "breast-augmentation", name: "Breast augmentation", category: "breast",
    summary: "Adds volume using an implant, your own fat, or in some cases both.",
    suits: "Adults in good health with a stable weight who understand that implants need long-term follow-up.",
    method: "Usually done under general anaesthesia. Implant size is chosen from chest width and tissue cover as well as preference.",
    recovery: "Desk work is often possible in about a week. Heavy lifting and chest exercise wait for around six weeks.",
    limits: "An implant adds volume. It does not correct significant sagging on its own.",
    risks: "Infection, hardening around the implant, rupture, changes in sensation, and further surgery. A rare lymphoma has been linked mainly to textured implants.",
    glance: { anaesthesia: "General, in most cases", backToWork: "Desk work in about a week", healing: "No heavy lifting for about 6 weeks", days: [7, 7] },
  },
  {
    slug: "breast-reduction", name: "Breast reduction", category: "breast",
    summary: "Makes heavy breasts smaller and lighter, and lifts them in the same operation.",
    suits: "People with neck, back or shoulder strain, skin irritation, or difficulty exercising because of breast weight.",
    method: "Breast tissue, fat and skin are removed under general anaesthesia, and the nipple is moved to a higher position.",
    recovery: "Most people take one to two weeks away from work and wear a support bra for several weeks.",
    limits: "Scars are permanent, though they usually fade. Breast size can still change with weight or pregnancy.",
    risks: "Delayed healing, loss of nipple sensation, difficulty breastfeeding, asymmetry, and bleeding.",
    glance: { anaesthesia: "General", backToWork: "1 to 2 weeks", healing: "Support bra for several weeks", days: [7, 14] },
  },
  {
    slug: "breast-lift", name: "Breast lift", category: "breast",
    summary: "Raises and reshapes the breast by removing extra skin, without adding volume.",
    suits: "People happy with their size but not with sagging after pregnancy, breastfeeding or weight loss.",
    method: "The nipple is repositioned and the breast tissue reshaped. The scar pattern depends on how much lift is needed.",
    recovery: "Light activity returns within days, and exercise after around six weeks.",
    limits: "Gravity and weight change continue to act, so the result will alter over time.",
    risks: "Visible scars, changes in sensation, asymmetry, and delayed healing.",
  },
  {
    slug: "gynecomastia", name: "Gynecomastia surgery", category: "breast",
    summary: "Flattens an enlarged male chest by removing gland tissue and fat.",
    suits: "Men with persistent enlargement at a stable weight, once hormonal causes and medicines have been considered.",
    method: "Liposuction is usually combined with gland removal through a small cut at the edge of the areola.",
    recovery: "Many people return to desk work in a few days. A compression vest is worn for several weeks.",
    limits: "Large amounts of loose skin may need a separate procedure and a longer scar.",
    risks: "Bleeding, a dip or fullness under the nipple, numbness, and recurrence.",
  },
  {
    slug: "liposuction", name: "Liposuction", category: "body",
    summary: "Removes stubborn fat pockets to change the shape of a specific area.",
    suits: "People near a stable weight with firm skin and fat in defined areas such as the abdomen, flanks, arms or thighs.",
    method: "Fluid is injected to limit bleeding, then fat is removed through small cuts using a thin tube.",
    recovery: "Soreness and swelling are normal. A compression garment is worn for weeks, and shape settles over about three to six months.",
    limits: "It is not a weight-loss treatment and does not tighten very loose skin.",
    risks: "Uneven contour, fluid collection, numbness, blood clots, and, rarely, serious complications such as fat embolism.",
    glance: { anaesthesia: "Ask your surgeon", backToWork: "Ask your surgeon", healing: "Shape settles in 3 to 6 months" },
  },
  {
    slug: "tummy-tuck", name: "Tummy tuck", category: "body",
    summary: "Removes loose abdominal skin and repairs separated muscles where needed.",
    suits: "People with loose skin after pregnancy or weight loss who do not plan another pregnancy soon.",
    method: "A low cut runs from hip to hip under general anaesthesia. Muscles are tightened and extra skin removed.",
    recovery: "Plan two to three weeks away from work, and around six weeks before lifting or core exercise.",
    limits: "It leaves a long, permanent scar, placed low so that underwear usually covers it.",
    risks: "Fluid collection, delayed healing, numbness, infection, and blood clots.",
  },
  {
    slug: "post-weight-loss-contouring", name: "Contouring after weight loss", category: "body",
    summary: "Removes hanging skin from the abdomen, arms, thighs or chest after major weight loss.",
    suits: "People whose weight has been stable for several months and whose nutrition is good.",
    method: "Areas are prioritised with you and often treated in stages, to keep each operation safe.",
    recovery: "Varies with the areas treated. Expect several weeks for each stage.",
    limits: "Contour improves in exchange for scars, which are long.",
    risks: "Delayed healing, fluid collection, infection, blood clots, and scar widening.",
  },
  {
    slug: "scar-revision", name: "Scar revision", category: "body",
    summary: "Makes a wide, raised or tight scar less noticeable or more comfortable.",
    suits: "People with a mature scar, usually around a year old, that restricts movement or causes concern.",
    method: "Options include surgical removal and re-closure, steroid injections, laser, or a combination.",
    recovery: "Depends on the method. The new scar takes about a year to mature.",
    limits: "A scar can be improved but never erased.",
    risks: "Recurrence, particularly with keloids, as well as infection and pigment change.",
  },
  {
    slug: "hair-transplant", name: "Hair transplant", category: "skin",
    summary: "Moves your own follicles from the back of the scalp to thinning areas.",
    suits: "People with a stable pattern of hair loss and enough donor hair.",
    method: "Follicles are taken one by one or from a strip under local anaesthesia, then placed at a natural angle.",
    recovery: "Small scabs clear in about ten days. Transplanted hair commonly sheds first, then grows over nine to twelve months.",
    limits: "It does not stop ongoing hair loss, so medicine may still be advised.",
    risks: "Infection, visible donor scarring, uneven growth, and shedding of nearby hair.",
  },
  {
    slug: "laser-hair-reduction", name: "Laser hair reduction", category: "skin",
    summary: "Reduces unwanted hair over a planned course of sessions.",
    suits: "People with dark hair. Settings must be matched to skin tone, which matters especially for Indian skin.",
    method: "Light energy targets pigment in the follicle. Sessions are spaced several weeks apart.",
    recovery: "Mild redness usually settles within a day or two. Avoid sun exposure around sessions.",
    limits: "It reduces hair rather than removing it for good, and maintenance is common. It works poorly on white or grey hair.",
    risks: "Burns, blistering, and temporary or lasting pigment change.",
  },
  {
    slug: "acne-scar-treatment", name: "Acne scar treatment", category: "skin",
    summary: "Softens pitted scars using microneedling, peels, laser or small surgical releases.",
    suits: "People whose active acne is under control.",
    method: "Different scar types respond to different treatments, so plans usually combine more than one.",
    recovery: "Redness lasts from a day to a week, depending on the treatment.",
    limits: "Expect improvement over several sessions, not completely smooth skin.",
    risks: "Darkening of the skin, infection, and a flare of acne.",
  },
  {
    slug: "botulinum-toxin-and-fillers", name: "Anti-wrinkle injections and fillers", category: "skin",
    summary: "Relaxes expression lines or restores lost volume without surgery.",
    suits: "Adults with early lines or volume loss. These treatments are not given during pregnancy.",
    method: "Botulinum toxin relaxes selected muscles. Hyaluronic acid filler adds volume beneath the skin.",
    recovery: "Most people return to their day straight away. Small bruises can last about a week.",
    limits: "Effects are temporary: roughly three to four months for toxin, and longer for many fillers.",
    risks: "Bruising, asymmetry, and a drooping lid. Filler can rarely block a blood vessel, which needs emergency treatment.",
  },
  {
    slug: "lipoma-removal", name: "Lipoma removal", category: "body",
    summary: "Removes a soft, fatty lump that sits just under the skin.",
    suits: "People whose lump is growing, painful, in an awkward place or a cosmetic concern. Many lipomas are harmless and can be left alone.",
    method: "Most are removed through a small cut under local anaesthesia. Large or deep lumps may need a scan first and general anaesthesia. The tissue is usually sent for testing.",
    recovery: "Many people go home the same day and return to desk work within a day or two. Stitches, if used, usually come out in one to two weeks.",
    limits: "It leaves a small scar, and it does not prevent new lipomas from forming elsewhere.",
    risks: "Bleeding, infection, fluid collection, numbness near the scar, and the lump returning.",
    glance: { anaesthesia: "Local, general if large or deep", backToWork: "Desk work in 1 to 2 days", healing: "Stitches out in 1 to 2 weeks", days: [1, 2] },
  },
  {
    slug: "piles-surgery", name: "Piles surgery", category: "piles",
    summary: "Treats swollen blood vessels in and around the anus that bleed, hurt or bulge out.",
    suits: "People whose piles have not settled with fibre, fluids, medicine or clinic procedures such as banding, or whose piles stay outside. Bleeding needs an examination first, because it can have other causes.",
    method: "Options include surgical removal, stapling, and laser or artery-tying techniques. The choice depends on the grade of the piles. It is done under regional or general anaesthesia.",
    recovery: "Many people go home the same day or the next. Pain is usually worst in the first week, and recovery ranges from several days to a few weeks depending on the method.",
    limits: "Piles can return, especially with constipation and straining. Less painful methods can have a higher chance of recurrence.",
    risks: "Pain, bleeding, infection, difficulty passing urine for a short time, narrowing of the anus, and, rarely, loss of bowel control.",
    glance: { anaesthesia: "Regional or general", backToWork: "Several days to a few weeks", healing: "Worst pain is usually in week one", days: [3, 21] },
  },
  {
    slug: "fistula-surgery", name: "Fistula surgery", category: "piles",
    summary: "Treats an abnormal tunnel between the anal canal and the nearby skin.",
    suits: "People with repeated discharge, swelling or an abscess near the anus. A fistula in adults rarely heals without treatment.",
    method: "A simple tunnel may be laid open so that it heals from the base. If it crosses more of the sphincter muscle, a drainage thread, a tissue flap, or a tying or laser technique may be used. An MRI scan is often done to map it.",
    recovery: "Many people return to light work in one to two weeks. The wound can take several weeks to heal and needs regular cleaning and dressing.",
    limits: "Complex fistulas may need more than one operation, and some come back.",
    risks: "Recurrence, infection, bleeding, slow healing, and some loss of control over wind or stool.",
    glance: { anaesthesia: "Ask your surgeon", backToWork: "1 to 2 weeks for light work", healing: "Wound can take several weeks", days: [7, 14] },
  },
];

export const procedures = published.map((slug) => {
  const found = library.find((p) => p.slug === slug);
  if (!found) throw new Error(`No procedure written for "${slug}"`);
  return found;
});

export const categories = allCategories.filter((c) => procedures.some((p) => p.category === c.id));

export const getProcedure = (slug: string) => procedures.find((p) => p.slug === slug);

/** Patients know what bothers them before they know a procedure's name. */
export const concerns: Record<string, string> = {
  "piles-surgery": "Bleeding or a lump when passing stool",
  "fistula-surgery": "Discharge or repeated swelling near the anus",
  "lipoma-removal": "A soft lump under the skin",
  "breast-reduction": "Heavy breasts, with neck or back strain",
  "breast-augmentation": "Wanting more breast volume",
  rhinoplasty: "Nose shape, or a blocked airway",
  liposuction: "Fat that stays despite a steady weight",
};
