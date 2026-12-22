import type { SpotName } from "@/components/art/Spot";

export type Post = {
  art: SpotName;
  slug: string;
  title: string;
  excerpt: string;
  related: string;
  sections: { heading: string; body: string }[];
};

export const posts: Post[] = [
  {
    slug: "liposuction-or-tummy-tuck",
    art: "layers",
    title: "Liposuction or tummy tuck: which problem do you have?",
    excerpt: "Fat, loose skin and separated muscle can look alike in a mirror. Each one needs a different answer.",
    related: "liposuction",
    sections: [
      { heading: "If the problem is fat", body: "Fat under the skin can be pinched, and it feels soft. When the skin over it is firm, liposuction may be enough. Fat behind the muscle, around the organs, cannot be removed surgically and responds to diet and exercise instead." },
      { heading: "If the problem is skin", body: "Skin that hangs or folds when you sit has usually lost its elasticity. Removing fat from under it can make it looser. This is where a tummy tuck, which removes the skin itself, is considered." },
      { heading: "If the problem is muscle", body: "Pregnancy can stretch the tissue between the abdominal muscles. The abdomen may bulge even at a healthy weight. Physiotherapy helps some people, and others need a surgical repair." },
      { heading: "How a surgeon tells them apart", body: "It takes a physical examination, standing and lying down. Photographs help with planning but cannot replace it." },
    ],
  },
  {
    slug: "questions-to-ask-your-surgeon",
    art: "question",
    title: "Eight questions to ask before you agree to surgery",
    excerpt: "A good consultation leaves you with clear answers. Take this list with you.",
    related: "rhinoplasty",
    sections: [
      { heading: "About the surgeon", body: "What is your specialist qualification, and what is your medical council registration number? How often do you perform this operation?" },
      { heading: "About the operation", body: "What are my other options, including doing nothing? Where will the scars be? Who gives the anaesthetic, and where will the surgery take place?" },
      { heading: "About afterwards", body: "What complications have you seen, and how do you handle them? Who do I call at night if something is wrong? What would a further operation cost?" },
      { heading: "Before you decide", body: "You should not have to decide on the day. Go home, think it over, and return with more questions if you have them." },
    ],
  },
  {
    slug: "preparing-for-surgery",
    art: "bag",
    title: "How to prepare in the weeks before surgery",
    excerpt: "Smoking, medicines and help at home all affect how you heal.",
    related: "breast-reduction",
    sections: [
      { heading: "Tell the team everything you take", body: "Include prescription medicines, blood thinners, supplements and herbal products. Some increase bleeding. Do not stop a prescribed medicine unless your doctor tells you to." },
      { heading: "Stop nicotine", body: "Nicotine narrows blood vessels and slows healing. Surgeons commonly ask patients to stop for at least four weeks before and after surgery, and that includes vaping." },
      { heading: "Arrange help at home", body: "You will need someone to take you home, and usually to stay the first night. Prepare meals, loose clothing and a place to rest before you go in." },
      { heading: "Know the warning signs", body: "Breathlessness, chest pain, a swollen and painful calf, fever, or sudden swelling on one side need urgent medical attention." },
    ],
  },
  {
    slug: "is-it-piles",
    art: "risk",
    title: "Is it piles? When bleeding needs a doctor",
    excerpt: "Piles are common, but they are not the only cause of bleeding. Here is what to watch for.",
    related: "piles-surgery",
    sections: [
      { heading: "What piles usually feel like", body: "Piles often cause bright red blood on the paper or in the toilet, itching, or a soft lump that comes out when you strain. Internal piles may bleed without any pain." },
      { heading: "What else it could be", body: "A tear in the skin, called a fissure, causes sharp pain while passing stool. A fistula causes repeated discharge or swelling. Bowel disease and cancer can also cause bleeding, so do not assume it is piles." },
      { heading: "When to see a doctor", body: "See a doctor for any new bleeding. Do so soon if you have dark or mixed-in blood, weight loss, a lasting change in bowel habit, or a family history of bowel cancer." },
      { heading: "When it is urgent", body: "Heavy bleeding, dizziness, severe pain, or fever with swelling near the anus need urgent care." },
      { heading: "What can help early on", body: "Fibre, enough water and less time straining settle many early cases. Surgery is considered when these and simpler clinic treatments have not worked." },
    ],
  },
  {
    slug: "is-this-lump-a-lipoma",
    art: "form",
    title: "Is this lump a lipoma? What a doctor checks",
    excerpt: "Most soft lumps are harmless. A few features mean you should have one looked at soon.",
    related: "lipoma-removal",
    sections: [
      { heading: "What a lipoma feels like", body: "A lipoma is a lump of fat under the skin. It is usually soft, moves slightly when pressed, grows slowly and does not hurt." },
      { heading: "When to have it checked soon", body: "See a doctor if the lump is growing quickly, is hard or fixed in place, hurts, is larger than about 5 cm, or has come back after removal." },
      { heading: "How it is confirmed", body: "An examination is often enough. The doctor may ask for an ultrasound or MRI scan, or a sample, if the lump is large, deep or unusual." },
      { heading: "Does it need to come out?", body: "Often it does not. People choose removal because of pain, position, growth or appearance. Creams and massage do not dissolve a lipoma." },
    ],
  },
];

export const getPost = (slug: string) => posts.find((p) => p.slug === slug);
