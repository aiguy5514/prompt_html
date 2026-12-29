(function(global){
'use strict';

const O = (label, text = label, desc = '', cat = 'General') => ({ label, text, desc, cat });
const makeOpts = arr => arr.map(([label, text, desc, cat]) => ({ label, text: text || label, desc: desc || '', cat: cat || 'all' }));
const expandOpts = arr => arr.map(([label, text, cat, desc]) => ({ label, text: text == null ? label : text, desc: desc || '', cat: cat || 'General' }));
const expandCat = (cat, arr) => arr.map(([label, text, desc]) => ({ label, text: text == null ? label : text, desc: desc || '', cat }));
const withAuto = arr => [O('Auto · follow my other choices', ''), ...arr];
const addOptions = (target, items) => {
  const seen = new Set(target.map(x => x.label));
  items.forEach(item => {
    if (!seen.has(item.label)) {
      target.push(item);
      seen.add(item.label);
    }
  });
};
const HAIR_FAMILIES = expandOpts([
  ["✦ All Styles (355 options)","all"], ["⚡ Clippers, Fades & Buzz (26 variations)","fade"], ["🦋 Layers & Blowouts (65 variations)","layer"],
  ["💇‍♀️ Bobs & Lobs (95 variations)","bob"], ["🐎 Ponytails & Updos (45 variations)","pony"], ["🐺 Shags & Mullets (31 variations)","shag"],
  ["💧 Wet-Look & Aquatic (7 variations)","wet"], ["👑 Braids & Buns (27 variations)","braid"], ["🌀 Curls, Coils & Afro (21 variations)","curl"],
  ["✂️ Pixies & Crops (24 variations)","pixie"], ["🌊 Waves & Lengths (14 variations)","wave"]
]);
const hair = expandOpts([
  ["Shoulder-length bob + wispy bangs","a freshly cut shoulder-length bob with soft wispy bangs, a deep side part and naturally feathered ends","bob"],
  ["Chin-length French bob","a chic chin-length French bob with airy texture and subtly tucked ends","bob"],
  ["Long bob / lob","a polished long bob falling around the collarbones with relaxed movement","bob"],
  ["Feather cut + dramatic flip","a voluminous feather cut with face-framing layers and a natural dramatic hair flip","layer"],
  ["Butterfly layers + curtain fringe","a flowing butterfly cut with cheekbone-framing layers and wispy curtain bangs","layer"],
  ["Textured wolf cut","a bold shaggy wolf cut with textured layers, soft fringe and lived-in movement","shag"],
  ["Modern soft wolf shag","a modern soft wolf shag with airy crown volume and piecey ends","shag"],
  ["Layered Rockstar shag","a rock-inspired shag cut with choppy layers, textured fringe and effortless movement","shag"],
  ["Long layers + face framing","long layered hair with cascading face-framing pieces and realistic movement","layer"],
  ["Bouncy 90s blowout","a bouncy 1990s-inspired blowout with layered ends and soft lift","layer"],
  ["Sleek high ponytail","a sleek high ponytail with natural tension, a wrapped base and loose face-framing strands","pony"],
  ["Voluminous high ponytail","a voluminous high ponytail with flowing feathered ends and a few flyaways","pony"],
  ["Low sleek bun","a refined low bun with clean lines and wispy strands around the face","braid"],
  ["Messy textured bun","a casually undone textured bun with fine loose tendrils and realistic stray strands","braid"],
  ["Hollywood side waves","deep-side-part Hollywood waves with glossy but realistic definition","wave"],
  ["Tousled beach waves","effortless tousled waves with natural irregularity and soft movement","wave"],
  ["Sleek straight glass hair","sleek straight hair with a clean shine, natural strand separation and a deep side part","wave"],
  ["Side-swept blowout","a bouncy side-swept blowout with a bold hair flip and feathered movement","layer"],
  ["Pixie-bob with side fringe","a textured pixie-bob with an asymmetric side fringe and softly tapered ends","bob"],
  ["Long shag with curtain bangs","a long shag cut with airy curtain bangs and relaxed face-framing layers","shag"],
  ["Asymmetric angled bob","a sharp asymmetric bob with a clean angled silhouette and side-swept fringe","bob"],
  ["Blunt collarbone cut","a blunt collarbone-length cut with a full outline and minimal, natural movement","layer"],
  ["Wispy bangs + ponytail","a naturally voluminous ponytail paired with wispy bangs and loose temple strands","pony"],
  ["Half-up, half-down waves","a half-up hairstyle with soft flowing waves and delicately loose front pieces","wave"],
  ["Braided high ponytail","a high ponytail incorporating a clean braid detail and loose flowing ends","pony"],
  ["Sculpted French twist","a sculpted French twist with soft flyaways and understated elegance","braid"],
  ["Slicked-back editorial style","a fashion-editorial slicked-back hairstyle with realistic separated strands","wet"],
  ["Curly layered cut","a naturally curly layered cut with defined individual curls and balanced volume","curl"],
  ["Soft natural curls","soft, defined natural curls with a side part and airy face-framing pieces","curl"],
  ["Voluminous blowout + curtain bangs","a full salon blowout with curtain bangs, feathered layers and a pronounced hair flip","layer"],
  ["Short textured crop","a bold short textured crop with a soft fringe and a modern editorial silhouette","pixie"],
  ["Shoulder-length shaggy bob","a relaxed shoulder-length shaggy bob with wispy ends and a deep side part","bob"],
  ["Braided crown with loose lengths","a delicate braided crown with the rest of the hair worn loose and natural","braid"],
  ["High ponytail with curled ends","a high ponytail with softly curled ends, realistic strands and face-framing wisps","pony"],
  ["Classic layered V-cut","long hair shaped in a soft V-cut with airy layers and a natural finish","layer"],
  ["Rounded French bob","a rounded French bob with a soft curved outline","bob"],
  ["Rounded French bob with airy curtain bangs","a rounded French bob with a soft curved outline, paired with airy curtain bangs","bob"],
  ["Italian bob","an Italian bob with full ends and understated volume","bob"],
  ["Italian bob with wispy eyebrow-skimming fringe","an Italian bob with full ends and understated volume, paired with a wispy eyebrow-skimming fringe","bob"],
  ["Airy layered bob","an airy layered bob with lightweight movement","bob"],
  ["Airy layered bob with long side-swept bangs","an airy layered bob with lightweight movement, paired with long side-swept bangs","bob"],
  ["Sculpted blunt bob","a sculpted blunt bob with a crisp, even perimeter","bob"],
  ["Sculpted blunt bob with a dramatic deep side part","a sculpted blunt bob with a crisp, even perimeter, paired with a dramatic deep side part","bob"],
  ["Textured micro bob","a textured micro bob with a confident, graphic shape","bob"],
  ["Textured micro bob with a soft center part","a textured micro bob with a confident, graphic shape, paired with a soft center part","bob"],
  ["Chin-grazing wavy bob","a chin-grazing wavy bob with natural irregularity","bob"],
  ["Chin-grazing wavy bob with face-framing cheekbone pieces","a chin-grazing wavy bob with natural irregularity, paired with cheekbone-length face-framing pieces","bob"],
  ["Jawline bixie","a jawline-length bixie cut with airy layers","pixie"],
  ["Jawline bixie with tapered feathered ends","a jawline-length bixie cut with airy layers, paired with tapered feathered ends","pixie"],
  ["Collarbone butterfly lob","a collarbone-length butterfly lob with lifted face-framing layers","bob"],
  ["Collarbone butterfly lob with a natural outward flip","a collarbone-length butterfly lob with lifted face-framing layers, paired with a natural outward flip at the ends","bob"],
  ["Feathered 70s shag","a feathered 1970s-inspired shag with swept-back layers","shag"],
  ["Feathered 70s shag with a few loose flyaways","a feathered 1970s-inspired shag with swept-back layers, paired with a few loose flyaways and imperfect detail","shag"],
  ["Modern Rachel layers","a modern layered cut with a bouncy face-framing outline","layer"],
  ["Modern Rachel layers with airy root volume","a modern layered cut with a bouncy face-framing outline, paired with airy root volume and natural lift","layer"],
  ["Long U-shaped layers","long U-shaped layers with flowing, tapered ends","layer"],
  ["Long U-shaped layers with defined piecey layers","long U-shaped layers with flowing, tapered ends, paired with defined piecey layers","layer"],
  ["Long V-shaped layers","long V-shaped layers with a defined, flowing silhouette","layer"],
  ["Long V-shaped layers with softly tucked ends","long V-shaped layers with a defined, flowing silhouette, paired with softly tucked ends","layer"],
  ["Soft wolf lob","a shoulder-skimming wolf lob with textured ends","bob"],
  ["Soft wolf lob with a relaxed off-center part","a shoulder-skimming wolf lob with textured ends, paired with a relaxed off-center part","bob"],
  ["Choppy short shag","a choppy short shag with a playful, editorial outline","shag"],
  ["Choppy short shag with a lifted crown and soft movement","a choppy short shag with a playful, editorial outline, paired with a lifted crown and soft movement","shag"],
  ["Long textured wolf cut","a long textured wolf cut with a strong layered silhouette","shag"],
  ["Long textured wolf cut with airy curtain bangs","a long textured wolf cut with a strong layered silhouette, paired with airy curtain bangs","shag"],
  ["Curly shag","a curly shag with natural curl separation and balanced volume","shag"],
  ["Curly shag with wispy eyebrow-skimming fringe","a curly shag with natural curl separation and balanced volume, paired with a wispy eyebrow-skimming fringe","shag"],
  ["Coily rounded shape","a rounded shape that celebrates natural coils and their definition","curl"],
  ["Coily rounded shape with long side-swept bangs","a rounded shape that celebrates natural coils and their definition with long side-swept bangs","curl"],
  ["Defined ringlet layers","layered hair with defined natural ringlets","curl"],
  ["Defined ringlet layers with a dramatic deep side part","layered hair with defined natural ringlets, paired with a dramatic deep side part","curl"],
  ["Long polished blowout","a long polished blowout with softly curved ends","layer"],
  ["Long polished blowout with a soft center part","a long polished blowout with softly curved ends, paired with a soft center part","layer"],
  ["Feathered shoulder cut","a shoulder-length feather cut with airy, outward-swept ends","layer"],
  ["Feathered shoulder cut with face-framing cheekbone pieces","a shoulder-length feather cut with airy, outward-swept ends, paired with cheekbone-length face-framing pieces","layer"],
  ["Face-framing butterfly bob","a butterfly-inspired bob with distinct face-framing layers","bob"],
  ["Face-framing butterfly bob with tapered feathered ends","a butterfly-inspired bob with distinct face-framing layers, paired with tapered feathered ends","bob"],
  ["Swoopy side-part layers","side-parted layers with a pronounced, natural hair swoop","layer"],
  ["Swoopy side-part layers with a natural outward flip","side-parted layers with a pronounced, natural hair swoop, paired with a natural outward flip at the ends","layer"],
  ["Long side-swept fringe cut","a layered cut with long side-swept fringe","layer"],
  ["Long side-swept fringe cut with a few loose flyaways","a layered cut with long side-swept fringe, paired with a few loose flyaways and imperfect detail","layer"],
  ["Soft curtain-fringe cut","a layered cut with a soft curtain fringe opening around the face","layer"],
  ["Soft curtain-fringe cut with airy root volume","a layered cut with a soft curtain fringe opening around the face, paired with airy root volume and natural lift","layer"],
  ["Wispy fringe shag","a shag haircut with a lightweight, wispy fringe","shag"],
  ["Micro-fringe bob","a sharply styled bob with a short, delicate fringe","bob"],
  ["Asymmetric long bob","an asymmetric long bob with one side subtly longer","bob"],
  ["Sleek collarbone lob","a sleek collarbone-length lob with a refined outline","bob"], ["Blunt long cut","long hair with a bold, blunt perimeter","layer"],
  ["U-shaped blowout layers","a U-shaped layered cut with bouncy blowout volume","layer"],
  ["Braided ponytail with loose tendrils","a braided ponytail with loose tendrils around the face","pony"],
  ["Bubble ponytail","a polished bubble ponytail with neatly spaced sections","pony"],
  ["Low ponytail with wrapped base","a low ponytail with a hair-wrapped base and soft movement","pony"],
  ["High half-up ponytail","a high half-up ponytail with the rest of the hair flowing loose","pony"],
  ["Loose French braid","a loose French braid with believable strand detail","braid"],
  ["Sleek braided bun","a sleek braided bun with a clean, sculptural shape","braid"],
  ["Twisted half-up style","a twisted half-up style with flowing lengths","braid"], ["Pinned-back waves","soft waves pinned loosely away from the face","wave"],
  ["Side-swept curls","side-swept curls with a natural, voluminous silhouette","curl"],
  ["Retro brushed waves","retro brushed waves with soft, realistic definition","wave"],
  ["Flipped-out collarbone cut","a collarbone-length cut with softly flipped-out ends","layer"],
  ["Rounded blowout bob","a rounded blowout bob with controlled volume","bob"],
  ["Air-dried natural waves","air-dried waves with realistic separation and a relaxed finish","wave"],
  ["Sleek low pony with side part","a sleek low ponytail with a clean side part","pony"],
  ["Soft messy updo","a softly undone updo with a few deliberate loose strands","braid"],
  ["Chignon with face-framing wisps","a refined chignon with fine face-framing wisps","braid"],
  ["Crown braid and low bun","a crown braid finishing in a low bun","braid"], ["Short side-part crop","a short side-part crop with polished texture","pixie"],
  ["Long curtain layers","long curtain layers with a center-opening fringe","layer"],
  ["Soft rounded natural curls","soft rounded natural curls with balanced silhouette","curl"],
  ["Hush cut with face-framing layers","a trendy Korean hush cut with soft weightless face-framing layers and airy volume","layer"],
  ["Jellyfish cut with micro-bob and long lengths","an avant-garde jellyfish cut featuring a sculpted micro-bob crown layered over long flowing lengths","bob"],
  ["Mixie cut (pixie-mullet fusion)","an edgy mixie haircut blending a soft textured pixie front with a wispy feathered nape","shag"],
  ["Baroque bob with sculpted ends","a luxurious baroque bob with sculpted inward-curving ends and glossy root lift","bob"],
  ["Sleek glass bob","a high-fashion sleek glass-smooth bob with razor-sharp perimeter","bob"],
  ["90s bombshell supermodel blowout","a voluminous 1990s supermodel blowout with dramatic root lift, soft face-framing curtain bangs and bouncy curved layers","layer"],
  ["Tassel cut (blunt razor bob)","a sharp Korean tassel cut with a blunt jawline baseline and piecey, razor-textured ends","bob"],
  ["Octopus cut with voluminous crown","an octopus cut featuring rounded crown volume that tapers into weightless cascading layers","shag"],
  ["Y2K spiky high bun with tendrils","a sleek Y2K-inspired spiky high bun with straight sculpted tips and fine face-framing tendrils","braid"],
  ["Pamela Anderson undone messy updo","a classic 90s bombshell undone messy updo with voluminous piled curls and soft tendrils framing the face","curl"],
  ["Curly French bob with curtain bangs","a chic curly French bob with defined natural ringlets and an airy curly curtain fringe","bob"],
  ["Layered halo afro crown","a beautifully shaped layered halo afro celebrating natural coily volume and spherical symmetry","curl"],
  ["Sculpted loop chignon","an architectural runway chignon with smooth sculpted loops and glossy strand control","braid"],
  ["Bubble braid ponytail with velvet ties","a modern bubble ponytail with structured sections secured by velvet ties and loose temple wisps","pony"],
  ["Choppy rockstar mullet with baby bangs","a bold rock-and-roll mullet cut with jagged textured layers and micro baby bangs","shag"],
  ["Cascading mermaid waves with center part","cascading mermaid waves falling past the waist with an effortless center part","wave"],
  ["French curve blowout","a polished French curve blowout with soft, face-contouring flips and airy texture","layer"],
  ["Razor-cut asymmetric micro bob","a razor-cut micro bob with an asymmetric cheekbone line and soft feathered fringe","bob"],
  ["Long butterfly layers with micro bangs","long butterfly layers with voluminous tiers paired, paired with modern micro-fringe","layer"],
  ["Textured buzz-crop with soft baby hairs","an ultra-chic short textured crop with soft, artfully gel-styled baby hairs along the temples","pixie"],
  ["Italian jawline bob with airy texture","an Italian jawline bob with airy, undone texture and a natural deep side part","bob"],
  ["Bixie with swept-back feathered sides","a hybrid bixie haircut with swept-back feathered sides and natural crown height","pixie"],
  ["Goddess braided half-up style","a goddess braided half-up hairstyle with intricate crown braids and cascading loose waves","braid"],
  ["Slicked-back cropped style","a high-editorial slicked-back crop with exposed cheekbone structure","pixie"],
  ["Soft beveled lob","a softly beveled long bob with a precise outline","bob"],
  ["Soft beveled lob with soft curtain bangs","a softly beveled long bob with a precise outline, paired with soft curtain bangs","bob"],
  ["Rounded shoulder shag","a rounded shoulder-length shag with airy internal layers","shag"],
  ["Rounded shoulder shag with wispy side-swept fringe","a rounded shoulder-length shag with airy internal layers, paired with wispy side-swept fringe","shag"],
  ["French-girl fringe cut","a French-inspired layered cut with a casual fringe","layer"],
  ["French-girl fringe cut with a deep side part and lifted roots","a French-inspired layered cut with a casual fringe, paired with a deep side part and lifted roots","layer"],
  ["Long feathered curtain cut","long feathered layers opening into curtain fringe","layer"],
  ["Long feathered curtain cut with cheekbone-length face-framing pieces","long feathered layers opening into curtain fringe with cheekbone-length face-framing pieces","layer"],
  ["Polished short bob","a polished short bob with a softly tucked perimeter","bob"],
  ["Polished short bob with feathered ends and natural flyaways","a polished short bob with a softly tucked perimeter, paired with feathered ends and natural flyaways","bob"],
  ["Airy layered mid-length cut","an airy mid-length layered cut with natural movement","layer"],
  ["Airy layered mid-length cut with a softly off-center part","an airy mid-length layered cut with natural movement, paired with a softly off-center part","layer"],
  ["Razored long layers","long razored layers with soft, wispy separation","layer"],
  ["Razored long layers with lightly piecey fringe","long razored layers with soft, wispy separation, paired with lightly piecey fringe","layer"],
  ["Curved-in lob","a long bob with ends softly curved inward","bob"],
  ["Curved-in lob with a pronounced but believable hair flip","a long bob with ends softly curved inward, paired with a pronounced but believable hair flip","bob"],
  ["Curved-out lob","a long bob with ends subtly flipped outward","bob"],
  ["Curved-out lob with soft curtain bangs","a long bob with ends subtly flipped outward, paired with soft curtain bangs","bob"],
  ["Layered face-framing crop","a short layered cut with face-framing texture","pixie"],
  ["Layered face-framing crop with wispy side-swept fringe","a short layered cut with face-framing texture, paired with wispy side-swept fringe","pixie"],
  ["Soft bixie with long fringe","a soft bixie cut with a longer sweeping fringe","pixie"],
  ["Soft bixie with long fringe with a deep side part and lifted roots","a soft bixie cut with a longer sweeping fringe, paired with a deep side part and lifted roots","pixie"],
  ["Tapered pixie with side volume","a tapered pixie cut with controlled side volume","pixie"],
  ["Tapered pixie with side volume with cheekbone-length face-framing pieces","a tapered pixie cut with controlled side volume, paired with cheekbone-length face-framing pieces","pixie"],
  ["Mid-length butterfly feather cut","a mid-length butterfly cut with feathered layers","layer"],
  ["Mid-length butterfly feather cut with feathered ends and natural flyaways","a mid-length butterfly cut with feathered layers, paired with feathered ends and natural flyaways","layer"],
  ["Long airy wolf layers","long airy wolf-cut layers with separated ends","shag"],
  ["Long airy wolf layers with a softly off-center part","long airy wolf-cut layers with separated ends, paired with a softly off-center part","shag"],
  ["Loose curl shag","a loose-curl shag with naturally irregular curl patterns","shag"],
  ["Loose curl shag with lightly piecey fringe","a loose-curl shag with naturally irregular curl patterns, paired with lightly piecey fringe","shag"],
  ["Long polished side-part layers","long polished layers with a deep side part","layer"],
  ["Long polished side-part layers with a pronounced but believable hair flip","long polished layers with a deep side part, paired with a pronounced but believable hair flip","layer"],
  ["Soft S-wave lob","a long bob styled into soft S-waves","bob"],
  ["Soft S-wave lob with soft curtain bangs","a long bob styled into soft S-waves with soft curtain bangs","bob"],
  ["Textured tucked bob","a textured bob with one side naturally tucked behind the ear","bob"],
  ["Textured tucked bob with wispy side-swept fringe","a textured bob with one side naturally tucked behind the ear, paired with wispy side-swept fringe","bob"],
  ["Blowout with curled-under ends","a salon blowout with softly curled-under ends","curl"],
  ["Blowout with curled-under ends with a deep side part and lifted roots","a salon blowout with softly curled-under ends, paired with a deep side part and lifted roots","curl"],
  ["Feathered side-part bob","a side-parted bob with feathered ends","bob"],
  ["Feathered side-part bob with cheekbone-length face-framing pieces","a side-parted bob with feathered ends, paired with cheekbone-length face-framing pieces","bob"],
  ["Rounded natural-curl cut","a rounded cut shaped around natural curls","curl"],
  ["Rounded natural-curl cut with feathered ends and natural flyaways","a rounded cut shaped around natural curls with feathered ends and natural flyaways","curl"],
  ["Long layers with a soft U outline","long layers finished with a soft U-shaped outline","layer"],
  ["Long layers with a soft U outline with a softly off-center part","long layers finished with a soft U-shaped outline, paired with a softly off-center part","layer"],
  ["Modern shag with long curtain pieces","a modern shag with longer curtain pieces framing the face","shag"],
  ["Modern shag with long curtain pieces with lightly piecey fringe","a modern shag with longer curtain pieces framing the face, paired with lightly piecey fringe","shag"],
  ["Neat low bun with loose front strands","a neat low bun with soft loose strands near the temples","braid"],
  ["Neat low bun with loose front strands with a pronounced but believable hair flip","a neat low bun with soft loose strands near the temples, paired with a pronounced but believable hair flip","braid"],
  ["Loose topknot with natural wisps","a loose topknot with a few natural wisps","layer"],
  ["Loose topknot with natural wisps with soft curtain bangs","a loose topknot with a few natural wisps, paired with soft curtain bangs","layer"],
  ["Half-up twist with loose curls","a half-up twist with flowing loose curls","curl"],
  ["Long sleek ponytail with wrapped base","a long sleek ponytail with a wrapped base","pony"],
  ["Braided low ponytail","a braided low ponytail with natural strand detail","pony"],
  ["Side braid with loose face framing","a side braid with loose face-framing strands","braid"],
  ["Elegant tucked French bob","an elegant tucked French bob with subtle airy texture","bob"],
  ["Slicked comb-back style","a high-editorial slicked-back comb-back with visible comb ridges and swept temple strands","wet"],
  ["Tousled wavy lob","a tousled wavy long bob with natural wave separation and collarbone ends","bob"],
  ["Sculpted finger waves","sculpted 1920s-inspired finger waves contoured closely to the scalp","wet"],
  ["Slicked high ponytail with sleek tail","a tight slicked-back high ponytail with smooth crown tension and a sleek long tail","pony"],
  ["Wet-look cascading mermaid waves with center part","cascading mermaid waves falling past the chest with defined wave separation and a clean center part","wet"],
  ["Razor micro bob with sleek fringe","a razor-sharp micro bob with sleek baby fringe resting softly on the brow","bob"],
  ["Textured wolf shag with piecey ends","a shaggy wolf cut with tousled layers, separated piecey ends and forehead-skimming wisps","shag"],
  ["Curtain bangs + low chignon","delicate curtain bangs parted over the forehead paired with a neat low chignon at the nape","braid"],
  ["Swept-back crop with natural flyaways","an effortless swept-back crop with natural texture and light flyaway strands framing the jawline","pixie"],
  ["Slicked side-part lob tucked behind ears","a sleek lob with a sharp deep side part, both sides smoothly tucked behind ears revealing cheekbones","bob"],
  ["Half-up top knot with flowing lengths","a casual half-up top knot with the lower lengths falling in smooth cohesive ribbons","wet"],
  ["Sculpted baroque bob with curved ends","a voluminous baroque bob with defined curl clumps and curved ends","bob"],
  ["Undone beach waves","undone beach waves with natural textured separation and relaxed movement","wet"],
  ["Asymmetric pixie with fine comb lines","an asymmetric editorial pixie styled with sleek comb-line texture","pixie"],
  ["Mid ponytail with arched bottleneck curtain bangs","an authentic mid-height ponytail with gentle scalp volume, soft arched bottleneck curtain bangs framing the cheekbones, and a smooth natural tail resting at the nape","pony"],
  ["Mid-height ponytail with soft rounded bounce and fanned crown","a bouncy mid-height ponytail with soft rounded crown volume, clean front tension, and a smooth straight tail falling naturally to the nape","pony"],
  ["Sleek low-to-mid ponytail + near-center part & curtain bangs","a sleek low-to-mid ponytail with soft curtain bangs framing cheekbones and a tapered tail resting above the shoulders","pony"],
  ["All hair swept to one side (dramatic shoulder drape)","a dramatic asymmetric hairstyle with all hair swept entirely over one shoulder, leaving the opposite neck and collarbone exposed","layer"],
  ["Voluminous side-swept blowout with deep root flip","a voluminous side-swept blowout with all hair thrown dramatically over one shoulder, featuring a bold lifted root flip and soft cascading waves","layer"],
  ["Slicked side-swept hair draped over shoulder","a high-fashion hairstyle with all hair swept sleekly across the scalp and cascading smoothly over one shoulder","wet"],
  ["Sleek high ponytail + deep side part & short wavy nape tail","a sleek high ponytail with swept-back crown and a short textured tail ending cleanly at the nape","pony"],
  ["Short sleek high ponytail ending at neck","a snatched high ponytail secured high at the crown with natural healthy sheen and a sleek razor-cut tail ending cleanly at the base of the neck","pony"],
  ["Short blunt high ponytail with flipped ends","a high crown ponytail with a short blunt tail flicked playfully outward around the upper neck in a 90s editorial style","pony"],
  ["Short micro-tail high pony (jawline focus)","an ultra-high snatched ponytail with a cropped micro-tail barely grazing the upper nape, highlighting the neck and jawline","pony"],
  ["Short sleek mid-height ponytail at neck curve","a polished mid-height ponytail with clean horizontal tension and a straight tail falling to the neck curve","pony"],
  ["Short slicked high ponytail","a sleek snatched high ponytail with a smooth short tail resting lightly against the nape","pony"],
  ["Short bouncy high pony with rounded neck sweep","a high ponytail with soft blowout bounce and layered inward-curved ends sweeping across the upper neck","pony"],
  ["Short wrapped-base high ponytail at nape","a snatched crown ponytail with a thick hair strand wrapping the elastic and a short straight tail ending at the nape","pony"],
  ["Short sleek low ponytail tucked at neck hollow","a low sleek ponytail anchored tight at the nape, tail laying flush against the neck hollow","pony"],
  ["Short bubble high ponytail (two compact spheres)","a high crown ponytail styled into two compact structured bubble sections ending crisply at neck level","pony"],
  ["Short high pony with wispy curtain bangs","a snatched high crown ponytail with a short neck-length tail contrasted by soft airy curtain bangs","pony"],
  ["Short blunt low ponytail with center part","a sharp center-parted low ponytail with a blunt razor-cut tail resting at the nape of the neck","pony"],
  ["Short textured high ponytail with soft baby hairs","a short high ponytail with piecey textured ends and artfully styled baby hairs along the temples","pony"],
  ["Snatched 90s supermodel high ponytail with tendrils","a voluminous high ponytail with sleek crown tension, lifted base and two delicate face-framing tendrils","pony"],
  ["Sleek braided high ponytail with glass finish","an ultra-sleek high ponytail woven into a tight, glossy three-strand braid with mirror shine","pony"],
  ["Baroque wavy high ponytail with sculpted flick","a high ponytail with sculpted glossy Hollywood waves and a dramatic flick at the ends","pony"],
  ["Half-up snatched high ponytail with flowing base","a high half-up ponytail with dramatic upward tension at the temples and loose flowing lengths beneath","pony"],
  ["Messy textured high ponytail with undone crown lift","a lived-in textured high ponytail with casual crown volume, soft flyaways and effortless movement","pony"],
  ["Architectural cord-wrapped high ponytail","a high snatched ponytail with black cord wrapped two inches down the base for a structural silhouette","pony"],
  ["Sleek high ponytail with deep side swoop fringe","a sleek high ponytail paired with a polished side-swept swoop fringe framing the forehead","pony"],
  ["Side-swept low ponytail with soft waves","a romantic low ponytail swept over one shoulder with glossy, relaxed waves","pony"],
  ["High ponytail with metallic cuff accent","a high snatched ponytail featuring a polished metallic cuff accentuating the base","pony"],
  ["Flipped-out retro high ponytail with bangs","a retro high ponytail with outward flipped ends brushing the upper neck and full brow bangs","pony"],
  ["Shoulder-length cut with clip holding hair back","a shoulder-length haircut with the upper front and side hair cleanly brushed and held back securely, paired with a sleek claw clip at the back of the head, leaving delicate face-framing strands around the temples and loose shoulder-grazing ends, and natural body","bob"],
  ["Sleek tightly brushed-back high ponytail with smooth crown & wavy neck-length ends","a sleek, tightly brushed-back high ponytail anchored high at the crown with a smooth crown and delicate natural temple baby hairs, cascading into naturally gathered, slightly wavy ends that finish cleanly right at the nape of the neck","pony"],
  ["Piecey air-dried messy French jawline bob + parted bangs","a softly feathered jawline-length French bob with natural air-dried piecey separation, soft tapered ends hugging the neck, and center-parted curtain bangs cascading casually across upper cheekbones","bob"],
  ["A-line stacked inverted bob with tapered nape","a sleek sharply angled A-line stacked inverted bob curving from a closely tapered occipital nape into crisp chin-grazing front points","bob"],
  ["Sharp 90s glass box bob (center part)","a razor-straight 1990s jawline glass box bob with dense blunt square ends, natural satin sheen, and a clean center part","bob"],
  ["Shaved-nape undercut power bob","an edgy chin-length straight power bob concealing a freshly clipper-buzzed undercut panel crisply exposed along the nape hairline","bob"],
  ["Classic Japanese hime-bob hybrid (jaw cheek panels + bob back)","a striking Japanese hime-bob fusion featuring blunt cheek-level side lock panels paired seamlessly with a smooth chin-length bob perimeter","bob"],
  ["Cheekbone pageboy bob + blunt bowl-curve fringe","a classic glossy vintage pageboy bob curving smoothly inward right at the cheekbones, paired with a dense curved eyebrow-skimming fringe","bob"],
  ["Ear-length boyish Parisian garçonne bob","an ultra-short ear-length Parisian garçonne gamine bob with feathery tapered sideburns hugging the cheekbones and a soft cropped micro-fringe","bob"],
  ["Soft C-curve Korean sleek bob (no bangs)","a sleek glossy chin-length Korean C-curve bob blow-dried seamlessly inward along the jawline with clean open forehead and zero bangs","bob"],
  ["Heavy full-fringe peek-a-boo bob","a structured jawline bob anchored by lush, dense eyelash-skimming full bangs curving into cheekbone layers","bob"],
  ["Soft curtain-veiled collarbone Italian bob","a plush full-ended collarbone Italian bob paired with long parted cheekbone curtains draping diagonally toward the eyes and cheeks","bob"],
  ["Long collarbone-grazing waterfall A-line lob","an elongated front-sloping waterfall A-line lob grazing cleanly onto both collarbones while tapering up cleanly toward a lighter mid-neck back","bob"],
  ["90s Nirvana grunge tousled chin bob","an effortlessly undone 1990s grunge middle-parted chin bob with textured strand separation and loose temple locks","bob"],
  ["60s Mod bell-flip flippy bob","a retro-chic 1960s mod mid-neck bob with smooth crown lift and crisp dramatic outward bell-flipped tips","bob"],
  ["Feathered mid-neck graduated wedge bob","a sculpted rounded mid-neck graduated wedge bob stacked neatly at the occipital crown and tapering softly into wispy cheekbone ends","bob"],
  ["Wispy chop-ended razor shag bob","a tactile, razor-carved chin bob with piecey vertical chop ends, wispy see-through fringe, and airy jaw-corner movement","bob"],
  ["Sleek asymmetric ear-to-chin diagonal bob","a bold editorial asymmetric bob sweeping smoothly from an exposed ear-tuck height on one side down in a razor-clean diagonal line to the opposite collarbone","bob"],
  ["Textured stacked concave bob (high crown volume)","a contoured concave bob with plush stacked back layers lifting the occipital crown while slender front points taper along the jawline","bob"],
  ["Bouncy roller-set vintage salon bob","a softly rounded mid-neck salon bob set into lush bouncy brushed-out curves framing both cheekbones with airy volume","bob"],
  ["Fresh blunt jawline bob (clean center part)","a freshly trimmed blunt bob sliced level right below the jawline with raw clean scissor precision and a sharp center part","bob"],
  ["Layered feathered Rachel-inspired shoulder bob","a voluminous bouncy mid-neck to shoulder bob featuring distinct stepped cheekbone-framing layers curving inward around the face","bob"],
  ["Deep side-parted Hollywood Noir finger-bob","a dramatic deep side-parted chin bob swooping heavily across one side of the brow into glossy sculptural S-bends","bob"],
  ["Crisp ear-skimming sculpted jawline helmet-sleek bob","an architectural minimalist bob trimmed sharply parallel to the jawline and tucked neatly behind one ear to highlight jaw and neck geometry","bob"],
  ["Wispy dual-layer shattered lob","a modern shattered point-cut shoulder-skimming lob with feathery disconnected crown layers and tapered collarbone tips","bob"],
  ["Playful double-tucked crisp bob + short wispy bangs","a fresh chin-level crisp bob tucked neatly behind both ears to expose the jawline and earlobes, finished with light piecey brow-skimming bangs","bob"],
  ["Slick middle-part razor-tailored midi bob","a sleek midi-bob hovering mid-neck with pinpoint razor-sliced ends and heavy center-part drape","bob"],
  ["Feathered shaggy lip-length micro-shag bob","a playful lip-length micro-shag bob with ruffled messy crown layers and soft brow-grazing curtain tendrils","bob"],
  ["Ultra-sleek razor-cut collarbone blunt midi","a heavyweight mirror-smooth collarbone midi-bob cut razor-flat with zero layers and lustrous natural hair density","bob"],
  ["Soft undone air-waved clavicle bob (curtain tendrils)","a relaxed clavicle-length air-waved bob with organic bend and long fine tendrils curling loosely across the cheekbones","bob"],
  ["Low Temple Skin Fade Buzz Cut","an ultra-clean #1.5 buzz cut on the crown with temples and sideburns faded seamlessly to skin using dual foil shavers, razor-sharp hairline perimeter, and velvety texture","fade"],
  ["Textured French Crop with Tapered Temples","a textured French crop with point-cut scissor separation on top, a blunt textured micro-fringe, and clean electric-clipper tapered temples and neckline (#1 guard)","fade"],
  ["High & Tight Induction Cut","a military-precision ultra-short #0.5 clipper induction cut with laser-straight T-blade trimmer edge-up along forehead, temples, and sideburns","fade"],
  ["Mid Taper Fade with Natural Waves","a smooth mid-taper fade around ears and temples faded to bare skin, retaining rich natural hair density and organic waves across the crown","fade"],
  ["Drop Fade Textured Crop","a low drop fade curving cleanly behind the ears with foil-clean skin at the temples, contrasting against a piecey scissor-cut textured crown","fade"],
  ["Burst Fade Faux-Hawk","a radial burst fade tapering cleanly in a semi-circle around each ear and temple, leaving thick textured hair density along the center crest and crown","fade"],
  ["Disconnected Razor Undercut Bob","a sleek chin-length glass bob over an electric-clippered (#1) and foil-shaved temple and nape undercut, revealed with a casual ear tuck","fade"],
  ["Asymmetric Foil-Shaved Pixie","long sweeping feathered crown layers falling to one side, contrasted against a bare foil-shaved temple and tapered sideburn on the other","fade"],
  ["Japanese Feather-Razor Layered Lob","a collarbone-grazing long bob carved entirely with a straight guarded feathering razor for airy shattered ends, soft temple drapes, and weightless movement","fade"],
  ["Precision Razor-Edged French Bob","a crisp chin-length French bob with razor-sharpened perimeter, soft micro-bangs, and delicately thinned temple wisps","fade"],
  ["Classic Gentleman's Scissor & Clipper Taper","a timeless barbershop taper with #2 clipper sides blending into hand-sheared finger-length crown parting and neat temple lines","fade"],
  ["Temple Fade Slick-Back Under-Taper","a comb-held slicked-back crown length paired with crisp clipper-tapered temples (#1 to skin) and razor-detailed neckline","fade"],
  ["Skin-Faded Bixie with Shaved Temples","a textured bob-pixie hybrid with electric-clippered temples, soft ear-skimming wisps, and feathered nape taper","fade"],
  ["Edged-Up Buzz with Temple Fade & Razor Part","a crisp T-blade trimmer edge-up along forehead and temples, velvet buzz on top, and clean straight razor parting slit","fade"],
  ["Soft Tapered Shag with Razor-Sliced Temples","a lived-in 70s-inspired shag cut with razor-carved temple pieces hugging the cheekbones and a tapered nape","fade"],
  ["Natural U-cut long layers with soft face framing","a classic U-cut long layered haircut curving smoothly in the back with soft natural face-framing tapers and realistic temple baby hairs","layer"],
  ["Classic Indian 3-step cut with natural volume","a traditional three-step layered cut with distinct graduated tiers, organic strand separation, and natural density","layer"],
  ["Deep V-cut back layers with wispy front tapers","a deep V-cut layered haircut tapering to a natural point in the back with lightweight wispy front pieces","layer"],
  ["Unstyled everyday collarbone blunt cut (air-dried)","an unstyled, naturally air-dried collarbone-length blunt cut with authentic strand weight and delicate micro-flyaways","bob"],
  ["Grown-out jaw-to-collarbone lob with natural parting","a relaxed grown-out lob resting between jaw and collarbone with an organic slightly off-center parting and lived-in texture","bob"],
  ["Softly feathered cheek-grazing bob with temple wisps","a softly feathered cheek-grazing bob with airy tapered ends and natural temple wisps framing the ear","bob"],
  ["Natural shoulder-length straight cut with soft baby hairs","a natural shoulder-length straight cut with realistic strand thickness, soft baby hairs at the hairline, and unforced movement","layer"],
  ["Center-parted mid-back natural cut","a simple center-parted mid-back haircut with healthy natural weight, subtle tapered ends, and authentic scalp parting","layer"],
  ["Soft blunt jaw cut (zero heat-styling)","a natural un-heat-styled blunt jaw-length cut with organic bend at the ends and soft natural volume","bob"],
  ["Tapered-nape everyday lob","an everyday long bob slightly tapered at the nape for natural posture comfort and clean shoulder drape","bob"],
  ["Grown-out textured pixie-bob with wispy sideburns","a grown-out textured pixie-bob with softly feathered ear-skimming sideburns and relaxed crown volume","pixie"],
  ["Tapered nape pixie with natural ear-tuck","a neat tapered-nape pixie cut with longer top layers tucked casually behind one ear and soft natural sideburns","pixie"],
  ["Soft boyish crop with natural crown cowlick","a natural boyish short crop embracing subtle crown cowlick texture and softly piecey forehead wisps","pixie"],
  ["Ear-tuck gamine crop","a delicate ear-tuck gamine short crop with clean tapered necklines and authentic hairline wisps","pixie"],
  ["Lived-in shoulder shag with wispy fringe","a lived-in shoulder-length shag with natural choppy layers and a light, airy wispy fringe","shag"],
  ["Razor-layered collarbone shag","a collarbone-length shag carved with a feathering razor for natural piecey ends and effortless crown lift","shag"],
  ["Soft buzzed-nape French bob","a classic chin-length French bob paired with a subtle close-clippered nape undercut hidden beneath the back perimeter","fade"],
  ["Textured crop with natural temple wisps","a short textured crop with hand-snipped crown layers and soft natural temple wisps","pixie"],
  ["Natural curly wolf cut with airy crown layers","a natural curly wolf cut with springy layered curls around the crown and softer collarbone-length ends","curl"],
  ["Thick coarse wavy lob","a thick, natural coarse-textured wavy lob with organic wave clumps and realistic volume","wave"],
  ["Air-dried natural ringlets with soft crown","naturally air-dried ringlets with authentic curl irregularity, soft root lift, and fine halo wisps","curl"],
  ["Natural volume layered curls","medium-to-long layered curls with full natural volume, varied spiral sizes, and realistic curl definition","curl"],
  ["Loose undone waves with center part","relaxed undone natural waves falling from a clean center part with authentic strand separation","wave"],
  ["Soft shoulder-length natural waves","soft shoulder-length natural waves with gentle organic S-bends and realistic flyaways","wave"],
  ["Loose everyday claw-clip French twist","an effortless everyday claw-clip twist gathering hair loosely at the back of the head with soft fallen temple tendrils","braid"],
  ["Low messy scrunchie bun with nape wisps","a relaxed low messy bun secured casually with a fabric scrunchie, leaving soft natural wisps along the nape and temples","braid"],
  ["Half-up messy knot with natural lengths","a casual half-up messy top knot with the remaining natural lengths falling freely over the shoulders","braid"],
  ["Relaxed low everyday ponytail with temple strands","a comfortable low everyday ponytail at the nape with soft unstyled temple strands framing the face","pony"],
  ["Classic single three-strand back braid with soft flyaways","a traditional single three-strand plait resting down the back with realistic natural flyaways and soft crown tension","braid"],
  ["Twin loose everyday braids","twin relaxed three-strand braids resting over the shoulders with natural parting and soft temple baby hairs","braid"],
  ["Feathered butterfly wolf cut with wispy curtain bangs","a feathered collarbone-to-shoulder butterfly wolf cut with voluminous airy crown layers, wispy brow-skimming curtain bangs, and softly flipped feathered ends","layer"],
  ["Soft layered collarbone shag with parted face-framing curtain","a soft layered collarbone shag with natural parted face-framing curtain strands, airy texture, and unforced volume","shag"],
  ["Voluminous 90s feathered shoulder cut with brow-skimming curtain bangs","a voluminous 1990s feathered shoulder-length haircut with soft brow-skimming curtain bangs and breezy outward-flipped ends","layer"],
  ["Wispy cheekbone-framing wolf cut with flipped collarbone ends","a wispy cheekbone-framing wolf cut with light layered crown lift, soft bangs, and flipped collarbone-grazing ends","shag"],
  ["Airy Korean butterfly layers with soft split curtain fringe","airy Korean-style butterfly layers cascading past the collarbones with a soft split curtain fringe framing the cheekbones","layer"],
  ["Undone softly tousled collarbone layers with temple wisps","undone naturally tousled collarbone layers with soft temple wisps and effortless lived-in volume","layer"],
  ["Deep side-swept feathered collarbone cut with lifted root","a deep side-swept feathered collarbone cut with natural lifted root volume and soft face-framing tapers","layer"],
  ["Medium-length V-layered cut with soft parted cheek curtain","a medium-length V-layered haircut with soft parted cheek-grazing curtain layers and natural strand movement","layer"],
  ["Hime cut with sleek cheek-framing sidelocks and blunt fringe","a Japanese-inspired hime cut featuring sharp jaw-length cheek-framing sidelocks, soft brow-skimming blunt bangs, and sleek long back lengths","bob"],
  ["Jellyfish cut with disconnected bob crown and wispy long tail","a sculptural jellyfish haircut pairing a rounded cheek-grazing bob crown with wispy, textured long lower layers","shag"],
  ["90s blowout claw-clip half-up with loose face-framing tendrils","a bouncy 1990s blowout gathered half-up in a matte tortoiseshell claw clip with loose cheek-skimming tendrils","braid"],
  ["Messy French twist with soft wispy nape and temple tendrils","an effortless undone French twist updo with soft wispy nape strands and delicate face-framing temple tendrils","braid"],
  ["Sleek micro-bangs chin-length French bob","a sharp chin-length French bob paired with wispy high micro-bangs and natural inward-curved ends","bob"],
  ["Italian bob with airy flipped-under ends and deep side part","a plush jaw-to-neck Italian bob with a deep off-center part, airy root volume, and softly beveled flipped-under ends","bob"],
  ["Bixie cut (bob-pixie hybrid) with feathery ear-tuck tendrils","a textured bixie bob-pixie hybrid with choppy crown layers, soft nape tapering, and feathery ear-tuck tendrils","pixie"],
  ["Edgy mixie mullet-pixie with choppy baby bangs","a modern mixie haircut pairing a cropped textured pixie top with wispy nape length and choppy micro-bangs","pixie"],
  ["Audrey-style gamine pixie with brow-grazing piecey fringe","a classic gamine pixie with close-tapered sides, sculpted crown texture, and a delicate piecey brow-grazing fringe","pixie"],
  ["Undercut asymmetrical pixie with long sweeping side lock","an asymmetrical undercut pixie with one closely clippered temple and a long sweeping diagonal side lock across the brow","fade"],
  ["Kitty cut — collarbone-grazing cat-eye layers with Birkin bangs","a sleek collarbone-length kitty cut with soft U-shaped face-framing layers and wispy lash-grazing Birkin bangs","layer"],
  ["Octopus cut with rounded crown volume and wispy long tendrils","a layered octopus cut featuring full rounded crown volume transitioning into long, airy, piecey lower tendrils","shag"],
  ["Korean C-curl lob with airy see-through fringe","a glossy collarbone lob styled with soft inward C-curls at the tips and an airy Korean see-through forehead fringe","bob"],
  ["Wet-look slicked-back glass bob with tucked ears","a high-fashion wet-look slicked-back chin-length bob tucked cleanly behind both ears with sharp architectural lines","bob"],
  ["Blunt razor-cut jaw bob with zero layering","a razor-sharp blunt jaw-length bob with a crisp center part, glass-smooth straightness, and zero graduation","bob"],
  ["70s Farrah-inspired feathered long layers with center split","long bouncy 1970s feathered layers sweeping away from a center part with airy cheekbone wings","layer"],
  ["90s supermodel blowout with flipped-out shoulder ends","a plush 1990s supermodel blowout with big lifted roots, bouncy round-brush bend, and softly flipped-out ends","wave"],
  ["S-wave Hollywood brushed-out glam waves","sculpted deep side-parted S-wave curls brushed into glossy, cohesive waterfall ripples over one shoulder","wave"],
  ["Tight corkscrew afro-textured halo curls with sculpted shape","defined natural tight corkscrew curls shaped into a balanced rounded halo with crisp edge baby hairs","curl"],
  ["Curly shag with bottleneck ringlets fringe","a medium curly shag with springy spiral ringlets cascading over the forehead as soft bottleneck curl bangs","curl"],
  ["High snatched Ariana-style sleek wrap ponytail","an ultra-high snatched sleek ponytail positioned at the crown with a hair-wrapped base and fluid swing","pony"],
  ["Playful bubble ponytail with clear elastics & face wisps","a long playful bubble ponytail segmented with minimalist elastics and soft loose cheekbone tendrils","pony"],
  ["Low sleek middle-part ballet bun with glossy finish","a sculpted low ballet bun pinned tight at the nape with a razor-straight center part and mirror-gloss finish","braid"],
  ["Romantic fishtail crown braid with loose wispy tendrils","an intricate side-swept fishtail braid halo with soft pulled-out texture and romantic temple tendrils","braid"],
  ["Twin Dutch boxer braids cleanly parted down the center","crisp twin Dutch boxer braids woven tightly along the scalp from hairline to nape with clean center parting","braid"],
  ["Half-up ribbon bow ponytail with soft cascading waves","a romantic half-up ponytail tied with a thin satin ribbon cascading into loose natural shoulder waves","pony"],
  ["Tapered high-skin fade with curly textured top","a sharp high skin fade along the temples and nape paired with natural defined curls on top","fade"],
  ["Burst-fade modern mullet with textured cropped crown","a clean semicircular burst fade around the ears flowing into a textured cropped crown and tapered back tail","fade"],
  ["Classic French crop with blunt textured fringe & drop fade","a crisp French crop with choppy forward-textured fringe and a clean drop fade around the ear and nape","fade"],
  ["Buzz cut (No. 2 guard) with razor-sharp hairline","an even No. 2 guard buzz cut with a crisp natural temple lineup and clean tapered neck edge","fade"],
  ["Curtain-parted medium flow pushed back casually","medium-length swept-back curtain flow parting naturally at the center with airy movement behind the ears","layer"],
  ["Waist-length sleek waterfall hair with subtle face-framing bevel","ultra-long waist-length sleek hair with a soft collarbone bevel framing the front and glass-like strand flow","layer"],
  ["Long romantic mermaid waves with wind-tousled movement","long waist-grazing mermaid waves with deep organic S-ripples and effortless wind-tousled texture","wave"],
  ["Inverted stacked A-line bob with tapered nape undercut","a sharp inverted stacked A-line bob with graduated crown layers curving down into a close-tapered buzzed nape undercut","fade"],
  ["Geometric triangle nape undercut beneath sleek long hair","sleek shoulder-length hair concealing a crisp shaved triangle geometric undercut carved cleanly at the lower nape","fade"],
  ["Lotus-carved ornamental nape undercut beneath bob","a clean chin-length bob featuring an intricate lotus-petal etched nape undercut exposed when upper hair is lifted","fade"],
  ["Crisp square-cut French nape bob with baby wisps","a tailored French bob with a sharp horizontal square-cut nape hairline and delicate natural neck wisps","bob"],
  ["V-tapered nape pixie-bob hugging the neck","a sculpted pixie-bob with longer cheek-framing front pieces and a sleek V-tapered nape hugging the cervical neckline","pixie"],
  ["High-clipped skin-fade nape beneath layered collarbone cut","layered collarbone hair paired with a high skin-fade nape cleanly zeroed up to the occipital bone","fade"],
  ["Curly nape crop with clean tapered neck edge","bouncy natural curls cropped close around the ears with a clean scissor-tapered nape edge","curl"],
  ["Disconnected asymmetrical bob with buzzed nape","a bold asymmetrical bob with one jaw-grazing side and a closely buzzed 0.5-guard tapered nape","fade"]
]);
const hairFaceCoverageOpts = expandOpts([
  ["Auto · natural haircut default (follow selected style)",""],
  ["0% Behind Hair — Completely Open Face (Zero Strands Across Face)","0% of face behind hair: keep the entire face 100% open and unobstructed, sweeping and tucking all front hair cleanly behind temples and ears away from eyebrows, eyes, cheekbones, and jawline while preserving the base haircut shape"],
  ["10–15% Behind Hair — Whisper-Light Temple Wisps (10–15% Veiled)","10–15% of face behind hair: crisp glossy front temple wisps and cheekbone-skimming tendrils frame both outer edges (~10–15% light perimeter framing), leaving eyes, eyebrows, nose, and lips clearly open while preserving the base haircut silhouette intact"],
  ["25–30% Behind Hair — Asymmetric Eye-Skimming Curtain (25–30% Veiled)","25–30% of face behind hair: a solid, sleek, combed-together diagonal side sweep completely covers one forehead corner, eyebrow, and upper outer quadrant of that eye (~25–30% glossy continuous coverage with zero skin peeking through that covered brow), while the opposite eye and lips stay clear"],
  ["40–45% Behind Hair — Heavy Cheek & One-Eye Veil (40–45% Veiled)","40–45% of face behind hair: a lush, glossy, continuous Veronica-Lake side-swept wave or sculpted sleek front bang sheet completely covers one entire eye, its eyebrow, temple, and upper cheekbone (~40–45% veiled, ZERO eyeball or lash visible on that covered eye) within the haircut's authentic length while the opposite eye remains crisp"],
  ["50% Behind Hair — Classic Half-Face Cascading Hair Curtain (50% Veiled)","50% of face behind hair: a continuous, glossy, fine-tooth-combed diagonal satin hair sheet completely covers 100% of one vertical half of the face (covered eye, eyebrow, temple, cheekbone, and nose wall completely invisible behind cohesive sleek hair—ZERO eyeball peeking through) matching the haircut's real length while the open half stays sharp"],
  ["65–70% Behind Hair — Deep Peek-a-Boo Veil (65–70% Two-Thirds Covered)","65–70% of face behind hair: a continuous, sleekly combed heavy diagonal cheek sweep and dense front bangs completely cover the entire forehead, both eyebrows, nose bridge, and one full eye (~65–70% veiled—zero wide open eyes, at most a narrow dark lash slit + lower lips exposed, zero messy mouth strings)"],
  ["80–85% Behind Hair — Dramatic Hair Shield (Only Chin & Lips Peeking)","80–85% of face behind hair: a solid, continuous, fine-tooth-combed sleek hair sheet and heavy cut-matched front bangs completely cover 100% of forehead, BOTH eyebrows, BOTH eyes (ZERO visible eyeballs/pupils/lashes), upper cheeks, and nose bridge—exclusively lower lips and chin peek cleanly below the crisp hair edge with zero stringy strands"],
  ["95–100% Behind Hair — Full Front Hair Veil (Eyes & Face Completely Hidden)","95–100% of face behind hair: 95–100% of the entire face (ZERO visible eyes, eyeballs, eyebrows, forehead, nose, or mouth) is completely concealed behind a continuous, sleek, fine-tooth-combed hair cascade tailored strictly to the haircut's true hem length—zero separated scraggly strands over open skin"]
]);
const OUTFIT_FAMILIES = expandOpts([
  ["✦ All Outfits (526 options)","all"], ["👗 Casual & Modest Everyday Dresses (6 variations)","day_dress"],
  ["🥻 Everyday Kurtas, Anarkalis & Salwar Suits (4 variations)","kurta"], ["👗 Evening Gowns (81 variations)","gown"],
  ["🕴️ Suits & Tailoring (80 variations)","suit"], ["👚 Tops, Denim & Separates (95 variations)","separates"],
  ["🩲 Jumpsuits & Bodysuits (61 variations)","jumpsuit"], ["🦹 Cocktail & Party (51 variations)","cocktail"], ["🥻 Sarees & Fusion (45 variations)","saree"],
  ["🩱 Monokinis & Swimwear (20 variations)","swim"], ["🧥 Leather, Vinyl & Trench (14 variations)","leather"],
  ["🏋️ Gym, Fitness & Activewear Sets (25 variations)","gym"], ["🗡️ Tattoo & Placement-Revealing Apparel (20 variations)","tattoo"]
]);
const outfit = expandOpts([
  ["Red asymmetrical off-shoulder one-piece","a bold red asymmetrical off-shoulder one-piece with a clean fashion silhouette","jumpsuit"],
  ["Black sculptural evening dress","a striking black sculptural evening dress with clean architectural lines","gown"],
  ["Burgundy satin gown","a dramatic burgundy satin gown with elegant draping and natural fabric highlights","gown"],
  ["Tailored black power suit","a sharply tailored black power suit with a fitted blazer and clean tailored lines","suit"],
  ["Black fitted jumpsuit","a sleek black fitted jumpsuit with a defined waist and modern styling","jumpsuit"],
  ["White shirt + dark jeans","a relaxed white button-up shirt with dark fitted jeans and a confident, effortless styling","separates"],
  ["Metallic statement dress","a bold metallic statement dress with modern editorial detailing","gown"],
  ["Modern red saree","a striking modern red saree with an elegant, dramatic drape and tasteful styling","saree"],
  ["Leather-look jacket + monochrome","a leather-look jacket with a bold monochrome outfit and an edgy editorial feel","leather"],
  ["Structured fashion top + trousers","a structured corset-inspired fashion top paired with tailored trousers","separates"],
  ["Jewel-tone cocktail dress","a fitted jewel-toned cocktail dress with sculptural details","cocktail"],
  ["One-shoulder top + trousers","a modern one-shoulder top paired with high-waisted tailored trousers","separates"],
  ["Black velvet evening dress","a black velvet evening dress with clean lines and refined texture","gown"],
  ["Emerald satin midi dress","an emerald satin midi dress with a bold neckline and polished drape","cocktail"],
  ["Ivory blazer dress","an ivory blazer dress with sharp tailoring and understated statement styling","suit"],
  ["Cobalt-blue statement dress","a vivid cobalt-blue statement dress with a sculpted editorial silhouette","gown"],
  ["Crimson tailored jumpsuit","a crimson tailored jumpsuit with a sharp waistline and sleek finish","jumpsuit"],
  ["Champagne satin slip dress","a champagne satin slip dress styled with a sophisticated, editorial layer","gown"],
  ["White sculptural one-piece","a crisp white sculptural one-piece with an asymmetric modern cut","jumpsuit"],
  ["Black off-shoulder fitted dress","a black off-shoulder fitted dress with a clean silhouette and elegant structure","gown"],
  ["Red blazer + black trousers","a red statement blazer layered over a simple black top with tailored black trousers","separates"],
  ["Denim-on-denim fashion set","a coordinated dark denim fashion set with a sharply styled jacket","separates"],
  ["Modern nauvari saree","a modern nauvari saree with a crisp modern drape and tasteful contemporary styling","saree"],
  ["Classic silk saree","a richly colored silk saree with a clean blouse silhouette and sophisticated draping","saree"],
  ["Satin co-ord set","a satin two-piece co-ord set with polished, fluid lines","gown"],
  ["Wide-leg tailored suit","a fashion-forward wide-leg suit with a defined shoulder and relaxed tailoring","suit"],
  ["Statement blazer + fitted dress","an oversized statement blazer layered over a fitted minimalist dress","suit"],
  ["Asymmetric knit dress","a sculptural asymmetric knit dress with a clean silhouette","cocktail"],
  ["Modern jumpsuit + belt","a modern tailored jumpsuit with a statement belt","jumpsuit"],
  ["Black sequin editorial look","a black sequin fashion look with tasteful sparkle and strong styling","gown"],
  ["Plum velvet blazer + trousers","a deep plum velvet blazer and tailored trousers","suit"],
  ["Soft pink power suit","a structured soft-pink power suit with crisp precision tailoring","suit"],
  ["Graphic monochrome outfit","a graphic monochrome outfit with contrasting tailored pieces","gown"],
  ["Leather-look skirt + jacket","a black leather-look skirt with a fitted top and tailored jacket","leather"],
  ["Satin blouse + tailored pants","a satin blouse with tailored high-waisted pants and statement styling","separates"],
  ["Red wrap dress","a sophisticated red wrap dress with a defined waist and graceful movement","cocktail"],
  ["Midnight-blue evening outfit","a midnight-blue evening outfit with sleek lines and subtle metallic accents","gown"],
  ["Minimal black column dress","a minimalist black column dress with refined shape and bold simplicity","gown"],
  ["Contemporary fusion outfit","a contemporary Indo-western fusion outfit with structured layering","saree"],
  ["Off-shoulder knit + wide-leg pants","an off-shoulder knit top with wide-leg tailored pants","separates"],
  ["Crisp shirt + statement belt","a crisp button-up shirt styled with a statement belt and tailored trousers","separates"],
  ["Dramatic cape-style evening look","a modern cape-style evening look with clean, dramatic movement","gown"],
  ["Fashion-forward jumpsuit","a fashion-forward jumpsuit with asymmetric details and refined tailoring","jumpsuit"],
  ["Sculptural top + satin skirt","a sculptural modern top paired with a flowing satin skirt","separates"],
  ["Bold color-block ensemble","a bold color-block ensemble with fashion-editorial tailoring","gown"],
  ["White ribbed racerback crop tank + vintage cutoff denim shorts","a crisp white ribbed racerback cropped tank top paired with high-waisted vintage wash denim cutoff shorts with frayed raw hems, revealing authentic waist and navel contour","separates"],
  ["Cropped graphic baby-tee + distressed frayed denim cutoffs","a vintage washed cropped graphic baby-tee with contrast collar trim paired with distressed cutoff denim shorts with subtle whiskers and frayed hem","separates"],
  ["Denim corset bustier + matching frayed micro denim shorts","a structured indigo denim corset bustier with exposed metallic brass hardware paired with coordinated low-slung micro denim cutoff shorts","separates"],
  ["Black lace-trim satin crop cami + raw-hem Levi's denim shorts","a delicate black silk-satin crop camisole with scalloped eyelash lace along the neckline paired with vintage-wash Levi's denim cutoff shorts","separates"],
  ["Asymmetric one-shoulder ribbed crop top + acid-wash denim shorts","an asymmetric one-shoulder ribbed cotton crop top paired with high-waisted 90s acid-wash denim cutoff shorts","separates"],
  ["Crochet knit halter crop top + low-rise distressed daisy dukes","a cream bohemian crochet-knit halter crop top with an open back paired with low-rise frayed denim daisy dukes","separates"],
  ["Oversized unbuttoned white shirt over crop bralette + denim shorts","a crisp oversized white cotton shirt loosely unbuttoned over a minimalist black crop bralette, paired with relaxed denim cutoffs","separates"],
  ["Structured black bandeau crop top + bleached denim cutoff jorts","a structured matte black bandeau tube top paired with relaxed knee-length bleached denim cutoff jorts with raw hems","separates"],
  ["Fitted long-sleeve crop top + high-rise raw-edge denim shorts","a seamless long-sleeve ribbed knit crop top with thumbholes paired with high-rise vintage blue denim shorts","separates"],
  ["Vintage wash denim vest + micro denim cutoff shorts","a sleeveless fitted denim trucker vest worn buttoned as a top, paired with matching micro denim cutoff shorts","separates"],
  ["Bandeau crop top + low-slung relaxed denim carpenter shorts","a minimalist charcoal stretch bandeau crop top paired with low-slung loose carpenter-style denim cutoff shorts","separates"],
  ["Off-the-shoulder knit crop top + frayed white denim shorts","a soft off-the-shoulder ribbed knit crop top paired with clean white denim cutoff shorts with gently frayed hems","separates"],
  ["Cropped leather-look moto jacket + distressed black denim shorts","a cropped black leather-look biker jacket worn over a tiny crop cami, paired with distressed black denim cutoff shorts","leather"],
  ["Square-neck ribbed cotton crop top + vintage medium-wash denim cutoffs","a fitted square-neck cotton crop top in soft cream paired with classic medium-wash denim cutoff shorts","separates"],
  ["Sheer mesh long-sleeve crop top + frayed denim shorts with western belt","a sheer black mesh long-sleeve crop top layered over a solid bandeau, paired with frayed denim shorts and a western double-buckle leather belt","leather"],
  ["Tie-front linen crop top + relaxed denim cutoff jorts","a relaxed tie-front white linen crop top exposing the midriff, paired with raw-edge denim cutoff jorts","separates"],
  ["Halter-neck cross-front crop top + vintage denim cutoff shorts","a modern black cross-front keyhole halter crop top paired with classic frayed medium-wash denim cutoffs","separates"],
  ["Scoop-neck cotton crop top + high-waisted denim shorts","a clean scoop-neck stretch cotton crop top in olive green paired with high-waisted vintage denim shorts","separates"],
  ["Deep-V open knit crop sweater + distressed denim cutoffs","a slouchy deep-V open knit crop sweater falling off one shoulder, paired with distressed vintage denim cutoff shorts","separates"],
  ["Strapless sweetheart bandeau crop + bleached frayed denim shorts","a crisp white strapless bandeau crop top with sweetheart twist detail, paired with bleached frayed denim cutoff shorts","separates"],
  ["Cropped tailored blazer + distressed denim micro shorts","a sharply tailored black blazer cropped above the waist, paired with low-rise distressed denim micro shorts","separates"],
  ["Ruched mesh strapless crop top + high-rise denim cutoff shorts","a ruched espresso-brown strapless mesh crop top paired with high-rise vintage wash denim cutoff shorts","separates"],
  ["Editorial sculptural blazer dress","a sculptural blazer dress, featuring clean editorial tailoring and realistic garment construction","suit"],
  ["Black sculptural blazer dress · Crisp tailored structure","a black sculptural blazer dress with crisp tailored structure","suit"],
  ["Deep crimson sculptural blazer dress · Elegant satin sheen","a deep crimson sculptural blazer dress with elegant satin sheen","suit"],
  ["Ruby red sculptural blazer dress · Matte crepe texture","a ruby red sculptural blazer dress with matte crepe texture","suit"],
  ["Editorial asymmetric midi dress","an asymmetric midi dress, featuring clean editorial tailoring and realistic garment construction","cocktail"],
  ["Oxblood burgundy asymmetric midi dress · Elegant satin sheen","an oxblood burgundy asymmetric midi dress with elegant satin sheen","cocktail"],
  ["Midnight blue asymmetric midi dress · Matte crepe texture","a midnight blue asymmetric midi dress with matte crepe texture","cocktail"],
  ["Emerald green asymmetric midi dress · Subtle metallic accents","an emerald green asymmetric midi dress with subtle metallic accents","cocktail"],
  ["Editorial off-shoulder column gown","an off-shoulder column gown, featuring clean editorial tailoring and realistic garment construction","gown"],
  ["Cobalt blue off-shoulder column gown · Matte crepe texture","a cobalt blue off-shoulder column gown with matte crepe texture","gown"],
  ["Ivory off-shoulder column gown · Subtle metallic accents","an ivory off-shoulder column gown with subtle metallic accents","gown"],
  ["Champagne gold off-shoulder column gown · Clean monochrome styling","a champagne gold off-shoulder column gown with clean monochrome styling","gown"],
  ["Editorial one-shoulder jumpsuit","a one-shoulder tailored jumpsuit, featuring clean editorial tailoring and realistic garment construction","jumpsuit"],
  ["Silver charcoal one-shoulder jumpsuit · Subtle metallic accents","a silver charcoal one-shoulder tailored jumpsuit with subtle metallic accents","jumpsuit"],
  ["Plum one-shoulder jumpsuit · Clean monochrome styling","a plum one-shoulder tailored jumpsuit with clean monochrome styling","jumpsuit"],
  ["Fuchsia one-shoulder jumpsuit · Sophisticated tonal layering","a fuchsia one-shoulder tailored jumpsuit with sophisticated tonal layering","jumpsuit"],
  ["Editorial wide-leg suit with a defined waist","a wide-leg suit with a defined waist, featuring clean editorial tailoring and realistic garment construction","suit"],
  ["Forest green wide-leg suit with a defined waist · Clean monochrome styling","a forest green wide-leg suit with a defined waist with clean monochrome styling","suit"],
  ["Warm chocolate wide-leg suit with a defined waist · Sophisticated tonal layering","a warm chocolate wide-leg suit with a defined waist with sophisticated tonal layering","suit"],
  ["Pearl white wide-leg suit with a defined waist · Crisp tailored structure","a pearl white wide-leg suit with a defined waist with crisp tailored structure","suit"],
  ["Editorial structured mini dress with long sleeves","a structured mini dress with long sleeves, featuring clean editorial tailoring and realistic garment construction","cocktail"],
  ["Burnt copper structured mini dress with long sleeves · Sophisticated tonal layering","a burnt copper structured mini dress with long sleeves with sophisticated tonal layering","cocktail"],
  ["Teal structured mini dress with long sleeves · Crisp tailored structure","a teal structured mini dress with long sleeves with crisp tailored structure","cocktail"],
  ["Soft rose structured mini dress with long sleeves · Elegant satin sheen","a soft rose structured mini dress with long sleeves with elegant satin sheen","cocktail"],
  ["Editorial satin wrap midi dress","a satin wrap midi dress, featuring clean editorial tailoring and realistic garment construction","cocktail"],
  ["Slate grey satin wrap midi dress · Crisp tailored structure","a slate grey satin wrap midi dress with crisp tailored structure","cocktail"],
  ["Rich aubergine satin wrap midi dress · Elegant satin sheen","a rich aubergine satin wrap midi dress with elegant satin sheen","cocktail"],
  ["Black satin wrap midi dress · Matte crepe texture","a black satin wrap midi dress with matte crepe texture","cocktail"],
  ["Editorial sleek sleeveless jumpsuit","a sleek sleeveless jumpsuit, featuring clean editorial tailoring and realistic garment construction","jumpsuit"],
  ["Deep crimson sleek sleeveless jumpsuit · Elegant satin sheen","a deep crimson sleek sleeveless jumpsuit with elegant satin sheen","jumpsuit"],
  ["Ruby red sleek sleeveless jumpsuit · Matte crepe texture","a ruby red sleek sleeveless jumpsuit with matte crepe texture","jumpsuit"],
  ["Oxblood burgundy sleek sleeveless jumpsuit · Subtle metallic accents","an oxblood burgundy sleek sleeveless jumpsuit with subtle metallic accents","jumpsuit"],
  ["Editorial draped cowl-neck dress","a draped cowl-neck dress, featuring clean editorial tailoring and realistic garment construction","gown"],
  ["Midnight blue draped cowl-neck dress · Matte crepe texture","a midnight blue draped cowl-neck dress with matte crepe texture","gown"],
  ["Emerald green draped cowl-neck dress · Subtle metallic accents","an emerald green draped cowl-neck dress with subtle metallic accents","gown"],
  ["Cobalt blue draped cowl-neck dress · Clean monochrome styling","a cobalt blue draped cowl-neck dress with clean monochrome styling","gown"],
  ["Editorial architectural peplum top with tailored trousers","an architectural peplum top with tailored trousers, featuring clean editorial tailoring and realistic garment construction","separates"],
  ["Ivory architectural peplum top with tailored trousers · Subtle metallic accents","an ivory architectural peplum top with tailored trousers with subtle metallic accents","separates"],
  ["Champagne gold architectural peplum top with tailored trousers · Clean monochrome styling","a champagne gold architectural peplum top with tailored trousers with clean monochrome styling","separates"],
  ["Silver charcoal architectural peplum top with tailored trousers · Sophisticated tonal layering","a silver charcoal architectural peplum top with tailored trousers with sophisticated tonal layering","separates"],
  ["Editorial statement waistcoat with wide-leg trousers","a statement waistcoat with wide-leg trousers, featuring clean editorial tailoring and realistic garment construction","suit"],
  ["Plum statement waistcoat with wide-leg trousers · Clean monochrome styling","a plum statement waistcoat with wide-leg trousers with clean monochrome styling","suit"],
  ["Fuchsia statement waistcoat with wide-leg trousers · Sophisticated tonal layering","a fuchsia statement waistcoat with wide-leg trousers with sophisticated tonal layering","suit"],
  ["Forest green statement waistcoat with wide-leg trousers · Crisp tailored structure","a forest green statement waistcoat with wide-leg trousers with crisp tailored structure","suit"],
  ["Editorial cropped jacket with high-waisted trousers","a cropped jacket with high-waisted trousers, featuring clean editorial tailoring and realistic garment construction","suit"],
  ["Warm chocolate cropped jacket with high-waisted trousers · Sophisticated tonal layering","a warm chocolate cropped jacket with high-waisted trousers with sophisticated tonal layering","suit"],
  ["Pearl white cropped jacket with high-waisted trousers · Crisp tailored structure","a pearl white cropped jacket with high-waisted trousers with crisp tailored structure","suit"],
  ["Burnt copper cropped jacket with high-waisted trousers · Elegant satin sheen","a burnt copper cropped jacket with high-waisted trousers with elegant satin sheen","suit"],
  ["Editorial longline vest over a fitted top and trousers","a longline vest over a fitted top and trousers, featuring clean editorial tailoring and realistic garment construction","separates"],
  ["Teal longline vest over a fitted top and trousers · Crisp tailored structure","a teal longline vest over a fitted top and trousers with crisp tailored structure","separates"],
  ["Soft rose longline vest over a fitted top and trousers · Elegant satin sheen","a soft rose longline vest over a fitted top and trousers with elegant satin sheen","separates"],
  ["Slate grey longline vest over a fitted top and trousers · Matte crepe texture","a slate grey longline vest over a fitted top and trousers with matte crepe texture","separates"],
  ["Editorial draped blouse with a sleek pencil skirt","a draped blouse with a sleek pencil skirt, featuring clean editorial tailoring and realistic garment construction","separates"],
  ["Rich aubergine draped blouse with a sleek pencil skirt · Elegant satin sheen","a rich aubergine draped blouse with a sleek pencil skirt with elegant satin sheen","separates"],
  ["Black draped blouse with a sleek pencil skirt · Matte crepe texture","a black draped blouse with a sleek pencil skirt with matte crepe texture","separates"],
  ["Deep crimson draped blouse with a sleek pencil skirt · Subtle metallic accents","a deep crimson draped blouse with a sleek pencil skirt with subtle metallic accents","separates"],
  ["Editorial off-shoulder knit with tailored wide-leg pants","an off-shoulder knit with tailored wide-leg pants, featuring clean editorial tailoring and realistic garment construction","gown"],
  ["Ruby red off-shoulder knit with tailored wide-leg pants · Matte crepe texture","a ruby red off-shoulder knit with tailored wide-leg pants with matte crepe texture","gown"],
  ["Oxblood burgundy off-shoulder knit with tailored wide-leg pants · Subtle metallic accents","an oxblood burgundy off-shoulder knit with tailored wide-leg pants with subtle metallic accents","gown"],
  ["Midnight blue off-shoulder knit with tailored wide-leg pants · Clean monochrome styling","a midnight blue off-shoulder knit with tailored wide-leg pants with clean monochrome styling","gown"],
  ["Editorial structured top with a flowing satin skirt","a structured top with a flowing satin skirt, featuring clean editorial tailoring and realistic garment construction","separates"],
  ["Emerald green structured top with a flowing satin skirt · Subtle metallic accents","an emerald green structured top with a flowing satin skirt with subtle metallic accents","separates"],
  ["Cobalt blue structured top with a flowing satin skirt · Clean monochrome styling","a cobalt blue structured top with a flowing satin skirt with clean monochrome styling","separates"],
  ["Ivory structured top with a flowing satin skirt · Sophisticated tonal layering","an ivory structured top with a flowing satin skirt with sophisticated tonal layering","separates"],
  ["Editorial modern tuxedo-inspired evening look","a modern tuxedo-inspired evening look, featuring clean editorial tailoring and realistic garment construction","suit"],
  ["Champagne gold modern tuxedo-inspired evening look · Clean monochrome styling","a champagne gold modern tuxedo-inspired evening look with clean monochrome styling","suit"],
  ["Silver charcoal modern tuxedo-inspired evening look · Sophisticated tonal layering","a silver charcoal modern tuxedo-inspired evening look with sophisticated tonal layering","suit"],
  ["Plum modern tuxedo-inspired evening look · Crisp tailored structure","a plum modern tuxedo-inspired evening look with crisp tailored structure","suit"],
  ["Editorial metallic pleated midi dress","a metallic pleated midi dress, featuring clean editorial tailoring and realistic garment construction","cocktail"],
  ["Fuchsia metallic pleated midi dress · Sophisticated tonal layering","a fuchsia metallic pleated midi dress with sophisticated tonal layering","cocktail"],
  ["Forest green metallic pleated midi dress · Crisp tailored structure","a forest green metallic pleated midi dress with crisp tailored structure","cocktail"],
  ["Warm chocolate metallic pleated midi dress · Elegant satin sheen","a warm chocolate metallic pleated midi dress with elegant satin sheen","cocktail"],
  ["Editorial minimal column dress with a sculptural neckline","a minimal column dress with a sculptural neckline, featuring clean editorial tailoring and realistic garment construction","gown"],
  ["Pearl white minimal column dress with a sculptural neckline · Crisp tailored structure","a pearl white minimal column dress with a sculptural neckline with crisp tailored structure","gown"],
  ["Burnt copper minimal column dress with a sculptural neckline · Elegant satin sheen","a burnt copper minimal column dress with a sculptural neckline with elegant satin sheen","gown"],
  ["Teal minimal column dress with a sculptural neckline · Matte crepe texture","a teal minimal column dress with a sculptural neckline with matte crepe texture","gown"],
  ["Editorial one-piece outfit with a folded asymmetric neckline","a one-piece outfit with a folded asymmetric neckline, featuring clean editorial tailoring and realistic garment construction","jumpsuit"],
  ["Soft rose one-piece outfit with a folded asymmetric neckline · Elegant satin sheen","a soft rose one-piece outfit with a folded asymmetric neckline with elegant satin sheen","jumpsuit"],
  ["Slate grey one-piece outfit with a folded asymmetric neckline · Matte crepe texture","a slate grey one-piece outfit with a folded asymmetric neckline with matte crepe texture","jumpsuit"],
  ["Rich aubergine one-piece outfit with a folded asymmetric neckline · Subtle metallic accents","a rich aubergine one-piece outfit with a folded asymmetric neckline with subtle metallic accents","jumpsuit"],
  ["Editorial statement blouse with a draped sari skirt","a statement blouse with a draped sari skirt, featuring clean editorial tailoring and realistic garment construction","saree"],
  ["Black statement blouse with a draped sari skirt · Matte crepe texture","a black statement blouse with a draped sari skirt with matte crepe texture","saree"],
  ["Deep crimson statement blouse with a draped sari skirt · Subtle metallic accents","a deep crimson statement blouse with a draped sari skirt with subtle metallic accents","saree"],
  ["Ruby red statement blouse with a draped sari skirt · Clean monochrome styling","a ruby red statement blouse with a draped sari skirt with clean monochrome styling","saree"],
  ["Editorial contemporary saree with a sleeveless blouse","a contemporary saree with a sleeveless blouse, featuring clean editorial tailoring and realistic garment construction","saree"],
  ["Oxblood burgundy contemporary saree with a sleeveless blouse · Subtle metallic accents","an oxblood burgundy contemporary saree with a sleeveless blouse with subtle metallic accents","saree"],
  ["Midnight blue contemporary saree with a sleeveless blouse · Clean monochrome styling","a midnight blue contemporary saree with a sleeveless blouse with clean monochrome styling","saree"],
  ["Emerald green contemporary saree with a sleeveless blouse · Sophisticated tonal layering","an emerald green contemporary saree with a sleeveless blouse with sophisticated tonal layering","saree"],
  ["Editorial modern fusion tunic with tailored trousers","a modern fusion tunic with tailored trousers, featuring clean editorial tailoring and realistic garment construction","saree"],
  ["Cobalt blue modern fusion tunic with tailored trousers · Clean monochrome styling","a cobalt blue modern fusion tunic with tailored trousers with clean monochrome styling","saree"],
  ["Ivory modern fusion tunic with tailored trousers · Sophisticated tonal layering","an ivory modern fusion tunic with tailored trousers with sophisticated tonal layering","saree"],
  ["Champagne gold modern fusion tunic with tailored trousers · Crisp tailored structure","a champagne gold modern fusion tunic with tailored trousers with crisp tailored structure","saree"],
  ["Editorial structured jacket over a monochrome co-ord","a structured jacket over a monochrome co-ord, featuring clean editorial tailoring and realistic garment construction","gown"],
  ["Silver charcoal structured jacket over a monochrome co-ord · Sophisticated tonal layering","a silver charcoal structured jacket over a monochrome co-ord with sophisticated tonal layering","gown"],
  ["Plum structured jacket over a monochrome co-ord · Crisp tailored structure","a plum structured jacket over a monochrome co-ord with crisp tailored structure","gown"],
  ["Fuchsia structured jacket over a monochrome co-ord · Elegant satin sheen","a fuchsia structured jacket over a monochrome co-ord with elegant satin sheen","gown"],
  ["Editorial fitted knit dress with a dramatic side detail","a fitted knit dress with a dramatic side detail, featuring clean editorial tailoring and realistic garment construction","cocktail"],
  ["Forest green fitted knit dress with a dramatic side detail · Crisp tailored structure","a forest green fitted knit dress with a dramatic side detail with crisp tailored structure","cocktail"],
  ["Warm chocolate fitted knit dress with a dramatic side detail · Elegant satin sheen","a warm chocolate fitted knit dress with a dramatic side detail with elegant satin sheen","cocktail"],
  ["Pearl white fitted knit dress with a dramatic side detail · Matte crepe texture","a pearl white fitted knit dress with a dramatic side detail with matte crepe texture","cocktail"],
  ["Editorial satin shirt with fluid tailored trousers","a satin shirt with fluid tailored trousers, featuring clean editorial tailoring and realistic garment construction","separates"],
  ["Burnt copper satin shirt with fluid tailored trousers · Elegant satin sheen","a burnt copper satin shirt with fluid tailored trousers with elegant satin sheen","separates"],
  ["Teal satin shirt with fluid tailored trousers · Matte crepe texture","a teal satin shirt with fluid tailored trousers with matte crepe texture","separates"],
  ["Soft rose satin shirt with fluid tailored trousers · Subtle metallic accents","a soft rose satin shirt with fluid tailored trousers with subtle metallic accents","separates"],
  ["Editorial belted utility jumpsuit styled editorially","a belted utility jumpsuit, featuring clean editorial tailoring and realistic garment construction","jumpsuit"],
  ["Slate grey belted utility jumpsuit styled editorially · Matte crepe texture","a slate grey belted utility jumpsuit styled editorially with matte crepe texture","jumpsuit"],
  ["Rich aubergine belted utility jumpsuit styled editorially · Subtle metallic accents","a rich aubergine belted utility jumpsuit styled editorially with subtle metallic accents","jumpsuit"],
  ["Black belted utility jumpsuit styled editorially · Clean monochrome styling","a black belted utility jumpsuit styled editorially with clean monochrome styling","jumpsuit"],
  ["Editorial longline blazer with a clean fitted dress","a longline blazer with a clean fitted dress, featuring clean editorial tailoring and realistic garment construction","suit"],
  ["Deep crimson longline blazer with a clean fitted dress · Subtle metallic accents","a deep crimson longline blazer with a clean fitted dress with subtle metallic accents","suit"],
  ["Ruby red longline blazer with a clean fitted dress · Clean monochrome styling","a ruby red longline blazer with a clean fitted dress with clean monochrome styling","suit"],
  ["Oxblood burgundy longline blazer with a clean fitted dress · Sophisticated tonal layering","an oxblood burgundy longline blazer with a clean fitted dress with sophisticated tonal layering","suit"],
  ["Editorial sleek halter-neck evening jumpsuit","a sleek halter-neck evening jumpsuit, featuring clean editorial tailoring and realistic garment construction","jumpsuit"],
  ["Midnight blue sleek halter-neck evening jumpsuit · Clean monochrome styling","a midnight blue sleek halter-neck evening jumpsuit with clean monochrome styling","jumpsuit"],
  ["Emerald green sleek halter-neck evening jumpsuit · Sophisticated tonal layering","an emerald green sleek halter-neck evening jumpsuit with sophisticated tonal layering","jumpsuit"],
  ["Cobalt blue sleek halter-neck evening jumpsuit · Crisp tailored structure","a cobalt blue sleek halter-neck evening jumpsuit with crisp tailored structure","jumpsuit"],
  ["Editorial contemporary cape-sleeve dress","a contemporary cape-sleeve dress, featuring clean editorial tailoring and realistic garment construction","gown"],
  ["Ivory contemporary cape-sleeve dress · Sophisticated tonal layering","an ivory contemporary cape-sleeve dress with sophisticated tonal layering","gown"],
  ["Champagne gold contemporary cape-sleeve dress · Crisp tailored structure","a champagne gold contemporary cape-sleeve dress with crisp tailored structure","gown"],
  ["Silver charcoal contemporary cape-sleeve dress · Elegant satin sheen","a silver charcoal contemporary cape-sleeve dress with elegant satin sheen","gown"],
  ["Editorial dramatic wrap jacket with straight-leg trousers","a dramatic wrap jacket with straight-leg trousers, featuring clean editorial tailoring and realistic garment construction","suit"],
  ["Editorial modern dhoti-style draped set with a structured top","a modern dhoti-style draped set with a structured top, featuring clean editorial tailoring and realistic garment construction","saree"],
  ["Editorial saree-inspired draped one-piece","a saree-inspired draped one-piece, featuring clean editorial tailoring and realistic garment construction","saree"],
  ["Editorial dark denim fitted jacket and coordinated jeans","a dark denim fitted jacket and coordinated jeans, featuring clean editorial tailoring and realistic garment construction","separates"],
  ["Editorial cropped tailored jacket with a high-waisted midi skirt","a cropped tailored jacket with a high-waisted midi skirt, featuring clean editorial tailoring and realistic garment construction","separates"],
  ["Editorial asymmetric tunic over cigarette trousers","an asymmetric tunic over cigarette trousers, featuring clean editorial tailoring and realistic garment construction","suit"],
  ["Editorial sleeveless waistcoat with a fluid maxi skirt","a sleeveless waistcoat with a fluid maxi skirt, featuring clean editorial tailoring and realistic garment construction","separates"],
  ["Editorial minimalist matching set with a statement neckline","a minimalist matching set with a statement neckline, featuring clean editorial tailoring and realistic garment construction","gown"],
  ["Editorial pleated wide-leg jumpsuit with a belted waist","a pleated wide-leg jumpsuit with a belted waist, featuring clean editorial tailoring and realistic garment construction","jumpsuit"],
  ["Editorial satin blazer with an elegant monochrome base","a satin blazer with an elegant monochrome base, featuring clean editorial tailoring and realistic garment construction","suit"],
  ["Asymmetric cutout monokini in black","a bold high-fashion asymmetric cutout monokini in matte black with high-cut hips and architectural torso strap","swim"],
  ["Plunging metallic gold monokini","a striking metallic gold monokini with a plunging neckline, high-cut leg and polished brass hardware accents","swim"],
  ["Cut-out one-piece swimsuit with gold ring","an editorial black cutout one-piece swimsuit connected by a sculptural gold ring at the midriff","swim"],
  ["Strapless corset monokini with sheer mesh","a high-concept strapless corset monokini featuring sheer mesh waist panels and a defined bustier silhouette","swim"],
  ["High-neck open-back halter monokini","a sleek high-neck open-back halter monokini in liquid midnight-blue satin fabric","swim"],
  ["Deep-V wrap monokini in crimson","a dramatic crimson deep-V wrap monokini with a contrasting tortoiseshell side buckle","swim"],
  ["Geometric bandage cutout monokini","a modern bandage-style monokini with geometric cross-body straps and high-fashion minimalism","swim"],
  ["Liquid silk slip gown with thigh-high slit","a backless liquid silk slip gown in champagne with a draped cowl neckline and a dramatic thigh-high slit","gown"],
  ["Plunging backless halter jumpsuit","a tailored plunging halter jumpsuit in deep emerald satin with wide-leg trousers and an open back","jumpsuit"],
  ["Sheer lace catsuit under oversized blazer","a sheer floral lace catsuit layered daringly beneath a sharply tailored oversized black power blazer","jumpsuit"],
  ["Metallic chrome breastplate + palazzo pants","a futuristic sculpted chrome metallic breastplate corset paired with fluid high-waisted black palazzo pants","separates"],
  ["Wet-look leatherette belted trench","a wet-look leatherette trench coat belted tightly at the waist with an open collarbone plunge","leather"],
  ["Backless halter gown in crimson lamé","a backless draped halter column gown in shimmering crimson metallic lamé with fluid movement","gown"],
  ["Contemporary sheer-draped saree with corset blouse","a contemporary sheer-draped saree paired with a structured strapless corset blouse and modern styling","saree"],
  ["Sculptural peplum jacket with bare plunge","a sculptural peplum jacket worn with a bare plunge neckline and tailored cigarette trousers","suit"],
  ["Draped chainmail halter top + tailored pants","a shimmering liquid-silver chainmail halter top paired with high-waisted tailored black trousers","separates"],
  ["Tailored open-front power suit + body chain","a sharply tailored open-front black power suit styled over a bare chest with an intricate gold body chain","suit"],
  ["Corseted latex-look midi dress","a sleek corseted latex-look midi dress in oxblood with architectural cup details and clean lines","leather"],
  ["One-shoulder cutout evening dress","a modern one-shoulder evening dress featuring an asymmetric rib cutout and floor-length column drape","gown"],
  ["Sheer mesh illusion gown with velvet panels","a dramatic sheer mesh illusion gown with sculptural black velvet contour panels","gown"],
  ["Sculptural folded origami cocktail dress","an avant-garde origami-folded cocktail dress with bold angular hips and a clean neckline","cocktail"],
  ["High-cut velvet bodysuit + wide-leg trousers","a luxurious deep plum velvet bodysuit with a plunging neckline tucked into wide-leg satin trousers","jumpsuit"],
  ["Scarlet red sculptural blazer dress / variation 1","a scarlet red sculptural blazer dress with a clean architectural line","suit"],
  ["Burnished copper sculptural blazer dress / variation 2","a burnished copper sculptural blazer dress with a refined draped finish","suit"],
  ["Rich plum sculptural blazer dress / variation 3","a rich plum sculptural blazer dress with high-contrast monochrome accents","suit"],
  ["Dark chocolate sculptural blazer dress / variation 4","a dark chocolate sculptural blazer dress with subtle tonal garment accents","suit"],
  ["Deep sapphire asymmetric midi dress / variation 1","a deep sapphire asymmetric midi dress with a refined draped finish","cocktail"],
  ["Smoky mauve asymmetric midi dress / variation 2","a smoky mauve asymmetric midi dress with high-contrast monochrome accents","cocktail"],
  ["Metallic pewter asymmetric midi dress / variation 3","a metallic pewter asymmetric midi dress with subtle tonal garment accents","cocktail"],
  ["Warm sand asymmetric midi dress / variation 4","a warm sand asymmetric midi dress with sharp tailoring and a relaxed attitude","cocktail"],
  ["Moss green off-shoulder column gown / variation 1","a moss green off-shoulder column gown with high-contrast monochrome accents","gown"],
  ["Soft ivory off-shoulder column gown / variation 2","a soft ivory off-shoulder column gown with subtle tonal garment accents","gown"],
  ["Midnight teal off-shoulder column gown / variation 3","a midnight teal off-shoulder column gown with sharp tailoring and a relaxed attitude","gown"],
  ["Dark cherry off-shoulder column gown / variation 4","a dark cherry off-shoulder column gown with an editorial asymmetric detail","gown"],
  ["Rich plum one-shoulder jumpsuit / variation 1","a rich plum one-shoulder tailored jumpsuit with subtle tonal garment accents","jumpsuit"],
  ["Dark chocolate one-shoulder jumpsuit / variation 2","a dark chocolate one-shoulder tailored jumpsuit with sharp tailoring and a relaxed attitude","jumpsuit"],
  ["Crimson one-shoulder jumpsuit / variation 3","a crimson one-shoulder tailored jumpsuit with an editorial asymmetric detail","jumpsuit"],
  ["Graphite one-shoulder jumpsuit / variation 4","a graphite one-shoulder tailored jumpsuit with a clean architectural line","jumpsuit"],
  ["Metallic pewter wide-leg suit with a defined waist / variation 1","a metallic pewter wide-leg suit with a defined waist with sharp tailoring and a relaxed attitude","suit"],
  ["Warm sand wide-leg suit with a defined waist / variation 2","a warm sand wide-leg suit with a defined waist with an editorial asymmetric detail","suit"],
  ["Antique gold wide-leg suit with a defined waist / variation 3","an antique gold wide-leg suit with a defined waist with a clean architectural line","suit"],
  ["Jade green wide-leg suit with a defined waist / variation 4","a jade green wide-leg suit with a defined waist with a refined draped finish","suit"],
  ["Midnight teal structured mini dress with long sleeves / variation 1","a midnight teal structured mini dress with long sleeves with an editorial asymmetric detail","cocktail"],
  ["Dark cherry structured mini dress with long sleeves / variation 2","a dark cherry structured mini dress with long sleeves with a clean architectural line","cocktail"],
  ["Orchid purple structured mini dress with long sleeves / variation 3","an orchid purple structured mini dress with long sleeves with a refined draped finish","cocktail"],
  ["Silver-blue structured mini dress with long sleeves / variation 4","a silver-blue structured mini dress with long sleeves with high-contrast monochrome accents","cocktail"],
  ["Crimson satin wrap midi dress / variation 1","a crimson satin wrap midi dress with a clean architectural line","cocktail"],
  ["Graphite satin wrap midi dress / variation 2","a graphite satin wrap midi dress with a refined draped finish","cocktail"],
  ["Rose beige satin wrap midi dress / variation 3","a rose beige satin wrap midi dress with high-contrast monochrome accents","cocktail"],
  ["Ink black satin wrap midi dress / variation 4","an ink black satin wrap midi dress with subtle tonal garment accents","cocktail"],
  ["Antique gold sleek sleeveless jumpsuit / variation 1","an antique gold sleek sleeveless jumpsuit with a refined draped finish","jumpsuit"],
  ["Jade green sleek sleeveless jumpsuit / variation 2","a jade green sleek sleeveless jumpsuit with high-contrast monochrome accents","jumpsuit"],
  ["Scarlet red sleek sleeveless jumpsuit / variation 3","a scarlet red sleek sleeveless jumpsuit with subtle tonal garment accents","jumpsuit"],
  ["Burnished copper sleek sleeveless jumpsuit / variation 4","a burnished copper sleek sleeveless jumpsuit with sharp tailoring and a relaxed attitude","jumpsuit"],
  ["Orchid purple draped cowl-neck dress / variation 1","an orchid purple draped cowl-neck dress with high-contrast monochrome accents","gown"],
  ["Silver-blue draped cowl-neck dress / variation 2","a silver-blue draped cowl-neck dress with subtle tonal garment accents","gown"],
  ["Deep sapphire draped cowl-neck dress / variation 3","a deep sapphire draped cowl-neck dress with sharp tailoring and a relaxed attitude","gown"],
  ["Smoky mauve draped cowl-neck dress / variation 4","a smoky mauve draped cowl-neck dress with an editorial asymmetric detail","gown"],
  ["Rose beige architectural peplum top with tailored trousers / variation 1","a rose beige architectural peplum top with tailored trousers with subtle tonal garment accents","separates"],
  ["Ink black architectural peplum top with tailored trousers / variation 2","an ink black architectural peplum top with tailored trousers with sharp tailoring and a relaxed attitude","separates"],
  ["Moss green architectural peplum top with tailored trousers / variation 3","a moss green architectural peplum top with tailored trousers with an editorial asymmetric detail","separates"],
  ["Soft ivory architectural peplum top with tailored trousers / variation 4","a soft ivory architectural peplum top with tailored trousers with a clean architectural line","separates"],
  ["Scarlet red statement waistcoat with wide-leg trousers / variation 1","a scarlet red statement waistcoat with wide-leg trousers with sharp tailoring and a relaxed attitude","suit"],
  ["Burnished copper statement waistcoat with wide-leg trousers / variation 2","a burnished copper statement waistcoat with wide-leg trousers with an editorial asymmetric detail","suit"],
  ["Rich plum statement waistcoat with wide-leg trousers / variation 3","a rich plum statement waistcoat with wide-leg trousers with a clean architectural line","suit"],
  ["Dark chocolate statement waistcoat with wide-leg trousers / variation 4","a dark chocolate statement waistcoat with wide-leg trousers with a refined draped finish","suit"],
  ["Deep sapphire cropped jacket with high-waisted trousers / variation 1","a deep sapphire cropped jacket with high-waisted trousers with an editorial asymmetric detail","suit"],
  ["Smoky mauve cropped jacket with high-waisted trousers / variation 2","a smoky mauve cropped jacket with high-waisted trousers with a clean architectural line","suit"],
  ["Metallic pewter cropped jacket with high-waisted trousers / variation 3","a metallic pewter cropped jacket with high-waisted trousers with a refined draped finish","suit"],
  ["Warm sand cropped jacket with high-waisted trousers / variation 4","a warm sand cropped jacket with high-waisted trousers with high-contrast monochrome accents","suit"],
  ["Moss green longline vest over a fitted top and trousers / variation 1","a moss green longline vest over a fitted top and trousers with a clean architectural line","separates"],
  ["Soft ivory longline vest over a fitted top and trousers / variation 2","a soft ivory longline vest over a fitted top and trousers with a refined draped finish","separates"],
  ["Midnight teal longline vest over a fitted top and trousers / variation 3","a midnight teal longline vest over a fitted top and trousers with high-contrast monochrome accents","separates"],
  ["Dark cherry longline vest over a fitted top and trousers / variation 4","a dark cherry longline vest over a fitted top and trousers with subtle tonal garment accents","separates"],
  ["Rich plum draped blouse with a sleek pencil skirt / variation 1","a rich plum draped blouse with a sleek pencil skirt with a refined draped finish","separates"],
  ["Dark chocolate draped blouse with a sleek pencil skirt / variation 2","a dark chocolate draped blouse with a sleek pencil skirt with high-contrast monochrome accents","separates"],
  ["Crimson draped blouse with a sleek pencil skirt / variation 3","a crimson draped blouse with a sleek pencil skirt with subtle tonal garment accents","separates"],
  ["Graphite draped blouse with a sleek pencil skirt / variation 4","a graphite draped blouse with a sleek pencil skirt with sharp tailoring and a relaxed attitude","separates"],
  ["Metallic pewter off-shoulder knit with tailored wide-leg pants / variation 1","a metallic pewter off-shoulder knit with tailored wide-leg pants with high-contrast monochrome accents","gown"],
  ["Warm sand off-shoulder knit with tailored wide-leg pants / variation 2","a warm sand off-shoulder knit with tailored wide-leg pants with subtle tonal garment accents","gown"],
  ["Antique gold off-shoulder knit with tailored wide-leg pants / variation 3","an antique gold off-shoulder knit with tailored wide-leg pants with sharp tailoring and a relaxed attitude","gown"],
  ["Jade green off-shoulder knit with tailored wide-leg pants / variation 4","a jade green off-shoulder knit with tailored wide-leg pants with an editorial asymmetric detail","gown"],
  ["Midnight teal structured top with a flowing satin skirt / variation 1","a midnight teal structured top with a flowing satin skirt with subtle tonal garment accents","separates"],
  ["Dark cherry structured top with a flowing satin skirt / variation 2","a dark cherry structured top with a flowing satin skirt with sharp tailoring and a relaxed attitude","separates"],
  ["Orchid purple structured top with a flowing satin skirt / variation 3","an orchid purple structured top with a flowing satin skirt with an editorial asymmetric detail","separates"],
  ["Silver-blue structured top with a flowing satin skirt / variation 4","a silver-blue structured top with a flowing satin skirt with a clean architectural line","separates"],
  ["Crimson modern tuxedo-inspired evening look / variation 1","a crimson modern tuxedo-inspired evening look with sharp tailoring and a relaxed attitude","suit"],
  ["Graphite modern tuxedo-inspired evening look / variation 2","a graphite modern tuxedo-inspired evening look with an editorial asymmetric detail","suit"],
  ["Rose beige modern tuxedo-inspired evening look / variation 3","a rose beige modern tuxedo-inspired evening look with a clean architectural line","suit"],
  ["Ink black modern tuxedo-inspired evening look / variation 4","an ink black modern tuxedo-inspired evening look with a refined draped finish","suit"],
  ["Antique gold metallic pleated midi dress / variation 1","an antique gold metallic pleated midi dress with an editorial asymmetric detail","cocktail"],
  ["Jade green metallic pleated midi dress / variation 2","a jade green metallic pleated midi dress with a clean architectural line","cocktail"],
  ["Scarlet red metallic pleated midi dress / variation 3","a scarlet red metallic pleated midi dress with a refined draped finish","cocktail"],
  ["Burnished copper metallic pleated midi dress / variation 4","a burnished copper metallic pleated midi dress with high-contrast monochrome accents","cocktail"],
  ["Orchid purple minimal column dress with a sculptural neckline / variation 1","an orchid purple minimal column dress with a sculptural neckline with a clean architectural line","gown"],
  ["Silver-blue minimal column dress with a sculptural neckline / variation 2","a silver-blue minimal column dress with a sculptural neckline with a refined draped finish","gown"],
  ["Deep sapphire minimal column dress with a sculptural neckline / variation 3","a deep sapphire minimal column dress with a sculptural neckline with high-contrast monochrome accents","gown"],
  ["Smoky mauve minimal column dress with a sculptural neckline / variation 4","a smoky mauve minimal column dress with a sculptural neckline with subtle tonal garment accents","gown"],
  ["Rose beige one-piece outfit with a folded asymmetric neckline / variation 1","a rose beige one-piece outfit with a folded asymmetric neckline with a refined draped finish","jumpsuit"],
  ["Ink black one-piece outfit with a folded asymmetric neckline / variation 2","an ink black one-piece outfit with a folded asymmetric neckline with high-contrast monochrome accents","jumpsuit"],
  ["Moss green one-piece outfit with a folded asymmetric neckline / variation 3","a moss green one-piece outfit with a folded asymmetric neckline with subtle tonal garment accents","jumpsuit"],
  ["Soft ivory one-piece outfit with a folded asymmetric neckline / variation 4","a soft ivory one-piece outfit with a folded asymmetric neckline with sharp tailoring and a relaxed attitude","jumpsuit"],
  ["Scarlet red statement blouse with a draped sari skirt / variation 1","a scarlet red statement blouse with a draped sari skirt with high-contrast monochrome accents","saree"],
  ["Burnished copper statement blouse with a draped sari skirt / variation 2","a burnished copper statement blouse with a draped sari skirt with subtle tonal garment accents","saree"],
  ["Rich plum statement blouse with a draped sari skirt / variation 3","a rich plum statement blouse with a draped sari skirt with sharp tailoring and a relaxed attitude","saree"],
  ["Dark chocolate statement blouse with a draped sari skirt / variation 4","a dark chocolate statement blouse with a draped sari skirt with an editorial asymmetric detail","saree"],
  ["Deep sapphire contemporary saree with a sleeveless blouse / variation 1","a deep sapphire contemporary saree with a sleeveless blouse with subtle tonal garment accents","saree"],
  ["Smoky mauve contemporary saree with a sleeveless blouse / variation 2","a smoky mauve contemporary saree with a sleeveless blouse with sharp tailoring and a relaxed attitude","saree"],
  ["Metallic pewter contemporary saree with a sleeveless blouse / variation 3","a metallic pewter contemporary saree with a sleeveless blouse with an editorial asymmetric detail","saree"],
  ["Warm sand contemporary saree with a sleeveless blouse / variation 4","a warm sand contemporary saree with a sleeveless blouse with a clean architectural line","saree"],
  ["Moss green modern fusion tunic with tailored trousers / variation 1","a moss green modern fusion tunic with tailored trousers with sharp tailoring and a relaxed attitude","saree"],
  ["Soft ivory modern fusion tunic with tailored trousers / variation 2","a soft ivory modern fusion tunic with tailored trousers with an editorial asymmetric detail","saree"],
  ["Midnight teal modern fusion tunic with tailored trousers / variation 3","a midnight teal modern fusion tunic with tailored trousers with a clean architectural line","saree"],
  ["Dark cherry modern fusion tunic with tailored trousers / variation 4","a dark cherry modern fusion tunic with tailored trousers with a refined draped finish","saree"],
  ["Rich plum structured jacket over a monochrome co-ord / variation 1","a rich plum structured jacket over a monochrome co-ord with an editorial asymmetric detail","gown"],
  ["Dark chocolate structured jacket over a monochrome co-ord / variation 2","a dark chocolate structured jacket over a monochrome co-ord with a clean architectural line","gown"],
  ["Crimson structured jacket over a monochrome co-ord / variation 3","a crimson structured jacket over a monochrome co-ord with a refined draped finish","gown"],
  ["Graphite structured jacket over a monochrome co-ord / variation 4","a graphite structured jacket over a monochrome co-ord with high-contrast monochrome accents","gown"],
  ["Metallic pewter fitted knit dress with a dramatic side detail / variation 1","a metallic pewter fitted knit dress with a dramatic side detail with a clean architectural line","cocktail"],
  ["Warm sand fitted knit dress with a dramatic side detail / variation 2","a warm sand fitted knit dress with a dramatic side detail with a refined draped finish","cocktail"],
  ["Antique gold fitted knit dress with a dramatic side detail / variation 3","an antique gold fitted knit dress with a dramatic side detail with high-contrast monochrome accents","cocktail"],
  ["Jade green fitted knit dress with a dramatic side detail / variation 4","a jade green fitted knit dress with a dramatic side detail with subtle tonal garment accents","cocktail"],
  ["Midnight teal satin shirt with fluid tailored trousers / variation 1","a midnight teal satin shirt with fluid tailored trousers with a refined draped finish","separates"],
  ["Dark cherry satin shirt with fluid tailored trousers / variation 2","a dark cherry satin shirt with fluid tailored trousers with high-contrast monochrome accents","separates"],
  ["Orchid purple satin shirt with fluid tailored trousers / variation 3","an orchid purple satin shirt with fluid tailored trousers with subtle tonal garment accents","separates"],
  ["Silver-blue satin shirt with fluid tailored trousers / variation 4","a silver-blue satin shirt with fluid tailored trousers with sharp tailoring and a relaxed attitude","separates"],
  ["Crimson belted utility jumpsuit styled editorially / variation 1","a crimson belted utility jumpsuit styled editorially with high-contrast monochrome accents","jumpsuit"],
  ["Graphite belted utility jumpsuit styled editorially / variation 2","a graphite belted utility jumpsuit styled editorially with subtle tonal garment accents","jumpsuit"],
  ["Rose beige belted utility jumpsuit styled editorially / variation 3","a rose beige belted utility jumpsuit styled editorially with sharp tailoring and a relaxed attitude","jumpsuit"],
  ["Ink black belted utility jumpsuit styled editorially / variation 4","an ink black belted utility jumpsuit styled editorially with an editorial asymmetric detail","jumpsuit"],
  ["Antique gold longline blazer with a clean fitted dress / variation 1","an antique gold longline blazer with a clean fitted dress with subtle tonal garment accents","suit"],
  ["Jade green longline blazer with a clean fitted dress / variation 2","a jade green longline blazer with a clean fitted dress with sharp tailoring and a relaxed attitude","suit"],
  ["Scarlet red longline blazer with a clean fitted dress / variation 3","a scarlet red longline blazer with a clean fitted dress with an editorial asymmetric detail","suit"],
  ["Burnished copper longline blazer with a clean fitted dress / variation 4","a burnished copper longline blazer with a clean fitted dress with a clean architectural line","suit"],
  ["Orchid purple sleek halter-neck evening jumpsuit / variation 1","an orchid purple sleek halter-neck evening jumpsuit with sharp tailoring and a relaxed attitude","jumpsuit"],
  ["Silver-blue sleek halter-neck evening jumpsuit / variation 2","a silver-blue sleek halter-neck evening jumpsuit with an editorial asymmetric detail","jumpsuit"],
  ["Deep sapphire sleek halter-neck evening jumpsuit / variation 3","a deep sapphire sleek halter-neck evening jumpsuit with a clean architectural line","jumpsuit"],
  ["Smoky mauve sleek halter-neck evening jumpsuit / variation 4","a smoky mauve sleek halter-neck evening jumpsuit with a refined draped finish","jumpsuit"],
  ["Rose beige contemporary cape-sleeve dress / variation 1","a rose beige contemporary cape-sleeve dress with an editorial asymmetric detail","gown"],
  ["Ink black contemporary cape-sleeve dress / variation 2","an ink black contemporary cape-sleeve dress with a clean architectural line","gown"],
  ["Moss green contemporary cape-sleeve dress / variation 3","a moss green contemporary cape-sleeve dress with a refined draped finish","gown"],
  ["Soft ivory contemporary cape-sleeve dress / variation 4","a soft ivory contemporary cape-sleeve dress with high-contrast monochrome accents","gown"],
  ["Scarlet red dramatic wrap jacket with straight-leg trousers / variation 1","a scarlet red dramatic wrap jacket with straight-leg trousers with a clean architectural line","suit"],
  ["Burnished copper dramatic wrap jacket with straight-leg trousers / variation 2","a burnished copper dramatic wrap jacket with straight-leg trousers with a refined draped finish","suit"],
  ["Rich plum dramatic wrap jacket with straight-leg trousers / variation 3","a rich plum dramatic wrap jacket with straight-leg trousers with high-contrast monochrome accents","suit"],
  ["Dark chocolate dramatic wrap jacket with straight-leg trousers / variation 4","a dark chocolate dramatic wrap jacket with straight-leg trousers with subtle tonal garment accents","suit"],
  ["Deep sapphire modern dhoti-style draped set with a structured top / variation 1","a deep sapphire modern dhoti-style draped set with a structured top with a refined draped finish","saree"],
  ["Smoky mauve modern dhoti-style draped set with a structured top / variation 2","a smoky mauve modern dhoti-style draped set with a structured top with high-contrast monochrome accents","saree"],
  ["Metallic pewter modern dhoti-style draped set with a structured top / variation 3","a metallic pewter modern dhoti-style draped set with a structured top with subtle tonal garment accents","saree"],
  ["Warm sand modern dhoti-style draped set with a structured top / variation 4","a warm sand modern dhoti-style draped set with a structured top with sharp tailoring and a relaxed attitude","saree"],
  ["Moss green saree-inspired draped one-piece / variation 1","a moss green saree-inspired draped one-piece with high-contrast monochrome accents","saree"],
  ["Soft ivory saree-inspired draped one-piece / variation 2","a soft ivory saree-inspired draped one-piece with subtle tonal garment accents","saree"],
  ["Midnight teal saree-inspired draped one-piece / variation 3","a midnight teal saree-inspired draped one-piece with sharp tailoring and a relaxed attitude","saree"],
  ["Dark cherry saree-inspired draped one-piece / variation 4","a dark cherry saree-inspired draped one-piece with an editorial asymmetric detail","saree"],
  ["Rich plum dark denim fitted jacket and coordinated jeans / variation 1","a rich plum dark denim fitted jacket and coordinated jeans with subtle tonal garment accents","separates"],
  ["Dark chocolate dark denim fitted jacket and coordinated jeans / variation 2","a dark chocolate dark denim fitted jacket and coordinated jeans with sharp tailoring and a relaxed attitude","separates"],
  ["Crimson dark denim fitted jacket and coordinated jeans / variation 3","a crimson dark denim fitted jacket and coordinated jeans with an editorial asymmetric detail","separates"],
  ["Graphite dark denim fitted jacket and coordinated jeans / variation 4","a graphite dark denim fitted jacket and coordinated jeans with a clean architectural line","separates"],
  ["Metallic pewter cropped tailored jacket with a high-waisted midi skirt / variation 1","a metallic pewter cropped tailored jacket with a high-waisted midi skirt with sharp tailoring and a relaxed attitude","separates"],
  ["Warm sand cropped tailored jacket with a high-waisted midi skirt / variation 2","a warm sand cropped tailored jacket with a high-waisted midi skirt with an editorial asymmetric detail","separates"],
  ["Antique gold cropped tailored jacket with a high-waisted midi skirt / variation 3","an antique gold cropped tailored jacket with a high-waisted midi skirt with a clean architectural line","separates"],
  ["Jade green cropped tailored jacket with a high-waisted midi skirt / variation 4","a jade green cropped tailored jacket with a high-waisted midi skirt with a refined draped finish","separates"],
  ["Midnight teal asymmetric tunic over cigarette trousers / variation 1","a midnight teal asymmetric tunic over cigarette trousers with an editorial asymmetric detail","suit"],
  ["Dark cherry asymmetric tunic over cigarette trousers / variation 2","a dark cherry asymmetric tunic over cigarette trousers with a clean architectural line","suit"],
  ["Orchid purple asymmetric tunic over cigarette trousers / variation 3","an orchid purple asymmetric tunic over cigarette trousers with a refined draped finish","suit"],
  ["Silver-blue asymmetric tunic over cigarette trousers / variation 4","a silver-blue asymmetric tunic over cigarette trousers with high-contrast monochrome accents","suit"],
  ["Crimson sleeveless waistcoat with a fluid maxi skirt / variation 1","a crimson sleeveless waistcoat with a fluid maxi skirt with a clean architectural line","separates"],
  ["Graphite sleeveless waistcoat with a fluid maxi skirt / variation 2","a graphite sleeveless waistcoat with a fluid maxi skirt with a refined draped finish","separates"],
  ["Rose beige sleeveless waistcoat with a fluid maxi skirt / variation 3","a rose beige sleeveless waistcoat with a fluid maxi skirt with high-contrast monochrome accents","separates"],
  ["Ink black sleeveless waistcoat with a fluid maxi skirt / variation 4","an ink black sleeveless waistcoat with a fluid maxi skirt with subtle tonal garment accents","separates"],
  ["Antique gold minimalist matching set with a statement neckline / variation 1","an antique gold minimalist matching set with a statement neckline with a refined draped finish","gown"],
  ["Jade green minimalist matching set with a statement neckline / variation 2","a jade green minimalist matching set with a statement neckline with high-contrast monochrome accents","gown"],
  ["Scarlet red minimalist matching set with a statement neckline / variation 3","a scarlet red minimalist matching set with a statement neckline with subtle tonal garment accents","gown"],
  ["Burnished copper minimalist matching set with a statement neckline / variation 4","a burnished copper minimalist matching set with a statement neckline with sharp tailoring and a relaxed attitude","gown"],
  ["Orchid purple pleated wide-leg jumpsuit with a belted waist / variation 1","an orchid purple pleated wide-leg jumpsuit with a belted waist with high-contrast monochrome accents","jumpsuit"],
  ["Silver-blue pleated wide-leg jumpsuit with a belted waist / variation 2","a silver-blue pleated wide-leg jumpsuit with a belted waist with subtle tonal garment accents","jumpsuit"],
  ["Deep sapphire pleated wide-leg jumpsuit with a belted waist / variation 3","a deep sapphire pleated wide-leg jumpsuit with a belted waist with sharp tailoring and a relaxed attitude","jumpsuit"],
  ["Smoky mauve pleated wide-leg jumpsuit with a belted waist / variation 4","a smoky mauve pleated wide-leg jumpsuit with a belted waist with an editorial asymmetric detail","jumpsuit"],
  ["Rose beige satin blazer with an elegant monochrome base / variation 1","a rose beige satin blazer with an elegant monochrome base with subtle tonal garment accents","suit"],
  ["Ink black satin blazer with an elegant monochrome base / variation 2","an ink black satin blazer with an elegant monochrome base with sharp tailoring and a relaxed attitude","suit"],
  ["Moss green satin blazer with an elegant monochrome base / variation 3","a moss green satin blazer with an elegant monochrome base with an editorial asymmetric detail","suit"],
  ["Soft ivory satin blazer with an elegant monochrome base / variation 4","a soft ivory satin blazer with an elegant monochrome base with a clean architectural line","suit"],
  ["Liquid-silk champagne slip dress","a champagne liquid-silk slip dress clinging closely to the silhouette with delicate draped folds and thigh slit","gown"],
  ["Black liquid vinyl mini dress","a high-fashion black liquid vinyl mini dress with sculptural contour lines and mirror-like sheen","leather"],
  ["Plunging metallic bronze liquid-lamé monokini","a daring metallic bronze liquid-lamé monokini with a plunging neckline, high-cut leg and metallic sheen","swim"],
  ["Semi-sheer white ribbed tank dress","a semi-sheer white ribbed knit tank dress adhering naturally to the body contours","gown"],
  ["Liquid-patent belted trench worn bare","a glossy liquid-patent black trench coat belted firmly at the waist with an open plunge neckline","leather"],
  ["Sheer emerald chiffon cowl gown","a sheer emerald chiffon cowl gown draping organically along the silhouette","gown"],
  ["Asymmetric cobalt neoprene swimsuit","an architectural cobalt-blue neoprene one-piece swimsuit with an asymmetric cutout and clean lines","swim"],
  ["Unbuttoned linen shirt + black bikini","an oversized unbuttoned white linen shirt draped loosely over a minimalist matte black bikini","swim"],
  ["Ruby sheer organza wrap gown","a dramatic ruby-red sheer organza wrap gown with fluid clinging hems and airy drape","gown"],
  ["Liquid-chrome metallic breastplate + draped sarong","a futuristic sculpted liquid-chrome breastplate paired with a draped black sarong skirt","swim"],
  ["Deep-V midnight-blue lycra bodysuit","a deep-V midnight-blue lycra bodysuit with sleek contrast piping and high-gloss finish","jumpsuit"],
  ["Corseted latex midi gown in oxblood","an oxblood corseted latex midi gown with high-shine highlights and clean tailored panels","leather"],
  ["High-neck halter cutout monokini in gold","a shimmering molten-gold high-neck halter monokini with geometric midriff cutouts and high-cut hips","swim"],
  ["Ivory silk georgette open-back gown","an ivory silk georgette evening gown with a plunging open back clinging to the spine","gown"],
  ["Translucent organza trench + glossy swimsuit","a translucent smoke-grey organza trench coat layered over a high-gloss black one-piece","swim"],
  ["Liquid-silver backless monokini with body chain","a liquid-silver backless monokini styled with a fine gold body chain","swim"],
  ["Ruched halter mini in crimson","a ruched crimson mini dress with an asymmetric halter neckline and satin sheen finish","cocktail"],
  ["Rose-pink split-neck cotton kurti with self-thread embroidery","a relaxed dusty rose-pink split-neck Indian cotton kurti with delicate self-thread embroidery along the split-V neckline, clean finish, and three-quarter sleeves","saree"],
  ["Deep plunging V-cut monokini with side slash cutouts","a bold deep plunging V-cut monokini with geometric side slash cutouts, a high-leg Brazilian cut, and sleek supportive strapping","swim"],
  ["Asymmetric one-shoulder cutout swimsuit with V-wire notch","an asymmetric one-shoulder swimsuit featuring a structured V-wire notch at the bust, architectural ribcage cutout, and a high-cut hip silhouette","swim"],
  ["Plunging halterneck monokini with pelvic V-cutouts","a dramatic halterneck monokini with a plunging center V down to the navel, open back, and symmetrical high V-cut pelvic openings","swim"],
  ["Sleek black wrap-waist cutout monokini","a matte black cutout monokini with crisscrossing wrap-around waist straps, a plunging V-neckline, and high-cut leg openings","swim"],
  ["Liquid-look metallic gold V-cut monokini","a molten metallic gold monokini with a deep plunging V-neckline, side-waist crescent cutouts, and seamless Brazilian styling","swim"],
  ["Ribbed neon-accent V-neck swimsuit with underbust cutout","a textured ribbed swimsuit with a deep V-neckline, structural underbust keyhole cutout, and high-leg cheeky cut","swim"],
  ["Plunging deep-V silk gown with symmetrical waist cutouts","a breathtaking floor-length silk gown with a sharp plunging deep-V neckline, clean diamond waist cutouts, and an open V-tapered back","gown"],
  ["Slinky column gown with asymmetric ribcage cutout","a slinky black crepe column gown featuring an architectural asymmetric slash cutout curving from the sternum around the ribcage to an open back","gown"],
  ["Satin backless halter gown with deep-V pelvic slit","a liquid satin halter gown with a dramatic plunging V-front, completely bare open back, and an ultra-high thigh slit with clean V-edge finishing","gown"],
  ["Velvet sculptural evening gown with underbust V-cut","a deep midnight velvet evening gown with an architectural V-wire underbust cutout, structured shoulders, and a sleek floor-sweeping train","gown"],
  ["Illusion mesh & silk gown with slash side cutouts","a modern silk evening gown with sheer illusion mesh panels and bold negative-space side cutouts framing the waist and hips","gown"],
  ["Tailored tuxedo blazer with sculpted waist cutouts","a sharply tailored black tuxedo blazer featuring architectural waist cutouts along the obliques, satin peak lapels, and matching wide-leg trousers","suit"],
  ["Plunging deep-V power suit (worn bare)","a structured power suit with an unbuttoned deep-V single-button blazer worn bare, structured power shoulders, and fluid tailored trousers","suit"],
  ["Cutout backless tailored suit jacket + cigarette trousers","a tailored suit featuring a front sharp blazer lapel that turns to reveal a dramatic open backless V-cutout framed by tailored straps","suit"],
  ["Structured vest with deep-V plunge and flank cutouts","a tailored sartorial waistcoat with a deep plunging V-neckline, open flank cutouts, and high-waisted pleated trousers","suit"],
  ["Asymmetric slash-cutout blazer with cigarette pants","a modern tailored blazer with a diagonal slash cutout exposing the collarbone and decolletage, paired with slim cigarette pants","suit"],
  ["Deep plunging V-neck bandage mini dress with side cutouts","a body-sculpting bandage mini dress with a dramatic deep plunging V-neckline, symmetrical ribcage cutouts, and a razor-sharp hem","cocktail"],
  ["Asymmetric cutout cocktail dress with geometric midriff slash","a chic cocktail dress featuring an asymmetric neckline, a bold diagonal midriff cutout, and an angled thigh slit","cocktail"],
  ["Halterneck keyhole cutout mini dress with open back","a high-fashion halter mini dress with a plunging front keyhole cutout, bare open back, and clean tailored silhouette","cocktail"],
  ["Sculptural crepe mini dress with deep-V cutout back","a structured crepe mini dress with a clean square front and a dramatic low V-cutout across the back tapering to the lower spine","cocktail"],
  ["Metallic cutout wrap dress with plunging decolletage","a shimmering liquid-metallic wrap dress with a plunging V-neck decolletage, side waist cutout, and draped tulip hem","cocktail"],
  ["Plunging deep-V halter jumpsuit with flank cutouts","a sleek black halter jumpsuit featuring a plunging V-neckline down to the waist, open flank cutouts, and fluid wide-leg trousers","jumpsuit"],
  ["Asymmetric slash-cutout second-skin catsuit","a matte black second-skin catsuit with sharp geometric slash cutouts across the decolletage, waist, and upper thigh","jumpsuit"],
  ["Backless plunging V-neck tailored jumpsuit","a tailored white jumpsuit with a deep V-neckline, high cinched waist, and an expansive open back with clean architectural straps","jumpsuit"],
  ["Liquid-look vinyl bodysuit with deep-V cut & hip windows","a high-gloss black vinyl one-piece bodysuit with a plunging wired V-neckline and geometric cutout hip panels","jumpsuit"],
  ["Sculptural cutout bodice jumpsuit with floor-length legs","a contemporary evening jumpsuit featuring an architectural cutout bodice with negative space details and tailored wide-leg trousers","jumpsuit"],
  ["Architectural deep-V corset top with waist cutouts + jeans","a structured boned corset top with a plunging V-neckline and open side-waist cutouts, paired with dark high-waisted designer denim","separates"],
  ["Slash-cutout ribbed knit top with high-rise trousers","a form-fitting ribbed knit top with diagonal decolletage and shoulder slash cutouts, styled with tailored high-rise trousers","separates"],
  ["Sculpted metallic breastplate with V-cut underbust + skirt","a sculpted metallic chrome breastplate with an architectural V-cut underbust, paired with a sleek minimalist satin maxi skirt","separates"],
  ["Deep plunging V-neck silk blouse + tailored denim","a fluid silk blouse unbuttoned into a daring deep V with side-tucked drape, paired with dark tailored straight-leg jeans","separates"],
  ["Asymmetric cutout halter top with tailored mini skirt","a modern asymmetric halter top with a midriff cutout strap detail, paired with a structured high-waisted mini skirt","separates"],
  ["Modern red saree with plunging deep-V cutout blouse","a striking modern red saree paired with a sharply tailored deep-V neckline blouse featuring geometric side cutouts and an open back","saree"],
  ["Pre-draped fusion saree with waist-cutout corset","a contemporary pre-draped liquid saree styled with an architectural boned corset blouse featuring high-fashion side-waist cutouts","saree"],
  ["Emerald silk saree with backless V-tapered designer blouse","an emerald green silk saree with a minimalist modern drape, paired with a designer blouse cut into a deep plunging V at the front and back","saree"],
  ["Contemporary fusion gown-saree with midriff slash cutouts","a high-fashion Indo-western fusion gown-saree with negative-space midriff cutouts and an asymmetric pallu drape","saree"],
  ["Black sequin saree with halter deep-V cutout blouse","a glamorous black sequin saree styled with an ultra-modern halterneck blouse featuring a plunging V-front and bare back","saree"],
  ["Plunging deep-V leatherette dress with waist cutouts","a bold black leatherette dress with a plunging wired V-neckline, geometric waist cutouts, and a structured razor-cut hem","leather"],
  ["Sculptural leather moto jacket with side cutout panels","a cropped leather moto jacket featuring negative-space side cutouts, styled over a minimalist base with high-waisted pants","leather"],
  ["Vinyl halter pencil dress with deep-V decolletage","a high-gloss patent vinyl halter pencil dress with a sharp plunging V-cut decolletage and open back silhouette","leather"],
  ["Leather trench dress with open waist slash cutouts","a structured buttery leather trench-inspired dress belted tightly with tailored side waist cutouts and sharp lapels","leather"],
  ["Latex-look plunge mini dress with deep-V cutout chest","a liquid-shine latex-look mini dress with an architectural deep-V chest cutout and expansive open back","leather"],
  ["Belted cotton midi shirt dress in olive","a modest olive-green cotton midi shirt dress with a structured point collar, button-down front, fabric tie belt, and roll-tab three-quarter sleeves falling below the knee","day_dress"],
  ["Ribbed knit long-sleeve midi sweater dress in camel","a cozy long-sleeve ribbed knit midi dress in warm camel with a modest mock neckline, straight cut falling to mid-calf, and full arm coverage","day_dress"],
  ["Floral A-line wrap midi dress with elbow sleeves","an elegant floral print A-line midi dress with a modest crossover V-neckline, elbow-length sleeves, and a flowing skirt hem falling gracefully below the knee","day_dress"],
  ["Tiered bohemian cotton maxi dress with bishop sleeves","a tiered cotton maxi dress in terracotta rust with a modest crew neckline, long voluminous bishop sleeves with buttoned cuffs, and an ankle-length gathered skirt","day_dress"],
  ["Button-front linen midi sundress with wide straps","a classic oatmeal linen midi dress with a modest square neckline, wide bra-friendly shoulder straps, tortoise front buttons, and a flowy A-line skirt","day_dress"],
  ["Tailored double-breasted trench dress in beige","a sophisticated beige cotton gabardine trench dress with sharp lapels, double-breasted horn buttons, storm flap, and a belted waist falling below the knee","day_dress"],
  ["Printed cotton straight kurti with palazzo pants","an everyday printed cotton straight-cut Indian kurti in indigo blue with three-quarter sleeves, modest keyhole neckline, paired with relaxed white palazzo trousers and a matching lightweight dupatta","kurta"],
  ["A-line cotton Anarkali suit with churidar sleeves","a graceful cotton Anarkali suit in dusty rose with a modest round neck, full-length churidar sleeves, matching tapered pants, and a draped chiffon dupatta","kurta"],
  ["Relaxed linen pathani kurta set with trousers","a contemporary sage-green linen pathani kurta with roll-up cuffed sleeves, shirt collar, and comfortable straight-leg linen trousers with relaxed drape","kurta"],
  ["Chanderi silk embroidered salwar kameez","a classic Chanderi silk salwar kameez in mint green with delicate zari embroidery along the modest neckline, full-length sleeves, and traditional salwar drape","kurta"],
  ["Tailored navy wool-blend suit over crewneck shell","a sharply tailored navy wool-blend two-piece suit with a single-breasted blazer buttoned neatly over an opaque silk crewneck shell, paired with matching straight-leg trousers","suit"],
  ["Classic tweed jacket and A-line knee-length skirt suit","a sophisticated tailored cream-and-black tweed jacket with modest rounded collar and pearl buttons, paired with a matching structured A-line skirt falling below the knee","suit"],
  ["Relaxed oversized blazer with crewneck tee & slacks","an oversized taupe tailored blazer layered over a modest white crewneck cotton t-shirt with high-waisted pleated charcoal trousers and loafers","suit"],
  ["Belted trench coat over turtleneck & wool trousers","a classic double-breasted beige trench coat worn buttoned over a fine-gauge black merino turtleneck and tailored grey wool trousers","suit"],
  ["Crewneck tee + vintage straight-leg jeans","a classic white cotton crewneck t-shirt neatly tucked into high-rise vintage straight-leg denim jeans with a brown leather belt and white sneakers","separates"],
  ["Chunky cable-knit sweater + pleated trousers","a cozy cream cable-knit pullover sweater layered over a collared shirt, paired with tailored wide-leg pleated trousers and ankle boots","separates"],
  ["Oxford button-down shirt + dark indigo trousers","a crisp light-blue Oxford cotton button-down shirt buttoned to the collar and paired with dark indigo ankle trousers and loafers","separates"],
  ["Fleece hoodie + relaxed denim jeans","a relaxed grey cotton fleece pullover hoodie paired with classic straight-leg medium-wash jeans and clean sneakers for an effortless casual look","separates"],
  ["Long-sleeve utilitarian cotton boiler suit in olive","a full-coverage olive-green cotton twill boiler suit with long sleeves, shirt collar, front zipper placket, chest utility pockets, and a matching fabric belt","jumpsuit"],
  ["Seamless ribbed matching set (crop tank & high-waist leggings)","a premium seamless ribbed activewear set comprising a compressive scoop-neck crop tank and matching ankle-length high-waist contour leggings with subtle micro-rib texture","gym"],
  ["Racerback sports bra + compression biker shorts","a high-support racerback athletic sports bra with wide elastic underband paired with matching 7-inch compressive mid-thigh biker shorts with flatlock stitching","gym"],
  ["Sleek activewear unitard / halter catsuit","a streamlined sculpted activewear one-piece unitard with an open halter back, sweetheart neckline, and contouring matte performance fabric","gym"],
  ["Long-sleeve compression crop top + seamless leggings","a form-fitting long-sleeve compression gym top with thumbhole cuffs and high crew neck, paired with high-rise seamless squat-proof performance leggings","gym"],
  ["Oversized pump-cover gym tee + compression shorts","a vintage-washed heavyweight oversized cotton gym tee worn as a pump cover over snug matte-black compression shorts with rolled-up cuffs","gym"],
  ["Strappy cross-back sports bra + relaxed sweatpants","a delicate multi-strap cross-back sports bra in charcoal paired with low-slung relaxed fleece sweatpants with cinched elastic ankles and exposed waistband","gym"],
  ["Cropped zip-up track hoodie + high-waist cycle shorts","a cropped French terry zip-up track hoodie worn half-zipped over an athletic bralette, paired with high-waist compressive cycle shorts","gym"],
  ["Laser-cut ventilation performance set in slate grey","a slate grey technical performance set with laser-cut geometric ventilation perforations along the racerback bra and upper thigh panels of the leggings","gym"],
  ["Asymmetric one-shoulder athletic bra + contour tights","a contemporary asymmetric single-shoulder athletic crop bra paired with matching high-rise contour tights featuring diagonal mesh ventilation inserts","gym"],
  ["Flared active yoga pants + ribbed cross-front bralette","high-waisted flared bell-bottom yoga pants in buttery soft stretch jersey paired with a supportive crossover V-front ribbed active bralette","gym"],
  ["Two-tone colourblock athletic track jacket + running shorts","a retro-inspired lightweight windbreaker track jacket with bold chevron colourblocking, paired with split-hem woven running shorts with internal liner","gym"],
  ["Monochrome knit Pilates jumpsuit with low scoop back","a body-hugging fine-gauge seamless knit Pilates jumpsuit featuring stirrup ankles, a low scooped back, and minimalist supportive bust panelling","gym"],
  ["High-neck athletic crop tank + perforated runner shorts","a high-neck fitted athletic crop tank in olive green paired with breathable perforated double-layer runner shorts with reflective side piping","gym"],
  ["Boxing-inspired satin robe + sports bra & training trunks","an authentic hooded lightweight satin training robe draped loosely over an athletic sports bra and wide-leg boxing training shorts with branded elastic waistband","gym"],
  ["Ribbed halter gym crop + high-rise booty shorts","a textured ribbed halter-neck gym crop top exposing the upper shoulders, paired with supportive high-rise compressive mini shorts","gym"],
  ["Technical windrunner half-zip pullover + training tights","a lightweight technical ripstop half-zip pullover windrunner paired with sleek matte-finish compressive athletic training tights","gym"],
  ["Scoop-neck seamless athletic bodysuit with back cutout","a minimalist scoop-neck seamless athletic bodysuit featuring a large circular lower-back cutout and moisture-wicking technical fabric","gym"],
  ["Muscle cut-off gym tank + high-waist track pants","a relaxed cotton jersey cut-off muscle tank with deep dropped armholes revealing a bandeau sports bra beneath, paired with relaxed nylon track pants","gym"],
  ["Contrast-piped retro gym crop + 3-inch running shorts","a vintage 70s-style athletic crop top with white contrast rib binding, paired with matching retro dolphin-hem 3-inch running shorts","gym"],
  ["Thermal compression mock-neck top + thermal tights","a sleek long-sleeve mock-neck base-layer thermal compression top paired with matching brushed-back thermal compression athletic tights","gym"],
  ["Square-neck activewear crop bra + capri compression leggings","an architectural square-neck activewear crop bra with wide shoulder straps, paired with matching calf-length capri compression leggings","gym"],
  ["Criss-cross back sports crop + scrunch-bum athletic tights","a strappy criss-cross open-back athletic crop bra paired with high-waist seamless contouring scrunch-bum athletic tights","gym"],
  ["Cropped athletic hoodie vest + seamless biker shorts","a sleeveless cropped fleece hoodie vest worn over a minimal sports bralette, paired with high-rise seamless 6-inch biker shorts","gym"],
  ["Sheer mesh-paneled athletic crop + high-waist leggings","a performance crop top with breathable sheer mesh inserts across the chest and upper back, paired with matching high-waist compression leggings with mesh calf panels","gym"],
  ["Ultra-minimalist athletic bandeau + split-leg gym trousers","a clean matte-black technical athletic bandeau bra paired with lightweight snap-button tearaway split-leg athletic warm-up trousers","gym"],
  ["Open spine cowl-back silk slip dress","a bias-cut fluid silk charmeuse slip dress featuring a dramatic plunged cowl back that falls to the sacrum, baring the full spine and shoulder blades","tattoo"],
  ["Plunging halter-neck gown with completely open back","an elegant floor-length halter evening gown with a deep plunge neckline and a completely open back, fully exposing the upper, mid and lower back","tattoo"],
  ["Deep side-ribcage cutout monokini bodysuit","a sculptural high-leg bodysuit featuring deep architectural cutouts extending from underarm to hip bone, baring the full ribcage, flank and torso","tattoo"],
  ["Dropped-armhole muscle tank + low-rise denim cutoffs","an ultra-relaxed vintage cotton tank top with exaggerated dropped armholes falling past the ribs, paired with frayed low-rise denim cutoffs to reveal the entire lateral torso and hip","tattoo"],
  ["Sheer illusion tulle backless gown","a sheer gossamer illusion tulle evening dress with minimalist silk trim and an open back, offering an unobstructed canvas across the shoulders, spine and ribs","tattoo"],
  ["Off-the-shoulder draped crop top + low-slung silk pants","a delicate off-the-shoulder gathered bandeau crop top baring the collarbones, shoulders, and nape, paired with low-slung fluid silk trousers exposing the hip crests","tattoo"],
  ["Asymmetric diagonal one-strap monokini","a minimalist black matte one-piece with a single diagonal shoulder strap, leaving the opposite shoulder, collarbone, and full lateral flank completely bare","tattoo"],
  ["Backless cross-tie linen halter sun top + linen shorts","a breathable washed-linen halter crop top secured with delicate criss-cross ties over an open back, paired with relaxed drawstring linen shorts exposing the thighs","tattoo"],
  ["Unlined lace triangle bralette + boyfriend jeans","a delicate sheer scalloped lace triangle bralette baring the sternum and midriff, paired with relaxed low-waist slouchy boyfriend jeans resting low on the hips","tattoo"],
  ["High-slit Grecian drape gown with bare shoulder","a flowing one-shoulder Grecian drape gown with an ultra-high thigh slit baring the entire leg from hip to ankle and exposing the clavicle and shoulder blade","tattoo"],
  ["Deep V-neck wrap bodysuit with back cutout","a fitted stretch-modal wrap bodysuit with a plunging front V-neck and a wide diamond-shaped back cutout revealing the vertebrae and spine line","tattoo"],
  ["Strapless sweetheart corset + low-rise tailored trousers","a boned strapless sweetheart neckline satin corset baring the clavicles, shoulders, and chest, paired with wide-leg low-rise wool trousers","tattoo"],
  ["Ribbed racerback micro-crop top + mini tennis skirt","a high-cut racerback micro-crop top baring the underarm, scapula, and midriff, paired with a pleated mini tennis skirt baring the thighs and calves","tattoo"],
  ["Plunging side-tie silk wrap dress","a lightweight silk wrap dress with a deep crossover front, dropped flutter sleeves baring the arms, and an airy high slit revealing the thighs and calves","tattoo"],
  ["Bandeau tube top + ultra-low waist cargo skirt","a minimalist stretch-cotton tube top leaving shoulders, clavicles, and full midriff exposed, paired with an ultra-low-rise utility pocket cargo skirt","tattoo"],
  ["Criss-cross strappy lace-up back knit dress","a fine-gauge ribbed knit midi dress with a high halter front and an intricate lattice lace-up open back that frames the spine and lower back","tattoo"],
  ["Single-shoulder slash cutout mini dress","a modernist structured mini dress with a single long sleeve on one side and a bare shoulder, collarbone, and deep waist slash cutout on the other","tattoo"],
  ["Sleeveless high-neck bodysuit with dropped back drape","a minimalist high-neck sleeveless black jersey bodysuit with a daring cowl drape in back dropping below the natural waist to reveal the spine and ribs","tattoo"],
  ["Sheer mesh long-sleeve crop + low-waist briefs","a translucent skin-toned fine mesh long-sleeve crop top revealing fine-line shoulder and arm details, paired with high-cut minimalist briefs","tattoo"],
  ["Slouchy off-shoulder knit sweater + micro-shorts","an oversized slouchy loose-gauge knit sweater falling off one shoulder to fully expose the collarbone and upper shoulder, paired with frayed denim micro-shorts","tattoo"],
  ["Oversized charcoal blazer dress + sheer tights","a sharp tailored oversized charcoal wool blazer worn as a structured mini dress with subtle satin lapels and sheer black tights","suit"],
  ["Cream ribbed knit loungewear cardigan + matching knit shorts","a soft cream cable-knit cropped cardigan left slightly unbuttoned at the collarbone paired with high-waisted matching ribbed knit lounge shorts","separates"],
  ["Vintage leather moto jacket + white baby tee + straight jeans","a worn-in distressed black leather moto jacket draped over a fitted white cotton baby tee and classic high-rise straight-leg vintage denim","leather"],
  ["Liquid gold bias-cut silk slip dress","a fluid champagne-gold bias-cut satin slip dress with delicate spaghetti straps, soft cowl neckline, and natural silk drape","gown"],
  ["Tailored pinstripe vest + wide-leg pleated trousers","a fitted sleeveless charcoal pinstripe suiting vest buttoned cleanly over bare shoulders, paired with fluid wide-leg pleated matching trousers","suit"],
  ["Cropped white poplin shirt + low-rise parachute cargo pants","a crisp cropped white cotton poplin button-down paired with relaxed olive-stone low-rise parachute cargo pants and drawstring cuffs","separates"],
  ["Espresso brown faux-leather trench coat + turtleneck","a sleek espresso-brown belted faux-leather trench coat layered over a fine-gauge cream turtleneck and dark tailored trousers","leather"],
  ["Sheer black polka-dot mesh top + high-waisted satin midi skirt","a delicate sheer black micro-dot mesh long-sleeve top layered over a tonal bralette, paired with a fluid bias-cut black satin midi skirt","cocktail"],
  ["Oversized varsity bomber jacket + pleated mini skirt","a vintage cream-and-forest wool varsity bomber jacket worn open over a ribbed tank and crisp pleated mini skirt","separates"],
  ["Crisp linen button-down + matching relaxed drawstring pants","an effortless sand-beige washed-linen button-down shirt worn half-tucked into matching wide-leg drawstring linen trousers","separates"],
  ["Sculptural one-shoulder draped jersey maxi dress","a sleek espresso jersey maxi dress with an asymmetric one-shoulder drape, subtle waist ruching, and a clean side slit","gown"],
  ["Cropped denim trucker jacket + ribbed midi tank dress","a vintage washed-indigo cropped denim jacket layered over a body-skimming heather-grey ribbed cotton midi tank dress","day_dress"],
  ["Silk kimono-sleeve wrap robe + satin camisole lounge set","an airy dusty-rose silk wrap robe tied loosely at the waist over a matching lace-trimmed satin camisole and lounge shorts","separates"],
  ["Velvet sweetheart corset mini dress","a deep burgundy velvet corset-bodice mini dress with structured boning, delicate straps, and a clean A-line skirt","cocktail"],
  ["Oversized boyfriend Oxford shirt + cycling shorts","an effortless crisp white oversized Oxford shirt with rolled cuffs worn loose over matte black high-rise cycling shorts","separates"],
  ["Metallic silver chainmail halter top + black tailored trousers","a luminous liquid-metal silver halter top catching ambient highlights, paired with sharp high-waisted black wool trousers","cocktail"],
  ["Soft cashmere wrap sweater + relaxed ecru wide-leg jeans","a cozy oatmeal cashmere ballet wrap sweater tied neatly at the waist with relaxed ecru wide-leg carpenter denim","separates"],
  ["Light blue button-down shirt + black mini shorts","a relaxed light-blue long-sleeve cotton button-down shirt with sleeves casually rolled to the forearms and top buttons undone, tucked into high-waisted black mini shorts","separates"],
  ["Olive zip-front utility crop top + distressed denim shorts","an olive-khaki sleeveless zip-front utility crop top with a chest pocket flap paired with distressed light-blue denim shorts","separates"],
  ["Cream zip-front cargo crop top + cuffed denim shorts","an off-white cream sleeveless zip-front cargo crop top with dual front flap pockets paired with cuffed light-blue denim shorts","separates"],
  ["White ribbed square-neck crop tank + denim shorts","a crisp white ribbed square-neck sleeveless crop tank top paired with light-blue denim shorts","separates"],
  ["Cream & blue floral spaghetti-strap sundress","a cream-white cotton spaghetti-strap sundress printed with delicate blue floral motifs and a ruched, buttoned sweetheart bust","day_dress"],
  ["Chocolate brown asymmetric one-shoulder cutout set","a fitted chocolate-brown asymmetric one-shoulder midriff-cutout crop top paired with a matching bodycon mini skirt","separates"],
  ["Pastel pink sleeveless cotton tank top + denim shorts","a fitted pastel-pink sleeveless cotton tank top paired with casual light-blue denim shorts","separates"]
]);
const TOP_FAMILIES = expandOpts([
  ["✦ All Tops (69 options)","all"], ["👕 Classic T-Shirts, Long-Sleeves & Henleys (6 options)","tee"],
  ["🧶 Knit Sweaters, Turtlenecks & Pullovers (5 options)","knit"], ["👔 Button-Down Shirts & Modest Blouses (10 options)","shirt"],
  ["🧥 Hoodies, Sweatshirts & Casual Layering (3 options)","sweatshirt"], ["👚 Cropped Tanks & Baby Tees (9 options)","crop_tee"],
  ["🦺 Corsets & Bustiers (6 options)","corset"], ["🧶 Halter & Backless Tops (6 options)","halter"], ["✨ Bandeaus & Asymmetric Tops (5 options)","bandeau"],
  ["🧥 Cropped Jackets & Layered Vests (4 options)","jacket"]
]);
const topPieces = expandOpts([
  ["White ribbed racerback cropped tank top","a fitted white ribbed cotton racerback cropped tank top ending just below the ribcage, with clean armhole binding and visible fabric rib texture","crop_tee"],
  ["Vintage washed baby tee with contrast ringer collar","a soft vintage-washed cotton baby tee cropped at the natural waist, featuring contrast navy rib ringer trim at the crew neck and sleeves","crop_tee"],
  ["Black seamless scoop-neck athletic crop tank","a minimalist matte black seamless scoop-neck athletic crop tank with wide straps and snug body contouring","crop_tee"],
  ["Charcoal heathered crewneck cropped tee","a relaxed heather-charcoal cropped cotton t-shirt with a boxy cut and raw cut-off hem resting above the navel","crop_tee"],
  ["Fitted long-sleeve ribbed crop top with thumbholes","a body-skimming long-sleeve ribbed knit crop top in espresso brown with subtle thumbhole cuffs and a wide boat neckline","crop_tee"],
  ["Square-neck cream cotton crop top","a structured square-neck stretch cotton crop top in warm cream with thick supportive straps and a clean hemline","crop_tee"],
  ["Distressed vintage graphic band baby tee","a faded vintage rock-band graphic baby tee cropped high across the midriff with subtle distressing along the neckline","crop_tee"],
  ["Deep scoop-neck ribbed crop top in olive green","a deep scoop-neck finely ribbed cotton crop top in muted olive green with delicate edge stitching","crop_tee"],
  ["Knitted short-sleeve baby tee with micro-ribbing","a lightweight cashmere-cotton blend short-sleeve baby tee in soft oatmeal with delicate micro-ribbed cuffs","crop_tee"],
  ["Structured indigo denim corset bustier","a sharply contoured dark indigo denim corset top with vertical boning seams, exposed metallic brass zip front, and sweetheart neckline","corset"],
  ["Black lace-trimmed satin crop camisole","a delicate black mulberry silk-satin crop camisole with scalloped eyelash lace along the V-neckline and slender adjustable straps","corset"],
  ["Lace-up front cotton canvas corset top","a vintage-inspired cream cotton canvas corset top with front nickel eyelet lace-up detailing and curved underbust boning","corset"],
  ["Champagne satin boned bustier crop top","a structured champagne satin bustier crop top with sculpted cups, interior boning, and clean architectural lines","corset"],
  ["Distressed light-wash denim corset top","a vintage light-wash denim corset top with contrast tobacco stitching and raw frayed edges along the top and bottom hems","corset"],
  ["Structured black leatherette bustier crop","a matte black structured faux-leather bustier crop with defined cup seams and silver side-zip hardware","corset"],
  ["Backless bohemian crochet-knit halter crop","a handmade cream crochet-knit halter crop top with an open diamond stitch pattern, tie-back neck straps, and completely bare spine","halter"],
  ["High-neck ribbed knit halter crop top","a high-neck ribbed knit halter crop top in rich burgundy with a cutaway shoulder line that emphasizes the clavicle and collarbone","halter"],
  ["Fluid black silk halter scarf top","a minimalist black silk-satin scarf halter top tied behind the neck and lower back, draping gracefully across the chest","halter"],
  ["Deep-V neck cotton halter top with tie back","a plunging deep-V cotton halter crop top in terracotta rust with an open back and relaxed hem","halter"],
  ["Cross-front keyhole halter crop top","a modern black stretch fabric halter crop top with a crossed front keyhole accent and racerback strap detail","halter"],
  ["Fine-gauge cashmere halter crop in soft taupe","a luxurious fine-gauge soft taupe knit halter crop top with a soft rolled neckline and open shoulder line","halter"],
  ["Oversized crisp white linen shirt unbuttoned over bralette","an oversized crisp white linen button-down shirt worn completely unbuttoned and draped loosely off one shoulder over a tiny black crop bralette","shirt"],
  ["Tie-front cropped white poplin button-up shirt","a crisp white cotton poplin button-down shirt cropped above the waist with front tails tied casually in a loose knot at the navel","shirt"],
  ["Cropped boxy denim utility short-sleeve shirt","a boxy light-blue denim utility shirt cropped at the natural waist with twin chest flap pockets and rolled cuffs","shirt"],
  ["Sheer black silk chiffon tie-front blouse","a sheer airy black silk chiffon blouse with billowy sleeves, tied loosely at the front over a minimalist bandeau","shirt"],
  ["Relaxed vintage plaid flannel shirt","a vintage washed cotton plaid flannel shirt worn unbuttoned and casually draped","shirt"],
  ["Seamless black stretch bandeau tube top","a clean strapless black stretch bandeau tube top providing sleek minimalist coverage across the bust with completely bare shoulders and décolletage","bandeau"],
  ["Asymmetric one-shoulder ribbed knit crop top","a fashion-forward asymmetric one-shoulder ribbed crop top in slate grey with a clean diagonal chest line and single sculpted strap","bandeau"],
  ["Twist-front strapless sweetheart bandeau in white","a crisp white strapless bandeau top with a central twist knot detail and flattering sweetheart silhouette","bandeau"],
  ["Ruched mesh strapless tube crop top in espresso","a finely ruched sheer mesh strapless tube crop top layered over an opaque espresso-brown base with soft side gather details","bandeau"],
  ["Sculptural one-shoulder drape crop top","an architectural ivory one-shoulder crop top with an asymmetric draped neckline and gathered shoulder accent","bandeau"],
  ["Sleeveless vintage denim trucker vest worn buttoned","a vintage faded blue denim trucker vest with brass shank buttons, worn buttoned up without an undershirt as a chic cropped sleeveless top","jacket"],
  ["Cropped black leather-look biker jacket over crop cami","a buttery black vegan leather moto jacket cropped above the hips with silver asymmetric zip hardware, worn open over a tiny ribbed cami","jacket"],
  ["Tailored sleeveless suiting waistcoat crop vest","a sharply tailored black suiting waistcoat with front welt pockets and pointed front hem, worn buttoned against bare skin as a crop top","jacket"],
  ["Cropped beige trench jacket with storm flap","a cropped double-breasted beige cotton gabardine trench jacket with storm flap and tortoise buttons, ending sharply at the waist","jacket"],
  ["Classic relaxed white crewneck cotton t-shirt","a classic relaxed white cotton crewneck t-shirt with a modest neckline, standard hip-length hem falling naturally over the waistband, and clean tailored short sleeves","tee"],
  ["Oversized vintage wash boyfriend graphic tee","an oversized vintage-washed charcoal cotton graphic t-shirt with a relaxed drape falling past the hips, modest crew neck, and loose elbow-length sleeves","tee"],
  ["Long-sleeve ribbed cotton crewneck top in heather grey","a comfortable full-length long-sleeve finely ribbed cotton top in heather grey with a modest crew neckline and clean wrist cuffs","tee"],
  ["Classic French Breton navy striped long-sleeve marinière","a classic French Breton navy and white striped heavy cotton marinière top with a modest boatneck collar, full-length sleeves, and regular hip hem","tee"],
  ["Long-sleeve waffle-knit thermal henley in cream","a soft cream waffle-knit thermal henley shirt with full-length sleeves, modest round collar, and a neat four-button horn placket","tee"],
  ["Fitted black modal scoop-neck long-sleeve tee","a sleek black modal stretch long-sleeve top with a modest rounded scoop neckline, full torso length, and clean finished hem","tee"],
  ["Fine-gauge merino wool turtleneck sweater in black","a sophisticated fine-gauge black merino wool knit turtleneck sweater with a high folded roll-neck, full-length sleeves, and regular hip length","knit"],
  ["Chunky cable-knit crewneck pullover in oatmeal cream","a cozy chunky-knit cream woolen pullover sweater with textured cable patterns, thick ribbed crew collar, and relaxed full-coverage sleeves","knit"],
  ["Soft cashmere mock-neck sweater in camel tan","a luxurious lightweight cashmere mock-neck sweater in warm camel tan with a gentle standing collar, relaxed fit, and full torso coverage","knit"],
  ["Ribbed knit cardigan buttoned as a modest top in olive","a finely ribbed olive-green knit cardigan worn fully buttoned up with tortoise shell buttons, featuring a modest neckline and long sleeves","knit"],
  ["Oversized fisherman rib crewneck knit in heather oatmeal","a relaxed oversized fisherman-rib wool sweater in oatmeal with dropped shoulders, high crewneck, and slouchy full-length coverage","knit"],
  ["Crisp Oxford cotton button-down shirt in sky blue","a tailored sky-blue Oxford cotton button-down shirt worn fully buttoned to the collar, with neat barrel cuffs and classic hem","shirt"],
  ["Tailored white cotton poplin work shirt","a sharp white cotton poplin business shirt buttoned neatly up the front with a structured point collar, long sleeves, and clean professional tailoring","shirt"],
  ["Modest silk-crepe blouse with high band collar in ivory","an elegant opaque ivory silk-crepe blouse with a modest band collar, delicate front pleating, long billowy sleeves, and buttoned cuffs","shirt"],
  ["Brushed cotton plaid flannel shirt worn buttoned","a cozy brushed cotton red-and-navy plaid flannel shirt worn fully buttoned up with a classic spread collar and dual chest flap pockets","shirt"],
  ["Peplum cotton-linen blouse with modest crew neck in olive","a structured olive-green cotton-linen blouse with a modest round neck, three-quarter sleeves, and a flattering flared peplum waist hem","shirt"],
  ["Classic cotton fleece pullover hoodie in heather grey","a comfortable heavy cotton fleece hoodie in heather grey with a roomy hood, front kangaroo pocket, and relaxed full torso coverage","sweatshirt"],
  ["Relaxed crewneck collegiate sweatshirt in washed forest green","a soft vintage-washed forest green crewneck sweatshirt with ribbed collar, dropped shoulders, and loose hip-length fit","sweatshirt"],
  ["Zip-up fleece track jacket in navy with white piping","a sporty navy blue cotton-blend zip-up jacket zipped fully up to a stand-up collar with modest long sleeves and side welt pockets","sweatshirt"],
  ["Square-neck ribbed long-sleeve bodysuit in espresso","a fitted espresso-brown ribbed modal long-sleeve bodysuit with a clean architectural square neckline","tee"],
  ["Off-the-shoulder fold-over knit top in ivory","a soft ivory fine-ribbed fold-over off-the-shoulder top baring the collarbones with fitted full-length sleeves","knit"],
  ["Satin cowl-neck bias camisole in champagne","a lustrous champagne-silk cowl-neck camisole with ultra-thin rouleau straps and fluid bias drape","halter"],
  ["Boned denim bustier crop top in vintage indigo","a structured medium-wash denim bustier crop top with contrast topstitching and a sweetheart neckline","corset"],
  ["Asymmetric one-shoulder draped jersey crop in black","a sleek matte-black one-shoulder jersey crop top leaving one collarbone and shoulder completely bare","bandeau"],
  ["Cropped tailored wool blazer jacket in charcoal","a sharp cropped charcoal wool blazer with structured shoulders and clean open-front lapels","jacket"],
  ["Sheer lace-trimmed mesh long-sleeve top in burgundy","a delicate semi-sheer burgundy mesh long-sleeve top with subtle lettuce-edge cuffs and neckline","tee"],
  ["Tie-front linen cropped waistcoat vest in oat","a breathable oat-linen cropped vest secured down the front with three delicate fabric ties","corset"],
  ["Oversized boxy graphic vintage concert tee","a faded charcoal vintage boxy cotton t-shirt with soft worn-in drape and subtle distressed collar","tee"],
  ["Light blue cotton button-down shirt (rolled sleeves)","a relaxed light-blue long-sleeve cotton button-down shirt with sleeves rolled to the forearms and top buttons casually undone","tee"],
  ["Olive sleeveless zip-front utility crop top","an olive-khaki sleeveless zip-front utility crop top with a collared neckline and chest pocket flap","corset"],
  ["Cream sleeveless zip-front cargo crop top","an off-white cream sleeveless zip-front cargo crop top with dual front flap pockets and collar","corset"],
  ["White ribbed square-neck sleeveless crop tank","a crisp white ribbed square-neck sleeveless crop tank top with natural cotton stretch","tee"],
  ["Chocolate brown asymmetric one-shoulder cutout top","a fitted chocolate-brown asymmetric one-shoulder crop top with an angled midriff cutout","bandeau"],
  ["Pastel pink sleeveless ribbed cotton tank top","a fitted pastel-pink sleeveless cotton tank top with clean scoop neckline","tee"]
]);
const BOTTOM_FAMILIES = expandOpts([
  ["✦ All Bottoms (54 options)","all"], ["👖 Jeans & Denim Trousers (9 options)","jeans"], ["👖 Tailored Trousers, Slacks & Chinos (10 options)","pants"],
  ["👗 Skirts, Midi & Maxi (9 options)","skirt"], ["🩳 Tailored & Bermuda Shorts (6 options)","shorts"],
  ["👖 Denim Shorts & Cutoffs (10 options)","denim_shorts"]
]);
const bottomPieces = expandOpts([
  ["High-waisted vintage wash denim cutoff shorts with frayed hems","high-waisted vintage medium-wash blue denim cutoff shorts with authentic hand-frayed raw hems, subtle front whisker fading, and classic five-pocket styling","denim_shorts"],
  ["Distressed micro denim shorts with raw edges","low-slung distressed light-blue micro denim shorts with shredded raw hems, exposed pocket lining fringes, and brass rivet accents","denim_shorts"],
  ["Classic Levi's 501 vintage wash denim cutoffs","authentic vintage Levi's 501 medium-blue denim cutoffs with a button-fly closure, natural thigh distress, and raw cut hem","denim_shorts"],
  ["Frayed raw-hem Daisy Dukes in sun-bleached denim","ultra-short sun-bleached light denim Daisy Dukes with frayed raw hems curving gently upward at the outer thighs, highlighting leg lines","denim_shorts"],
  ["Relaxed 90s acid-wash denim cutoff jorts","relaxed knee-grazing 90s acid-wash blue denim cutoff jorts with a loose straight-leg fit and unhemmed frayed cuffs","denim_shorts"],
  ["Black washed denim cutoff shorts with distressed pocket details","faded black washed denim cutoff shorts with subtle pocket abrasion, raw hems, and matte black hardware","denim_shorts"],
  ["Clean white denim high-rise cutoff shorts","crisp white denim high-rise cutoff shorts with clean copper rivets, subtle frayed fringe hems, and structured pocket lines","denim_shorts"],
  ["Carpenter-style denim cutoff shorts with utility hammer loop","medium-wash relaxed denim cutoff shorts featuring utilitarian carpenter pockets and side hammer loop with raw frayed edges","denim_shorts"],
  ["Deep indigo raw-edge denim shorts with cuffed hems","dark saturated indigo denim shorts with rolled raw-edge cuffs and contrast golden-yellow tobacco stitching","denim_shorts"],
  ["Two-tone spliced denim cutoff shorts","creative two-tone denim cutoff shorts splicing light and medium denim washes across front panels with frayed raw bottoms","denim_shorts"],
  ["Wide-leg relaxed puddle denim jeans with raw hem","high-waisted wide-leg puddle jeans in vintage light wash denim, falling fluidly with natural fabric drape over the shoes","jeans"],
  ["Low-slung 90s boyfriend jeans with knee distress","slouchy low-slung 90s boyfriend jeans in medium wash denim with relaxed thighs, subtle knee slashes, and undone hem","jeans"],
  ["Straight-leg vintage blue jeans with clean ankle crop","classic high-rise straight-leg vintage denim jeans with an ankle-length crop showcasing clean footwear lines","jeans"],
  ["Dark indigo flare denim jeans with high waist","high-waisted dark indigo stretch denim flare jeans with an elongated 70s-inspired silhouette and clean trouser hem","jeans"],
  ["Ecru off-white relaxed denim carpenter pants","relaxed ecru off-white denim carpenter trousers with utility stitching, slanted front pockets, and loose straight legs","jeans"],
  ["Faded black wide-leg denim jeans with floor sweep","relaxed faded black denim wide-leg jeans with clean waistline tailoring and fluid architectural drape","jeans"],
  ["High-waisted tailored pleat-front linen shorts in beige","high-waisted tailored linen-blend shorts in warm beige with sharp front pleats, slant pockets, and a neat folded hem","shorts"],
  ["Matte black faux-leather tailored mini shorts","buttery matte black faux-leather mini shorts with a clean flat waistband, side zip closure, and structured minimal silhouette","shorts"],
  ["Cargo utility cotton mini shorts with flap pockets in olive","relaxed olive green cotton twill cargo mini shorts with functional side flap pockets and twill drawstring waist","shorts"],
  ["Crisp tailored Bermuda suiting shorts in charcoal","knee-length tailored Bermuda shorts in charcoal tropical wool suiting with clean center pressed creases and belt loops","shorts"],
  ["Striped poplin boxer-style lounge shorts in blue and white","breezy blue and white vertical striped cotton poplin boxer shorts with an elasticated waistband and relaxed leg openings","shorts"],
  ["Low-rise micro denim mini skirt with frayed raw hem","a micro denim mini skirt in vintage medium blue wash with raw distressed fringe hem and classic five-pocket belt line","skirt"],
  ["High-waisted pleated tennis mini skirt in white","a crisp white pleated athletic tennis mini skirt with sharp knife pleats and an integral tailored waistband","skirt"],
  ["Asymmetric fluid satin midi skirt with thigh slit","a bias-cut fluid champagne satin midi skirt with a high side thigh slit and liquid-smooth fabric movement","skirt"],
  ["Black tailored wrap mini skirt with buckle closure","a sharp black suiting wrap mini skirt with an asymmetric front flap secured by a sleek silver side buckle","skirt"],
  ["Distressed light-wash denim maxi skirt with front slit","an elongated 90s column maxi skirt in vintage light wash denim featuring a high center front walking slit and raw hem","skirt"],
  ["Gathered floral chiffon mini skirt with ruffles","an airy semi-sheer chiffon mini skirt in muted floral tones with subtle micro-ruffle tiers and soft movement","skirt"],
  ["Fluid high-waisted wide-leg palazzo trousers in ivory","high-waisted fluid crepe palazzo trousers in ivory with deep front pleats, flowing elegantly with every step","pants"],
  ["Relaxed low-rise linen drawstring trousers in oatmeal","low-slung breezy linen trousers in oatmeal with a relaxed drawstring waistband and effortless slouchy drape","pants"],
  ["Tailored straight-leg cigarette trousers in black","sharply tailored ankle-length black cigarette trousers with pressed center creases and minimalist welt pockets","pants"],
  ["Wide-leg cargo trousers in washed sage green with utility ties","relaxed wide-leg cotton cargo pants in washed sage green with multi-compartment utility pockets and adjustable ankle ties","pants"],
  ["High-waisted black leather-look straight-leg pants","supple black vegan leather straight-leg trousers with a clean high waistband and authentic matte sheen","pants"],
  ["Classic high-rise straight-leg jeans in vintage medium wash","high-waisted straight-leg vintage blue denim jeans with a clean non-distressed finished hem, classic five-pocket styling, and structured full-length silhouette","jeans"],
  ["Relaxed mom-fit denim jeans in washed indigo","relaxed high-rise mom jeans in washed indigo denim with a comfortable loose fit through the hips and thighs, gently tapering to clean ankle cuffs","jeans"],
  ["Wide-leg dark rinse denim trousers with contrast stitching","high-waisted dark rinse denim trousers with wide flowing legs, clean center creases, and tailored front welt pockets","jeans"],
  ["Pleated wool-blend tailored trousers in charcoal","high-waisted charcoal grey wool-blend trousers with sharp front knife pleats, belt loops, slant side pockets, and full-length straight legs","pants"],
  ["Breathable wide-leg linen slacks in warm sand","high-waisted relaxed linen slacks in warm sand beige with an elasticated back waistband, front pleats, and fluid wide-leg drape to the shoes","pants"],
  ["Classic slim-straight cotton chinos in khaki","tailored khaki cotton stretch chinos with a clean mid-rise waistband, buttoned back pockets, and neat ankle-length straight legs","pants"],
  ["Tailored cigarette trousers in black with ankle slit","crisp black tailored cigarette pants with a high structured waistband, streamlined silhouette, and subtle outer ankle seam slits","pants"],
  ["Full-length cotton twill cargo trousers in washed olive","relaxed olive-green cotton twill utility cargo pants with roomy bellowed leg pockets, drawstring hem, and comfortable full-length coverage","pants"],
  ["Pleated A-line midi skirt in navy falling below the knee","a modest navy blue pleated A-line midi skirt falling gracefully to mid-calf with permanent accordion pleats and a flat tailored waistband","skirt"],
  ["Tiered cotton bohemian maxi skirt in olive","a flowing tiered cotton maxi skirt in earthy olive falling to the ankles with gentle gathers, an elasticated waistband, and full modest coverage","skirt"],
  ["Tailored suiting pencil skirt falling below the knee","a smart black tailored pencil skirt with a high waistband, structured fit falling below the knee, and a modest back kick pleat","skirt"],
  ["Pleated tailored Bermuda walking shorts in beige","knee-length tailored Bermuda shorts in warm beige linen-cotton with crisp center pleats, slant pockets, and a neat cuffed hem","shorts"],
  ["High-waisted wide-leg puddle trousers in ivory","fluid high-waisted ivory crepe wide-leg trousers with deep front pleats draping cleanly to the floor","pants"],
  ["Low-rise baggy carpenter jeans in faded blue","relaxed low-rise faded-blue carpenter denim with utility side loops and straight wide legs","jeans"],
  ["Bias-cut liquid satin midi skirt in champagne","a luminous champagne-silk bias-cut midi skirt skimming the hips with fluid natural movement","skirt"],
  ["Micro-pleated tennis mini skirt in crisp white","a crisp high-waisted white micro-pleated mini skirt with clean sporty knife pleats","skirt"],
  ["Faux-leather straight-leg trousers in espresso","supple espresso-brown faux-leather straight-leg pants with a clean high waist and subtle sheen","pants"],
  ["Raw-hem black wash denim mini skirt","a fitted faded-black denim mini skirt with classic five-pocket hardware and a subtly frayed raw hem","skirt"],
  ["Relaxed drawstring linen beach trousers in sand","breezy wide-leg sand-linen trousers with a soft knotted drawstring waist and effortless drape","pants"],
  ["Tailored satin-stripe tuxedo shorts in black","high-waisted black tailored shorts featuring crisp satin side-seam stripes and neat front pleats","shorts"],
  ["High-waisted black cotton mini shorts","fitted high-waisted black cotton-stretch mini shorts with clean everyday casual styling","shorts"],
  ["Cuffed light-blue high-rise denim shorts","classic light-blue high-rise denim shorts with neatly cuffed hems and five-pocket hardware","shorts"]
]);
const midriffStylings = expandOpts([
  ["Bare midriff with natural skin texture & subtle abdominal tone","a bare midriff revealing authentic skin pore texture, natural waist curvature, and subtle abdominal definition without airbrushing"],
  ["High-waisted coverage with narrow sliver of midriff","high-waisted fit leaving only a tasteful, narrow sliver of bare skin visible between the top hem and waistband"],
  ["Low-rise fit showcasing waist contour & pelvic crest","a low-rise waistband resting casually on the hips, showcasing the natural waist contour and pelvic bone crest"],
  ["Vintage leather belt with antiqued silver buckle accent","the waistband cinched with a worn vintage brown leather belt featuring an engraved antique silver western buckle"],
  ["Casual half-tuck front with relaxed hem drape","the front edge of the top loosely half-tucked into the waistband with the sides and back draping naturally"],
  ["Western double-buckle belt with statement metal hardware","the waist accented by a bold black leather western belt with dual ornate engraved silver buckles and metal tip hardware"],
  ["Clean belt-free waistband resting naturally on hips","a clean, unbelted waistband resting naturally against bare skin without accessories"],
  ["Ultra-low-rise waistband revealing hip bones and flank silhouette","an ultra-low-rise waistband sitting low across the hips, fully showcasing the flank silhouette, waist indent, and lower abdominal contour"],
  ["Full modest coverage — top neatly tucked in with clean leather belt","the top completely and neatly tucked into the waistband with a classic tailored belt, providing full coverage with zero exposed skin or bare midriff"],
  ["Untucked relaxed hem draping past the hips — complete modest coverage","the top untucked and falling relaxed past the hips in a natural drape, providing complete torso coverage with zero midriff exposure"],
  ["High-waisted tailored coverage with full fabric overlap","high-waisted tailoring with full seamless fabric overlap and zero gap or bare skin between top and waistband"],
  ["French tuck with effortless drape and modest coverage","an effortless front French-tuck into the waistband with generous fabric drape along the sides and back, keeping the midriff fully covered"]
]);
const faceObfuscModeOpts = expandOpts([
  ["None · Clear facial visibility (default)","none","General","Full facial visibility without intentional blurring, shielding, or occlusion."],
  ["Turned-away profile — cheek to his back / horizon view","turned_away","Natural","Natural photographic privacy: she rests her cheek sideways against his shoulder blade or looks away toward the horizon."],
  ["Over-the-shoulder POV — partner shoulder occludes face","over_shoulder_pov","Natural","Cinematic camera angle: the partner's broad shoulder and jawline in the near foreground naturally occlude her facial identity."],
  ["Hair veil only (use % coverage selector)","hair_veil","Natural","Facial concealment relies purely on the haircut bangs, curtain, or side swoop % specified above."],
  ["🤲 Hand / finger shield — palm or fingers across face","hands_shield","Natural","Her own hand(s) instinctively shield eyes, forehead, or lower face in an unforced candid gesture."],
  ["📷 Prop shield — camera, cup, bouquet, fan","prop_shield","Natural","A realistic held prop (vintage rangefinder camera, coffee cup, flower bouquet, folding fan) conceals facial identity."],
  ["💨 Shutter motion blur — candid head-turn blur","shutter_motion_blur","Photographic","Authentic optical shutter-drag motion blur across a turning head while surroundings stay sharp."],
  ["🌫️ Soft Gaussian / frosted editorial blur over face","optical_gaussian_blur","Photographic","Editorial soft radial Gaussian blur / frosted-glass disc diffusing the central facial identity zone."],
  ["⬛ Minimalist editorial censor bar / pixel bar","minimalist_censor_bar","Digital","Clean matte-black rectangle or sharp graphic pixelation mosaic bar across the eye-line."],
  ["🌑 Chiaroscuro deep shadow — full silhouette darkness","chiaroscuro_shadow","Lighting","Dramatic rim lighting and backlight leaving the facial plane in total unclipped photographic darkness."]
]).map(o => ({ id: o.text, ...o }));
const bikeScenes = expandCat("Bike", [
  ["Pillion highway ride — arms locked around his waist at speed","riding pillion on a vintage cafe-racer motorcycle along the open highway, arms wrapped securely around his waist and chest leaning comfortably against his jacket as asphalt and guardrails blur past in golden light"],
  ["Scenic mountain highway rest stop — resting beside the bike","scenic mountain highway pull-off: both leaning casually against a parked matte-black Triumph Bonneville on gravel, looking out over sweeping alpine valleys with chrome exhaust glinting in the sun"],
  ["Tender pre-ride moment — adjusting chin strap & eye contact","tender pre-ride moment beside the motorcycle: he stands close in front of her, hands gently adjusting her chin strap as she looks up into his eyes with genuine warmth and playful anticipation"],
  ["Exhilarated open-road ride — catching the highway wind","dynamic moving road portrait at speed: seated pillion with one hand holding his hip and the other catching her hair, joyful parted lips and radiant energy as highway lines streak past"],
  ["Dusk ridge overlook — couple astride vintage motorcycle","panoramic dusk overlook: the couple astride a vintage scrambler motorcycle at the crest of a ridge, framed against a rich gradient sunset sky of burnt orange and indigo with warm rim light"],
  ["Nocturnal tunnel cruise — neon & amber reflections","night urban motorcycle cruise through an illuminated tunnel: warm amber sodium lights and neon streaks reflecting across bike chrome and dark leather, she rests her chin near his shoulder enjoying the city glow"],
  ["Roadside retro diner stop — seated on curb beside bike","roadside vintage neon diner stop: motorcycle parked at an angle near the curb, both sitting casually on the curb step sipping cold glass-bottle sodas, laughing with relaxed travel ease"],
  ["Coastal cliffside turnoff — helmet resting on tank at sunset","coastal cliffside motorcycle pull-off at sunset: leaning together against the parked bike overlooking crashing ocean surf far below, sharing quiet awe in warm golden wind"],
  ["Late-night city bridge ride — jacket collar turned up","late-night crossing over an illuminated suspension bridge: city skyline lights reflecting in his visor and chrome, she presses close behind him with hands tucked into his jacket pockets"]
]);
const dateVenues = expandCat("Date", [
  ["Candlelight rustic bistro dinner — warm wine & Edison glow","intimate candlelight bistro dinner: cozy rustic brick alcove with soft amber Edison bulb glow, low flickering candles on dark wood table, wine glasses half-raised in a private toast, deep eye contact and warm romantic resonance"],
  ["Rainy cobblestone street stroll — sharing a compact umbrella","rainy evening city walk: huddled close together beneath a single black umbrella on glistening wet cobblestone streets, his arm around her shoulder pulling her in from the drizzle, raindrops catching golden reflections of warm shopfronts"],
  ["Heritage rooftop terrace café at dusk — overlooking city lights","heritage rooftop cafe at dusk: terracotta planters filled with flowering bougainvillea, wrought-iron railing overlooking a sprawling city as dusk turns deep sapphire and streetlights flicker on, steam rising from ceramic coffee cups between them"],
  ["Vibrant night street-food market stroll — candid laughter","lively night street-food stroll: weaving hand-in-hand through colorful market stalls lit with warm hanging paper lanterns and festive string lights, she feeds him a bite with a spontaneous laugh, ambient steam and bokeh creating energetic intimacy"],
  ["Cozy vintage vinyl record shop — browsing crates together","warm-wood vintage record shop: browsing side-by-side through wooden vinyl crates, she holds up a retro album sleeve with an amused smile while he leans over her shoulder reading the liner notes in dusty afternoon sunbeams"],
  ["Golden hour coastal promenade — sunset seaside walk","golden-hour beach promenade: strolling along a seaside boardwalk at sunset, shoes dangling from one hand, coastal breeze gently lifting her hair, warm amber sidelight sculpting their laughing profiles against rolling ocean waves"],
  ["Rain-streaked yellow taxi backseat — cozy city transit","backseat of a vintage yellow taxi cab in evening rain: water droplets streaking across the window blurring neon city lights, heads leaning together in comfortable closeness, shared private warmth inside the moving vehicle"],
  ["Fairy-lit rooftop terrace stargazing — cozy knit blanket","rooftop terrace stargazing under night sky: wrapped together in a heavy textured knit blanket on low floor cushions, warm fairy lights woven along the pergola, holding steaming mugs with fingers lightly intertwined under the stars"],
  ["Late-night art gallery opening — whispered comment","quiet corner of an evening contemporary art gallery: standing shoulder-to-shoulder beneath soft track spotlights, leaning in to whisper a private joke while holding sparkling glasses"],
  ["Sunday morning farmers market — carrying fresh flowers","sunlit Sunday morning farmers market stroll: she cradles a brown-paper bouquet of fresh wildflowers while he carries a canvas tote, sharing warm espresso and easy laughter"],
  ["Rainy bookstore aisle — leaning against wooden shelves","cozy independent bookstore on a rainy afternoon: tucked between tall oak bookshelves, sharing a single open art book with shoulders touching and soft window rain behind them"],
  ["Private midnight kitchen cook-off — wine & warm stove light","intimate midnight kitchen moment: barefoot on warm tiles under soft under-cabinet glow, tasting sauce off a wooden spoon together with playful eye contact"]
]);
const coupleInteractions = expandOpts([
  ["Pillion motorcycle embrace — cheek against his back","riding pillion on a moving motorcycle with both arms locked securely around his waist, cheek resting tenderly against the back of his jacket, serene surrendered trust and effortless romance at highway speed","Bike"],
  ["Sharing one pair of wireless earbuds — lost in song","sharing a pair of wireless earbuds with one earbud each, seated close with foreheads nearly touching, listening to the same song with gentle half-smiles and soft eye contact in an unhurried private world","Intimate"],
  ["He gently drapes his jacket over her bare shoulders","he slips his heavy jacket off and drapes it gently over her shoulders against the evening chill, resting his hands momentarily on her upper arms while she looks up with an appreciative, glowing smile","Intimate"],
  ["Intertwined fingers detail — close-up hands clasp","editorial detail focus on clasped hands: fingers tightly and naturally interlaced on the cafe tabletop or motorcycle tank, realistic skin warmth and subtle ring accents, communicating deep bond through touch alone","Intimate"],
  ["Foreheads resting together — eyes closed in quiet tender peace","foreheads resting gently against each other with both eyes softly closed, noses almost touching, quiet contented breathing and total emotional intimacy caught in soft natural ambient light","Intimate"],
  ["Playful mid-stride stroll — arm looped through his with candid grin","walking along a picturesque street with her arm warmly looped through his, matching stride and sharing a spontaneous burst of laughter at an inside joke, natural body language and vibrant couple chemistry","Casual"],
  ["He tucks a windblown hair strand behind her ear","he reaches up with gentle fingers to tuck a stray windblown lock of hair behind her ear, grazing her cheekbone lightly while she holds his gaze with a tender, fond expression","Intimate"],
  ["Impromptu slow dance — kitchen or terrace evening light","impromptu gentle slow dance in warm low light: her hand resting flat over his heart and his hand resting at her lower waist, barefoot on hardwood floor, turning slowly with genuine affectionate contentment","Intimate"],
  ["Playful shared dessert / drink with two straws","playful cafe scene sharing a vintage dessert or milkshake with two striped straws, laughing eye-to-eye over the table, catching a lively moment of lighthearted romance and flirtatious warmth","Casual"],
  ["Seated back-to-back in relaxed companionable stillness","seated back-to-back on a wooden bench or motorcycle seat, shoulders leaning into each other with relaxed mutual support, looking out in opposite directions at the scenery in comfortable, effortless silence","Casual"],
  ["Thumb gently brushing stray eyelash or cheek","he cups her jaw lightly with one warm hand and brushes a stray hair or eyelash from her cheek with his thumb as she leans subtly into his palm","Intimate"],
  ["Chin resting softly on his shoulder from behind","standing behind him with her arms looped loosely around his chest and her chin resting softly over his shoulder, smiling quietly into the camera or distance","Intimate"],
  ["Sharing a single warm scarf in brisk evening air","standing chest-to-chest in crisp evening air wrapped inside one oversized wool scarf, breath faintly visible, laughing close together with rosy cheeks","Intimate"],
  ["Fingers tracing the collar or lapel of his jacket","she steps in close, fingers lightly straightening the lapel or collar of his jacket while looking up through her lashes with a knowing half-smile","Intimate"],
  ["Forearm resting across his lap on a rooftop ledge","seated side-by-side on a low stone terrace wall, her legs draped lightly across his lap while his arm rests around her waist under dusk string lights","Intimate"],
  ["Candid Polaroid-style cheek-to-cheek selfie pose","spontaneous cheek-to-cheek close embrace, noses crinkled in genuine mid-laugh, caught like a candid disposable-camera keepsake","Casual"],
  ["Gentle kiss pressed to her temple while holding her close","he turns his head to press a soft unhurried kiss to her temple while his hand rests steadily at the small of her back, her eyes softly closed","Intimate"]
]);
const hairColor = expandOpts([
  ["Keep reference hair color","the original hair color from the reference image"],
  ["Deep natural black","deep natural black with subtle realistic highlights"], ["Espresso brunette","rich espresso brunette"],
  ["Chocolate brown","warm chocolate brown"], ["Soft chestnut","soft chestnut brown"],
  ["Caramel ribbons","subtle caramel ribbons blended naturally through the hair"], ["Cool ash brown","cool ash brown with restrained dimension"],
  ["Copper auburn","rich copper auburn"], ["Burgundy tint","deep burgundy-tinted hair"], ["Blue-black sheen","blue-black hair with a subtle cool sheen"],
  ["Dark roots + balayage","dark roots blended into soft balayage ends"], ["Honey blonde balayage","honey-blonde balayage with natural-looking dimension"],
  ["Platinum blonde","platinum blonde with believable root depth"], ["Rose-brown tint","subtle rose-brown tint"], ["Warm mahogany","warm mahogany brown"],
  ["Natural black with warm sheen","natural black with a subtle warm sheen","all"],
  ["Cool espresso with subtle dimension","cool espresso brown with subtle natural dimension","all"],
  ["Dark brown with soft caramel ribbons","dark brown with soft caramel ribbons","all"],
  ["Chestnut with warm undertones","chestnut brown with warm undertones","all"],
  ["Deep chocolate with fine highlights","deep chocolate brown with fine, believable highlights","all"], ["Mahogany brown","rich mahogany brown","all"],
  ["Soft copper brunette","soft copper brunette with natural root depth","all"], ["Dark auburn","dark auburn with restrained red dimension","all"],
  ["Mushroom brown balayage","mushroom-brown balayage with natural transitions","all"], ["Smoky brunette","smoky brunette with a cool neutral finish","all"],
  ["Caramel face-framing pieces","subtle caramel face-framing pieces blended into the base","all"],
  ["Bronde balayage","bronde balayage with believable dark roots","all"], ["Warm honey highlights","warm honey highlights with soft blend lines","all"],
  ["Ash beige brown","ash-beige brown with restrained dimension","all"], ["Cool dark mocha","cool dark mocha with realistic sheen","all"],
  ["Muted burgundy gloss","a muted burgundy gloss over a deep brunette base","all"],
  ["Blue-black natural shine","blue-black with natural, non-metallic shine","all"], ["Soft rose-brown gloss","a restrained rose-brown gloss","all"],
  ["Golden chestnut ribbons","golden chestnut ribbons in a brunette base","all"],
  ["Keep color exactly as reference","the exact same hair color as the reference image","all"]
]);
const hairFinish = expandOpts([
  ["Fresh salon blow-dry finish (natural soft sheen)","freshly blown-out salon finish with natural soft silkiness, healthy organic sheen, and realistic flyaways without heavy wax or stiff spray"],
  ["Fresh salon finish","freshly salon-styled but still natural"], ["Lived-in candid texture","lived-in, touchable texture with a few imperfect strands"],
  ["Wind-touched movement","slightly wind-touched movement and fine flyaways"], ["Glossy editorial finish","glossy editorial finish without plastic shine"],
  ["Soft volume and bounce","soft root lift, airy volume and natural bounce"], ["Piecey textured definition","piecey texture with defined strand separation"],
  ["Minimal styling","lightly styled, natural hair with subtle imperfections"], ["Movement captured mid-turn","hair caught mid-movement as she turns"],
  ["Glass-hair laminated shine","ultra-reflective glass-hair laminated shine with zero synthetic glossiness","all"],
  ["Sculpted gel baby hairs at temples","delicate gel-sculpted baby hairs artfully swirled along the temples and forehead","all"],
  ["Matte lived-in editorial texture","a matte lived-in editorial texture with touchable strand separation","all"],
  ["High-humidity subtle texture","subtle high-humidity texture with fine natural wisps around the hairline","all"],
  ["Airy ends and light flyaways","airy ends with a few light flyaways","all"], ["Soft polished blowout","a soft polished blowout with believable bend","all"],
  ["Loose tousled finish","a loose tousled finish with natural irregularity","all"],
  ["Satin sheen, no wet look","a natural satin sheen without a wet-look effect","all"],
  ["Root lift with smooth lengths","soft root lift with smoother lengths","all"],
  ["Natural curl definition","natural curl definition with separated strands","all"],
  ["Softly frizzed real texture","subtle, realistic frizz and flyaways for natural texture","all"],
  ["Brushed-out waves","brushed-out waves with soft transitions","all"],
  ["Deliberately imperfect finish","a deliberately imperfect, freshly styled finish","all"],
  ["Touchable salon texture","touchable salon texture without excessive product shine","all"],
  ["Defined ends with natural separation","defined ends with natural strand separation","all"],
  ["Minimal product, soft movement","minimal styling product with soft natural movement","all"],
  ["Volume concentrated at crown","volume concentrated gently at the crown","all"], ["Smooth crown, feathered ends","a smooth crown with feathered ends","all"],
  ["Curls loosened slightly at ends","curls loosened slightly at the ends","all"],
  ["Hair settling after motion","hair settling naturally after a small movement","all"],
  ["Subtle natural static flyaways","a few subtle static flyaways","all"], ["Lightly wind-moved fringe","a fringe lightly moved by the air","all"],
  ["Drenched fresh-from-water texture","drenched fresh-from-water texture with fine droplets and naturally grouped wet strands","all"],
  ["High-gloss wet lacquer glaze","a high-gloss wet lacquer glaze with liquid reflections and clean strand definition","all"],
  ["Damp post-swim air-dried texture","a damp post-swim air-dried texture with subtle natural wave clumping and delicate temple flyaways","all"],
  ["Rain-slicked sheen with droplet trails","a glistening rain-slicked sheen with fine water droplet trails clinging to individual hair strands","all"],
  ["Salt-spray damp texture with root separation","a salty damp texture with defined root separation and soft saturated movement","all"],
  ["Snatched mirror-lacquer finish","ultra-sleek mirror-lacquer finish along the scalp with clean tension lines","all"],
  ["Textured piecey ponytail tail","piecey, separated texture through the tail with soft movement","all"]
]);
const outfitFit = expandOpts([
  ["Keep believable garment fit","natural garment fit with realistic tailoring and fabric tension"],
  ["Relaxed editorial fit","relaxed editorial fit with believable folds and movement"],
  ["Structured polished fit","structured polished fit with clear seams and realistic fabric behavior"],
  ["Flowing movement","flowing fabric movement captured naturally"], ["Crisp tailored finish","crisp tailored finish with defined but believable lines"]
]);
const accessories = expandOpts([
  ["Minimal reference-consistent jewelry","minimal accessories consistent with the reference image"], ["Statement hoops","bold statement hoop earrings"],
  ["Sculptural earrings","sculptural designer-style earrings"], ["Layered necklaces","layered necklaces that complement the neckline"],
  ["Cuff bracelet + rings","a cuff bracelet and a few coordinated rings"], ["Statement ring only","one tasteful statement ring"],
  ["Sleek watch","a sleek watch with understated jewelry"], ["Delicate ankle chain","a delicate minimalist ankle chain and subtle ring"],
  ["Pearl accents","modern pearl accents and small statement earrings"], ["Metallic accessories","coordinated metallic accessories"],
  ["Traditional jhumkas","traditional jhumka earrings styled with the outfit"], ["No visible accessories","no added accessories; keep the look clean"],
  ["Retain reference jewelry","retain any signature jewelry or nose ring visible in the reference"],
  ["Editorial ear cuff","an editorial ear cuff with minimal additional jewelry"], ["Minimalist pendant necklace","a minimalist fine-chain pendant necklace"],
  ["Chunky silver chain choker","a bold chunky sterling silver chain choker"],
  ["Delicate nose stud & huggie hoops","a tiny diamond nose stud paired with small huggie hoop earrings"],
  ["Vintage cat-eye sunglasses","sleek vintage tortoiseshell cat-eye sunglasses"],
  ["Thin wire-frame optical glasses","lightweight thin gold wire-frame optical glasses"],
  ["Silk neck scarf","a patterned silk neckerchief knotted loosely at the throat"],
  ["Stacked gold bangles","a stack of delicate hammered gold bangles on one wrist"],
  ["Oversized sculptural hoops","oversized sculptural hoops with restrained additional jewelry","all"],
  ["Long drop earrings","long drop earrings that move naturally with her head","all"],
  ["Chunky cuff and slim rings","a chunky cuff bracelet paired with slim rings","all"],
  ["Layered fine chains","layered fine chains that sit naturally against the outfit","all"],
  ["Bold pendant necklace","a bold pendant necklace coordinated with the neckline","all"],
  ["Minimal ear stack","a curated stack of small earrings and an understated ear cuff","all"],
  ["Structured clutch prop","a small structured clutch held naturally as a fashion prop","all"],
  ["Statement belt","a statement belt coordinated with the outfit","all"], ["Silk scarf accent","a silk scarf used as a restrained styling accent","all"],
  ["Hair pin detail","a tasteful hair pin detail that does not obscure the haircut","all"],
  ["Decorative barrette","a modern barrette placed naturally in the hairstyle","all"],
  ["Metallic cuff earrings","metallic cuff earrings with a sculptural silhouette","all"],
  ["Traditional oxidized earrings","traditional oxidized earrings styled with a contemporary outfit","all"],
  ["Pearl drop earrings","pearl drop earrings with understated elegance","all"], ["Layered bangles","a small stack of coordinated bangles","all"],
  ["Slim chain belt","a slim chain belt used as a subtle styling detail","all"],
  ["Keep glasses from reference","retain the same glasses visible in the reference image","all"],
  ["Small hoop nose ring retained","retain a nose ring from the reference if present","all"],
  ["Statement sunglasses in hand","statement sunglasses held in one hand rather than worn","all"],
  ["No bag or props","no handbag or extra props; keep attention on the subject","all"],
  ["Draping metallic body chain","a delicate gold body chain draping gracefully over the collarbones and midriff","all"],
  ["Sculptural gold ear cuffs wrapping outer ear","sculptural gold ear cuffs wrapping the entire outer edge of one ear","all"],
  ["Avant-garde chrome choker","an avant-garde polished chrome choker necklace with minimalist elegance","all"],
  ["Sheer black opera gloves","sheer black mesh opera gloves reaching above the elbows","all"],
  ["Oversized architectural sunglasses","statement oversized architectural sunglasses held casually or worn as a styling accent","all"],
  ["Delicate waist chain jewelry","a fine metallic waist chain accentuating the outfit silhouette","all"],
  ["Vintage tortoiseshell sunglasses dipped low down nose","vintage tortoiseshell sunglasses dipped low down the nose bridge while looking over the rims","all"],
  ["Ivory vintage instant Polaroid camera held casually","an ivory vintage instant Polaroid camera held casually with a test print developing","all"],
  ["Chilled crystal champagne coupe held by slender stem","a chilled vintage crystal champagne coupe held delicately by the slender stem","all"],
  ["Matte silver reflector board prop on equipment case","a compact matte silver reflector board resting against a nearby equipment case","all"],
  ["Sculptural cuff bracelet","a sculptural cuff bracelet","all"],
  ["Short pendant with open neckline","a short pendant necklace that complements the open neckline","all"],
  ["Delicate layered chains and hoops","delicate layered chains and hoops","all"],
  ["Large angular earrings","large angular earrings with a clean geometric form","all"],
  ["Mixed-metal jewelry accents","restrained mixed-metal jewelry accents","all"], ["A single bold cuff","one bold cuff with no competing accessories","all"],
  ["Fine stacked rings","fine stacked rings with natural hand placement","all"],
  ["Minimal chain anklet","a minimal chain anklet if visible in the chosen crop","all"],
  ["Contemporary mangalsutra retained if present","retain a contemporary mangalsutra only if visible in the reference","all"],
  ["Small nose stud retained if present","retain a small nose stud only if visible in the reference","all"],
  ["Thin waist belt accent","a thin waist belt accent","all"], ["Elegant watch and one ring","an elegant watch paired with a single ring","all"],
  ["Dramatic drop earrings and no necklace","dramatic drop earrings with no necklace","all"],
  ["Statement collar necklace","a statement collar necklace that suits the neckline","all"],
  ["No jewelry beyond reference","add no jewelry beyond what is present in the reference","all"]
]);
const makeup = expandOpts([
  ["Keep reference makeup","makeup consistent with the reference image"], ["Soft glam","soft glam makeup with realistic skin texture and defined eyes"],
  ["Bold winged liner","bold winged eyeliner with a clean, confident eye look"], ["Smoky eyes + nude lip","smoky eyes paired with a natural nude lip"],
  ["Classic red lip","a classic red lip and softly defined eyes"], ["Berry lip editorial","a berry-toned lip with refined editorial eye makeup"],
  ["Bronzed editorial makeup","bronzed editorial makeup with believable skin texture"],
  ["Fresh dewy makeup","fresh dewy makeup with restrained shine, not artificial gloss"],
  ["Matte sculpted glam","matte sculpted makeup with natural texture and subtle contour"],
  ["Soft rose makeup","soft rose-toned makeup with gently defined eyes"], ["Graphic liner","modern graphic eyeliner with otherwise understated makeup"],
  ["Warm brown smoky look","warm brown smoky eye makeup and a softly neutral lip"], ["Minimal clean makeup","minimal clean makeup with natural skin texture"],
  ["Statement lashes","defined lashes and subtle eye emphasis without changing eye shape"],
  ["Classic wing + soft lips","classic winged liner and soft neutral lips"],
  ["Metallic eye accent","a restrained metallic eye accent for fashion-editorial impact"], ["Muted mauve glam","muted mauve makeup with gently sculpted eyes"],
  ["Bold monochrome makeup","coordinated monochrome makeup in a rich, sophisticated shade"],
  ["Soft shimmer lids","soft shimmer lids with natural-looking skin"],
  ["Candid after-makeup touch-up","freshly finished makeup with a tiny imperfect touch-up detail"],
  ["Sunkissed faux-freckle glow","natural sunkissed blush across the nose bridge with delicate realistic freckles and balm-gloss lips"],
  ["Espresso siren eyes","smudged espresso-brown kohl liner along the lash line with softly sculpted cheekbones"],
  ["Glossy cherry-tint lip","sheer bitten cherry-tint lip stain with hydrated natural skin"],
  ["No-makeup bare skin","bare natural skin with zero visible makeup, showing authentic pores and natural lip tone"],
  ["Editorial silver shimmer","cool-toned silver inner-corner highlight with clean brushed brows"],
  ["Brown liner and rose lip","soft brown liner with a rose lip and real skin texture","all"],
  ["Smudged charcoal liner","smudged charcoal eyeliner with a clean, editorial lip","all"],
  ["Soft berry stain","a soft berry lip stain with lightly defined eyes","all"],
  ["Warm terracotta lip","a warm terracotta lip and softly sculpted cheeks","all"],
  ["Graphic double-wing liner","a modern double-wing liner with restrained complexion makeup","all"],
  ["Bronze shimmer and nude lip","bronze shimmer on the lids with a natural nude lip","all"],
  ["Rosewood monochrome glam","rosewood-toned lips, cheeks and eyes blended subtly","all"],
  ["Defined lower lash line","a defined lower lash line balanced with a soft neutral lip","all"],
  ["Modern pin-up liner","modern pin-up eyeliner with a sophisticated red lip","all"],
  ["Smoky plum eyes","smoky plum eye makeup with softly blended edges","all"], ["Soft copper eye makeup","soft copper-toned eye makeup and natural lips","all"],
  ["Clean editorial skin","clean editorial makeup with visible realistic skin texture","all"],
  ["Muted wine lip","a muted wine lip paired with minimally defined eyes","all"],
  ["Taupe sculpted eyes","taupe sculpted eye makeup with a soft satin lip","all"],
  ["Subtle inner-corner shimmer","subtle inner-corner shimmer with an otherwise natural makeup look","all"],
  ["Feathered brow emphasis","softly groomed, natural-looking brows without changing their shape","all"],
  ["Classic brown smoky eye","a classic brown smoky eye with softly diffused edges","all"],
  ["Peachy neutral glam","peachy neutral glam with believable skin texture","all"],
  ["Soft matte berry lip","a soft matte berry lip with understated eye definition","all"],
  ["Candid final powder touch-up","a realistic final makeup touch-up just before the first frame","all"],
  ["Soft contour, no harsh stripes","soft contour with no harsh lines and natural skin texture","all"],
  ["Natural blush placement","natural blush placed to complement her existing features","all"],
  ["Warm champagne shimmer","warm champagne shimmer with restrained highlights","all"],
  ["Cool taupe contour and liner","cool taupe contour and eyeliner with a refined finish","all"],
  ["Red lip with softly defined eyes","a red lip paired with softly defined eyes","all"],
  ["Berry stain with minimal eye makeup","a berry stain with minimal eye makeup","all"],
  ["Fresh skin and graphic liner","fresh-looking skin with graphic liner as the focus","all"],
  ["Subtle bronzer and nude gloss","subtle bronzer and a nude gloss","all"],
  ["Refined smoky liner and rose lip","refined smoky liner paired with a rose lip","all"],
  ["Natural brows and satin skin","natural brows and satin skin finish","all"], ["Warm monochrome bronze look","a warm monochrome bronze makeup look","all"],
  ["Soft plum lip and brown eyes","a soft plum lip paired with brown-toned eyes","all"], ["Peach blush with muted lip","peach blush with a muted lip","all"],
  ["Understated editorial makeup","understated editorial makeup with fine natural texture","all"],
  ["Bold liner, neutral cheeks","bold liner balanced with neutral cheeks","all"],
  ["Very light touch-up only","only a very light final touch-up, preserving the reference makeup","all"]
]);
const pose = expandOpts([
  ["Over-the-shoulder power glance","turning over her shoulder to give the camera a confident, daring glance"],
  ["Hand on hip, strong stance","standing with one hand on her hip and a relaxed, powerful stance"],
  ["Walking toward camera","walking naturally toward the camera, captured mid-step"],
  ["Seated sideways on a stool","sitting sideways on a stool with relaxed shoulders and confident posture"],
  ["Hand running through hair","casually running one hand through her newly styled hair"],
  ["Leaning against a wall","leaning casually against a textured wall with an assured expression"],
  ["Candid laugh, looking away","laughing naturally while looking away from the camera"],
  ["Side profile, chin raised","posing in side profile with her chin slightly raised"],
  ["Arms folded, fierce stance","standing with folded arms and a bold, self-assured stance"],
  ["Adjusting an earring","adjusting an earring during a spontaneous behind-the-scenes moment"],
  ["Walking away, looking back","walking away before turning her head back toward the camera"],
  ["Seated forward, eye contact","sitting forward slightly and holding strong eye contact with the camera"],
  ["Mid-turn, hair in motion","caught mid-turn with loose hair moving naturally between poses"],
  ["Shoulder against wall","resting one shoulder against a wall with relaxed, confident body language"],
  ["Hands at hips, relaxed","standing casually with hands resting near her hips in a relaxed editorial stance"],
  ["One hand near neckline","casually resting one hand near her neckline while looking confidently toward camera"],
  ["Sitting on studio floor","sitting comfortably on the studio floor in a composed fashion pose"],
  ["Crossed-leg seated pose","sitting with legs comfortably crossed and shoulders relaxed"],
  ["Looking down, soft grin","looking down with a small spontaneous grin during a candid moment"],
  ["Looking back over her shoulder","looking back over her shoulder in a tasteful fashion pose"],
  ["Resting hand near chin","resting one hand lightly near her chin while holding the photographer’s gaze"],
  ["Both hands adjusting hair","using both hands to lightly arrange her hair"],
  ["Half-step into the light","taking a small step into a patch of natural light"],
  ["Turning toward photographer","turning toward the photographer as if someone just called her name"],
  ["Laughing with head slightly back","laughing freely with her head tilted slightly back"],
  ["Sitting sideways on chair","sitting sideways on a chair with one arm resting on its back"],
  ["Straight-on commanding stance","standing straight toward the camera with a poised, commanding stance"],
  ["Relaxed shoulder tilt","tilting one shoulder slightly with loose, natural posture"],
  ["One arm draped casually","standing with one arm bent casually over her shoulder/back"],
  ["Adjusting a bracelet","adjusting a bracelet while glancing toward the camera"],
  ["Mid-conversation candid","captured mid-conversation with an animated, confident expression"],
  ["Hands at waist, relaxed","resting her hands naturally at her waist with an open, confident stance"],
  ["Seated near window","sitting beside a window, turned slightly toward the light"],
  ["One foot forward editorial stance","standing with one foot slightly forward in a balanced editorial stance"],
  ["Caught between poses","a spontaneous in-between pose as she resets for the next shot"],
  ["Touching the ends of haircut","lightly touching the ends of her hairstyle"],
  ["Casual collar adjustment","adjusting her neckline or shoulder edge with effortless confidence"],
  ["Looking to the side mid-smile","looking off to the side with a natural smile"],
  ["Leaning on high table","leaning casually against a high table with relaxed posture"],
  ["Hands behind back, shoulder turn","standing with hands loosely behind her back and shoulders turned slightly"],
  ["Seated on studio stool","seated relaxed on a low backless studio stool with poised natural posture"],
  ["Pausing mid-restyle brushing collarbone","leaning softly forward while brushing fingertips lightly near her collarbone"],
  ["Candid relaxed pause in studio light","standing candidly in soft studio light in a relaxed mid-take pause"],
  ["Running spread fingers lightly through hair","tilting her chin subtly while sliding spread fingertips lightly through her hair"],
  ["Arm raised behind head lifting crown hair","raising one arm behind her head to run her fingers lightly through the back crown of her hair with relaxed alluring posture"],
  ["Leaning slightly forward toward lens with angled shoulders","leaning subtly forward toward the camera with one shoulder angled softly ahead and chin dipped slightly down"],
  ["Resting one hand lightly on neck/collarbone","resting her fingertips lightly along the side of her neck and collarbone with poised relaxed grace"],
  ["Seated relaxed leaning forward with chin tilted down","seated casually leaning slightly forward with her chin tilted softly downward, looking up toward the lens"],
  ["Chin resting lightly on knuckles with tilted head","propping her chin lightly on bent knuckles with a gentle head tilt and relaxed shoulders"],
  ["One shoulder nudged forward looking up through lashes","nudging one shoulder subtly forward while dipping her chin and looking up through her lashes"],
  ["Leaning back on one palm with relaxed torso arch","leaning casually back onto one supporting palm with a natural relaxed torso arch"],
  ["Tucking front hair behind ear with coy head tilt","tucking a loose front strand lightly behind one ear with a soft coy head tilt"],
  ["Both hands raised softly framing face","lifting both hands gently near her temples to softly frame her face"],
  ["Turned 3/4 sideways glancing back toward lens","turning her torso 3/4 sideways while glancing back softly over her shoulder toward the camera"],
  ["Resting against a high stool","resting one hand on a high stool while turning toward the photographer"],
  ["Resting against a high stool · candid take","resting one hand on a high stool while turning toward the photographer, captured in a genuine in-between moment"],
  ["Seated on the edge of a chair","sitting at the edge of a chair with an alert, confident posture"],
  ["Seated on the edge of a chair · candid take","sitting at the edge of a chair with an alert, confident posture, with a slight natural movement in her hair"],
  ["Turning after hearing her name","turning naturally after the photographer calls her name"],
  ["Turning after hearing her name · candid take","turning naturally after the photographer calls her name, while the photographer catches an unscripted expression"],
  ["Taking a breath before the next frame","taking a relaxed breath before the next frame, shoulders settling naturally"],
  ["Taking a breath before the next frame · candid take","taking a relaxed breath before the next frame, shoulders settling naturally, with relaxed shoulders and believable hand placement"],
  ["Fixing one lapel","straightening one lapel while holding an amused expression"],
  ["Fixing one lapel · candid take","straightening one lapel while holding an amused expression, captured in a genuine in-between moment"],
  ["Checking a sleeve cuff","checking a sleeve cuff as the photographer catches the moment"],
  ["Checking a sleeve cuff · candid take","checking a sleeve cuff as the photographer catches the moment, with a slight natural movement in her hair"],
  ["Lightly gathering the hair over one shoulder","gathering a section of hair over one shoulder to show the new cut"],
  ["Lightly gathering the hair over one shoulder · candid take","gathering a section of hair over one shoulder to show the new cut, while the photographer catches an unscripted expression"],
  ["Tilting her head to show front hair","tilting her head slightly to show the front hair framing and shape"],
  ["Tilting her head to show front hair · candid take","tilting her head slightly to show the front hair framing and shape, with relaxed shoulders and believable hand placement"],
  ["Walking past the camera position","walking past the camera position and glancing back"],
  ["Walking past the camera position · candid take","walking past the camera position and glancing back, captured in a genuine in-between moment"],
  ["Pausing at a doorway","pausing in a doorway with relaxed, self-assured body language"],
  ["Pausing at a doorway · candid take","pausing in a doorway with relaxed, self-assured body language, with a slight natural movement in her hair"],
  ["Leaning forward on a table","leaning forward lightly on a table with a confident look"],
  ["Leaning forward on a table · candid take","leaning forward lightly on a table with a confident look, while the photographer catches an unscripted expression"],
  ["Sitting by a window with one knee angled","sitting by a window with a comfortable, naturally angled posture"],
  ["Sitting by a window with one knee angled · candid take","sitting by a window with a comfortable, naturally angled posture, with relaxed shoulders and believable hand placement"],
  ["Standing with jacket draped over one arm","standing with a jacket draped naturally over one arm"],
  ["Standing with jacket draped over one arm · candid take","standing with a jacket draped naturally over one arm, captured in a genuine in-between moment"],
  ["Turning at the waist","turning at the waist so the outfit and hair move naturally"],
  ["Turning at the waist · candid take","turning at the waist so the outfit and hair move naturally, with a slight natural movement in her hair"],
  ["Settling into a relaxed stance","settling into a relaxed stance between formal takes"],
  ["Settling into a relaxed stance · candid take","settling into a relaxed stance between formal takes, while the photographer catches an unscripted expression"],
  ["Stretching shoulders after the shoot cue","loosening her shoulders after the photographer gives a cue"],
  ["Stretching shoulders after the shoot cue · candid take","loosening her shoulders after the photographer gives a cue, with relaxed shoulders and believable hand placement"],
  ["Walking while fastening a bracelet","walking while fastening a bracelet in a candid in-between moment"],
  ["Walking while fastening a bracelet · candid take","walking while fastening a bracelet in a candid in-between moment, captured in a genuine in-between moment"],
  ["Holding sunglasses loosely at her side","holding sunglasses loosely at her side as a styling prop"],
  ["Holding sunglasses loosely at her side · candid take","holding sunglasses loosely at her side as a styling prop, with a slight natural movement in her hair"],
  ["Adjusting a bag strap","adjusting a bag strap while keeping a confident expression"],
  ["Adjusting a bag strap · candid take","adjusting a bag strap while keeping a confident expression, while the photographer catches an unscripted expression"],
  ["Sitting sideways with ankles crossed","sitting sideways with ankles crossed in a relaxed editorial pose"],
  ["Sitting sideways with ankles crossed · candid take","sitting sideways with ankles crossed in a relaxed editorial pose, with relaxed shoulders and believable hand placement"],
  ["Resting against a counter","resting against a counter with a casual confident posture"],
  ["Resting against a counter · candid take","resting against a counter with a casual confident posture, captured in a genuine in-between moment"],
  ["Looking down at the outfit detail","glancing down briefly at an outfit detail before looking back up"],
  ["Looking down at the outfit detail · candid take","glancing down briefly at an outfit detail before looking back up, with a slight natural movement in her hair"],
  ["Gently tucking hair behind one ear","gently tucking hair behind one ear to reveal the haircut"],
  ["Gently tucking hair behind one ear · candid take","gently tucking hair behind one ear to reveal the haircut, while the photographer catches an unscripted expression"],
  ["Turning to greet someone off-frame","turning to greet someone just outside the frame"],
  ["Turning to greet someone off-frame · candid take","turning to greet someone just outside the frame, with relaxed shoulders and believable hand placement"],
  ["Laughing while resetting her stance","laughing while resetting her stance between shots"],
  ["Laughing while resetting her stance · candid take","laughing while resetting her stance between shots, captured in a genuine in-between moment"],
  ["Stepping backward into the composition","stepping backward into the composition while maintaining natural posture"],
  ["Stepping backward into the composition · candid take","stepping backward into the composition while maintaining natural posture, with a slight natural movement in her hair"],
  ["Shifting weight onto one leg","shifting her weight onto one leg with a natural hip and shoulder line"],
  ["Shifting weight onto one leg · candid take","shifting her weight onto one leg with a natural hip and shoulder line, while the photographer catches an unscripted expression"],
  ["Standing near a light source","standing near a light source with the side of her face turned toward it"],
  ["Standing near a light source · candid take","standing near a light source with the side of her face turned toward it, with relaxed shoulders and believable hand placement"],
  ["Hands lightly resting on a chair back","resting her hands lightly on the back of a chair"],
  ["Hands lightly resting on a chair back · candid take","resting her hands lightly on the back of a chair, captured in a genuine in-between moment"],
  ["Looking over the shoulder of a blazer","looking back over the shoulder of a blazer in a fashion-editorial moment"],
  ["Looking over the shoulder of a blazer · candid take","looking back over the shoulder of a blazer in a fashion-editorial moment, with a slight natural movement in her hair"],
  ["Smoothing the side of the outfit","smoothing the side of her outfit as a candid styling moment"],
  ["Smoothing the side of the outfit · candid take","smoothing the side of her outfit as a candid styling moment, while the photographer catches an unscripted expression"],
  ["Holding a relaxed three-quarter turn","holding a relaxed three-quarter turn toward the photographer"],
  ["Holding a relaxed three-quarter turn · candid take","holding a relaxed three-quarter turn toward the photographer, with relaxed shoulders and believable hand placement"],
  ["Mid-step with a jacket swinging lightly","caught mid-step as a jacket swings lightly with her movement"],
  ["Mid-step with a jacket swinging lightly · candid take","caught mid-step as a jacket swings lightly with her movement, captured in a genuine in-between moment"],
  ["Sitting cross-legged on a studio chair","sitting comfortably cross-legged on a studio chair"],
  ["Sitting cross-legged on a studio chair · candid take","sitting comfortably cross-legged on a studio chair, with a slight natural movement in her hair"],
  ["Resting forearms on a railing","resting forearms naturally on a railing and looking toward camera"],
  ["Resting forearms on a railing · candid take","resting forearms naturally on a railing and looking toward camera, while the photographer catches an unscripted expression"],
  ["One hand lifted in a conversational gesture","lifting one hand in a natural conversational gesture"],
  ["One hand lifted in a conversational gesture · candid take","lifting one hand in a natural conversational gesture, with relaxed shoulders and believable hand placement"],
  ["Turning her shoulder toward the light","turning one shoulder toward the light to show the outfit silhouette"],
  ["Turning her shoulder toward the light · candid take","turning one shoulder toward the light to show the outfit silhouette, captured in a genuine in-between moment"],
  ["Standing near a textured wall with one foot back","standing near a textured wall with one foot set casually behind"],
  ["Standing near a textured wall with one foot back · candid take","standing near a textured wall with one foot set casually behind, with a slight natural movement in her hair"],
  ["Glancing at the photographer between takes","glancing toward the photographer between takes with unforced confidence"],
  ["Glancing at the photographer between takes · candid take","glancing toward the photographer between takes with unforced confidence, while the photographer catches an unscripted expression"],
  ["Showing the back of the hair with a head turn","turning her head slightly to show the back silhouette of her hair"],
  ["Showing the back of the hair with a head turn · candid take","turning her head slightly to show the back silhouette of her hair, with relaxed shoulders and believable hand placement"],
  ["Sitting on a low platform","sitting on a low platform with an assured, relaxed pose"],
  ["Leaning with one shoulder and crossed ankles","leaning with one shoulder against a wall and ankles crossed"],
  ["Holding a folded jacket close to the side","holding a folded jacket naturally beside her"],
  ["Walking through a patch of sunlight","walking through a patch of sunlight with natural hair movement"],
  ["Pausing mid-conversation","pausing mid-conversation with expressive but relaxed hands"],
  ["Standing with hands clasped loosely behind","standing with hands loosely clasped behind her back"],
  ["Pivoting on one foot","pivoting lightly on one foot, captured at the start of a turn"],
  ["Reaching to adjust a cuff bracelet","reaching to adjust a cuff bracelet in an unposed moment"],
  ["Turning from profile to camera","turning from profile toward the lens with a fresh, bold expression"],
  ["Leaning forward for a close frame","leaning forward slightly for a close editorial frame"],
  ["Daring runway back arch","arching her back with daring runway attitude while looking over her shoulder toward the camera","all"],
  ["Dynamic fashion stride with billowing fabric","captured mid-stride with bold fashion energy as the fabric and hair billow naturally in the air","all"],
  ["Reclining on minimal studio cube","sensually reclining on a minimal matte studio cube with her head tilted back and gaze holding the lens","all"],
  ["Wide-stance power pose with hands in pockets","standing in a confident wide power stance with hands sunk into trouser pockets and head held high","all"],
  ["Intimate collarbone touch with parted lips","touching her collarbone lightly with one hand, lips slightly parted and eyes fixed directly on the lens","all"],
  ["One knee raised, leaning against wall","resting one foot back against a textured wall with relaxed hip tilt and self-assured composure","all"],
  ["High-fashion hand-on-hip silhouette","standing with hands pressing firmly into her waist, elbows flared in a commanding high-fashion silhouette","all"],
  ["Pivoting mid-turn with hair whipping around","caught in the split-second of a quick pivot as her newly styled hair whips dynamically through the frame","all"],
  ["180-degree kinetic pivot with hair whip","executing a sudden 180-degree kinetic pivot as her hair whips dynamically across the frame in a radial arc with airborne flyaways","motion"],
  ["Over-shoulder glance mid-stride on runway","captured mid-stride along a runway, glancing sharply over one shoulder with fierce editorial intensity while fabric moves with inertia","motion"],
  ["Forward athletic power stride toward lens","walking aggressively forward toward the lens with a long athletic stride, arms swinging with deliberate symmetry and eyes locked on camera","motion"],
  ["Spiral turn with cascading hair centrifugal arc","spinning in a graceful spiral rotation as centrifugal force fans her hair outward in a wide, sweeping halo of motion","motion"],
  ["Studio industrial wind-machine dramatic billow","standing planted against the blast of a studio wind machine, her hair and outfit billowing dramatically backwards in sculptural aerodynamic folds","motion"],
  ["Vertical updraft floating hair suspension","facing the camera as a vertical wind updraft lifts fine hair strands straight upward into weightless airy suspension around her crown","motion"],
  ["Head tilted softly into breeze","chin tilted softly into a light breeze, wispy strands fluttering gently near her eyes and temple","motion"],
  ["Back-arch hair cascade with floating hemline","arching her back gracefully with hands on waist, letting long hair cascade freely toward the floor while her garment hemline floats in air","motion"],
  ["Brutalist concrete wall lean with angled hip","leaning sideways against a raw board-formed concrete wall with one hip angled out, one hand resting on the textured stone and direct relaxed gaze","leaning"],
  ["Sandstone archway frame lean with crossed ankles","leaning casually inside an antique scalloped sandstone archway, ankles crossed comfortably, arms resting loosely against the stonework","leaning"],
  ["Balcony balustrade lean overlooking city dusk","leaning forward over a stone balcony balustrade with forearms resting on the ledge, looking pensively out over the dusk skyline","leaning"],
  ["Fluted architectural pillar lean with silhouette profile","leaning one shoulder and upper arm against a tall classical fluted pillar, head turned into profile to highlight jawline and haircut perimeter","leaning"],
  ["Editorial floor lounge on polished concrete","reclining low on the polished concrete floor propped up on one elbow, legs extended gracefully with relaxed posture and intense direct camera contact","seated"],
  ["Low velvet chaise lounge dramatic sprawl","sprawled dramatically across a low modernist velvet chaise, head draped gently backward over the armrest with neck elongated and eyes half-closed","seated"],
  ["Radial hair halo spread on studio paper floor","lying flat on her back on seamless studio backdrop paper, hair fanned out radially in a meticulous geometric halo around her face, looking straight up into the lens","seated"],
  ["Cross-legged perch on architectural stone block","perched comfortably cross-legged atop a minimal travertine block, hands loosely cupping her ankles, shoulders relaxed with quiet confidence","seated"],
  ["Monolithic power stance with hands planted on hips","standing tall in a wide commanding stance with both palms planted firmly on hips, elbows flared, chest open and chin held high with unshakeable authority","standing"],
  ["Sculptural classical contrapposto stance","standing in an effortless high-fashion contrapposto with weight resting solidly on one leg, hips angled subtly, and spine curved in an organic S-line","standing"],
  ["Back-turned silhouette with sharp head turn","standing with back squarely turned away, suddenly turning her head 90 degrees to look back over her shoulder toward the lens","standing"],
  ["One-foot-forward freeze frame with dynamic turn","freezing mid-motion with one foot planted forward and one hand sweeping naturally back to emphasize movement","standing"],
  ["Crinkled-nose genuine laugh between takes","crinkling her nose in an unscripted spontaneous laugh between formal takes, shoulders dropping naturally with believable facial warmth","candid"],
  ["Lip-bite contemplation during lighting adjustment","biting her lower lip pensively with eyes looking slightly down and to the side while the photographer adjusts a reflector screen","candid"],
  ["Amused side-smirk reacting to crew banter","flashing an amused, knowing side-smirk toward someone just out of frame while keeping her posture poised and elegant","candid"],
  ["Sharp breath intake with parted lips before pose freeze","captured in the micro-second of a sharp breath intake, lips softly parted, eyes wide with electric anticipation as the shutter fires","candid"],
  ["Turning while stepping onto a mark","turning while stepping onto the studio mark"],
  ["Turning while stepping onto a mark · spontaneous variation","turning while stepping onto the studio mark, with believable balance and natural hand placement"],
  ["Leaning lightly on a tall stool","leaning lightly on a tall stool with a confident side glance"],
  ["Leaning lightly on a tall stool · spontaneous variation","leaning lightly on a tall stool with a confident side glance, captured a fraction of a second before she settles"],
  ["Holding a jacket by the collar","holding a jacket loosely by its collar while smiling toward camera"],
  ["Holding a jacket by the collar · spontaneous variation","holding a jacket loosely by its collar while smiling toward camera, with subtle clothing and hair movement"],
  ["Resting a hand on a pocket edge","resting one hand at the pocket edge in a relaxed stance"],
  ["Resting a hand on a pocket edge · spontaneous variation","resting one hand at the pocket edge in a relaxed stance, as a candid moment instead of a directed pose"],
  ["Tilting toward the photographer","tilting slightly toward the photographer while listening"],
  ["Tilting toward the photographer · spontaneous variation","tilting slightly toward the photographer while listening, with believable balance and natural hand placement"],
  ["Catching a loose hair strand","catching a loose strand of hair and tucking it back"],
  ["Catching a loose hair strand · spontaneous variation","catching a loose strand of hair and tucking it back, captured a fraction of a second before she settles"],
  ["Standing with crossed wrists","standing with wrists loosely crossed in front, shoulders relaxed"],
  ["Standing with crossed wrists · spontaneous variation","standing with wrists loosely crossed in front, shoulders relaxed, with subtle clothing and hair movement"],
  ["Turning while holding a clutch","turning while holding a small clutch at her side"],
  ["Turning while holding a clutch · spontaneous variation","turning while holding a small clutch at her side, as a candid moment instead of a directed pose"],
  ["Pausing beside a clothing rack","pausing beside a clothing rack with a candid expression"],
  ["Pausing beside a clothing rack · spontaneous variation","pausing beside a clothing rack with a candid expression, with believable balance and natural hand placement"],
  ["Taking a seat mid-conversation","taking a seat mid-conversation with relaxed hands"],
  ["Taking a seat mid-conversation · spontaneous variation","taking a seat mid-conversation with relaxed hands, captured a fraction of a second before she settles"],
  ["Looking back while fixing a cuff","looking back while casually fixing a sleeve cuff"],
  ["Looking back while fixing a cuff · spontaneous variation","looking back while casually fixing a sleeve cuff, with subtle clothing and hair movement"],
  ["Stepping away from the styling station","stepping away from the styling station after the final touch-up"],
  ["Stepping away from the styling station · spontaneous variation","stepping away from the styling station after the final touch-up, as a candid moment instead of a directed pose"],
  ["Gently sweeping hair off one shoulder","gently sweeping hair off one shoulder to reveal the haircut"],
  ["Gently sweeping hair off one shoulder · spontaneous variation","gently sweeping hair off one shoulder to reveal the haircut, with believable balance and natural hand placement"],
  ["Standing with a relaxed hip shift","standing with a natural hip shift and shoulders at ease"],
  ["Standing with a relaxed hip shift · spontaneous variation","standing with a natural hip shift and shoulders at ease, captured a fraction of a second before she settles"],
  ["Leaning forward with one palm on table","leaning forward with one palm resting lightly on a table"],
  ["Leaning forward with one palm on table · spontaneous variation","leaning forward with one palm resting lightly on a table, with subtle clothing and hair movement"],
  ["Turning from the window","turning away from a window toward the photographer"],
  ["Turning from the window · spontaneous variation","turning away from a window toward the photographer, as a candid moment instead of a directed pose"],
  ["Sitting upright with one elbow supported","sitting upright with one elbow naturally supported"],
  ["Sitting upright with one elbow supported · spontaneous variation","sitting upright with one elbow naturally supported, with believable balance and natural hand placement"],
  ["Smiling at an off-frame comment","smiling at a comment from someone outside the frame"],
  ["Smiling at an off-frame comment · spontaneous variation","smiling at a comment from someone outside the frame, captured a fraction of a second before she settles"],
  ["Walking while looking over shoulder","walking while looking over one shoulder"],
  ["Walking while looking over shoulder · spontaneous variation","walking while looking over one shoulder, with subtle clothing and hair movement"],
  ["Smoothing a lapel during a reset","smoothing a lapel during a natural reset between frames"],
  ["Smoothing a lapel during a reset · spontaneous variation","smoothing a lapel during a natural reset between frames, as a candid moment instead of a directed pose"],
  ["Keeping one hand near the waist","keeping one hand near the waist in an easy confident stance"],
  ["Keeping one hand near the waist · spontaneous variation","keeping one hand near the waist in an easy confident stance, with believable balance and natural hand placement"],
  ["Standing under a doorway light","standing under doorway light with the head turned slightly"],
  ["Standing under a doorway light · spontaneous variation","standing under doorway light with the head turned slightly, captured a fraction of a second before she settles"],
  ["Leaning shoulder-first into frame","leaning shoulder-first into the composition with a playful expression"],
  ["Leaning shoulder-first into frame · spontaneous variation","leaning shoulder-first into the composition with a playful expression, with subtle clothing and hair movement"],
  ["Holding a relaxed side pose","holding a relaxed side pose while the photographer adjusts focus"],
  ["Holding a relaxed side pose · spontaneous variation","holding a relaxed side pose while the photographer adjusts focus, as a candid moment instead of a directed pose"],
  ["Turning to show the haircut profile","turning to show the haircut profile with realistic hair movement"],
  ["Turning to show the haircut profile · spontaneous variation","turning to show the haircut profile with realistic hair movement, with believable balance and natural hand placement"],
  ["Looking down and then smiling","looking down briefly before smiling naturally"],
  ["Looking down and then smiling · spontaneous variation","looking down briefly before smiling naturally, captured a fraction of a second before she settles"],
  ["Adjusting a bracelet during a laugh","adjusting a bracelet while laughing between takes"],
  ["Adjusting a bracelet during a laugh · spontaneous variation","adjusting a bracelet while laughing between takes, with subtle clothing and hair movement"],
  ["Moving one hand through the air mid-sentence","moving one hand naturally through the air mid-sentence"],
  ["Moving one hand through the air mid-sentence · spontaneous variation","moving one hand naturally through the air mid-sentence, as a candid moment instead of a directed pose"],
  ["Sitting near the edge of a bench","sitting near the edge of a bench with a composed posture"],
  ["Sitting near the edge of a bench · spontaneous variation","sitting near the edge of a bench with a composed posture, with believable balance and natural hand placement"],
  ["Stepping into a pool of studio light","stepping naturally into a pool of studio light"],
  ["Stepping into a pool of studio light · spontaneous variation","stepping naturally into a pool of studio light, captured a fraction of a second before she settles"],
  ["Resting fingertips on a chair back","resting fingertips on a chair back with relaxed shoulders"],
  ["Resting fingertips on a chair back · spontaneous variation","resting fingertips on a chair back with relaxed shoulders, with subtle clothing and hair movement"],
  ["Turning with fabric moving softly","turning as the outfit fabric moves softly"],
  ["Turning with fabric moving softly · spontaneous variation","turning as the outfit fabric moves softly, as a candid moment instead of a directed pose"],
  ["Standing at a three-quarter angle with hands relaxed","standing at a three-quarter angle with both hands relaxed"],
  ["Standing at a three-quarter angle with hands relaxed · spontaneous variation","standing at a three-quarter angle with both hands relaxed, with believable balance and natural hand placement"],
  ["Laughing candidly toward someone off-camera","laughing warmly toward someone just outside the frame, caught in a genuine spontaneous reaction"],
  ["Laughing candidly toward someone off-camera · spontaneous variation","laughing warmly toward someone just outside the frame, caught in a genuine spontaneous reaction, captured a fraction of a second before she settles"],
  ["Walking past a textured wall","walking past a textured wall as the camera catches the moment"],
  ["Walking past a textured wall · spontaneous variation","walking past a textured wall as the camera catches the moment, with subtle clothing and hair movement"],
  ["Pausing to arrange an earring","pausing to arrange an earring before the next photograph"],
  ["Pausing to arrange an earring · spontaneous variation","pausing to arrange an earring before the next photograph, as a candid moment instead of a directed pose"],
  ["Showing the neckline with a shoulder turn","turning one shoulder to show the neckline and outfit construction"],
  ["Showing the neckline with a shoulder turn · spontaneous variation","turning one shoulder to show the neckline and outfit construction, with believable balance and natural hand placement"],
  ["Resting one elbow on a ledge","resting one elbow lightly on a ledge in a composed pose"],
  ["Resting one elbow on a ledge · spontaneous variation","resting one elbow lightly on a ledge in a composed pose, captured a fraction of a second before she settles"],
  ["Caught fixing a loose strand","caught fixing a loose strand without looking directly at camera"],
  ["Caught fixing a loose strand · spontaneous variation","caught fixing a loose strand without looking directly at camera, with subtle clothing and hair movement"],
  ["Standing with a slight backward glance","standing with a slight backward glance and a confident half-smile"],
  ["Standing with a slight backward glance · spontaneous variation","standing with a slight backward glance and a confident half-smile, as a candid moment instead of a directed pose"],
  ["Settling into a side-sit","settling into a comfortable side-sit on a stool"],
  ["Settling into a side-sit · spontaneous variation","settling into a comfortable side-sit on a stool, with believable balance and natural hand placement"],
  ["Moving from shadow into light","moving from shadow into light in a spontaneous take"],
  ["Moving from shadow into light · spontaneous variation","moving from shadow into light in a spontaneous take, captured a fraction of a second before she settles"],
  ["Holding sunglasses by one temple","holding sunglasses by one temple as a casual prop"],
  ["Holding sunglasses by one temple · spontaneous variation","holding sunglasses by one temple as a casual prop, with subtle clothing and hair movement"],
  ["Half-turn with chin lowered slightly","making a half-turn with chin lowered slightly and eyes toward camera"],
  ["Half-turn with chin lowered slightly · spontaneous variation","making a half-turn with chin lowered slightly and eyes toward camera, as a candid moment instead of a directed pose"],
  ["Pausing after a small spin","pausing after a small, natural turn with hair settling"],
  ["Pausing after a small spin · spontaneous variation","pausing after a small, natural turn with hair settling, with believable balance and natural hand placement"],
  ["Adjusting the edge of a jacket","adjusting the edge of a jacket while keeping an easy expression"],
  ["Looking toward the room entrance","looking toward the room entrance as someone arrives"],
  ["Relaxed pose with hands loosely linked","posing with hands loosely linked and arms relaxed"],
  ["Leaning on the back of a sofa","leaning lightly on the back of a sofa in an editorial setting"],
  ["Walking into frame while smiling","walking into frame while smiling naturally"],
  ["Sitting upright with relaxed shoulders and calm candid expression","seated upright with relaxed shoulders, hands resting naturally in lap, looking forward with a calm, gentle, candid expression","all"],
  ["Emerging from pool brushing hair back","emerging from swimming pool water while sweeping wet hair back off her face with both hands","all"],
  ["Resting forearms on wet pool edge","resting her forearms on the wet stone pool edge, chin slightly lifted with confident direct gaze","all"],
  ["Rain-soaked stance under city streetlight","standing rain-soaked under a warm city streetlight, water glistening on skin and clothes","all"],
  ["Leaning back against wet poolside tiles","leaning back against wet poolside mosaic tiles with one knee raised and relaxed shoulders","all"],
  ["Sitting on pool steps half-submerged","sitting on marble pool steps half-submerged in clear water, looking toward the camera","all"],
  ["Stepping out of outdoor rain shower","stepping out of an outdoor teakwood rain shower with eyes softly closed and head tilted back","all"],
  ["Reclining on wet sun lounger","reclining gracefully on a poolside sun lounger with wet hair swept over one shoulder","all"],
  ["Wiping water droplet from cheekbone","lightly brushing a single water droplet away from her cheekbone with confident eye contact","all"],
  ["Arching neck under water droplets","arching her neck gracefully as fine water droplets fall across her collarbones and shoulders","all"],
  ["Head tilted down with introspective gaze","head tilted down with eyes glancing softly toward the ground, contemplative fashion attitude with hair parting and crown visible","all"],
  ["Bent forward at waist with hands on knees","bent forward at the waist with hands resting firmly on slightly bent knees, torso angled forward in a bold editorial power pose","all"],
  ["Deep forward bend with arms hanging loose","bent deeply down toward her feet with arms loosely dangling and hair falling forward naturally around her face and shoulders","all"],
  ["Seated leaning forward with head tilted down","seated on a stool leaning forward with forearms on thighs and head tilted down, eyes looking up through dark lashes","all"],
  ["Standing with chin tilted down and subtle side angle","standing with chin tilted down toward her chest, angled slightly three-quarter to reveal the nape, neckline, and shoulder contour","all"],
  ["Leaning forward over balcony railing, head tilted down","leaning forward over a railing with elbows resting on the ledge, head tilted down watching the scene below","all"],
  ["Turned sideways looking away with hand shielding face","turned sideways in profile looking away from the camera, with one hand casually raised to her temple or forehead to naturally shield her face so her facial features are not visible, emphasizing her posture, hair, and styling","all"],
  ["Turned away in side-profile with hair completely hiding face","standing in side-profile turned away from the camera looking into the distant background, her thick hair naturally falling forward and shielding her face so it is completely occluded from the lens","all"],
  ["Turned sideways in profile looking away from camera","standing or seated turned sideways in profile looking away from the camera into the distance, head angled away so her face is not visible to the lens, maintaining her natural hair styling and poised posture","all"],
  ["Standing flush lateral profile with arms crossed & gaze away","standing in crisp 90-degree lateral side profile with arms loosely crossed over her chest, head turned away gazing into the distance, highlighting her jawline contour, shoulder line, and silhouette","all"],
  ["Walking sideways in profile with thumb hooked in pocket","captured in natural lateral motion walking sideways across the frame, with one thumb hooked casually into a pocket, head angled away from the camera in candid editorial stride","all"],
  ["Seated sideways on high stool with one knee bent & torso angled away","perched sideways on a minimalist high stool with one foot on the crossbar, knee raised, torso angled away in lateral silhouette while gazing into the background","all"],
  ["Leaning sideways hip against textured wall with gaze away","resting her side hip and shoulder against a textured studio wall, body turned completely sideways in profile with head turned away into soft ambient shadow","all"],
  ["Sideways profile adjusting collar with chin turned away","standing in clean side profile with fingers lightly holding the lapel or collar, head turned away looking toward the horizon, emphasizing neck curvature and wardrobe tailoring","all"],
  ["Seated on floor sideways with arms draped over bent knee","seated on the studio floor in full lateral profile with one leg extended and the other knee drawn up, arms loosely draped over her knee while looking away into the setting","all"],
  ["Sideways profile leaning elbows on railing looking into distance","leaning forward sideways with forearms resting comfortably along a railing or ledge, head turned away in profile watching the distant background in natural contemplation","all"],
  ["Sideways stride with jacket slung over shoulder gazing away","captured mid-step in dynamic lateral profile holding a jacket slung casually over one shoulder blade, head turned away from the lens in effortless, unposed fashion motion","all"]
]);
const expression = expandOpts([
  ["Playful smirk","a playful smirk and confident eyes"], ["Fierce direct gaze","a fierce, unwavering direct gaze"],
  ["Bold natural smile","a bold, natural smile"], ["Mischievous grin","a mischievous grin with a raised eyebrow"],
  ["Serious fashion expression","a composed, serious high-fashion expression"], ["Candid laughter","genuine laughter with relaxed facial muscles"],
  ["Poised editorial confidence","a poised, confident editorial expression"], ["Carefree look-away","a carefree expression while looking away from the lens"],
  ["Subtle closed-lip smile","a subtle closed-lip smile and relaxed eyes"], ["Confident half-smile","a confident half-smile with calm eye contact"],
  ["Surprised playful reaction","a playful, surprised reaction as if responding to the photographer"],
  ["Soft thoughtful gaze","a soft, thoughtful gaze directed slightly off camera"], ["Raised eyebrow","one raised eyebrow and a knowing smile"],
  ["Relaxed post-makeover happiness","a relaxed, happy expression just after the makeover"], ["Smiling with eyes","a warm smile that reaches her eyes"],
  ["Cool unbothered expression","a cool, unbothered expression with effortless confidence"],
  ["Candid mid-sentence","a natural mid-sentence expression in a behind-the-scenes moment"],
  ["Tiny laugh and lowered gaze","a tiny laugh with a briefly lowered gaze"], ["Determined strong gaze","a determined, strong gaze with a relaxed jaw"],
  ["Quiet confident expression","quiet confidence with natural facial asymmetry"], ["Playful side glance","a playful side glance toward the photographer"],
  ["Bright excited grin","a bright, excited grin at the reveal of her new look"],
  ["Calm direct expression","a calm direct expression with no exaggerated posing"],
  ["Elegant composed smile","an elegant, composed smile with a polished editorial feel"],
  ["Quiet sultry contemplation (parted lips)","a quiet sultry contemplative expression with gently parted lips, relaxed jawline, and deep focused gaze"],
  ["Enigmatic Mona Lisa smirk with knowing eyes","an enigmatic, subtle Mona Lisa smirk with a knowing, magnetic look and faint cheek dimple"],
  ["Soft daydreaming with gentle unfocused gaze","a soft, dreamy daydreaming expression with gentle relaxed brow, warm eye warmth, and subtle natural sweetness"],
  ["Intimate closed-eyes bliss tipping chin to light","a blissful candid moment with eyes gently closed, chin tipped toward the light, inhaling peacefully"],
  ["Disarming warm toothy laugh with eye crinkles","a genuine, disarming warm toothy laugh with authentic crinkles at the outer corners of her eyes"],
  ["Fierce high-fashion runway scowl & commanding stare","a fierce, high-fashion runway scowl with narrowed intense eyes and commanding regal authority"],
  ["Playful tongue-in-cheek half-smile","a playful, charming tongue-in-cheek half-smile with sparkling lively eyes"],
  ["Serene post-makeover confidence & calm poise","a calm, centered post-makeover confidence with serene facial symmetry and relaxed shoulder poise"],
  ["Subtle lip-bite with sensual candid intensity","a subtle, involuntary biting of the bottom lip with an intense, sensual candid gaze"],
  ["Chin lifted with regal, untouchable aloofness","chin lifted with an effortless regal, untouchable aloofness and direct downward gaze"],
  ["Breathless glance back over bare shoulder","a breathless, spontaneous glance back over her bare shoulder with parted lips and wide expressive eyes"],
  ["Vulnerable open gaze straight into lens","a vulnerable, open, unfiltered gaze straight into the camera lens with raw emotional clarity"],
  ["Wry amused micro-smile with one raised eyebrow","a wry, amused micro-smile with one subtly arched eyebrow and sharp discerning eyes"],
  ["Calm meditative stillness & soft tranquil breath","a tranquil meditative stillness with soft natural breathing, serene lips, and complete facial peace"],
  ["Intense editorial stare with razor-sharp focus","an intense, piercing editorial stare with razor-sharp eye catchlights and striking facial tension"],
  ["Joyful candid grin mid-conversation","a vibrant, spontaneous candid grin captured mid-conversation with radiant natural warmth"],
  ["Playful wink with warm parted-lip smile","a cheeky playful wink with one eye closed and a warm, parted-lip smile"],
  ["Coy downward smile as front hair drapes cheek","a soft coy downward smile with lowered gaze as loose front hair drapes gently across her cheek"],
  ["Sultry parted-lip half-smile with relaxed eyes","a sultry, relaxed half-smile with softly parted lips and calm, inviting eye contact"],
  ["Chin-tilted alluring gaze through lashes","a quiet alluring gaze looking slightly upward through her lashes with her chin tilted softly down"],
  ["Soft lip-bite with warm eyes","a subtle, playful lower-lip bite paired with warm, inviting eyes"],
  ["Dreamy half-lidded gaze","a dreamy, relaxed half-lidded expression with soft parted lips"],
  ["Shy amused smile glancing sideways","a shy, amused smile while glancing softly off to the side"],
  ["Warm candid smile with chin on hand","a bright, warm candid smile with relaxed cheeks and genuine sparkle"],
  ["Flirty raised-brow smirk","a light, flirty smirk with one subtly raised eyebrow and playful eyes"],
  ["Soft parted-lip pout with relaxed gaze","a natural, relaxed parted-lip pout with soft unforced eye contact"],
  ["Warm confident grin","a warm, confident grin with naturally engaged eyes","all"],
  ["Tiny amused smile","a tiny amused smile as if reacting to a comment off-camera","all"],
  ["Calm intensity","a calm, intense gaze with relaxed facial muscles","all"], ["Cheeky side-eye","a cheeky side-eye with a barely restrained smile","all"],
  ["Dramatic chin-up gaze","a dramatic chin-up gaze with composed confidence","all"],
  ["Quietly amused look","a quietly amused look captured between formal poses","all"],
  ["Half-laugh with narrowed eyes","a half-laugh with naturally narrowed eyes","all"],
  ["Fresh reveal delight","visible delight at the newly finished makeover","all"],
  ["Unbothered editorial stare","an unbothered editorial stare with a relaxed jaw","all"],
  ["Confident lips-closed smile","a lips-closed confident smile with natural eye expression","all"],
  ["Looking off-frame with curiosity","a curious look directed off-frame","all"], ["Soft smirk and lifted chin","a soft smirk and slightly lifted chin","all"],
  ["Playful lip press","a playful lip press with alert, expressive eyes","all"], ["Candid surprised smile","a candid, pleasantly surprised smile","all"],
  ["A quiet moment of composure","a quiet moment of composed confidence","all"],
  ["Big spontaneous laugh","a big spontaneous laugh with believable facial movement","all"],
  ["Elegant warm smile","an elegant warm smile without exaggerated posing","all"],
  ["Relaxed after-laugh expression","a relaxed expression just after laughing","all"],
  ["Bold direct gaze with subtle smile","a bold direct gaze paired with a subtle smile","all"],
  ["Thinking expression between takes","a thoughtful expression between takes","all"],
  ["Eyes briefly closed in a laugh","eyes briefly closed during a genuine laugh","all"],
  ["Confident playful wink-like squint","a playful squint without an exaggerated or cartoonish expression","all"],
  ["Serene focused face","a serene, focused face with subtle natural asymmetry","all"],
  ["A quick candid glance downward","a quick candid downward glance before returning to camera","all"],
  ["Bright post-makeover excitement","bright excitement after seeing the finished makeover","all"],
  ["Cool fashion attitude with raised brow","cool fashion attitude with one eyebrow subtly raised","all"],
  ["Soft smile while listening","a soft smile while listening to the photographer","all"],
  ["Determined but relaxed expression","a determined expression with relaxed facial tension","all"],
  ["Side smile with cheek raised","a side smile with one cheek naturally raised","all"],
  ["Spontaneous mid-sentence grin","a spontaneous grin captured in the middle of a sentence","all"],
  ["Amused half-smile with direct eyes","an amused half-smile with direct, confident eyes","all"],
  ["Unscripted laugh after a cue","an unscripted laugh just after a photographer’s cue","all"],
  ["Confident neutral face","a confident neutral face with relaxed lips and naturally expressive eyes","all"],
  ["Smiling toward someone nearby","smiling toward someone nearby rather than directly at the lens","all"],
  ["Cool side glance","a cool side glance with understated attitude","all"], ["Soft squint in bright light","a soft, natural squint in bright light","all"],
  ["Confident grin with head tilt","a confident grin paired with a slight head tilt","all"],
  ["Quick surprised reaction","a quick surprised reaction that feels genuine, not theatrical","all"],
  ["Quiet delight at new hairstyle","quiet delight at the finished hairstyle","all"],
  ["Sophisticated smile with relaxed eyes","a sophisticated smile with relaxed eyes","all"],
  ["Focused listening expression","a focused listening expression between instructions","all"],
  ["Playfully unimpressed expression","a playfully unimpressed expression with a tiny smirk","all"],
  ["Candid smile mid-turn","a candid smile captured mid-turn","all"], ["A subtle laugh behind closed lips","a subtle laugh behind closed lips","all"],
  ["Bold brow and steady gaze","a subtle brow lift and steady gaze","all"], ["Soft thoughtful smile","a soft, thoughtful smile","all"],
  ["Bright eyes and relaxed grin","bright eyes with a relaxed grin","all"],
  ["Calm self-possessed look","a calm, self-possessed look without exaggerated intensity","all"],
  ["Looking away with a private smile","looking away with a small private smile","all"], ["A brief confident smirk","a brief, confident smirk","all"],
  ["Open relaxed smile with natural teeth","an open, relaxed smile with naturally rendered teeth","all"],
  ["A tiny asymmetrical smile","a tiny asymmetrical smile that preserves natural facial character","all"],
  ["Playful glance under the brow","a playful glance from slightly under the brow","all"],
  ["Relaxed face while fixing hair","a relaxed expression while fixing a strand of hair","all"],
  ["Fresh confident expression after final touch-up","a fresh confident expression just after the final touch-up","all"],
  ["Serious gaze softened by a smile","a serious gaze softened by the beginning of a smile","all"],
  ["Laughing while looking down","laughing naturally while looking down","all"], ["A calm candid look between shots","a calm candid look between shots","all"],
  ["Sly smile toward camera left","a sly smile directed toward camera left","all"],
  ["Warm, confident expression with chin level","a warm confident expression with chin level","all"]
]);
const gesture = expandOpts([
  ["Natural loose hands","natural, relaxed hands with believable finger positions"], ["One hand touching hair","one hand lightly touching the hairstyle"],
  ["Hands holding outfit detail","hands naturally adjusting a cuff, lapel or fabric edge"],
  ["Subtle jewelry gesture","a small gesture with an earring or bracelet"], ["Hands in pockets","hands resting casually in pockets where the outfit allows"],
  ["Arms relaxed by sides","arms resting naturally by her sides"], ["One hand at waist","one hand resting casually at the waist"],
  ["Mid-gesture conversation","hands caught mid-gesture in conversation"], ["Hands gently folded","hands loosely folded without tension"],
  ["Hair tuck behind ear","tucking a loose strand behind one ear"],
  ["Holding steel pintail comb at parting","holding the slender handle of a carbon tail comb lightly near her hairline mid-parting change"],
  ["Popping open a butterfly section clip near crown","reaching up gracefully with two fingers to unclip a dark salon butterfly clamp from freshly styled upper layers"],
  ["Sweeping wet hair off face","sweeping wet hair back away from the face with natural finger separation","all"],
  ["Fingers grazing water surface","resting one hand with fingertips grazing the calm water surface","all"],
  ["Lightly touching wet collarbone","lightly resting fingers on her wet collarbone as water droplets glisten","all"],
  ["Tucking damp strand behind ear","tucking a single damp hair strand behind her ear","all"],
  ["Hand raised to temple / forehead shielding face","one hand gracefully raised with fingers touching the hairline or forehead, naturally shielding and obscuring the face from the camera lens","all"]
]);
const framing = expandOpts([
  ["Close-up beauty portrait","a close-up beauty portrait framed tightly around the face and head"],
  ["Head-and-shoulders portrait","a head-and-shoulders portrait framed cleanly from shoulders up"],
  ["Waist-up editorial portrait","a waist-up editorial portrait framing the upper body"],
  ["Three-quarter fashion portrait","a three-quarter fashion portrait framed from mid-thigh up"],
  ["Knee-up fashion photograph","a knee-up fashion photograph framed from the knees up"],
  ["Full-body editorial photograph","a full-body editorial photograph framing head to toe with realistic proportions"],
  ["Candid medium shot","a candid medium shot with balanced subject-to-environment framing"],
  ["Tight side-profile portrait","a tight side-profile portrait framed closely around the head and shoulders"],
  ["Wide environmental portrait","a wider environmental portrait with the surrounding setting visible around the subject"],
  ["Detail crop: upper portrait","a close upper-torso fashion crop focused tightly on the subject"]
]);
const angle = expandOpts([
  ["Eye-level candid angle","an eye-level candid camera angle","angled"],
  ["Slightly low angle","a slightly low camera angle for a powerful editorial feel","angled"],
  ["Three-quarter side angle","a three-quarter side camera angle","side"],
  ["Slightly elevated angle","a slightly elevated camera angle with a natural perspective","angled"],
  ["Over-the-shoulder viewpoint","a camera viewpoint just behind and beside the subject's shoulder; subject remains the sole person in frame","back"],
  ["Side profile angle","a clean side-profile camera angle","side"], ["Diagonal candid composition","a gently diagonal candid composition","angled"],
  ["Photographer just off-center","a slightly off-center photographer viewpoint, as if caught spontaneously","angled"],
  ["Straight-on centered angle","a straight-on camera angle facing the subject directly","front"],
  ["Low oblique angle","a subtly low oblique camera angle looking up slightly toward the subject","angled"],
  ["Dutch angle / dynamic 15-degree editorial tilt","a dynamic Dutch angle with a subtle 15-degree camera tilt adding kinetic editorial tension and energy","angled"],
  ["Low-raking ground-level angle looking up (commanding stature)","a low-raking ground-level camera angle looking up, lending the subject commanding, statuesque presence","angled"],
  ["High bird's-eye 45-degree angle looking down into eyes","a high 45-degree bird's-eye angle looking down into the model's upturned face, accentuating cheekbones and gaze","angled"],
  ["Direct straight-on passport-precision symmetry angle","a direct straight-on camera angle with perfect graphic symmetry and clean anatomical alignment","front"],
  ["Glancing profile reflection angle through foreground glass","an artistic glancing profile angle looking through foreground glass with subtle layered reflections","side"],
  ["Intimate close-cropped chin-level perspective","an intimate chin-level camera perspective framing jawline, lips, and neck contour with tactile proximity","angled"],
  ["Floor-grazing low-profile camera angle","a floor-grazing camera angle shooting just above ground level for an immersive, modern street editorial feel","angled"],
  ["Worm's-eye perspective looking dramatically upward","a dramatic worm's-eye perspective looking sharply upward against the ceiling or sky","angled"],
  ["Three-quarter rear angle","a three-quarter rear camera angle positioned behind and to the side of the subject","back"],
  ["Slight downward 15-degree fashion catalogue angle","a classic high-fashion catalogue angle angled 15 degrees downward with clean, flattering geometry","angled"],
  ["Sideways looking away - turned from camera","a pure side-profile camera angle capturing the model turned sideways looking away from the camera, with her face turned away from the lens","side"],
  ["Sideways looking away - angled toward background","a side-angle camera perspective capturing the model turned sideways facing away into the background/distance so her face is turned away from the lens","side"],
  ["Sideways looking away - model turned away into distance","a side-profile camera angle where the model is turned sideways looking away from the camera into the distance, her head angled away from the lens","side"],
  ["Sideways 90-degree flush profile (lateral horizon)","a crisp 90-degree lateral side-profile camera angle capturing the model's complete side silhouette facing squarely toward the lateral horizon, with jawline and collarbone contoured against the background","side"],
  ["Sideways low-angle raking profile skimming upward","a low-angle raking side-profile camera perspective placed at waist level looking upward along the side contour of the body, accentuating posture, height, and side silhouette","side"],
  ["Over-the-shoulder sideways profile looking past camera left","an intimate over-the-shoulder sideways angle shooting past the model's shoulder blade as she turns her head in profile gazing outward, highlighting the curve of her neck and shoulder line","side"],
  ["Sideways wide environmental profile capturing full setting","a wide-angle environmental side-profile composition placing the model in lateral silhouette across the frame, balancing her side posture with rich architectural and environmental depth","side"],
  ["Sideways high-angle 45-degree downward profile crop","a high 45-degree angle looking down onto the model's side profile, tracing the cheekbone slope, temple, and shoulders in clean diagonal geometry","side"],
  ["Sideways cinematic tracking profile angle","a cinematic lateral tracking camera angle capturing the model from a clean sideways perspective with organic movement and realistic depth","side"],
  ["Left side 90-degree clean profile camera","a clean 90-degree straight-on left-side profile camera positioned directly to the subject's left at eye level, capturing her left lateral silhouette squarely from the left while she continues her chosen pose and gaze naturally without turning her head or eyes toward the camera","side"],
  ["Right side 90-degree clean profile camera","a clean 90-degree straight-on right-side profile camera positioned directly to the subject's right at eye level, capturing her right lateral silhouette squarely from the right while she continues her chosen pose and gaze naturally without turning her head or eyes toward the camera","side"],
  ["Left 3/4 side camera (45° left angle)","a clean eye-level 3/4 side camera positioned 45 degrees to the subject's left, framing her left-side silhouette and profile while she continues her chosen pose and gaze naturally without turning to look at the lens","side"],
  ["Right 3/4 side camera (45° right angle)","a clean eye-level 3/4 side camera positioned 45 degrees to the subject's right, framing her right-side silhouette and profile while she continues her chosen pose and gaze naturally without turning to look at the lens","side"],
  ["Simple straight-on eye-level camera","a simple, straight-on eye-level camera angle facing the subject squarely from the front (shoulders, torso, and face oriented directly toward the lens, NOT sideways or 3/4 profile) with zero tilt","front"],
  ["Straight-on waist-up front camera","a clean straight-on front-facing camera angle from waist-up height with shoulders and torso facing squarely toward the camera, level horizon, and natural perspective","front"],
  ["Straight-on full-body front camera","a simple straight-on full-body front camera angle positioned at chest height facing the subject squarely from the front with zero distortion or tilt","front"],
  ["Straight-on close-up front camera","a direct straight-on close-up camera facing the subject squarely at eye level (direct frontal alignment, NOT side profile)","front"],
  ["Straight-on slightly stepped-back camera","a simple straight-on eye-level camera stepped slightly back facing the subject squarely from the front so head-to-hip framing stays clean and centered","front"],
  ["Clean level chest-height front camera","a level chest-height front camera capturing the subject squarely straight-on from the front with relaxed natural symmetry","front"],
  ["Simple straight-on back camera (head-to-waist)","a simple straight-on rear camera positioned directly behind the subject, capturing the back of the hair, shoulders, and outfit squarely from behind","back"],
  ["Straight-on full-body back camera","a clean straight-on rear full-body camera positioned directly behind the subject, capturing their back silhouette and hair length squarely from behind","back"]
]);
const lens = expandOpts([
  ["Natural 50mm DSLR look","a natural 50mm DSLR lens perspective"], ["85mm portrait look","an 85mm portrait lens look with soft background separation"],
  ["35mm environmental look","a 35mm environmental portrait look with a lived-in sense of space"],
  ["Smartphone candid look","a high-quality smartphone camera look with realistic computational detail"],
  ["Classic 70mm fashion look","a classic 70mm fashion portrait perspective"],
  ["Natural uncompressed perspective","a natural perspective without exaggerated wide-angle distortion"],
  ["Classic 105mm telephoto look","a classic 105mm telephoto portrait perspective with natural background compression"],
  ["Wide 24mm environmental look","a wide 24mm environmental perspective with realistic foreground context"],
  ["Crisp editorial detail","crisp editorial detail with natural optical falloff"],
  ["Hasselblad 100mm f/2.2 medium-format prime","a Hasselblad 100mm f/2.2 medium-format portrait prime look with ultra-creamy background melt and 3D subject pop"],
  ["105mm f/1.4 Art prime (tack-sharp eyes & creamy bokeh)","a 105mm f/1.4 prime lens perspective with razor-sharp focus on the iris and dreamlike buttery background falloff"],
  ["28mm f/1.4 wide-angle street editorial look","a 28mm f/1.4 wide-angle street editorial perspective providing dynamic spatial presence and tactile proximity"],
  ["135mm f/1.8 telephoto fashion compression","a 135mm f/1.8 telephoto lens look with cinematic background compression and flattering facial proportions"],
  ["Anamorphic cinematic lens with oval bokeh","a cinematic anamorphic lens look with characteristic horizontal oval bokeh and subtle lens flare streaks"],
  ["Vintage Leica Summilux 50mm f/1.4 (organic glow)","a vintage Leica Summilux 50mm f/1.4 look with rich organic micro-contrast and gentle luminous highlight roll-off"],
  ["24mm ultra-wide editorial lens","a 24mm ultra-wide lens perspective with dramatic spatial depth and dynamic optical geometry"],
  ["Tilt-shift 45mm selective focus lens look","a tilt-shift 45mm lens look with a narrow slice of tack-sharp focus and artistic selective blur across the frame"],
  ["Macro 90mm f/2.8 beauty prime (extreme eye & skin detail)","a 90mm f/2.8 Macro lens perspective capturing extreme micro-detail in eye catchlights, skin pores, and fine hair strands"]
]);
const composition = expandOpts([
  ["Rule-of-thirds framing","rule-of-thirds framing with intentional breathing room"],
  ["Centered magazine composition","a centered magazine-style composition"], ["Loose candid crop","a loose candid crop with natural imperfect framing"],
  ["Clean negative space","clean negative space around the subject"], ["Subject off-center","the subject slightly off-center for a spontaneous editorial feel"],
  ["Foreground depth","subtle foreground depth without obstructing the face"],
  ["Hair silhouette visible","composition that clearly separates the haircut silhouette from the background"],
  ["Outfit silhouette emphasized","composition that makes the outfit silhouette easy to read"],
  ["Face-first composition","face-first composition with sharp focus on expression"],
  ["Environmental storytelling","environmental storytelling that shows enough context to feel authentic"]
]);
const background = expandOpts([
  ["Pure-white studio","a clean, seamless white studio"], ["Charcoal editorial studio","a dark charcoal editorial studio"],
  ["Warm taupe studio","a warm taupe studio with soft tonal variation"], ["Modern Indian salon","a stylish modern Indian salon interior"],
  ["Salon styling station","a realistic salon styling station with restrained, believable detail"], ["Luxury hotel suite","a sophisticated luxury hotel suite"],
  ["Minimal apartment interior","a modern, lived-in apartment interior"],
  ["Indian home living room","a tasteful Indian home living room with natural lived-in details"],
  ["Industrial loft windows","a minimal loft with tall industrial windows"], ["Concrete editorial wall","an urban concrete wall with subtle texture"],
  ["City skyline backdrop","an urban city backdrop with soft architectural depth"],
  ["City rooftop terrace","a city rooftop terrace with understated background detail"],
  ["Hotel corridor","an elegant hotel corridor with refined architectural trim"], ["Minimal beige backdrop","a minimal beige backdrop with gentle tonal depth"],
  ["Deep burgundy backdrop","a deep burgundy studio backdrop"], ["Soft grey studio","a soft grey studio with subtle natural shadows"],
  ["Apartment near window","a home interior beside a large window"],
  ["Fashion backstage","a fashion backstage area with subtle, realistic activity in soft focus"],
  ["Quiet cafe interior","a quiet modern cafe interior with clean architectural seating"],
  ["Modern stairwell","a modern architectural stairwell with clean lines"],
  ["Dressing room mirrorless setup","a stylish dressing room with wardrobe textures and no visible mirrors"],
  ["Garden terrace","a private garden terrace with soft greenery in the distance"], ["Outdoor stone wall","an outdoor stone wall setting"],
  ["Minimal photo studio cyclorama","a professional studio cyclorama with a softly graded neutral background"],
  ["Designer gallery lounge with low marble tables","a designer lounge with low marble coffee tables, curated art, and architectural cove lighting","all"],
  ["Private styling suite","a private styling suite with garment rails and professional styling details","all"],
  ["Backstage changing area","a fashion backstage changing area with clothing racks softly out of focus","all"],
  ["White seamless with floor sweep","a white seamless studio with a clean floor sweep","all"],
  ["Black velvet drape backdrop","a black velvet drape backdrop with subtle texture","all"],
  ["Warm wood-panel interior","a modern interior with warm wood-panel details","all"],
  ["Terracotta plaster wall","a terracotta plaster wall with tactile surface detail","all"],
  ["Soft blush studio wall","a soft blush studio wall with restrained tonal variation","all"],
  ["Hotel dressing nook","a hotel dressing nook with warm practical lamps and realistic detail","all"],
  ["Apartment hallway with daylight","a home hallway filled with natural daylight","all"],
  ["Modern salon reception","a modern salon reception area with realistic depth and restrained decor","all"],
  ["Textured stone studio","a textured stone studio backdrop with natural tonal differences","all"],
  ["Rooftop terrace in late light","a rooftop terrace in late light with distant city texture","all"],
  ["Urban arcade walkway","an urban arcade walkway with repeating architectural lines","all"],
  ["Modern gallery interior","a minimal contemporary gallery interior with clean walls","all"],
  ["Muted olive-green studio","a muted olive-green studio background with soft shadows","all"],
  ["Midnight-blue studio background","a midnight-blue studio backdrop with dimensional light","all"],
  ["Brushed metal fashion set","a restrained brushed-metal editorial set with realistic reflections","all"],
  ["Warm concrete loft","a warm concrete loft with natural architectural texture","all"],
  ["Large-window apartment studio","a bright apartment studio with tall windows and authentic details","all"],
  ["Curtain-lit bedroom corner","a refined bedroom corner with soft curtains and natural window light","all"],
  ["Minimal staircase landing","a modern staircase landing with clean lines and soft depth","all"],
  ["Stone courtyard","a quiet stone courtyard under diffused daylight","all"],
  ["Covered veranda","a covered veranda with natural textures and soft exterior light","all"],
  ["Garden wall in open shade","a garden wall in open shade with subtle greenery in the distance","all"],
  ["Cafe window seating","a calm cafe window seat with background activity in soft focus","all"],
  ["Architectural doorway","a sculptural architectural doorway with restrained background detail","all"],
  ["Studio with warm paper backdrop","a studio with a warm paper backdrop and subtle floor shadows","all"],
  ["Studio with slate backdrop","a studio with a slate-grey backdrop and natural gradients","all"],
  ["Dressing room without mirrors","a dressing room with clothes and soft practical lights but no visible mirrors","all"],
  ["Light industrial stairwell","a light industrial stairwell with textured walls and clean geometry","all"],
  ["Balcony in soft morning light","a balcony in soft morning light with an unobtrusive exterior view","all"],
  ["Old-world plaster interior","an old-world plaster interior with warm, subtle surface texture","all"],
  ["Minimal black cyc studio","a minimal black cyclorama studio with controlled separation light","all"],
  ["Neutral linen backdrop","a neutral linen backdrop with fine textile texture","all"],
  ["Deep olive editorial backdrop","a deep olive editorial backdrop with understated tonal depth","all"],
  ["Muted blue-grey studio","a muted blue-grey studio background with soft gradients","all"],
  ["Quiet restaurant corner","a quiet restaurant corner with practical lights and soft background depth","all"],
  ["Gallery corridor at dusk","a gallery corridor at dusk with a refined cinematic atmosphere","all"],
  ["Open-shade courtyard wall","an open-shade courtyard wall with realistic stone texture","all"],
  ["Luxury cliffside infinity pool at golden hour","a luxury cliffside infinity pool terrace overlooking the ocean under warm golden-hour light","all"],
  ["Minimal brutalist concrete pavilion","a minimal brutalist architectural pavilion with raw concrete surfaces and dramatic sunbeam shadow stripes","all"],
  ["High-end marble dressing suite","an opulent marble dressing suite with garment rails, warm brass sconces, and soft ambient reflections","all"],
  ["Sunset rooftop terrace with skyline bokeh","a private city rooftop terrace at dusk with shimmering urban skyline bokeh lights","all"],
  ["Private luxury yacht deck","a sun-drenched teakwood deck of a private luxury yacht with glistening sea water caustics in the background","all"],
  ["Mirrored salon suite with zero reflections","a glamorous architectural salon suite with warm designer lighting and uncluttered surfaces","all"],
  ["Brutalist concrete sky terrace with panoramic horizon","a dramatic rooftop terrace of board-formed raw concrete cantilevered high above the city skyline, open horizon and architectural parapet","architecture"],
  ["Parisian wrought-iron hotel balcony overlooking limestone avenues","an ornate black wrought-iron hotel balcony overlooking Haussmann limestone boulevards with zinc rooftops in soft distant focus","luxury"],
  ["Glass botanical greenhouse atrium with exotic palms","a soaring Victorian cast-iron and glass conservatory filled with towering tropical palms, hanging ferns, and misty diffused daylight","nature"],
  ["Neon cyber night market alleyway with wet reflections","a vibrant narrow night market alley illuminated by glowing neon street signs, hanging paper lanterns, and glistening wet cobblestones","nightlife"],
  ["Coastal cliffside stone pavilion overlooking crashing waves","a minimalist open stone pavilion perched atop a rugged coastal cliff, sea spray rising in the distance and crisp oceanic air","aquatic"],
  ["Indian bedroom with block-print bedsheet & Ganesha frame","a sunlit lived-in Indian bedroom featuring a wooden bed with a blue-and-white block-print floral bedsheet, macrame wall hanging, small round wall clock, framed Ganesha artwork, hanging elephant string decor, wooden-framed mirror, and sheer floral window curtains","home"],
  ["Cozy Indian bedroom with photo-collage wall & pothos","a cozy lived-in Indian bedroom with a beige wall decorated with a grid of small polaroid travel and coffee photos, a dark wooden wardrobe with a trailing green pothos plant, a grey floral bedsheet, and a black throw pillow","home"],
  ["Classic Indian home room with floral curtains & terrazzo floor","a classic Indian home interior with cream walls, patterned floral window curtains, a dark wooden door and cupboard, a woven patterned diwan bed edge, and traditional terrazzo mosaic flooring","home"],
  ["Modern Indian bedroom with navy polka-dot curtain & vine","a bright modern Indian bedroom with a white curtain patterned with navy polka dots, a white wooden wardrobe topped with a trailing green vine and small art postcards, grey plaid pillows, and tiled flooring","home"],
  ["Minimal Indian bedroom with dark wardrobe & switchboard","a quiet everyday Indian bedroom with a tall dark wooden wardrobe on one side, cream plaster wall with an electrical switchboard, and a patterned bedsheet behind the subject","home"],
  ["Rajasthani haveli with carved sandstone jharokhas","an authentic Rajasthani heritage haveli courtyard with intricately carved golden sandstone jharokhas, cusped arches, and marble water basin","all"],
  ["Udaipur lake palace marble terrace","a grand white marble terrace of a royal Udaipur lake palace overlooking shimmering waters and distant Aravali hills at sunset","all"],
  ["French Renaissance chateau salon with gilded boiserie","a palatial French Renaissance chateau salon with ornate gilded boiserie wall paneling, herringbone parquet, and grand crystal chandelier","all"],
  ["Italian neoclassical villa colonnade","a sunlit neoclassical Italian lakeside villa colonnade with soaring fluted Corinthian columns and terracotta urns","all"],
  ["Mughal heritage pavilion with lotus fountain pool","a symmetrical red sandstone and white marble Mughal pavilion with geometric stone screens, cypress trees, and calm lotus pool","all"],
  ["Chettinad heritage mansion with carved teak pillars","an expansive Chettinad heritage mansion with polished Athangudi floor tiles, carved Burma teak pillars, and brass oil lamps","all"],
  ["Paris fashion week runway catwalk with flashing camera pit","a high-energy Paris fashion week elevated runway catwalk with mirror-lacquer black floor, dramatic spotlight wash, and crowded front-row photographer pit","all"],
  ["Haute couture backstage dressing area with garment racks","a bustling backstage haute couture dressing suite with rolling stainless steel clothing racks filled with organza gowns, hair and makeup vanity stations, and production call sheets","all"],
  ["Illuminated glass runway catwalk with strobe tunnel","a futuristic fashion runway with an underlit frosted glass catwalk, minimalist industrial truss lighting, and atmospheric smoke haze","all"],
  ["Milan fashion week photo call backdrop wall","a sleek matte-grey Milan fashion week press call backdrop with subtle designer relief monogram","all"],
  ["Designer VIP fitting atelier with floor-to-ceiling tri-fold mirrors","an exclusive private couture fitting salon in an atelier with deep ivory velvet draping, plush silk rugs, and architectural tri-fold mirrors","all"],
  ["Dimly lit velvet jazz speakeasy with brass accents","an intimate subterranean velvet-clad jazz lounge with ribbed walnut bar counters, warm amber banker lamps, and moody low-key shadows","all"],
  ["Glass rooftop infinity lounge overlooking illuminated skyline","a sleek open-air rooftop sky lounge with perimeter glass walls, minimalist linear fire pit, and panoramic illuminated city skyscrapers","all"],
  ["Art Deco cocktail salon with black marble & onyx counters","a lavish Art Deco cocktail salon featuring backlit green onyx bar front, polished brass geometric lattices, and deep emerald banquette seating","all"],
  ["Moody neon-lit subterranean Tokyo lounge","a sultry retro-futuristic cocktail lounge with neon cyan and magenta accents reflecting off wet black lacquer tables and acoustic felt walls","all"],
  ["Private members club library with leather armchairs","an exclusive private members club library with floor-to-ceiling mahogany bookstacks, rolling brass ladders, and tufted cognac leather chesterfields","all"],
  ["Golden hour desert sand dunes with wind-rippled crests","vast undulating golden desert sand dunes at late afternoon, with crisp wind-sculpted sand ridges and warm glowing horizon","all"],
  ["Lush tropical Victorian greenhouse conservatory","a soaring 19th-century glass and wrought-iron botanical conservatory dense with towering palms, giant monstera fronds, and humid mist","all"],
  ["Misty Himalayan pine forest glade with morning sunbeams","a serene high-altitude Himalayan pine forest clearing with soft blue fog, mossy stone slabs, and dramatic golden shafts of morning light","all"],
  ["Mediterranean seaside cliffside olive grove","a rugged limestone cliff terrace above turquoise Mediterranean water, surrounded by ancient gnarled olive trees and dry stone walls","all"],
  ["Black volcanic sand beach with surging ocean spray","a dramatic Icelandic black basalt sand beach with surging foamy white ocean surf and towering sea-stack monoliths","all"],
  ["Monumental exposed concrete art museum atrium","a dramatic brutalist art museum atrium with soaring board-formed grey concrete walls, sharp angular skylight shafts, and smooth poured-concrete floors","all"],
  ["Curved sculptural spiral gallery staircase","an expansive minimalist contemporary art gallery with a monumental curved white plaster spiral staircase and museum-grade track lighting","all"],
  ["Minimalist cantilevered glass pavilion over reflecting pool","an architectural modernist glass pavilion cantilevered over a serene black granite reflecting pool mirroring the sky","all"],
  ["Monolithic limestone museum plaza with minimalist water channel","a tranquil modernist courtyard framed by monumental raw travertine stone walls, a shallow linear water rill, and a solitary bonsai maple tree","all"],
  ["Industrial gallery loft with exposed steel beams & sawtooth skylights","a cavernous converted industrial loft gallery with exposed rust-patina steel trusses, whitewashed brick, and northern sawtooth skylights","all"],
  ["Muted plum paper backdrop","a muted plum paper backdrop with tonal depth","all"],
  ["Warm black studio","a warm black studio background with gentle edge separation","all"],
  ["Cream plaster backdrop","a cream plaster backdrop with subtle imperfections","all"],
  ["Olive velvet curtain","an olive velvet curtain with soft folds","all"],
  ["Soft terracotta cyclorama","a soft terracotta cyclorama with natural floor shadow","all"],
  ["Modern apartment kitchen edge","a modern apartment kitchen edge softly blurred in the background","all"],
  ["Sunlit Milanese courtyard with stone arches","an elegant sunlit Milanese courtyard with historic limestone arches and lush terracotta planters","all"],
  ["Minimalist wardrobe suite","a minimalist wardrobe suite with garment textures in soft focus","all"],
  ["Neutral plaster corridor","a neutral plaster corridor with understated architectural depth","all"],
  ["Dark wood lounge","a dark-wood lounge with warm practical lighting","all"],
  ["Stone archway interior","a stone archway interior with natural texture","all"],
  ["Linen curtain backdrop","a linen curtain backdrop with subtle fabric weave","all"], ["Muted sage studio","a muted sage studio with gentle shadows","all"],
  ["Deep navy seamless","a deep navy seamless backdrop with controlled gradients","all"],
  ["Warm grey plaster wall","a warm grey plaster wall with tactile texture","all"],
  ["Minimalist concrete gallery corridor with skylight","a minimalist raw concrete gallery corridor with natural zenith skylight and dramatic shadows","all"],
  ["Sunlit studio corner","a sunlit studio corner with imperfect natural shadows","all"],
  ["Softly blurred city sidewalk","a softly blurred city sidewalk with authentic street texture","all"],
  ["Balcony doorway with curtains","a balcony doorway with lightly moving curtains","all"],
  ["Neutral stone bench setting","a neutral stone bench setting with simple architectural lines","all"],
  ["Indian salon with styling mirrors & barber chair","an authentic Indian hair salon interior with wide mirrors, glass shelves with hair products, a black leather hydraulic styling chair, and bright salon ceiling lighting","all"],
  ["Luxury infinity pool overlooking ocean","a luxury cliffside infinity pool with still turquoise water blending into the open ocean at sunset","all"],
  ["Rain-slicked hotel rooftop terrace","a rain-slicked luxury hotel rooftop terrace with reflective wet marble and city lights in puddles","all"],
  ["Outdoor tropical teakwood rain shower","an outdoor tropical rain shower surrounded by dark teakwood slats and lush monstera foliage","all"],
  ["Steamy thermal spa pool with volcanic stone","a steamy natural thermal spa pool with mist rising off warm water against dark volcanic stone","all"],
  ["Private yacht swim platform","a sun-drenched teak swim platform of a private yacht with crystal-clear turquoise sea caustics","all"],
  ["Architectural indoor lap pool with limestone","a minimalist architectural indoor lap pool with smooth grey limestone and still water reflections","all"],
  ["Drenched seaside rocky cove at dusk","a dramatic seaside rocky cove with ocean spray and wet dark basalt boulders at dusk","all"],
  ["Jodhpur Umaid Bhawan Palace Art Deco sandstone terrace","an imposing golden sandstone palace terrace in Jodhpur overlooking royal courtyards, sweeping monumental steps, and warm desert horizon","all"],
  ["Jaipur City Palace courtyard with peacock gate","a vibrant historic royal courtyard in Jaipur with intricate hand-painted enamel peacock archways and pale pink scalloped corridors","all"],
  ["Chettinad heritage mansion with Burma teak pillars & Athangudi tiles","an expansive South Indian heritage mansion courtyard with massive polished Burma teak pillars and glossy geometric Athangudi floor tiles","all"],
  ["Kashmir Dal Lake royal house-boat salon with walnut carvings","an opulent heritage Kashmiri cedarwood boathouse salon with hand-carved walnut wall lattices and morning lake mist","all"],
  ["Sun-drenched Goan private pool villa with laterite stone","a private coastal villa in North Goa with a turquoise plunge pool bordered by warm laterite stone and swaying coconut palm reflections","all"],
  ["Santorini cliffside whitewashed infinity pool at blue hour","a breathtaking Greek Aegean cliffside infinity pool carved into volcanic rock, deep twilight blue sky and tranquil water reflections","all"],
  ["Private superyacht aft deck with teak loungers and ocean wake","a sleek luxury yacht aft deck with polished teak planking, stainless steel railings, and glistening turquoise ocean wake","all"],
  ["Boutique riad plunge pool courtyard with emerald zellij tiles","an intimate Moroccan riad courtyard with an emerald-green zellij mosaic plunge pool, floating white jasmine blossoms, and sunbeam shafts","all"],
  ["Tokyo Ginza subterranean cocktail lounge with smoky amber backlighting","an exclusive underground Ginza cocktail bar with dark polished hinoki wood counter, smoky amber glass bottles, and sultry low-light intimacy","all"],
  ["Mumbai Lower Parel rooftop sky lounge overlooking sea link","a glamorous open-air rooftop sky lounge with glowing ambient glass bar, plush charcoal velvet banquettes, and distant glittering bridge lights","all"],
  ["Mayfair London private members club velvet salon","an opulent British private club lounge with oxblood velvet upholstery, dark mahogany wainscoting, and warm glowing bankers lamps","all"],
  ["Parisian subterranean jazz club with arched stone vaults","an intimate Left Bank jazz cellar with rough-hewn limestone vaulted ceilings, low cabaret tables, and soft warm spotlighting","all"],
  ["Milan Fashion Week high-gloss black mirrored catwalk","a high-editorial runway with high-gloss black lacquer runway floor reflecting strobe flashes, minimalist white lighting scrims, and blurred front row","all"],
  ["Paris Haute Couture grand Palais glass atrium runway","a monumental glass-domed runway space filled with diffused pale daylight, polished white runway floor, and architectural steel arches","all"],
  ["Backstage quick-change area with clothes racks and warm clip lights","an energetic fashion week backstage bustling with metallic garment racks, designer moodboards pinned to cork, and focused clip lights","all"],
  ["Luxury duplex hair atelier with floating backlit glass mirrors","a high-end designer hair salon spanning two open floors, with floating frameless mirrors, pale travertine stations, and professional ring lights","all"],
  ["Backstage celebrity hair & makeup trailer with illuminated vanity","an intimate luxury production trailer setup with chrome styling chair, Hollywood bulb mirror frame, and professional haircare bottles","all"],
  ["Soho loft hair laboratory with bespoke oak workstations","a boutique New York hair salon with exposed brick, bespoke blackened-steel and white-oak cutting stations, and abundant diffused northern light","all"],
  ["Rajasthan Thar desert golden sand dunes at sunset","pristine sweeping wind-sculpted sand dunes glowing in deep saffron and amber twilight, with dramatic sharp-edge shadow ridges","all"],
  ["Kerala backwaters shaded palm grove on tranquil canals","a serene palm-fringed canal bank in Alleppey with emerald-green water reflections, dappled tropical light, and traditional wooden canoes in soft focus","all"],
  ["Alpine wildflower meadow with distant snowcapped peaks","a vibrant high-altitude meadow blooming with mountain flora under crisp, clear sunlight with blue mountain silhouettes","all"],
  ["Kyoto Arashiyama bamboo grove with morning sunbeams","towering emerald bamboo stalks filtering vertical rays of soft morning light onto a moss-carpeted earthen footpath","all"],
  ["Chandigarh Le Corbusier raw concrete pavilion with geometric cutouts","an iconic modernist monument with textured board-marked concrete, sculptural shadows, and monumental geometric windows","all"],
  ["Museum of Contemporary Art soaring spiral concrete ramp","an iconic architectural space featuring a sweeping curving white spiral ramp, overhead circular skylight, and pristine spatial clarity","all"],
  ["Travertine stone colonnade overlooking reflecting basin","monumental pale beige travertine stone columns with crisp linear shadows cast across a mirror-still shallow water pool","all"],
  ["Minimalist concrete loft with 20-foot glass walls & city view","an expansive double-height urban loft with polished concrete floors, minimalist floating staircase, and floor-to-ceiling glass","all"],
  ["Art Deco presidential penthouse with curved panoramic windows","a grand luxury penthouse suite featuring dark fluted wood, custom brass bar cart, geometric floor rugs, and breathtaking skyline vistas","all"],
  ["Venetian canal palazzo grand salon with Murano chandelier","an authentic Venetian palazzo room with high beamed ceilings, terrazzo alla veneziana floors, tall gothic arched windows, and soft canal reflections","all"],
  ["Contemporary Mumbai sea-facing apartment balcony with sunset view","a high-floor sea-facing apartment with white marble terrace floor, glass balustrade, and the glowing Arabian Sea at dusk","all"],
  ["Colaba Mumbai heritage street with colonial stone facades","a vibrant, tree-shaded South Mumbai avenue flanked by yellow basalt colonial architecture, vintage street lamps, and dappled sunlight","all"],
  ["SoHo Manhattan cobblestone street with cast-iron fire escapes","classic New York cobblestone street during golden hour, with historic black fire escapes, warm brick facades, and soft atmospheric haze","all"],
  ["London Mayfair mews street with pastel townhouses & black railings","a charming cobblestone mews street with pastel-painted brick townhouses, blooming window boxes, and classic British character","all"],
  ["Warm sandstone lime-wash textured studio backdrop","a tactile lime-wash painted studio wall in warm desert sandstone tones, creating organic micro-textures and subtle shadow gradient","all"],
  ["Deep emerald velvet infinity drape with soft puddling","a luxurious heavy emerald-green velvet backdrop falling in deep sculptural folds with soft puddles on the dark studio floor","all"],
  ["Two-tone architectural studio set with curved partition wall","a bespoke photo studio set featuring a curving pastel peach partition wall against a matte charcoal floor sweep","all"],
  ["Luxury boutique weight room with mirror walls","a sleek boutique weight room with floor-to-ceiling mirror walls, matte-black dumbbell racks, polished dark rubber flooring, and architectural linear pendant lights","gym"],
  ["Sunlit reformer Pilates studio with warm oak floors","a serene sunlit reformer Pilates studio with natural blonde oak flooring, white maple reformer carriages, wall-mounted ballet barres, and soft diffused sheer curtains","gym"],
  ["Industrial boxing gym with vintage leather heavy bags","a raw converted warehouse boxing gym with hanging vintage leather heavy bags, exposed weathered brick walls, chalk markings, and overhead industrial task lights","gym"],
  ["Open-air rooftop gym terrace at sunset","a panoramic open-air high-rise rooftop athletic terrace at golden hour, featuring synthetic green turf, kettlebell racks, and distant warm city skyline views","gym"],
  ["High-end Scandinavian cedar sauna & thermal lounge","a luxurious minimalist Scandinavian spa sauna with horizontal natural cedar-slat walls, smooth benching, warm ambient under-bench glow, and gentle thermal steam wisps","gym"],
  ["Contemporary functional training box with pull-up rigs","a spacious modern functional fitness box featuring matte steel pull-up rigs, Olympic barbell plates, clean concrete walls, and directional sports spotlighting","gym"],
  ["Private hotel fitness suite overlooking dawn skyline","an exclusive luxury hotel fitness center at dawn with floor-to-ceiling panoramic glass windows, high-tech chrome cardio equipment, and pristine white towels","gym"],
  ["Moody indoor cycling studio with dramatic neon accents","an atmospheric boutique spin studio with tiered bike stages, dark slate walls, and subtle low-profile cobalt and magenta ambient neon glow","gym"],
  ["Minimalist yoga & stretch loft with linen drapes","a tranquil minimalist yoga loft with smooth polished concrete floors, floor-to-ceiling organic linen curtains drifting in the breeze, and warm natural sunlight","gym"],
  ["Athletic club locker room with marble vanity & benches","a sophisticated private athletic club locker room with fluted dark wood lockers, white Carrara marble double vanity, brass sconces, and plush seating benches","gym"],
  ["Olympic training pool deck with lane ropes & skylights","the tiled deck of a competitive Olympic training natatorium with crisp lane lines, stainless steel starting blocks, and high geometric glass ceiling reflections","gym"],
  ["Outdoor beachfront fitness pavilion on wooden deck","an open-air coastal workout pavilion set on a weathered teak deck beside turquoise ocean waves, with free weights and warm tropical sea breeze","gym"],
  ["Modern martial arts dojo with tatami mats & timber screens","a serene traditional-meets-modern martial arts dojo with pale tatami mat flooring, natural cedarwood shoji partitions, and soft diffused daylight","gym"],
  ["High-performance sports recovery & cryotherapy suite","a futuristic high-end sports recovery suite with stainless steel cryotherapy chamber, contrast plunge tubs, and sleek clinical-minimalist lighting","gym"],
  ["Spacious dance fitness studio with sprung hardwood & barres","a grand dance fitness studio with mirror-lined walls, polished maple sprung flooring, brass wall-mounted stretch barres, and tall arched windows","gym"]
]);
const lighting = expandOpts([
  ["Direct camera flash","bold direct-flash photography with candid editorial energy"],
  ["Dramatic studio key light","dramatic studio key lighting with sculpted shadows"],
  ["Soft natural window light","soft natural window light and realistic shadows"], ["Warm cinematic side light","warm cinematic side lighting"],
  ["Moody low-key lighting","moody low-key lighting with controlled highlights"], ["Bright clean editorial light","bright, clean fashion-editorial lighting"],
  ["Golden-hour side light","late-afternoon golden-hour light with a warm natural glow"],
  ["Overcast daylight","soft overcast daylight with subtle shadow definition"],
  ["Beauty dish lighting","controlled beauty-dish lighting that preserves skin texture"],
  ["Window backlight","window backlight with subtle realistic hair rim light"],
  ["Mixed practical lighting","mixed practical interior lighting with believable color variation"],
  ["Hard sunlight and shadow","direct sunlight with crisp, believable shadows"],
  ["Soft diffused key light","soft diffused key light with gentle facial dimension"],
  ["Dim warm tungsten","dim warm tungsten lighting with a candid indoor feel"], ["Cool editorial lighting","cool editorial lighting with restrained contrast"],
  ["Flash plus ambient light","on-camera flash balanced with ambient room light"],
  ["Bright salon daylight","bright salon daylight reflecting naturally off the room"],
  ["Low-contrast film lighting","low-contrast film-style lighting with smooth tonal transitions"],
  ["Soft indoor bedroom window daylight","soft diffused natural daylight coming from an off-camera bedroom window with gentle realistic shadow falloff","daylight"],
  ["Large softbox with gentle falloff","a large softbox with gentle falloff and a natural skin rendering","all"],
  ["Side window light with wall bounce","side window light with a soft wall bounce fill","all"],
  ["Hard flash with softened ambient shadows","direct flash balanced with softened ambient shadows","all"],
  ["Two-light editorial setup","a two-light editorial setup with controlled highlights and shadows","all"],
  ["Soft rim light on hairstyle","a subtle rim light separating the hairstyle from the background","all"],
  ["Window light plus negative fill","window light with gentle negative fill for dimensional contrast","all"],
  ["Overhead salon practicals","realistic overhead salon practical lighting","all"],
  ["Golden reflector fill","late-afternoon light with gentle warm reflector fill","all"],
  ["Cloudy exterior softbox effect","soft outdoor daylight similar to a large natural softbox","all"],
  ["Neon accent, natural skin","a restrained colored neon accent while keeping natural skin tones","all"],
  ["Warm lamp mixed with daylight","warm practical lamp light mixed with cooler daylight","all"],
  ["Crisp sun patch on background","crisp sunlight falling on the background while the face remains exposed naturally","all"],
  ["Beauty-dish key and soft fill","a beauty-dish key light balanced by a soft fill","all"],
  ["Low contrast open shade","low-contrast open shade with soft natural skin detail","all"],
  ["Studio strip light edge","a narrow studio strip light creating a controlled edge highlight","all"],
  ["Rainy-window ambient light","diffused rainy-window ambient light with gentle contrast","all"],
  ["Late-day side light","late-day side light with natural tonal warmth","all"],
  ["Flash freeze with motion in hair","flash-frozen facial detail with a slight natural movement in the hair","all"],
  ["Venetian blind shadow stripes","warm sunlight streaming through Venetian blinds, casting dramatic graphic shadow stripes across her face and body","all"],
  ["Pool water caustics light reflection","shimmering pool water light caustics dancing across her skin and hair with warm atmospheric glow","all"],
  ["High-contrast chiaroscuro spotlight","a focused high-contrast chiaroscuro spotlight sculpting her facial contours with deep cinematic shadows","all"],
  ["Neon noir cyan and amber split light","atmospheric neon-noir lighting with a cool cyan key light balanced by a warm amber rim light","all"],
  ["Sunset rim light with subtle lens flare","rich sunset rim lighting catching the outer silhouette of her hair and outfit with a subtle optical flare","all"],
  ["Prismatic rainbow crystal glass refractions","a directional beam of light passing through heavy beveled crystal glass, projecting delicate spectral rainbow refractions and chromatic flares across her cheek and collarbone","studio"],
  ["Neon noir rain reflections on wet pavement","cinematic nighttime street lighting reflecting saturated magenta and cyan neon signs off glistening wet asphalt, casting vivid colorful rim accents across her silhouette","moody"],
  ["Venetian blind sunbeam slats across face & eyes","crisp morning sunlight cutting through narrow Venetian blind slats, painting graphic alternating stripes of bright illumination and velvet shadow across her eyes and hair","daylight"],
  ["Classical Rembrandt chiaroscuro with triangle highlight","dramatic classical chiaroscuro key lighting from a 45-degree high angle, creating a luminous signature inverted triangle highlight beneath the cheekbone on the shadowed side of her face","moody"],
  ["Backstage 2700K tungsten vanity warmth","warm, intimate 2700K tungsten illumination pouring from incandescent makeup mirror vanity bulbs, wrapping her skin and hair in golden incandescent radiance against a dim studio","warm"],
  ["Architectural Gobo shadow grid & leaf silhouettes","a focused ellipsoidal spotlight projecting crisp architectural windowpane and tropical monstera leaf shadow patterns across her body and the background","studio"],
  ["Dual-tone teal and papaya editorial gels","high-fashion color contrast with a deep saturated teal key light from camera left and a warm vibrant papaya rim light carving the opposite hair edge","moody"],
  ["Direct high-fashion ring light with circular iris catches","a large professional ring light placed on-axis around the camera lens, providing shadowless high-contrast beauty illumination with luminous circular catchlights in both irises","flash"],
  ["Soft frontal fill and side key","soft frontal fill balanced with a directional side key","all"],
  ["Window light with natural shadow edge","window light with a natural shadow edge across the background","all"],
  ["Large diffused source above eye level","a large diffused light source just above eye level","all"],
  ["Cinematic backlight with soft fill","cinematic backlight balanced by soft face fill","all"],
  ["Soft flash bounce","soft bounced flash with realistic ambient color","all"],
  ["Warm practicals and neutral key","warm practical lights balanced with a neutral key light","all"],
  ["High-key light with gentle shadow","high-key lighting with a gentle natural shadow","all"],
  ["Low-key light with eye catchlights","low-key lighting that preserves natural eye catchlights","all"],
  ["Soft side light revealing hair texture","soft side light that reveals individual hair strands and natural texture","all"],
  ["Ambient salon light, realistic color","realistic salon ambient light with neutral skin tones","all"],
  ["Cloudy-window wraparound light","wraparound cloudy-window light with soft tonal transitions","all"],
  ["Sunlit hair edge and shaded face","sunlit hair edge with the face remaining naturally shaded","all"],
  ["Two-source studio with negative fill","a two-source studio setup with restrained negative fill","all"],
  ["Natural dusk exterior light","natural dusk exterior light with believable cool ambience","all"],
  ["Bright indirect window illumination","bright indirect window illumination with natural shadows","all"],
  ["Subtle warm rim and soft front fill","a subtle warm rim light and soft frontal fill","all"],
  ["Pool water caustics ripple lighting","shimmering pool water light caustics rippling organically across skin, hair and fabric contours","all"],
  ["Rain-backlit flash with water droplets","direct on-camera flash backlit against falling rain, freezing glistening water droplets in sharp bokeh","all"],
  ["Wet specular highlight key light","a high-contrast key light sculpting wet skin and hair with bright specular pin-highlights","all"],
  ["Warm sunset glancing off wet surfaces","warm low-angle sunset rays glancing off wet skin, damp fabrics and pool ripples with golden sheen","all"],
  ["Steamy spa backlight with diffused glow","diffused warm backlight through rising pool steam, creating a soft ethereal glow around wet contours","all"]
]);
const style = expandOpts([
  ["Candid luxury editorial","candid luxury fashion editorial photography"],
  ["Candid unedited smartphone photo","a spontaneous, unedited handheld smartphone photograph with natural skin texture and real lived-in room depth"],
  ["Behind-the-scenes DSLR","raw behind-the-scenes DSLR photography"], ["Bold magazine editorial","bold high-fashion magazine editorial photography"],
  ["Smartphone candid","a spontaneous high-quality smartphone photograph"], ["Celebrity makeover reveal","a candid celebrity-style makeover reveal photoshoot"],
  ["Documentary portrait","natural documentary-style portrait photography"], ["Street-style fashion","street-style fashion photography with unforced attitude"],
  ["Beauty campaign","a premium beauty-campaign portrait with realistic details"], ["Modern fashion lookbook","a modern fashion lookbook photograph"],
  ["Flash snapshot energy","a spontaneous direct-flash snapshot with imperfect candid energy"],
  ["Analog 35mm film feel","a subtle analog 35mm film aesthetic with realistic grain"],
  ["Contemporary magazine spread","a contemporary magazine-spread editorial photograph"],
  ["Unposed studio test shot","an unposed studio test shot with authentic in-between moments"],
  ["Polished but candid portrait","a polished but candid portrait that still feels unstaged"],
  ["Runway backstage energy","fashion backstage energy captured as a natural moment"], ["Lifestyle campaign","a confident lifestyle-campaign portrait"]
]);
const mood = expandOpts([
  ["Fearless and self-assured","fearless, self-assured energy"], ["Playful and cheeky","playful, cheeky energy"],
  ["Cool and unbothered","cool, unbothered confidence"], ["Glamorous and composed","glamorous, composed energy"],
  ["Fresh makeover excitement","fresh post-makeover excitement"], ["Edgy rock-chic","edgy rock-chic attitude"],
  ["Quietly powerful","quietly powerful and grounded mood"], ["Relaxed and spontaneous","relaxed, spontaneous energy"],
  ["Celebratory reveal","a celebratory makeover-reveal mood"], ["Mysterious and cinematic","a mysterious, cinematic mood"],
  ["Warm and approachable","warm, approachable confidence"], ["High-fashion intensity","high-fashion intensity without exaggerated posing"]
]);
const grade = expandOpts([
  ["Natural true-to-life color","natural, true-to-life color with balanced skin tones"], ["Warm film warmth","subtle warm film-inspired color"],
  ["Cool editorial tones","cool editorial color tones with skin kept natural"], ["Rich jewel tones","rich jewel tones with controlled saturation"],
  ["Soft neutral palette","soft neutral palette with natural contrast"],
  ["Deep blacks, gentle highlights","deep blacks and gentle highlights without crushed detail"], ["Classic analog grain","subtle classic analog grain"],
  ["Clean crisp digital","clean crisp digital color with realistic contrast"], ["Muted cinematic palette","muted cinematic color grading"],
  ["Warm skin, cool shadows","warm natural skin tones with slightly cooler shadows"]
]);
const aspect = expandOpts([
  ["Vertical 9:16","vertical 9:16 portrait composition"], ["Portrait 4:5","portrait 4:5 composition for a social-media post"],
  ["Classic portrait 3:4","classic 3:4 portrait composition"], ["Square 1:1","square 1:1 composition"], ["Landscape 3:2","landscape 3:2 composition"]
]);
const quality = expandOpts([
  ["Photorealistic 35mm optical detail","natural 35mm optical sensor fidelity with unclipped dynamic range and gentle highlight roll-off"],
  ["Natural DSLR realism","natural DSLR realism with believable optical depth"],
  ["High-quality phone realism","high-quality smartphone realism with natural texture"],
  ["Magazine-quality finish","magazine-quality finish while preserving photographic authenticity"],
  ["Subtle film grain","subtle film grain and realistic tonal texture"], ["Crisp but not oversharpened","crisp details without artificial oversharpening"],
  ["35mm Portra 400 warm daylight","warm 35mm Portra 400 film stock with creamy skin tones, gentle halation, and fine organic grain"],
  ["90s direct-flash disposable candid","direct on-camera 90s disposable flash pop with crisp foreground highlights and soft dark falloff"],
  ["Dim bedroom lamp smartphone grain","low-light indoor smartphone sensor grain under warm bedside lamp glow with natural shadow noise"],
  ["Soft overcast north-window daylight","diffused overcast north-window daylight with soft shadow transitions and true-to-life skin pores"]
]);
const fringeDetail = expandCat("all", [
  ["Arched bottleneck curtain bangs grazing brows & cheekbones","soft arched bottleneck curtain bangs parted slightly at the center hairline with wispy brow-grazing center strands that curve naturally outward to cheekbone level with delicate strand separation"],
  ["Arched center-parted curtain bangs framing cheekbones","arched center-parted curtain bangs softly framing the forehead, eyebrow arches and cheekbones with curved outward ends"],
  ["No fringe / open forehead","no fringe, with the forehead naturally open"], ["Wispy curtain fringe","soft, wispy curtain bangs"],
  ["Long curtain fringe","long curtain fringe that blends into face-framing layers"], ["Brow-skimming fringe","light fringe skimming the eyebrows"],
  ["Airy see-through fringe","an airy, see-through fringe with separated strands"], ["Side-swept fringe","a deep side-swept fringe"],
  ["Long cheekbone fringe","long cheekbone-length fringe pieces"], ["Piecey textured fringe","piecey textured fringe with realistic separation"],
  ["Soft rounded fringe","a soft rounded fringe with feathered edges"], ["Asymmetric fringe","an asymmetric fringe swept gently to one side"],
  ["Micro fringe","a short micro fringe styled with a modern editorial attitude"],
  ["Bottleneck fringe","a bottleneck fringe that opens at the center and curves at the temples"],
  ["Feathered curtain bangs","feathered curtain bangs with soft outward movement"], ["Full brow fringe","a full brow-length fringe with natural texture"],
  ["Loose strands across forehead","a few soft loose strands falling naturally across the forehead"],
  ["Wispy side pieces only","wispy side pieces without a full fringe"], ["Parted long fringe","a long fringe parted loosely at the center"],
  ["Soft diagonal fringe","a softly diagonal fringe swept across the forehead"], ["Layered fringe","a layered fringe with varied lengths"],
  ["No bangs, face-framing only","no bangs, only long face-framing layers"], ["Micro baby bangs","razor-sharp micro baby bangs sitting high on the forehead"],
  ["Feathered bottleneck fringe","feathered bottleneck bangs curving gracefully around the cheekbones"],
  ["Shattered textured fringe","a shattered textured fringe with deliberate separation and airy finish"],
  ["Asymmetric peekaboo fringe","an asymmetric peekaboo fringe revealing one eye"],
  ["Wispy French curtain bangs","wispy French curtain bangs that part softly at the bridge of the nose"],
  ["Wet clinging curtain bangs","wet curtain bangs clinging delicately to the forehead with fine water bead accents"],
  ["Separated damp brow strands","piecey separated damp strands skimming the eyebrows with high-gloss sheen"],
  ["Slicked-back hairline with baby-hair swirls","a slicked-back hairline with delicate damp baby hairs swirled along the temples"],
  ["Snatched open forehead with high pony","a clean snatched open forehead pulling back smoothly into a high ponytail"],
  ["Wispy 90s antenna bangs with high pony","two fine 90s antenna bangs framing the bridge of the nose with a high ponytail"]
]);
const parting = expandCat("all", [
  ["Clean center part with bottleneck curtain opening","a clean short center part at the hairline opening into arched bottleneck curtain bangs"],
  ["Clean center part with curtain fringe opening","a clean short center part at the hairline opening into curtain bangs"],
  ["Deep left side part","a deep left-side part"], ["Deep right side part","a deep right-side part"], ["Soft center part","a soft center part"],
  ["Loose off-center part","a relaxed off-center part"], ["Natural part matching reference","a natural part consistent with the reference image"],
  ["Slight zigzag part","a subtle, realistic zigzag part"], ["Slicked-back no visible part","a slicked-back style with no prominent part"],
  ["Side part with lifted roots","a side part with softly lifted roots"],
  ["Center part with curtain opening","a center part opening naturally into curtain bangs"],
  ["Part softened by flyaways","a subtle part softened by natural flyaways"]
]);
const hairVolume = expandCat("all", [
  ["Natural low volume","natural low volume with a close-to-head silhouette"], ["Airy crown lift","airy crown lift without exaggerated height"],
  ["Soft rounded volume","soft rounded volume with a balanced outline"], ["Full salon blowout volume","full salon blowout volume with realistic bounce"],
  ["Piecey separated layers","piecey, separated layers with natural space between strands"],
  ["Controlled sleek finish","a controlled sleek finish without helmet-like hair"], ["Loose airy texture","loose airy texture with subtle strand variation"],
  ["Defined curls with natural expansion","defined curls with natural expansion and believable volume"],
  ["Undone volume","slightly undone volume as the hair settles after styling"], ["Wind-touched lightness","light wind-touched movement and fine flyaways"],
  ["Root lift, smooth lengths","soft root lift with smoother lengths"], ["Softly compressed crown","a softly compressed crown with volume through the ends"],
  ["90s bombshell mega-volume","full 1990s bombshell mega-volume with dramatic root lift and airy body"],
  ["Sleek liquid-glass compressed volume","sleek liquid-glass compressed volume sculpted close to the head"],
  ["Tousled salt-spray texture","lived-in salt-spray texture with piecey strand definition"],
  ["Windblown runway motion volume","dynamic windblown runway volume with natural flyaway movement"],
  ["Wet-look compressed crown with clinging lengths","wet-look compressed crown sculpted flat with saturated lengths clinging naturally to shoulders"],
  ["Saturated heavy strand separation","heavy saturated strand separation with realistic aquatic weight and zero dry frizz"],
  ["Damp air-dried piecey volume","damp air-dried piecey volume with touchable clumping and natural movement"],
  ["Snatched crown tension with compact neck tail","snatched high-tension crown styling with a short, compact tail at the neck"],
  ["Full voluminous ponytail body with root lift","full airy ponytail volume with bouncy movement and lifted base"]
]);
const hairAccessories = expandCat("all", [
  ["No added hair accessories","no added hair accessories"], ["Minimal metallic clip","one minimal metallic hair clip"],
  ["Pearl barrette","a small pearl barrette placed naturally"], ["Black ribbon accent","a restrained black ribbon accent"],
  ["Slim velvet headband","a slim velvet headband that does not hide the cut"], ["Subtle gold hair pin","a subtle gold hair pin"],
  ["Decorative claw clip","a modern claw clip for a deliberately relaxed updo"], ["Small crystal pin","a small crystal pin with understated sparkle"],
  ["Satin bow accent","a small satin bow accent"], ["Fine braid detail","a fine braid detail integrated into the hairstyle"],
  ["Statement barrette on one side","a statement barrette on one side"],
  ["Keep reference hair accessories","retain hair accessories that are clearly visible in the reference"],
  ["Minimalist metallic ponytail cuff","a sleek brushed gold or silver metallic cuff encircling the base of the ponytail"],
  ["Black silk ribbon wrap on ponytail","a black silk ribbon tied in a neat minimal wrap around the ponytail base"],
  ["Architectural cord-wrapped base","an architectural leather or metallic cord wrapped down the base of the ponytail"]
]);
const neckline = expandCat("all", [
  ["Deep plunging V-neckline","a dramatic plunging deep V-neckline with sharp clean architectural lines"],
  ["Sculpted architectural V-wire notch","a structured V-wire notch neckline providing dramatic shape and support"],
  ["Keyhole front cutout neckline","a sleek keyhole cutout neckline revealing the upper sternum"],
  ["Geometric slash cutout neckline","an asymmetric slash cutout neckline across the collarbone and decolletage"],
  ["Halter deep-V with open back","a halter neckline plunging into a deep V with an open back"], ["Asymmetric neckline","an asymmetric neckline"],
  ["One-shoulder neckline","a one-shoulder neckline"], ["Off-shoulder neckline","an off-shoulder neckline"], ["Square neckline","a square neckline"],
  ["Structured sweetheart neckline","a structured sweetheart neckline"], ["High sculptural neckline","a high sculptural neckline"],
  ["Clean crew neckline","a clean crew neckline"], ["Soft cowl neckline","a soft cowl neckline"], ["Boat neckline","a boat neckline"],
  ["Halter neckline","a halter neckline"], ["V neckline, tasteful depth","a tasteful V neckline"], ["Folded draped neckline","a folded draped neckline"],
  ["Collared button-up neckline","a crisp collared button-up neckline"], ["Wide bateau neckline","a wide bateau neckline"], ["Wrap neckline","a wrap neckline"],
  ["Mock-neck silhouette","a modern mock-neck silhouette"], ["Strapless structured neckline","a structured strapless neckline"],
  ["Notched blazer lapel","a sharp notched blazer lapel"], ["Sharp peak lapel","a sharp peak lapel"], ["Soft tie-neck detail","a softly tied neckline detail"]
]);
const sleeves = expandCat("all", [
  ["Sleeveless clean armhole","a sleeveless silhouette with a clean armhole"], ["Cap sleeves","short cap sleeves"],
  ["Fitted long sleeves","fitted long sleeves"], ["Three-quarter sleeves","three-quarter-length sleeves"],
  ["One long sleeve, one bare shoulder","one long sleeve paired with one bare shoulder"], ["Off-shoulder sleeves","off-shoulder sleeves"],
  ["Sculptural puff sleeves","sculptural puff sleeves"], ["Cape sleeves","flowing cape sleeves"], ["Structured shoulder line","a structured shoulder line"],
  ["Rolled blazer sleeves","rolled blazer sleeves with natural folds"], ["Sheer overlay sleeves","subtle sheer overlay sleeves"],
  ["Bell sleeves","bell sleeves with controlled volume"], ["Asymmetric sleeve design","an asymmetric sleeve design"],
  ["Wide cuffs","wide cuffs with visible tailoring"], ["Strap detail","clean shoulder straps with restrained detail"],
  ["Sleeveless with broad shoulders","a sleeveless cut with broad, structured shoulders"]
]);
const fabric = expandCat("all", [
  ["Matte crepe","matte crepe with fine, realistic texture"], ["Liquid satin","liquid satin with controlled natural highlights"],
  ["Structured suiting","structured suiting fabric with visible tailoring"], ["Velvet pile","velvet with realistic pile and soft light absorption"],
  ["Silk twill","silk twill with a refined soft sheen"], ["Textured jacquard","textured jacquard with subtle woven detail"],
  ["Soft ribbed knit","soft ribbed knit with natural stretch and folds"], ["Heavy ponte knit","heavy ponte knit with a clean, structured drape"],
  ["Fine georgette layers","fine georgette layers with believable movement"], ["Linen blend","a linen blend with natural creasing"],
  ["Soft chiffon overlay","a soft chiffon overlay with realistic transparency"],
  ["Matte leather-look texture","a matte leather-look texture without plastic shine"], ["Denim twill","denim twill with believable seams and weight"],
  ["Sequin embellishment","tasteful sequin embellishment with realistic reflections"],
  ["Metallic woven fabric","metallic woven fabric with restrained highlights"], ["Crepe-backed satin","crepe-backed satin with polished draping"],
  ["Brushed cotton poplin","brushed cotton poplin with natural folds"], ["Fine wool tailoring","fine wool tailoring with rich but understated texture"],
  ["Satin piping accents","subtle satin piping accents"], ["Soft tulle accent layer","a restrained tulle accent layer"],
  ["Embroidered silk","embroidered silk with carefully rendered stitch detail"], ["Velour texture","velour texture with soft directional highlights"],
  ["Structured organza accents","structured organza accents with believable stiffness"],
  ["Textured knit ribbing","textured knit ribbing with natural stretch marks"]
]);
const palette = expandCat("all", [
  ["Black and silver","a black-and-silver palette"], ["Red and black","a red-and-black palette"], ["Oxblood and champagne","an oxblood-and-champagne palette"],
  ["Ivory and gold","an ivory-and-gold palette"], ["Emerald and black","an emerald-and-black palette"], ["Cobalt and charcoal","a cobalt-and-charcoal palette"],
  ["Plum and rose gold","a plum-and-rose-gold palette"], ["Chocolate and cream","a chocolate-and-cream palette"],
  ["Monochrome white","a monochrome-white palette"], ["All-black tonal layers","all-black tonal layers"],
  ["Burgundy monochrome","a burgundy monochrome palette"], ["Ruby and warm gold","a ruby-red and warm-gold palette"],
  ["Navy and ivory","a navy-and-ivory palette"], ["Forest green and brass","a forest-green and brass palette"], ["Teal and black","a teal-and-black palette"],
  ["Charcoal and pewter","a charcoal-and-pewter palette"], ["Rose and cocoa","a rose-and-cocoa palette"],
  ["Burnt orange and espresso","a burnt-orange and espresso palette"], ["Silver and midnight blue","a silver-and-midnight-blue palette"],
  ["Lavender and charcoal","a lavender-and-charcoal palette"], ["Pearl and deep plum","a pearl-and-deep-plum palette"],
  ["Copper and black","a copper-and-black palette"], ["Fuchsia and burgundy","a fuchsia-and-burgundy palette"], ["Warm neutrals","warm neutral tones"],
  ["Jewel-tone mix","a coordinated jewel-tone palette"], ["Red statement accent","a restrained red statement accent against neutrals"]
]);
const footwear = expandCat("all", [
  ["Pointed-toe pumps","pointed-toe pumps"], ["Strappy evening heels","strappy evening heels"], ["Sculptural block heels","sculptural block heels"],
  ["Ankle boots","sleek ankle boots"], ["Knee-high boots","knee-high fashion boots"], ["Loafers with tailoring","polished loafers"],
  ["Minimal heeled sandals","minimal heeled sandals"], ["Metallic heels","metallic statement heels"], ["Classic black pumps","classic black pumps"],
  ["Modern ballet flats","modern ballet flats"], ["Clean white sneakers","clean white sneakers"], ["Chunky fashion boots","chunky fashion boots"],
  ["Satin evening sandals","satin evening sandals"], ["Traditional juttis","traditional juttis styled to match the outfit"],
  ["Minimal pointed flats","minimal pointed flats"], ["Platform sandals","platform sandals with balanced proportions"],
  ["Ankle-strap heels","ankle-strap heels"], ["No footwear emphasis","keep footwear outside the frame or visually understated"]
]);
const layering = expandCat("all", [
  ["No extra layer","no extra layer; let the main outfit read clearly"], ["Oversized blazer layer","an oversized blazer layer with realistic sleeve folds"],
  ["Cropped structured jacket","a cropped structured jacket as a sharp outer layer"],
  ["Longline waistcoat","a longline waistcoat layered over the main outfit"], ["Light trench worn open","a light trench worn open with natural movement"],
  ["Tailored coat draped over shoulders","a tailored coat draped naturally over the shoulders"],
  ["Soft shawl accent","a soft shawl accent with believable draping"], ["Satin evening jacket","a satin evening jacket with controlled highlights"],
  ["Leather-look jacket layer","a leather-look jacket layered without excessive shine"],
  ["Sheer outer layer","a restrained sheer outer layer with realistic transparency"], ["Statement scarf layer","a statement scarf as a fashion accent"],
  ["Structured cape layer","a structured cape layer with a clean silhouette"], ["Unbuttoned shirt layer","an unbuttoned shirt layer over a simple base"],
  ["Short evening bolero","a short evening bolero with tailored edges"],
  ["No competing layers","avoid competing layers; keep the outfit silhouette uncluttered"]
]);
const nailStyle = expandCat("all", [
  ["Short natural manicure","short natural nails with a clean finish"], ["Deep red manicure","a deep red manicure"],
  ["Glossy black manicure","a glossy black manicure"], ["Classic French manicure","a classic French manicure"],
  ["Neutral taupe manicure","a neutral taupe manicure"], ["Burgundy manicure","a burgundy manicure"],
  ["Metallic chrome accent","a restrained metallic chrome nail accent"], ["Deep plum manicure","a deep plum manicure"],
  ["Soft rose manicure","a soft rose manicure"], ["Short dark espresso nails","short dark espresso nails"],
  ["Minimal nail art","minimal nail art with fine detail"], ["Muted olive nails","muted olive nails"],
  ["Pearl shimmer manicure","a subtle pearl-shimmer manicure"], ["Natural nails, no emphasis","natural nails with no special emphasis"],
  ["Coordinated jewel-tone manicure","a coordinated jewel-tone manicure"], ["Classic nude glossy manicure","a classic nude glossy manicure"]
]);
const lipLook = expandCat("all", [
  ["Natural rose lip","a natural rose lip"], ["Classic red lip","a classic red lip"], ["Berry satin lip","a berry satin lip"],
  ["Deep wine lip","a deep wine lip"], ["Warm nude lip","a warm nude lip"], ["Rosewood lip","a rosewood lip"], ["Soft terracotta lip","a soft terracotta lip"],
  ["Muted mauve lip","a muted mauve lip"], ["Glossy neutral lip","a glossy neutral lip with restrained shine"], ["Soft brick-red lip","a soft brick-red lip"],
  ["Brown-rose lip","a brown-rose lip"], ["Velvet matte berry lip","a velvet-matte berry lip"], ["Bare lip with balm","a bare lip with a natural balm finish"],
  ["Classic pink-red lip","a classic pink-red lip"], ["Cocoa nude lip","a cocoa-nude lip"], ["Plum stain","a plum lip stain"],
  ["Soft coral lip","a soft coral lip"], ["Neutral lip with crisp liner","a neutral lip with carefully blended liner"]
]);
const eyeLook = expandCat("all", [
  ["Soft brown wing","a soft brown winged eyeliner"], ["Black cat-eye liner","a precise black cat-eye liner"],
  ["Smudged charcoal lash line","a smudged charcoal lash line"], ["Bronze lid wash","a bronze wash across the eyelids"],
  ["Taupe smoky eyes","taupe smoky eyes with soft edges"], ["Defined lashes, minimal shadow","defined lashes with minimal eyeshadow"],
  ["Soft shimmer inner corners","soft shimmer at the inner corners"], ["Muted plum shadow","muted plum eyeshadow"],
  ["Warm copper shadow","warm copper eyeshadow"], ["Classic liner and neutral lid","classic liner with a neutral lid"],
  ["Graphic but refined liner","graphic yet refined eyeliner"], ["Soft black smoky eye","a softly blended black smoky eye"],
  ["Olive-brown shadow","olive-brown eyeshadow"], ["Subtle metallic bronze","a subtle metallic bronze eye accent"],
  ["Clean bare-eye editorial","a clean, nearly bare-eye editorial look"],
  ["Diffused wing and soft lower lash","a diffused wing with a softly defined lower lash line"], ["Deep espresso liner","deep espresso eyeliner"],
  ["Muted rose eye makeup","muted rose eye makeup"], ["Wet-look glossy eyelid wash","a wet-look glossy eyelid wash catching specular light highlights"],
  ["Waterproof smudged kohl liner","waterproof smudged kohl eyeliner with clean water-resistant definition"]
]);
const stance = expandCat("all", [
  ["Relaxed offset stance","a relaxed offset stance with one shoulder slightly forward"],
  ["Balanced planted stance","a balanced, planted stance with natural alignment"],
  ["Asymmetric shoulder line","an asymmetric shoulder line that feels effortless"],
  ["One knee softly bent","one knee softly bent without exaggerating posture"], ["Weight shifted naturally","weight shifted naturally onto one leg"],
  ["Long relaxed posture","a long, relaxed posture with shoulders down"], ["Compact seated posture","a compact seated posture with relaxed hands"],
  ["Open confident posture","an open, confident posture without forced arching"], ["Casual lean","a casual lean with natural weight support"],
  ["In-motion stance","a natural in-motion stance caught between steps"], ["Shoulders angled to camera","shoulders angled slightly toward the camera"],
  ["Torso turned, face to lens","torso turned slightly while the face returns to the lens"],
  ["Soft diagonal posture","a soft diagonal posture for editorial energy"], ["Arms close to body","arms held naturally close to the body"],
  ["Relaxed arms with space","relaxed arms with a little natural space from the body"],
  ["Wet poolside lean with arched back","a relaxed poolside lean with natural spine curvature and water reflections"],
  ["Planted pool-step posture with arms rested","a confident planted posture on pool steps with arms resting casually on knees"],
  ["Rain-swept street stance with head high","a strong rain-swept stance with head held high and relaxed posture"]
]);
const gaze = expandCat("all", [
  ["Direct lens contact","direct eye contact with the lens"], ["Just beside the lens","looking just beside the lens"],
  ["Over photographer shoulder","looking over the photographer’s shoulder"], ["Off-frame to camera left","looking off-frame to camera left"],
  ["Off-frame to camera right","looking off-frame to camera right"], ["Down toward hands","looking down briefly toward her hands"],
  ["Up toward soft light","looking slightly upward toward the soft light"], ["Side glance mid-turn","a side glance captured mid-turn"],
  ["Looking toward a person off-frame","looking toward someone just outside the frame"],
  ["Eyes following movement","eyes following movement outside the frame"],
  ["Looking at hairstyle in hand","glancing at the new hairstyle as she lightly touches it"],
  ["Looking past camera with confidence","looking past the camera with quiet confidence"], ["Closed-eye laugh moment","eyes softly closed in a genuine laugh"],
  ["Downward reflective glance","a reflective downward glance"],
  ["Direct gaze with head turned","direct lens contact while her head remains turned three-quarter"],
  ["Turned away into background (face hidden)","head turned away into the background with face completely hidden from camera view"]
]);
const motion = expandCat("all", [
  ["Almost-still candid","an almost-still candid moment with subtle natural movement"], ["Hair moving from a turn","hair moving naturally from a recent turn"],
  ["Caught mid-step","a clear but natural mid-step moment"], ["Subtle torso shift","subtle body movement captured mid-frame"],
  ["Hand gesture frozen in motion","a hand gesture frozen at a natural point in motion"], ["Fabric moving at the hem","the fabric moving gently at the hem"],
  ["Loose strands in motion","a few loose strands moving independently"], ["Turning slightly","turning naturally mid-movement"],
  ["Settling posture","settling into a relaxed posture with shoulders dropping naturally"],
  ["Reaching mid-motion","a subtle reaching motion captured between takes"], ["Tiny hair adjustment","a tiny hair adjustment captured in motion"],
  ["Movement-free polished frame","a nearly still frame that emphasizes the finished look"],
  ["Walking with natural stride","walking with a natural stride and believable limb positions"],
  ["Mid-turn fabric sweep","a small fabric sweep captured during a turn"], ["Candid hand movement","a candid hand movement rather than a posed gesture"],
  ["Soft wind movement","subtle environmental movement in hair and fabric"]
]);
const interaction = expandCat("all", [
  ["Photographer gives a cue","responding to a photographer’s cue between shots"],
  ["Quick hair adjustment between takes","a quick natural hair adjustment between takes before settling into pose"],
  ["Friend says something amusing","reacting to something amusing said just outside the frame"],
  ["Checking the finished look","taking a quick moment to appreciate the finished makeover"],
  ["Between takes conversation","a brief conversation between takes"],
  ["Adjusting a clothing detail herself","adjusting a small clothing detail herself before the next frame"],
  ["Hearing her name","turning as someone calls her name"], ["Receiving a final styling check","receiving a final styling check just before the shoot"],
  ["Taking a relaxed pause","taking a comfortable pause between more directed poses"],
  ["Showing the haircut to the photographer","briefly showing the haircut to the photographer"],
  ["Moving toward the setup mark","moving toward her position on the set"], ["Laughing at an outtake","laughing at a moment from the previous take"],
  ["BTS stylist lint-roller lapel reset between takes","a spontaneous BTS moment as a stylist briefly steps in to lint-roll the jacket lapel before backing out of frame"],
  ["Studio fan spinning up with sudden hair billow","reacting with a delighted gasp as the high-velocity studio fan suddenly spins up, sending hair billowing"],
  ["Examining instant Polaroid test frames with photographer","glancing curiously at freshly developed instant Polaroid test prints held near the edge of frame"],
  ["Blotting paper T-zone makeup touch-up pause","pausing candidly while gently dabbing a translucent blotting paper square across the forehead before the next shutter roll"]
]);
const setProps = expandCat("all", [
  ["No extra props","no extra props; keep focus on her makeover and styling"],
  ["Architectural floor lamp softly blurred in background","an architectural floor lamp softly blurred in the background"],
  ["Styling tools on a counter","a few styling tools placed naturally on a counter, not distracting"],
  ["Clothing rail in background","a clothing rail in soft focus"], ["Minimal stool","a simple stool used naturally in the composition"],
  ["Tall director chair","a tall director chair used as a subtle studio prop"], ["Structured handbag","a structured handbag used as a styling prop"],
  ["Sunglasses in hand","sunglasses held naturally in one hand"], ["Small makeup pouch","a small makeup pouch placed on a nearby counter"],
  ["Unbranded coffee cup","an unbranded coffee cup as a casual backstage prop"],
  ["Soft curtain movement","a soft curtain in the background with slight movement"], ["Low side table","a low side table with restrained surface details"],
  ["Minimalist pedestal with sculptural ceramic piece","a clean gallery pedestal with a minimalist ceramic sculpture in soft focus"],
  ["Coat draped over chair","a coat draped casually over a chair"],
  ["Neutral flower arrangement","a small neutral flower arrangement in the distant background"],
  ["Simple modern lamp","a simple modern lamp with realistic warm light"], ["Editorial plinth","a minimal editorial plinth used as a studio prop"],
  ["Camera bag out of focus","a photographer’s camera bag out of focus near the edge of frame"],
  ["Magazine stack with unreadable covers","a small stack of magazines with no readable text"],
  ["A hairbrush on counter","a hairbrush resting naturally on a counter"], ["No mirrors in set","no visible mirrors or reflection-heavy set pieces"],
  ["Subtle architectural column","a subtle architectural column in the background"], ["Neutral bench","a neutral bench used as a natural resting point"],
  ["No text or branded props","no readable text or branded props"],
  ["Stainless steel gym shaker & rolled workout towel","a minimalist stainless steel insulated gym water bottle and neatly rolled charcoal workout towel resting on a bench"],
  ["Set of looped resistance bands beside subject","a pair of looped latex resistance bands resting casually near the subject on the workout floor"],
  ["Leather boxing gloves resting on bench","a pair of vintage laced leather boxing gloves resting naturally on a wooden bench nearby"],
  ["High-density foam roller on gym mat","a sleek black high-density foam roller and textured fitness mat placed naturally in the background"],
  ["Matte kettlebell beside subject","a single cast-iron matte-black competition kettlebell resting on the rubber gym flooring"]
]);
const timeOfDay = expandCat("all", [
  ["Mid-morning daylight","mid-morning time of day"], ["Bright noon daylight","bright midday time of day"],
  ["Late afternoon glow","late-afternoon time of day"], ["Golden hour","golden-hour time of day"], ["Blue hour","blue-hour twilight"],
  ["Early evening","early-evening time of day"], ["Nighttime","nighttime hours"], ["Overcast afternoon","afternoon hours"],
  ["Early morning dawn","early morning dawn hours"], ["Quiet late-night","late-night hours"]
]);
const weather = expandCat("all", [
  ["No weather emphasis","no visible weather effects; keep the scene neutral"], ["Soft overcast outdoors","soft overcast outdoor conditions"],
  ["Light breeze","a light breeze creating subtle natural movement"], ["After-rain ambience","subtle after-rain ambience with no dramatic wetness"],
  ["Clear dry evening","clear, dry atmospheric conditions"], ["Warm summer air","warm dry air"], ["Cool crisp air","cool crisp air"],
  ["Light mist in distance","a very light distant mist that does not obscure the subject"], ["Cloud-filtered sunlight","cloud-filtered outdoor conditions"],
  ["Calm still air","calm still air unaffected by weather"],
  ["Warm tropical rain shower","a warm tropical rain shower with gentle falling droplets and damp humid ambience"],
  ["Post-swim poolside humidity","fresh post-swim poolside humidity with glistening moisture in the air"],
  ["Steamy thermal mist","soft rising thermal steam creating gentle atmospheric mist without obscuring the subject"],
  ["Rain-slicked urban evening","rain-slicked urban conditions with wet asphalt and reflective damp surfaces"]
]);
const depth = expandCat("all", [
  ["Softly separated background","a softly separated background while keeping the scene readable"],
  ["Room details remain visible","room details remain visible without competing with the subject"],
  ["Strong background bokeh","strong background bokeh with natural optical falloff"],
  ["Deep focus editorial","deeper focus so clothing and environment details remain clear"],
  ["Moderate shallow depth","moderately shallow depth of field with face and hair sharply focused"],
  ["Subtle foreground layer","a subtle foreground layer that adds depth without blocking the subject"],
  ["Clean uncluttered background","a clean uncluttered background with gentle tonal depth"],
  ["Layered architectural depth","layered architectural depth with realistic distance cues"],
  ["Soft background movement","very subtle background movement while the subject remains clear"],
  ["Crisp edge separation","clear subject separation without artificial cutout halos"]
]);
const focusDetail = expandCat("all", [
  ["Eyes tack sharp","critical focus on the eyes with realistic skin detail"],
  ["Face and haircut equally sharp","face and haircut equally sharp, including the outer hair silhouette"],
  ["Haircut silhouette prioritized","the haircut silhouette prioritized while keeping facial detail clear"],
  ["Outfit construction in focus","outfit construction and fabric detail clearly in focus"],
  ["Face sharp, hands natural","the face sharply focused while hands remain naturally detailed"],
  ["Full subject in balanced focus","balanced focus across the visible subject"],
  ["Eye focus with soft falloff","precise eye focus with a gentle optical falloff"],
  ["No artificial sharpening halos","fine detail without artificial sharpening halos"],
  ["Natural motion in ends only","a hint of motion in hair ends while face remains sharp"],
  ["Photographic, not hyper-sharpened","photographic detail without hyper-sharpening"],
  ["Shallow depth of field","shallow depth of field with the face and hairstyle sharp against a softly blurred background"],
  ["Moderate depth of field","moderate depth of field with the outfit and scene details readable alongside the face"]
]);
const filmFeel = expandCat("all", [
  ["Clean contemporary digital","clean contemporary digital photography"], ["Subtle 35mm grain","subtle 35mm film grain"],
  ["Fine analog texture","fine analog texture with natural tonal roll-off"], ["Soft halation restrained","very restrained highlight halation"],
  ["Classic magazine print","classic magazine-print tonal response"],
  ["Natural smartphone computational look","natural smartphone computational photography without plastic smoothing"],
  ["DSLR optical falloff","DSLR-style optical falloff and realistic depth"],
  ["Crisp documentary texture","crisp documentary texture with natural imperfections"], ["Warm negative film look","a subtle warm negative-film look"],
  ["Neutral color science","neutral color science with accurate skin tone"], ["Fine-grain monochrome option","a fine-grain monochrome photographic character"],
  ["Soft highlight roll-off","soft highlight roll-off with protected detail"]
]);
const shotEnergy = expandCat("all", [
  ["Effortlessly bold","effortlessly bold rather than theatrically posed"], ["Playful rock-chic","playful rock-chic energy with natural attitude"],
  ["Quietly commanding","quietly commanding editorial energy"], ["Spontaneous and cheeky","spontaneous, cheeky and self-assured"],
  ["High-fashion composed","high-fashion composure with an unforced stance"], ["Confident celebratory","confident, celebratory energy after the makeover"],
  ["Cool and relaxed","cool and relaxed with understated edge"], ["Elegant and daring","elegant and daring without exaggerated gestures"],
  ["Cinematic and moody","cinematic, moody energy with a natural expression"],
  ["Raw backstage energy","raw backstage energy as the camera catches an unscripted moment"],
  ["Magazine-cover confidence","magazine-cover confidence while preserving candid authenticity"],
  ["Warm and charismatic","warm, charismatic energy with genuine personality"]
]);
const ponyTailFallOpts = expandOpts([
  ["Auto · natural fall",""], ["Falling straight down the back","falling straight down the back along the spine"],
  ["Draped forward over left shoulder (front)","draped forward over the left shoulder, falling in front across the chest"],
  ["Draped forward over right shoulder (front)","draped forward over the right shoulder, falling in front across the chest"],
  ["Split over both shoulders to the front","split into two sections draped forward over both shoulders onto the chest"],
  ["Swept over one shoulder to the front","swept forward over one shoulder to rest on the front"],
  ["Falling behind one shoulder","resting behind one shoulder, leaving the neck and collarbone exposed"],
  ["Floating in motion behind her","caught in dynamic mid-air motion floating behind her from a quick turn"],
  ["Resting flush against neck hollow","resting flush and flat against the hollow of the neck"],
  ["High arching cascade down the back","arching outward from the crown before cascading down the center of the back"]
]);
const ponyTailEndOpts = expandOpts([
  ["Auto · natural length for cut",""], ["Ending around nape to upper shoulders","ending around the nape to upper shoulders with soft movement"],
  ["Ending at nape of neck just above shoulders","ending at the nape of the neck just above the shoulders"],
  ["Ending around the neck (short & sleek)","ending around the middle of the neck with a clean cropped tail"],
  ["Ending at base of neck / nape","ending right at the base of the neck / nape"],
  ["Ending at upper nape (ultra-cropped)","ultra-cropped micro-tail ending at the upper nape above the collar"],
  ["Ending at collarbone","ending neatly at the collarbone level"], ["Ending at shoulder blades / mid-back","falling to the shoulder blades / mid-back"],
  ["Ending at waist / lower back (dramatic)","cascading long down to the waist and lower back"],
  ["Cropped micro-tail (jawline focus)","a cropped micro-tail barely grazing jawline level"]
]);
const ponyBaseHeightOpts = expandOpts([
  ["Auto · standard height",""], ["Snatched ultra-high crown apex","snatched ultra-high crown placement with smooth upward tension"],
  ["High crown with slight tilt","high crown anchor with a subtle playful tilt"],
  ["Mid-occipital height","mid-height placement at the back curve of the skull"], ["Low sleek nape anchor","low sleek anchor snug at the nape of the neck"],
  ["Asymmetric high side pony","anchored high and to the side for an editorial look"]
]);
const ponyBaseWrapOpts = expandOpts([
  ["Auto · clean finish",""], ["Hair strand wrapped around elastic","with a smooth strand of hair wrapped around the base to conceal the elastic"],
  ["Sleek metallic cuff (gold/silver)","with a polished metallic cuff encircling the base of the ponytail"],
  ["Minimal black silk ribbon wrap","with a narrow black silk ribbon tied cleanly around the base"],
  ["Architectural cord wrap (2-3 inches)","with black or metallic cord wrapped two inches down the tail"],
  ["Invisible clear band (no wrap)","with an invisible seamless band and zero added hardware"]
]);
const ponyTailStyleOpts = expandOpts([
  ["Auto · smooth straight",""], ["Short wavy tail with softly tousled ends","a short wavy tail with softly tousled ends"],
  ["Pin-straight razor-sharp glass tail","pin-straight razor-cut tail with mirror glass shine"],
  ["Playful 90s outward flick","with a soft 90s outward flick at the ends"],
  ["Inward curved neck sweep","with an inward-curving blowout bend that hugs the neck curve"],
  ["Wet-look saturated strand clumps","wet-lacquered clumps with aquatic shine and droplet cling"],
  ["Defined glossy Hollywood waves","defined glossy Hollywood waves running through the tail"],
  ["Tight polished 3-strand braid","woven into a tight, glossy three-strand plait"],
  ["Compact structured bubble segments","styled into compact structured bubble sections"],
  ["Textured piecey lived-in tail","piecey, separated texture through the tail with soft movement"]
]);
const sideSweepSideOpts = expandOpts([
  ["Auto · natural side sweep",""],
  ["Swept completely over left shoulder","with all hair swept completely over the left shoulder, leaving the right neck and collarbone elegantly exposed"],
  ["Swept completely over right shoulder","with all hair swept completely over the right shoulder, leaving the left neck and collarbone elegantly exposed"],
  ["Tossed forward over left shoulder in motion","casually tossed forward over the left shoulder with natural movement as she turns"],
  ["Tossed forward over right shoulder in motion","casually tossed forward over the right shoulder with natural movement as she turns"],
  ["Draped over one shoulder with back pieces","with the main body of hair draped forward over one shoulder while a few soft pieces trail behind"]
]);
const sideSweepFlipOpts = expandOpts([
  ["Auto · natural crown line",""],
  ["Dramatic voluminous hair flip at roots","with a dramatic, voluminous hair flip at the roots providing high-fashion lift and body"],
  ["Soft natural hair flip with airy volume","with a soft natural hair flip and airy lift along the deep part"],
  ["Smooth sleek transition (no flip, flat-ironed)","with a smooth sleek transition across the crown with zero flip, lying sleek and close to the scalp"],
  ["Tousled textured flip with loose flyaways","with a piecey, tousled flip featuring effortless texture and natural flyaways"]
]);
const sideSweepEndOpts = expandOpts([
  ["Auto · natural length for cut",""], ["Ending at collarbone / upper chest","with the cascading lengths ending cleanly at the collarbone and upper chest"],
  ["Ending at mid-chest / breast level","with the side-swept lengths cascading down across mid-chest level"],
  ["Ending at ribs / waist level (dramatic long)","with the hair flowing dramatically long down to ribcage and waist level"],
  ["Grazing shoulder tops (medium lob length)","with the ends softly grazing the shoulder tops in a relaxed lob silhouette"]
]);
const sideSweepFinishOpts = expandOpts([
  ["Auto · match global hair finish",""],
  ["Dry, soft & touchable with airy volume","dry, soft and touchable with airy blowout bounce and natural strand separation"],
  ["High-gloss wet-look saturated clumps","high-gloss wet-lacquered texture with saturated clumped strands and liquid reflections"],
  ["Damp post-swim salty beach texture","damp post-swim texture with soft piecey clumping and subtle beach wave separation"],
  ["Glossy glass-shine editorial finish","sleek mirror glass shine with razor-clean strand definition"]
]);
const POSE_FAMILIES = expandOpts([
  ["✦ All Poses (288 options)","all"], ["🧍‍♀️ Standing & Power Stances (53 variations)","standing"],
  ["💆‍♀️ Hair-Touch & Beauty Gestures (86 variations)","beauty"], ["🚶‍♀️ Motion, Walking & Turns (49 variations)","motion"],
  ["🧱 Leaning & Architectural (33 variations)","leaning"], ["💫 Candid & In-Between Takes (35 variations)","candid"],
  ["🪑 Seated & Floor Lounging (20 variations)","seated"], ["💧 Wet-Look & Aquatic Action (12 variations)","wet"]
]);
const SHOT_FAMILIES = expandOpts([
  ["✦ All Framings (10 options)","all"], ["💄 Close-Up & Beauty Portraits (4 variations)","close"], ["👗 Medium & Half-Length (3 variations)","medium"],
  ["💃 Full-Length & Environmental (3 variations)","full"]
]);
const SCENE_FAMILIES = expandOpts([
  ["✦ All Locations (179 options)","all"], ["📸 Studio Backdrops & Cycs (29 variations)","studio"], ["🌆 Urban Streets & Rooftops (24 variations)","urban"],
  ["🛋️ Luxury Interiors & Suites (19 variations)","luxury"], ["🏢 Modernist Architecture & Museums (14 variations)","architecture"],
  ["🌿 Exotic Nature, Botanical & Dunes (9 variations)","nature"], ["✨ Runways, Catwalks & Backstages (7 variations)","runway"],
  ["🍸 Luxury Nightlife & Speakeasies (8 variations)","nightlife"], ["✂️ Salons & Makeover Backstages (7 variations)","salon"],
  ["🏛️ Palaces, Heritage Havelis & Estates (6 variations)","heritage"], ["🏠 Everyday Indian Homes & Bedrooms (5 variations)","home"],
  ["🌊 Aquatic Pools & Coastal (6 variations)","aquatic"], ["🏋️ Fitness Centers, Gyms & Athletic Studios (15 variations)","gym"]
]);
const LIGHTING_FAMILIES = expandOpts([
  ["✦ All Lighting (70 options)","all"], ["☀️ Natural Window & Daylight (20 variations)","daylight"], ["💡 Studio Key & Beauty Dish (19 variations)","studio"],
  ["🎬 Cinematic, Low-Key & Cool (10 variations)","moody"], ["🌅 Golden Hour & Warm Tungsten (9 variations)","warm"],
  ["⚡ Direct Flash & Hard Sunlight (6 variations)","flash"], ["💧 Aquatic Caustics & Water Rim (6 variations)","aquatic"]
]);
const placeDetail = expandCat("all", [
  ["Default setting details (natural scene composition)","natural ambient setting composition with authentic spatial depth"],
  ["Carved sandstone jharokha archway overlooking courtyards","framing an intricately carved sandstone jharokha archway overlooking sunlit courtyards and stone lattices"],
  ["Private dressing mirror station with rolling brass wardrobe racks","a backstage dressing mirror station with warm vanity bulbs, rolling brass wardrobe racks, and designer garment bags"],
  ["Polished dark terrazzo floors with floor-to-ceiling glass reflections","mirror-polished dark terrazzo flooring reflecting floor-to-ceiling glass panels and ambient exterior light"],
  ["Vintage velvet chaise lounge beside tall fluted stone pillars","a deep velvet antique chaise lounge positioned beside monumental fluted stone pillars with classical proportions"],
  ["Raw board-formed concrete walls with minimalist linear shadow play","raw board-formed concrete surfaces with rhythmic tie-rod holes and sharp architectural linear shadows"],
  ["Warm amber uplighting against exposed vintage brickwork","warm amber LED uplighting grazing textured vintage brickwork and distressed industrial mortar"],
  ["Lush tropical palm fronds casting graphic leaf shadows","lush tropical palm and monstera foliage casting crisp botanical leaf shadows across warm limestone tiles"],
  ["Dramatic floating spiral staircase with brushed bronze railings","a monumental curved spiral staircase with smooth white plaster soffit and brushed bronze handrails in background"],
  ["Sunlit floor-to-ceiling French arched windows with flowing linen drapes","tall French arched windows bathing the interior in soft morning light with billowing sheer linen drapes"],
  ["Industrial iron-framed factory windows with afternoon sunbeams","multipanel black iron factory windows with warm afternoon sunbeams cutting through subtle atmospheric haze"],
  ["Minimalist stone bench set against monolithic limestone block wall","a low-profile monolithic stone bench anchored against a seamless honed limestone feature wall"],
  ["Mirror-polished black runway floor reflecting strobe lighting","a high-gloss black lacquer runway floor capturing crisp mirror reflections of overhead spotlights"],
  ["Gilded rococo wall moldings and antique distressed mirrors","ornate gilded rococo wall moldings with warm patinated plaster and antique mercury-glass accents"],
  ["Minimalist water channel and shallow basalt reflecting pool","a tranquil shallow basalt stone water rill with calm water ripples catching horizontal lighting"],
  ["Curated contemporary art canvases and raw plaster plinths","large-scale minimalist contemporary canvas art on white walls with raw plaster sculpture plinths"],
  ["Deep velvet curtain drapery pooling onto hardwood floors","heavy theatre-grade midnight-blue velvet drapes pooling elegantly onto dark chevron oak parquet"],
  ["Brushed stainless steel work tables and vintage vanity cases","industrial stainless steel backstage makeup tables with organized cosmetic brushes, palettes, and mirrors"],
  ["Sculptural travertine coffee table with art monographs","a sculptural low-slung travertine stone coffee table topped with oversized fashion and architecture monographs"],
  ["Backlit frosted glass partition wall with soft diffused glow","an architectural floor-to-ceiling frosted glass screen glowing with diffused daylight from behind"],
  ["Open-air stone balustrade with expansive horizon panorama","a classical carved stone balustrade overlooking an expansive panoramic horizon view"],
  ["Sun-drenched teakwood balcony railing with climbing bougainvillea","a polished teak balcony railing entwined with vivid magenta bougainvillea blossoms, overlooking sun-washed courtyards"],
  ["Raw board-formed concrete pillar with morning sunbeam slice","a massive board-formed architectural concrete pillar cut through by a sharp, warm morning sunbeam"],
  ["Low minimalist travertine coffee table with art book and candle","a low rectangular travertine stone coffee table displaying an open hardbound art monograph and a minimalist stone candle"],
  ["Scalloped marble jali screen casting geometric lace shadows","an intricately carved Mughal-style marble jali screen casting crisp, delicate geometric lace shadows across the floor and walls"],
  ["Industrial black crittall grid window with city rain streaks","tall industrial steel crittall grid window panes with delicate rain droplet trails reflecting soft diffused city lights"],
  ["Aged brass bar cart with crystal decanters in amber shadow","an elegant vintage polished brass bar cart with crystal fluted decanters catching warm amber light in the corner"],
  ["Weight room mirror-clad walls reflecting racks & dumbbells","full-height mirror-clad walls reflecting rack-mounted chrome dumbbells and Olympic barbells in the soft-focus background"],
  ["Reformer Pilates studio carriage with natural blonde oak","a sleek white reformer Pilates carriage and polished blonde oak studio flooring softly framing the subject"],
  ["Raw boxing gym ring ropes and vintage leather heavy bag","heavy industrial boxing ring ropes and a weathered leather punching bag subtly framing the frame edge"],
  ["Scandinavian cedar sauna bench bathed in amber glow","a smooth natural cedar sauna bench bathed in warm amber undertones with delicate rising steam wisps"],
  ["Rooftop athletic turf overlooking distant cityscape","emerald green athletic turf flooring meeting a minimalist glass parapet overlooking a panoramic city skyline at dusk"]
]);
const malePresenceOpts = expandCat("all", [
  ["Solo female model (Zero men / completely alone in frame)","solo"], ["Romantic chemistry & intimacy with male colleague","romantic"],
  ["Couple bike ride & road journey (Motorcycle / cafe-racer)","romantic_bike"], ["Romantic date scene (Candlelight, café, street stroll)","romantic_date"],
  ["Candid backstage & colleague interaction","candid_colleague"], ["Male creative crew & backstage prep (Makeup, hair & wardrobe)","crew_prep"],
  ["BTS grooming & body shaving prep","bts_shaving"], ["Female model grooming & pampering male partner (Shaving, beard & champi)","female_grooming_men"]
]);
const maleInteractionOpts = expandOpts([
  ["None (Strictly solo female model in frame)","none","solo","Solo Subject"],
  ["Passionate editorial lips kiss with handsome male co-model","passionate editorial lips kiss: a handsome, sharply groomed male co-model in an unbuttoned designer collared shirt gently cups her jaw with his hand, leaning in to kiss her lips with intense, high-fashion passion and tangible chemistry while she responds with relaxed confidence","romantic","Romantic & Intimate Colleague Interactions"],
  ["Intimate neck kiss from behind with male model","intimate neck kiss from behind: the male co-model stands close behind her with both hands resting gently at her waist, leaning down to tenderly kiss the side of her neck just beneath her haircut as she tilts her head with a serene, confident smile","romantic","Romantic & Intimate Colleague Interactions"],
  ["Affectionate forehead & temple kiss","affectionate forehead kiss: tall male colleague leaning down tenderly to place a warm kiss against her temple, his arm draped lightly across her shoulder while she rests one hand over his chest with genuine warmth","romantic","Romantic & Intimate Colleague Interactions"],
  ["Cheek kiss & playful mutual laughter","cheek kiss and candid laughter: male co-model kissing her cheek playfully mid-laugh, capturing a spontaneous burst of radiant shared happiness and effortless chemistry between takes","romantic","Romantic & Intimate Colleague Interactions"],
  ["High-tension near-kiss editorial intimacy","high-tension near-kiss editorial pose: the male model and female model positioned face-to-face with lips mere millimeters apart, noses almost touching, locked in intense, smoldering eye contact just before a kiss","romantic","Romantic & Intimate Colleague Interactions"],
  ["Warm protective embrace from behind around waist","protective embrace from behind: handsome male co-model wrapping his arms gently around her waist from behind, his chest pressed to her back and chin resting lightly near her shoulder in an intimate editorial hug","romantic","Romantic & Intimate Colleague Interactions"],
  ["Chest-to-chest intimate hug with arms around his neck","chest-to-chest close embrace: the female model with both arms wrapped around the male colleague's neck while his hands hold her firmly at the lower back, cheek-to-cheek contact with relaxed eyes","romantic","Romantic & Intimate Colleague Interactions"],
  ["Playful side hug with linked arms stroll","playful side hug and stroll: casual arm-in-arm stroll with her handsome male colleague, his arm wrapped around her shoulder in a relaxed, friendly embrace while they smile candidly","romantic","Romantic & Intimate Colleague Interactions"],
  ["Editorial power-couple pose (back-to-back seated)","editorial power couple: seated back-to-back on a minimalist bench, male model in sharp tailored tuxedo and female model in her designer outfit, shoulders touching with hands grazing at their sides in a poised high-fashion stance","romantic","Romantic & Intimate Colleague Interactions"],
  ["Male co-model whispering softly in her ear","intimate whisper: male colleague leaning in close to whisper something amusing in her ear, capturing an intrigued, radiant smile on her lips as she reacts spontaneously","romantic","Romantic & Intimate Colleague Interactions"],
  ["Tenderness: male co-model brushing stray hair behind her ear","tender editorial gesture: handsome male co-model gently reaching up to brush a loose strand of hair behind her ear, fingers grazing her cheek as she gazes calmly at him","romantic","Romantic & Intimate Colleague Interactions"],
  ["Forehead-to-forehead quiet intimate pause with closed eyes","serene intimate closeness: both models standing inches apart with foreheads resting lightly together and eyes softly closed in quiet emotional connection","romantic","Romantic & Intimate Colleague Interactions"],
  ["Hand-in-hand slow editorial stroll glancing back","effortless couple motion: walking slowly hand-in-hand as she glances gracefully back over her shoulder while his arm guides her forward","romantic","Romantic & Intimate Colleague Interactions"],
  ["Resting her cheek lightly against his tailored chest","warm protective closeness: she rests the side of her cheek calmly against his chest while his hand rests reassuringly along her upper back","romantic","Romantic & Intimate Colleague Interactions"],
  ["Pillion rider — arms wrapped tight around his waist at speed","pillion rider on open highway: she rides behind him on a classic cafe-racer motorcycle, arms wrapped snugly around his waist, chest pressed against his leather jacket, dark hair whipped by the 70 km/h wind under an open-face retro helmet, coastal sunset horizon blurring past in golden light","romantic_bike","Couple Bike Ride & Road Journey"],
  ["Scenic mountain highway rest stop — leaning against the bike","scenic mountain road pull-off: both leaning casually against a matte-black Triumph Bonneville parked on gravel, helmets resting on the handlebar mirrors, her head tilted tenderly against his leather-jacketed shoulder while late afternoon sun glints off chrome exhaust pipes","romantic_bike","Couple Bike Ride & Road Journey"],
  ["He fastens her retro helmet strap — tender eye-level gaze","tender pre-ride moment beside the motorcycle: he stands close in front of her with both hands gently fastening and adjusting the leather chin strap of her cream open-face helmet, as she looks up into his eyes with genuine warmth and playful anticipation on a sunlit city street","romantic_bike","Couple Bike Ride & Road Journey"],
  ["Windblown hair exhilaration — 60 km/h open-road portrait","dynamic moving road portrait at speed: seated pillion with one hand holding his hip and the other catching her hair, wind catching glossy dark tresses in an ecstatic kinetic sweep, joyful parted lips and radiant energy as asphalt lines streak into motion blur behind them","romantic_bike","Couple Bike Ride & Road Journey"],
  ["Dusk silhouette ridge — couple astride motorcycle","panoramic dusk silhouette: the couple astride a vintage scrambler motorcycle at the crest of an overlook hill, framed against a rich gradient sunset sky of burnt orange and indigo, crisp graphic silhouette of rider profiles, bike tank, and spoked wheels with soft rim light","romantic_bike","Couple Bike Ride & Road Journey"],
  ["Night city tunnel cruise — amber sodium neon reflections","night urban motorcycle cruise through an illuminated tunnel: warm amber sodium lights and neon streaks reflecting across bike chrome and his dark leather jacket, she rests her chin over his shoulder taking in the hypnotic cinematic city glow","romantic_bike","Couple Bike Ride & Road Journey"],
  ["Roadside vintage diner stop — curb seated beside the bike","roadside vintage neon diner stop: motorcycle parked at an angle near the curb, both sitting on the curb step sipping cold glass-bottle sodas, laughter and relaxed travel fatigue, dust on motorcycle boots, retro americana road-trip romance","romantic_bike","Couple Bike Ride & Road Journey"],
  ["Candlelight rustic bistro dinner — warm wine & Edison glow","intimate candlelight bistro dinner: cozy rustic brick alcove with soft amber Edison bulb glow, low flickering candles on dark wood table, wine glasses half-raised in a private toast, deep eye contact and warm romantic resonance","romantic_date","Romantic Date & Venue Scenes"],
  ["Rainy cobblestone street stroll — sharing a compact umbrella","rainy evening city walk: huddled close together beneath a single black umbrella on glistening wet cobblestone streets, his arm around her shoulder pulling her in from the drizzle, raindrops catching golden reflections of warm shopfronts","romantic_date","Romantic Date & Venue Scenes"],
  ["Heritage rooftop terrace café at dusk — overlooking city lights","heritage rooftop cafe at dusk: terracotta planters filled with flowering bougainvillea, wrought-iron railing overlooking a sprawling city as dusk turns deep sapphire and streetlights flicker on, steam rising from ceramic coffee cups between them","romantic_date","Romantic Date & Venue Scenes"],
  ["Vibrant night street-food market stroll — candid laughter","lively night street-food stroll: weaving hand-in-hand through colorful market stalls lit with warm hanging paper lanterns and festive string lights, she feeds him a bite with a spontaneous laugh, ambient steam and bokeh creating energetic intimacy","romantic_date","Romantic Date & Venue Scenes"],
  ["Cozy vintage vinyl record shop — browsing crates together","warm-wood vintage record shop: browsing side-by-side through wooden vinyl crates, she holds up a retro album sleeve with an amused smile while he leans over her shoulder reading the liner notes in dusty afternoon sunbeams","romantic_date","Romantic Date & Venue Scenes"],
  ["Golden hour coastal promenade — sunset seaside walk","golden-hour beach promenade: strolling along a seaside boardwalk at sunset, shoes dangling from one hand, coastal breeze gently lifting her hair, warm amber sidelight sculpting their laughing profiles against rolling ocean waves","romantic_date","Romantic Date & Venue Scenes"],
  ["Rain-streaked yellow taxi backseat — cozy city transit","backseat of a vintage yellow taxi cab in evening rain: water droplets streaking across the window blurring neon city lights, heads leaning together in comfortable closeness, shared private warmth inside the moving vehicle","romantic_date","Romantic Date & Venue Scenes"],
  ["Fairy-lit rooftop terrace stargazing — cozy knit blanket","rooftop terrace stargazing under night sky: wrapped together in a heavy textured knit blanket on low floor cushions, warm fairy lights woven along the pergola, holding steaming mugs with fingers lightly intertwined under the stars","romantic_date","Romantic Date & Venue Scenes"],
  ["Candid laughing conversation between takes with male colleague","candid conversation between takes: genuine mid-sentence laughter and expressive hand gestures with her handsome male co-model between camera setups, sharing an inside joke","candid_colleague","Candid Colleague Interactions"],
  ["Casual coffee break chatting on set with male co-model","casual coffee break: female model and male colleague holding ceramic espresso cups, chatting comfortably beside production gear with relaxed posture and easy banter","candid_colleague","Candid Colleague Interactions"],
  ["Reviewing preview monitor photos together with male colleague","reviewing monitor shots: female model and male co-model leaning in together over the photographer's tethered digital monitor, pointing at preview shots with genuine smiles of approval","candid_colleague","Candid Colleague Interactions"],
  ["Walking side-by-side through the venue in candid banter","side-by-side walking banter: strolling together through the shoot location with natural synchronized strides, talking and laughing spontaneously between takes","candid_colleague","Candid Colleague Interactions"],
  ["Male makeup artist applying lipstick / lip gloss with fine brush","male makeup artist at work: attentive male makeup artist in black studio apron holding a fine detail brush, gently supporting her chin with a soft tissue while applying lip lacquer to her lips as she tilts her head up gracefully","crew_prep","Male Creative Crew & Stylists"],
  ["Male makeup artist dusting cheekbones with translucent powder","makeup powder touch-up: skilled male beauty artist holding a large fluffy kabuki brush, delicately dusting translucent setting powder across her cheekbones and temple with focused professional precision","crew_prep","Male Creative Crew & Stylists"],
  ["Male beauty artist detailing eye makeup & contouring","eye makeup detailing: male beauty artist using a slender blending brush around her eyelids, his focused gaze and skilled hand posture highlighting high-fashion backstage artistry","crew_prep","Male Creative Crew & Stylists"],
  ["Male hairstylist adjusting curtain bangs with tail comb","hairstylist touch-up: stylish male hairstylist standing beside her with a black carbon tail comb, gently teasing and positioning her curtain bangs to frame her face with millimeter accuracy","crew_prep","Male Creative Crew & Stylists"],
  ["Male hairstylist misting texturizing hairspray into hairstyle","hair misting finish: male hairstylist shielding her forehead with a professional styling guard while misting fine texturizing spray into her ponytail and crown layers","crew_prep","Male Creative Crew & Stylists"],
  ["Male hairstylist point-cutting curtain bangs on set between camera flashes","active on-set scissor trim: attentive male hairstylist in black utility apron leaning closely beside the studio stool, clamping damp front fringe taut between fingers and vertically point-cutting soft cheekbone-framing wisps with gleaming Japanese shears between flash pops","crew_prep","Male Creative Crew & Stylists"],
  ["Male hairstylist soaking damp front strands with aluminum spray bottle & comb","backstage hair wetting prep: male hairstylist pumping cool fine water mist from an aluminum salon spritzer across her front hair and combing glistening damp strands smoothly down over brow height with a carbon cutting comb","crew_prep","Male Creative Crew & Stylists"],
  ["Male hairstylist round-brush blow-drying crown lift before key-light exposure","live set blowout craft: male hairstylist holding a concentrated-nozzle chrome hairdryer in one hand while spinning a ceramic boar-bristle round brush sharply upward through her crown layers for voluminous lift","crew_prep","Male Creative Crew & Stylists"],
  ["Male hairstylist gliding titanium flat-iron for glassy jawline C-curve beveling","on-set thermal beveling: male hairstylist clamping sleek flat-iron plates down damp-to-dry hair ribbons right beside her cheek and curving his wrist neatly inward at the jawline to seal mirror-bright sheen","crew_prep","Male Creative Crew & Stylists"],
  ["Male hairstylist slide-cutting cheek tendrils under studio sidelight","editorial dry carving on set: male hairstylist guiding open Japanese shear blades smoothly downward along dry front layers beside her cheekbones under dramatic studio lights as delicate cut whispers flutter onto her collarbones","crew_prep","Male Creative Crew & Stylists"],
  ["Male hairstylist unclipping colorful butterfly section clamps mid-preparation","backstage clip release: male hairstylist deftly unclipping stacked salon butterfly sectioning clamps layer-by-layer so glossy freshly styled tiers drop smoothly into place around her shoulders","crew_prep","Male Creative Crew & Stylists"],
  ["Male hairstylist thinning-shears texturizing weight from ends between takes","mid-shoot weight feathering: male hairstylist lifting heavy outer hair locks over flat fingers and rhythmically snapping notched thinning shears cleanly through mid-lengths for airy editorial movement","crew_prep","Male Creative Crew & Stylists"],
  ["Male hairstylist diffuser-cupping natural waves upwards with warm airflow","live curl diffusion on set: male hairstylist cradling wavy locks inside a wide black diffuser attachment against the side of her head, pressing soft waves gently upward toward her temple with open fingers","crew_prep","Male Creative Crew & Stylists"],
  ["Male hairstylist detailing nape & temple hairline with cordless trimmer","studio stool perimeter lineup: male hairstylist crouching smoothly beside the studio stool holding a sleek matte cordless detail trimmer to carve an ultra-clean hairline along her nape and beside her ear","crew_prep","Male Creative Crew & Stylists"],
  ["Male hairstylist carving clean zig-zag crown parting with steel pintail tip","backstage geometric parting: male hairstylist drawing the slender steel pin of a sectioning comb lightly across her crown in an interlocking zig-zag stitch while her hair drapes naturally over one shoulder","crew_prep","Male Creative Crew & Stylists"],
  ["Male hairstylist sculpting sleek S-waves with aluminum duckbill clips","backstage pin-wave styling: male hairstylist combing gleaming glossed hair around her cheekbone into smooth S-waves and pinning flat matte metal duckbill clips delicately along the curve","crew_prep","Male Creative Crew & Stylists"],
  ["Male hairstylist sweeping cut hair wisps off bare collarbone with neck duster","on-set grooming cleanup: male hairstylist lightly dusting clinging dark cut hair snippets off her exposed collarbone and neck skin using a soft wooden-handled talc horsehair neck duster","crew_prep","Male Creative Crew & Stylists"],
  ["Collaborative male crew: one styling hair, one touching up lip gloss","collaborative male styling team: two male creative crew members working simultaneously—one male stylist adjusting hair layers from behind while a male makeup artist delicately touches up her lips","crew_prep","Male Creative Crew & Stylists"],
  ["Male wardrobe stylist adjusting gown plunge neckline & straps","wardrobe styling adjustment: professional male fashion stylist carefully adjusting the shoulder straps and deep plunge neckline of her outfit, ensuring clean, even drape across her collarbones","crew_prep","Male Creative Crew & Stylists"],
  ["Male stylist kneeling to smooth gown hem & high leg slit","wardrobe hem adjustment: meticulous male stylist kneeling on the studio floor, smoothing the fluid fabric folds and high slit of her gown so the hem falls gracefully","crew_prep","Male Creative Crew & Stylists"],
  ["Male fashion stylist pinning garment waistline from behind","backstage garment tailoring: male fashion stylist standing behind her, using dressmaker pins to snatch and adjust the garment waistline for an impeccable custom fit","crew_prep","Male Creative Crew & Stylists"],
  ["Male photographer demonstrating pose and speaking encouragingly","photographer interaction: charismatic male photographer holding a medium-format camera lowered to his chest, demonstrating an editorial pose while speaking encouragingly to her as she reacts naturally","crew_prep","Male Creative Crew & Stylists"],
  ["Male groomer shaving armpit hair clean with precision razor","backstage underarm shaving prep: the female model relaxes comfortably in a backstage makeup chair with one arm elegantly raised behind her head, draped in a soft robe, while an attentive male groomer applies warm foamy lather to her underarm and smoothly glides a precision razor to shave her armpit hair completely clean and smooth for the shoot","bts_shaving","BTS Body Shaving & Grooming"],
  ["Male stylist shaving fine chest hair & décolletage with warm lather","pre-shoot chest and décolletage razor grooming: male grooming specialist gently working rich shaving lather across the female model's upper chest and collarbones, deftly shaving fine chest hair and body hair with smooth, delicate razor strokes before she dresses in a plunging neckline gown","bts_shaving","BTS Body Shaving & Grooming"],
  ["Male groomer shaving body hair on shoulders and arms","body hair grooming service: male groomer applying warm lather and a sleek safety razor along her shoulders, arms, and collarbones to shave away fine body hair, with steaming white towels and grooming essentials neatly arranged on the tray","bts_shaving","BTS Body Shaving & Grooming"],
  ["Complete smooth body shaving touch-up with lather & razor","comprehensive body hair shave: attentive male groomer performing a meticulous pre-shoot shave on her underarms and upper body with warm lather and fresh razor, ensuring completely smooth, radiant skin under shoot lighting","bts_shaving","BTS Body Shaving & Grooming"],
  ["Post-shave soothing balm application by male groomer","post-shave soothing skincare: male groomer delicately pressing a warm damp towel to her freshly shaved underarms and chest, followed by a gentle massage of soothing after-shave balm to nourish smooth skin","bts_shaving","BTS Body Shaving & Grooming"],
  ["Male groomer straight-razor cleaning lower nape hairline & wispy neck hairs","backstage nape razor shave: attentive male groomer leaning closely behind her lowered chin, spreading light warm foam across the bare nape below her pinned bob and pulling a traditional chrome straight razor smoothly to leave crisp spotless neck skin","bts_shaving","BTS Body Shaving & Grooming"],
  ["Male beauty specialist dermaplaning peach fuzz smoothly along jawline & cheek","precision facial blade prep: male skincare specialist tautening her cheekbone softly with gloved fingertips while gliding a fine angled dermaplaning blade lightly downward to reveal luminous camera-ready skin","bts_shaving","BTS Body Shaving & Grooming"],
  ["Male groomer clearing post-trim baby hairs with steaming aromatic damp towel","refreshing backstage prep: male groomer pressing a folded steaming white cotton towel smoothly along her nape, hairline, and collarbones before wiping dry with radiant skin luster","bts_shaving","BTS Body Shaving & Grooming"],
  ["Model whipping warm shaving lather and brushing man's beard","Female model whipping rich shaving cream into dense warm froth in a ceramic barber mug, gently painting thick foam across the man's beard, jawline, and cheeks with a badger-hair brush as he tilts his head back in a leather chair","female_grooming_men","Beard & Mustache Shaving"],
  ["Model shaving man's cheek & jawline with classic straight razor","Female model holding a traditional chrome straight razor at a precise 30-degree angle, stretching his cheek skin taut with one hand while shaving the beard stubble off his jawline with delicate, confident strokes","female_grooming_men","Beard & Mustache Shaving"],
  ["Model shaving man's throat and neckline with straight razor","Female model standing over the seated man, holding his chin up gently with one finger while deftly gliding a straight razor along his exposed neck and Adams apple with focused concentration","female_grooming_men","Beard & Mustache Shaving"],
  ["Model trimming & detailing man's mustache with shears and comb","Female model leaning in close to the seated man, using precision small barber scissors and a black mustache comb to detail his mustache line, her expressive eyes locked in artisan focus","female_grooming_men","Beard & Mustache Shaving"],
  ["Model applying soothing alum block and sandalwood aftershave splash","Female model gently gliding a smooth wet alum block over his freshly shaved jawline, followed by patting soothing sandalwood aftershave splash across his cheeks with both open palms","female_grooming_men","Beard & Mustache Shaving"],
  ["Model wiping residual lather with warm damp cloth from his face","Female model delicately holding a warm damp white cotton towel, gently wiping clean the residual shaving foam from his lips, chin, and jawline with an affectionate smile","female_grooming_men","Beard & Mustache Shaving"],
  ["Model applying warm foamy lather to man's underarm","Female model applying rich, warm shaving lather into the male model's armpit with her fingertips, while he reclines comfortably shirtless on a studio bench with one arm raised behind his head","female_grooming_men","Men's Underarm Shaving"],
  ["Model shaving man's underarm hair clean with precision razor","Female model gently holding the skin of his raised arm taut, smoothly gliding a precision chrome razor down the hollow of his underarm to shave away all underarm hair, revealing clean smooth skin","female_grooming_men","Men's Underarm Shaving"],
  ["Model wiping freshly shaved underarm with steaming hot damp towel","Female model pressing a warm, steaming damp towel to his freshly shaved armpit to soothe the skin and clean away stray hair clippings, her other hand resting on his bicep","female_grooming_men","Men's Underarm Shaving"],
  ["Model massaging soothing post-shave balm into man's underarm","Female model gently massaging cooling aloe vera and tea-tree aftershave balm into his smooth, freshly shaved underarm with light circular thumb strokes as he relaxes completely","female_grooming_men","Men's Underarm Shaving"],
  ["Model inspecting smooth clean underarm shave with admiring touch","Female model lightly brushing her fingertips across his smooth, freshly shaved underarm to inspect the clean razor finish, sharing a candid, affectionate half-smile","female_grooming_men","Men's Underarm Shaving"],
  ["Traditional Indian champi: pouring warm Ayurvedic oil into man's hair","Female model standing behind the seated man, parting his hair with one hand and pouring a thin stream of warm golden Brahmi/Bhringraj herbal oil directly onto his crown from a small brass cruet","female_grooming_men","Traditional Indian Champi"],
  ["Traditional Indian champi: rhythmic circular scalp massage on crown","Female model using both hands with spread fingers to deeply knead and circulate warm herbal oil into his scalp, working in rhythmic circular pulses that stimulate the roots as he closes his eyes in blissful relaxation","female_grooming_men","Traditional Indian Champi"],
  ["Champi temple & forehead pressure point relief on man","Female model resting her fingers over his crown while using both thumbs to apply firm, soothing pressure to his temples and brow bone, releasing tension as he leans his head back against her torso","female_grooming_men","Traditional Indian Champi"],
  ["Champi rhythmic scalp clapping and knuckle tapping (Thappi)","Female model executing authentic rhythmic Indian champi percussive tapping and cupping motions across his scalp with cupped palms and loose knuckles, sending ripples of tingling relaxation through him","female_grooming_men","Traditional Indian Champi"],
  ["Deep thumb kneading at the base of man's skull (Occipital ridge)","Female model cradling the sides of his head while her thumbs press deeply into the hollows at the base of his skull and upper cervical spine, as his head tilts gently back in serene release","female_grooming_men","Traditional Indian Champi"],
  ["Model running oiled fingers through man's hair smoothing strands","Female model running both hands slowly through his oil-enriched hair from forehead to nape, gathering and smoothing the dark glossy strands in an intimate, tranquil post-champi moment","female_grooming_men","Traditional Indian Champi"],
  ["Model massaging warm oil into man's neck and trapezius muscles","Female model standing behind the seated shirtless man, working warm herbal massage oil into the nape of his neck and trapezius muscle ridges with strong, fluid palm strokes","female_grooming_men","Neck, Trapezius & Shoulder Massage"],
  ["Model applying deep thumb pressure to man's tight shoulder knots","Female model leaning over the seated man, focusing both thumbs into his tight shoulder knots beside the shoulder blades, working out tension as he exhales deeply","female_grooming_men","Neck, Trapezius & Shoulder Massage"],
  ["Chest & collarbone soothing oil massage on reclining man","Female model gently smoothing warm scented oil across his upper chest, clavicles, and shoulders with broad open-palm gliding motions while he reclines comfortably","female_grooming_men","Neck, Trapezius & Shoulder Massage"],
  ["Forearm and hand reflexology massage on male partner","Female model seated beside him, holding his forearm in her lap and using both thumbs to massage his palm and forearm muscles with nourishing almond oil","female_grooming_men","Neck, Trapezius & Shoulder Massage"],
  ["Resting hands warmly on man's shoulders after soothing massage","Female model standing behind the man, resting both hands flat and warm over his relaxed bare shoulders, chin tilted slightly with a soft, caring, confident expression","female_grooming_men","Neck, Trapezius & Shoulder Massage"],
  ["Wrapping man's face in steaming aromatic hot barber towel","Female model carefully draping a steaming hot white barber towel over his face and beard, leaving only his nose exposed to breathe, gently pressing the warmth into his pores with open hands","female_grooming_men","Hot Towel & Post-Grooming Soothing"],
  ["Unwrapping hot towel from man's face revealing glowing skin","Female model gently peeling the warm towel away from his face and neck, with delicate wisps of steam rising, revealing his smooth, refreshed skin","female_grooming_men","Hot Towel & Post-Grooming Soothing"],
  ["Applying chilled rosewater toner mist across man's freshly shaved face","Female model holding a vintage amber glass spray bottle, spritzing a fine refreshing mist of chilled rosewater over his clean shaven face while shielding his eyes with her hand","female_grooming_men","Hot Towel & Post-Grooming Soothing"],
  ["Applying soothing sandalwood moisturizer to man's face and neck","Female model lightly dabbing soothing sandalwood moisturizing cream across his cheeks, chin, and neck, blending it in with gentle upward palm strokes","female_grooming_men","Hot Towel & Post-Grooming Soothing"],
  ["Model scissor-over-comb top crop trimming on male partner","Female model standing tightly beside the seated male partner holding a flat white barber comb vertically through his damp crown locks and executing smooth, even scissor-over-comb trimming passes with calm artisan precision","female_grooming_men","Men's Haircutting & Styling Work"],
  ["Model executing clean temple skin-fade blend on man with cordless clippers","Female model leaning intently beside the male partner's profile, holding chrome cordless fade clippers tilted neatly along his temple and nape hairline while steadying his brow calmly with her free hand","female_grooming_men","Men's Haircutting & Styling Work"],
  ["Model point-cutting textured French crop fringe on man with shears & comb","Female model bracing damp front hair neatly between her fingers above the man's eyebrows, point-cutting airy textured French crop graduation with Japanese shears as cut hair wisps fall onto his draped shoulders","female_grooming_men","Men's Haircutting & Styling Work"],
  ["Model straight-razor cleaning man's nape & behind-ear neckline","Female model gently guiding the male partner's head tilted slightly forward, pulling neck skin taut beside his ear and smoothly gliding a traditional folding straight razor along his bare nape hairline","female_grooming_men","Men's Haircutting & Styling Work"],
  ["Model misting & round-brush blow-drying man's pompadour crown","Female model spritzing fine mist over the male partner's top hair and rotating a sleek round brush smoothly under warm hairdryer airflow to sculpt natural lifted crown volume","female_grooming_men","Men's Haircutting & Styling Work"],
  ["Model finger-raking matte styling clay through man's damp hair","Female model warming artisan matte styling clay between her palms before raking splayed fingers smoothly forward and upward through his freshly textured crop with playful intimacy","female_grooming_men","Men's Haircutting & Styling Work"],
  ["Model wrapping sanitary neck strip & snapping barber cape on man","Female model standing behind the seated male partner, wrapping a crisp white paper neck strip around his collar and snapping a classic striped barber cape snugly over his shoulders","female_grooming_men","Men's Haircutting & Styling Work"],
  ["Model misting & carving razor-sharp side part in man's hair with tail comb","Female model spritzing fine water mist across the man's crown and drawing a gleaming steel pintail comb cleanly through his damp hair to sculpt a crisp side parting","female_grooming_men","Men's Haircutting & Styling Work"],
  ["Model buzzing uniform #2 guard buzz cut across man's crown","Female model holding powerful chrome cordless clippers flat against the male partner's crown, guiding smooth overlapping passes forward as thick dark hair tumbles across his draped cape","female_grooming_men","Men's Haircutting & Styling Work"],
  ["Model clipper-over-comb tapering sides & back of man's head","Female model standing beside the seated man, her left hand inserting a flat white barber comb into his temple hair lifting hair tips outward while her right hand glides a separate gleaming brushed-silver cordless clipper flat along the outer comb surface trimming only the protruding tips","female_grooming_men","Men's Haircutting & Styling Work"],
  ["Model carving sharp T-blade forehead & temple lineup on man","Female model standing directly in front of the seated man, bracing his forehead lightly with two fingertips while etching a razor-sharp geometric hairline and temple box with zero-gap T-blade trimmers","female_grooming_men","Men's Haircutting & Styling Work"],
  ["Model detailing low burst-fade crescent around man's ear","Female model bending smoothly to ear height, gently folding the male partner's ear tip forward with two fingertips while tracing a tight semicircular burst fade with detail trimmers","female_grooming_men","Men's Haircutting & Styling Work"],
  ["Model zeroing skin-fade nape & temples with dual foil shaver on man","Female model pulling downward neck skin tension cleanly with one hand and buffing a gleaming dual titanium foil shaver across the lower hairline of her male partner for a mirror-smooth skin fade","female_grooming_men","Men's Haircutting & Styling Work"],
  ["Model scissor-cutting elevated vertical crown sections on man","Female model lifting crisp vertical panels of damp crown hair between braced fingers above the man's head and executing clean graduated snips with stainless Japanese barber shears","female_grooming_men","Men's Haircutting & Styling Work"],
  ["Model thinning thick crown bulk on man with notched texturizing shears","Female model elevating damp top sections through her fingers and working notched texturizing shears rhythmically across the mid-lengths of the male partner's hair","female_grooming_men","Men's Haircutting & Styling Work"],
  ["Model feather-razor slicing shaggy nape & collar layers on man","Female model lightly drawing a guarded Japanese styling razor down the nape and side layers of the male partner's textured cut for effortless wispy collar movement","female_grooming_men","Men's Haircutting & Styling Work"],
  ["Model trimming & sculpting man's eyebrows with mini comb & shears","Female model leaning in close to the seated man, her left hand lifting his eyebrow hairs with a narrow ivory-white pocket comb while her right hand rests open gleaming brushed-silver miniature scissors lightly flat on the outer comb surface snipping only the protruding tips","female_grooming_men","Men's Haircutting & Styling Work"],
  ["Model carving crisp beard-to-sideburn straight-razor fade on man","Female model standing beside the reclined man, stretching cheek skin taut with two fingers and sweeping a black-handle straight razor cleanly from his sideburn taper into his sculpted beard line","female_grooming_men","Men's Haircutting & Styling Work"],
  ["Model shampooing & scrubbing man's scalp at porcelain wash basin","Female model leaning over the reclined porcelain wash basin, cradling the man's wet head gently in one palm while working rich foaming shampoo deeply into his hair roots with soothing circular strokes","female_grooming_men","Men's Haircutting & Styling Work"],
  ["Model briskly towel-drying man's wet hair with warm waffle towel","Female model standing closely beside the seated man after his hair wash, briskly rubbing and blotting his damp hair between folded warm white barbershop towels","female_grooming_men","Men's Haircutting & Styling Work"],
  ["Model spritzing sea-salt spray & scrunching man's textured waves","Female model misting matte sea-salt texture spray across the male partner's damp crown and scrunching his natural waves upward with warm open palms for effortless volume","female_grooming_men","Men's Haircutting & Styling Work"],
  ["Model dusting clipped hair off man's neck with talc horsehair brush","Female model unclipping the white paper neck strip and sweeping a soft talcum-dusted horsehair neck duster brush smoothly along the male partner's collar and freshly faded nape","female_grooming_men","Men's Haircutting & Styling Work"],
  ["Model holding dual-view mirror behind man showing off his fresh fade","Female model stepping slightly back behind the seated man holding an angled black-rimmed handheld mirror behind his freshly faded nape while he turns smiling to admire the cut","female_grooming_men","Men's Haircutting & Styling Work"],
  ["Model massaging warm argan beard oil into man's freshly trimmed beard","Female model warming golden argan beard oil between her palms and gently massaging it through the male partner's freshly sculpted beard and jawline with soothing finger strokes","female_grooming_men","Men's Haircutting & Styling Work"],
  ["Model detailing man's ear-contour hairline & sideburn tips with micro-shears","Female model leaning closely beside the seated man, holding his ear lightly with one hand while snipping stray hairline wisps with miniature detailing shears","female_grooming_men","Men's Haircutting & Styling Work"],
  ["Model wrapping steaming herbal towel around man's beard before razor trim","Female model tucking a steaming aromatic white barber towel snugly around the male partner's beard and lower jaw while resting warm hands reassuringly on his shoulders","female_grooming_men","Men's Haircutting & Styling Work"],
  ["Model checking man's crown & temple fade symmetry in vanity mirror","Female model standing behind the seated man with her comb resting lightly on his crown, both gazing into the mirror to compare left-and-right fade balance","female_grooming_men","Men's Haircutting & Styling Work"],
  ["Model buzzing #1.5 mid-drop taper fade around man's ears & nape","Female model leaning closely beside the seated man, flicking cordless fade clippers with a #1.5 guard smoothly upward around his ears and nape hairline","female_grooming_men","Men's Haircutting & Styling Work"],
  ["Model clipper-over-finger debulking thick crown crop on man","Female model elevating damp crown sections cleanly between her index and middle fingers above the man's head and skimming cordless clippers across her finger guide","female_grooming_men","Men's Haircutting & Styling Work"],
  ["Model scissor-over-comb tapering man's sideburns & behind-ear hairline","Female model standing beside the seated man, her left hand inserting a narrow white barber comb behind his ear lifting hair tips outward while her right hand rests open gleaming brushed-silver stainless steel barber scissors lightly flat along the outer comb surface snipping only the protruding tips","female_grooming_men","Men's Haircutting & Styling Work"],
  ["Model blending man's temple fade seamlessly into sculpted beard","Female model standing tightly beside the reclined man, using zero-gap detail trimmers to blend his temple skin-fade smoothly into his sculpted beard cheek line","female_grooming_men","Men's Haircutting & Styling Work"],
  ["Model freehand-carving textured messy fringe on man with shears","Female model standing in front of the seated man, delicately point-cutting vertical notches into his dry front fringe for effortless textured separation","female_grooming_men","Men's Haircutting & Styling Work"],
  ["Model buzzing clean neck-fuzz taper & behind-ear curve on man","Female model gently folding the male partner's ear tip forward with two fingertips while buzzing cordless detail trimmers smoothly along his behind-ear curve and nape","female_grooming_men","Men's Haircutting & Styling Work"],
  ["Model holding severed crown lock up beside man's mirror with playful smile","Female model holding a freshly snipped lock of the male partner's top hair beside the vanity mirror with a teasing smile as he inspects his cleaner crop","female_grooming_men","Men's Haircutting & Styling Work"],
  ["Model cool-shot blow-drying clipped hair dust off man's brow & cape collar","Female model aiming the cool-shot hairdryer nozzle gently across the seated man's forehead and unsnapped cape neck strip as clipped hair snippets blow cleanly away","female_grooming_men","Men's Haircutting & Styling Work"],
  ["Model applying soothing menthol scalp tonic & kneading man's crown post-cut","Female model pouring cooling mentholated barber tonic onto the man's freshly cut crown and working brisk circular finger-pad massages into his scalp","female_grooming_men","Men's Haircutting & Styling Work"],
  ["Model unclipping striped cape & brushing clipped hairs off man's shoulders","Female model unfastening the brass cape snap behind the seated man, sweeping the pinstriped barber cape cleanly off his shoulders and shaking off fallen clippings","female_grooming_men","Men's Haircutting & Styling Work"],
  ["Model resting hand proudly on man's shoulder admiring his fresh haircut in mirror","Female model standing behind the seated man with one proud hand resting warmly on his shoulder as both gaze into the mirror admiring his sharp new haircut and fade","female_grooming_men","Men's Haircutting & Styling Work"]
]);
const browStyle = expandCat("all", [
  ["Keep reference brow shape","keep the eyebrow shape consistent with the reference"],
  ["Naturally groomed brows","naturally groomed brows without changing their structure"],
  ["Softly defined brows","softly defined brows with natural hair detail"], ["Feathered brow texture","feathered brow texture with visible individual hairs"],
  ["Subtle brow lift through expression only","a subtle lifted brow expression without reshaping the brows"],
  ["Soft straight brow styling","soft straight brow styling that respects the original features"],
  ["Defined arch, natural texture","a defined arch with natural brow texture"], ["Minimal brow product","minimal brow product and a natural finish"],
  ["No brow reshaping","no brow reshaping or artificial symmetry"]
]);
const complexion = expandCat("all", [
  ["Natural satin complexion","a natural satin complexion with realistic pores"],
  ["Soft matte T-zone","a softly matte T-zone with natural skin detail retained"],
  ["Natural cheek texture preserved","natural cheek texture preserved without smoothing"],
  ["Subtle real skin highlights","subtle skin highlights that follow the lighting"], ["No artificial glass skin","no artificial glass-skin effect"],
  ["Realistic under-eye texture","realistic under-eye texture and natural facial detail"],
  ["Light makeup texture","light makeup texture that does not obscure pores"],
  ["Natural shine variation","natural variation in skin sheen across forehead, cheeks and nose"],
  ["Fine facial details retained","fine facial details and natural asymmetry retained"], ["No skin tone shift","no shift in the reference skin tone"]
]);
const garmentDetail = expandCat("all", [
  ["Symmetrical side-waist cutouts","tastefully tailored symmetrical side-waist cutouts accentuating the silhouette"],
  ["Asymmetric ribcage slash cutout","an architectural asymmetric slash cutout along the ribcage and midriff"],
  ["Deep V-cut pelvic accents","high-cut V-shaped hip accents with clean geometric lines"],
  ["Backless deep-V taper","a dramatic open back with clean V-tapered tailoring down to the lower back"],
  ["Underbust keyhole cutouts","subtle structural underbust cutouts with crisp seam finishing"],
  ["Visible seam construction","visible seam construction where appropriate"],
  ["Tasteful statement buttons","tasteful statement buttons with realistic spacing"],
  ["Defined waist seam","a defined waist seam with natural garment tension"], ["Asymmetric panel detail","an asymmetric panel detail that reads clearly"],
  ["Clean hemline","a clean hemline with believable weight"], ["Subtle piping","subtle piping following the garment construction"],
  ["Draped fabric folds","draped fabric folds that follow gravity naturally"],
  ["Pleats with clear structure","pleats with clear structure and realistic spacing"],
  ["Minimal hardware detail","minimal hardware detail with controlled reflections"], ["Belt and buckle detail","a realistic belt and buckle detail"],
  ["Tailored lapel texture","tailored lapel texture with clear edge definition"],
  ["Button placket visible","a visible button placket with believable button placement"],
  ["Satin highlights controlled","controlled satin highlights without blown-out patches"],
  ["No random embellishment","no random or invented garment embellishments"],
  ["Realistic fabric thickness","realistic fabric thickness at cuffs, hems and seams"]
]);
const accentColors = expandCat("all", [
  ["Single red accent","one single red accent against a restrained palette"], ["Metallic silver details","metallic silver details used sparingly"],
  ["Warm gold buttons or jewelry","warm gold buttons or jewelry used as a subtle accent"], ["Burgundy accent","a burgundy accent integrated with the outfit"],
  ["Cobalt accessory accent","a cobalt accessory accent"], ["Emerald accent detail","an emerald accent detail"],
  ["Pearl white accent","a pearl-white accent against deeper tones"], ["Black contrast piping","black contrast piping"],
  ["Tone-on-tone detail","tone-on-tone detailing for a sophisticated finish"],
  ["No extra accent color","no additional accent color; preserve a cohesive palette"], ["Subtle copper accent","a subtle copper accent"],
  ["Silver-blue accent","a silver-blue accent"], ["Deep plum accent","a deep plum accent"],
  ["Warm neutral contrast","warm neutral contrast with restrained visual separation"]
]);
const sceneActivity = expandCat("all", [
  ["No background people","no background people; keep the frame focused on the subject"],
  ["Crew member blurred in far background","a crew member blurred far in the background without distracting from her"],
  ["Photographer presence implied","the photographer’s presence implied by her candid glance"],
  ["Quiet pause between editorial takes","a quiet spontaneous pause between camera takes"],
  ["A real in-between take","a believable in-between take during the photoshoot"],
  ["Subtle production activity in soft focus","subtle production crew and lighting gear in soft background focus"],
  ["Empty studio between setups","an empty studio between setups"],
  ["Someone just outside frame","someone just outside the frame prompting a genuine reaction"],
  ["Final outfit adjustment before shot","a final outfit adjustment before the photographer starts shooting"],
  ["Relaxed break after makeover","a relaxed break immediately after the makeover"],
  ["Natural conversation off-camera","a brief natural conversation happening off-camera"],
  ["Photographer tests a frame","the photographer testing a frame while she relaxes"],
  ["She is readying for next pose","she is getting ready for the next pose"], ["A candid reaction to a preview","a candid reaction to seeing a preview photo"],
  ["Fresh post-makeover moment","a fresh post-makeover moment before stepping into the main shoot"],
  ["Stylist stepping out of frame with comb","a stylist stepping just out of frame after making a quick hair adjustment"],
  ["Soft daylight shifting across backdrop","soft natural daylight shifting gently across the studio backdrop"],
  ["Quiet breath before camera shutter clicks","a calm natural breath right before the camera shutter clicks"],
  ["Wardrobe assistant smoothing hem off-camera","an assistant having just smoothed the garment hem moments earlier"],
  ["Ambient wind rustling nearby curtains","a gentle ambient breeze lightly rustling sheer background curtains"],
  ["Warm afternoon dust motes in sunbeam","fine natural dust motes catching a warm afternoon sunbeam behind her"],
  ["Candid rest between workout sets","a natural candid rest between workout sets with relaxed exertion composure and authentic post-movement energy"],
  ["Pre-workout dynamic stretch & focus","a calm pre-workout dynamic stretch moment preparing with focused, steady posture"],
  ["Checking form in full-length studio mirror","a candid pause checking posture and form naturally in the floor-to-ceiling mirror"],
  ["Post-workout cool-down stretch on mat","a gentle post-workout cool-down stretch seated comfortably on a textured fitness mat"]
]);
const cameraDistance = expandOpts([
  ["👤 Portrait · Close portrait distance","a close portrait distance with natural facial perspective","distance_portrait"],
  ["👤 Portrait · Comfortable conversational distance","a comfortable conversational camera distance","distance_portrait"],
  ["👤 Portrait · Portrait-lens distance","a portrait-lens distance with believable compression","distance_portrait"],
  ["👤 Portrait · Camera at comfortable eye line","camera positioned at a comfortable eye line","distance_portrait"],
  ["👗 Fashion · Medium fashion distance","a medium camera distance suited to fashion portraiture","distance_fashion"],
  ["👗 Fashion · Tight but not cropped awkwardly","a tight frame that avoids awkwardly cutting the chin or hairstyle","distance_fashion"],
  ["👗 Fashion · Natural smartphone distance","a natural smartphone shooting distance","distance_fashion"],
  ["🏞️ Environmental · Full-body distance with normal perspective","a full-body camera distance without wide-angle distortion","distance_env"],
  ["🏞️ Environmental · Slightly farther environmental view","a slightly farther environmental view with context","distance_env"],
  ["🏞️ Environmental · Step-back framing for outfit","a step-back composition that shows the outfit clearly","distance_env"]
]);
const blurControl = expandOpts([
  ["🎯 Sharp · No artificial motion blur","no artificial motion blur","blur_freeze"],
  ["🎯 Sharp · Subject crisp, background soft","a crisp subject against a softly blurred background","blur_freeze"],
  ["🎯 Sharp · Freeze action clearly","freeze the action clearly with sharp facial detail","blur_freeze"],
  ["💨 Kinetic · Tiny motion in hair only","a tiny hint of motion in hair ends while face remains crisp","blur_motion"],
  ["💨 Kinetic · Very light ambient movement","very light ambient movement in the setting","blur_motion"],
  ["💨 Kinetic · Subtle film motion character","subtle film motion character without smearing facial detail","blur_motion"],
  ["🔍 Depth · No ghosting or duplicate edges","no ghosting, double edges or duplicate limbs","blur_depth"],
  ["🔍 Depth · Natural depth blur only","natural optical depth blur only, without cutout artifacts","blur_depth"]
]);
const cropRules = expandOpts([
  ["✂️ Head & Hair · Keep full hairstyle inside frame","keep the complete hairstyle inside the frame","crop_head"],
  ["✂️ Head & Hair · Do not cut off chin or forehead","avoid cutting off the chin or forehead awkwardly","crop_head"],
  ["✂️ Head & Hair · Show neckline and hairstyle","show both the neckline and the full hairstyle where the selected crop allows","crop_head"],
  ["✂️ Head & Hair · Give breathing room above hair","leave breathing room above the top of the hairstyle","crop_head"],
  ["👗 Body & Wardrobe · Hands remain inside crop if active","keep active hands inside the frame when the pose depends on them","crop_body"],
  ["👗 Body & Wardrobe · Keep outfit silhouette readable","keep the selected outfit silhouette readable","crop_body"],
  ["👗 Body & Wardrobe · Avoid accidental limb cropping","avoid accidental limb cropping in medium and full-body shots","crop_body"],
  ["👗 Body & Wardrobe · Do not crop shoes in full-body shot","keep shoes visible when a full-body framing is selected","crop_body"],
  ["📐 Composition · Frame naturally, not perfectly centered","frame naturally rather than forcing perfect center alignment","crop_frame"],
  ["📐 Composition · Respect vertical composition","respect the selected vertical composition","crop_frame"]
]);
const photoTexture = expandOpts([
  ["🎞️ Grain · Natural fine image grain","natural fine image grain","tex_grain"],
  ["🎞️ Grain · Subtle documentary grain","subtle documentary-style grain","tex_grain"],
  ["🎞️ Grain · Authentic candid photo texture","authentic candid-photograph texture with small imperfections","tex_grain"],
  ["💎 Sharpness · Crisp clean digital image","a crisp, clean digital image with no excessive sharpening","tex_sharp"],
  ["💎 Sharpness · Realistic lens contrast","realistic lens contrast and natural edge detail","tex_sharp"],
  ["💎 Sharpness · Keep fabric microtexture","preserve fine fabric microtexture","tex_sharp"],
  ["💎 Sharpness · Keep hair strand separation","preserve fine hair-strand separation","tex_sharp"],
  ["🎨 Tonal · Soft highlight roll-off","soft highlight roll-off with preserved texture","tex_tonal"],
  ["🎨 Tonal · No synthetic skin blur","no synthetic blur over skin","tex_tonal"],
  ["🎨 Tonal · Natural color noise only","only subtle, natural-looking color noise","tex_tonal"]
]);
const hairTexture = expandCat("all", [
  ["🔒 Preserve original reference hair texture","strictly preserve the exact natural hair texture, fine-to-medium strand thickness, natural organic straight-to-subtle-wave behavior, and realistic strand separation of the reference photo without artificial curling, straightening, or heat-styling"],
  ["Smooth straight strands","smooth straight strands with believable separation"],
  ["Natural silky straight with soft blowout bend","natural silky straight hair with a soft blow-dry bend at the ends"],
  ["Loose S-waves","loose S-waves with natural variation"], ["Defined soft curls","defined soft curls"],
  ["Natural ringlets","natural ringlets with individual curl definition"], ["Soft bends through lengths","soft bends through the lengths"],
  ["Piecey feathered ends","piecey feathered ends"], ["Airy shag texture","airy shag texture with irregular layers"],
  ["Blowout bend at ends","a blowout bend concentrated at the ends"], ["Natural curl and flyaway mix","a natural curl and flyaway mix"],
  ["Sleek crown with textured lengths","a sleek crown with lightly textured lengths"], ["Brushed-out curls","brushed-out curls with a soft outline"],
  ["Soft waves with a deep part","soft waves with a deep part"]
]);
const hairColorTechnique = expandCat("all", [
  ["No color change","no color change; preserve the reference hair color"], ["Subtle face-framing highlights","subtle face-framing highlights"],
  ["Soft balayage blend","a soft balayage blend with realistic transitions"], ["Natural root shadow","a natural root shadow"],
  ["Fine babylights","fine babylights with restrained contrast"], ["Gloss refresh only","a gloss refresh without changing the overall color"],
  ["Single-tone salon color","a single-tone salon color with believable depth"], ["Low-contrast dimensional color","low-contrast dimensional color"],
  ["Subtle ombre ends","subtle ombre ends with a natural blend"], ["Hidden underlayer accent","a restrained hidden underlayer color accent"],
  ["No visible color demarcation","no visible color demarcation or artificial stripe"], ["Keep roots realistic","keep root color and growth realistic"]
]);
const ponyStyle = expandCat("all", [
  ["Sleek low-to-mid pony with curtain bangs (nape to upper shoulders)","a sleek low-to-mid ponytail with a clean near-center part and long, wispy curtain bangs softly framing the forehead and cheekbones, with the ponytail ending around the nape to upper shoulders"],
  ["Sleek high ponytail, side part & short wavy nape tail","a sleek high ponytail with a subtle deep side part, smoothly swept-back crown, and a short wavy tail ending at the nape of the neck just above the shoulders with softly tousled ends"],
  ["Short sleek high pony ending at nape / neck","a snatched high ponytail anchored at the crown with a short straight tail dropping cleanly to the base of the neck"],
  ["Short blunt high pony with flipped ends","a high crown ponytail with a short blunt tail flicked playfully outward at the upper neck"],
  ["Short micro-tail high pony (jawline level)","an ultra-high snatched ponytail with a cropped micro-tail grazing the upper nape, putting full focus on jawline and neck"],
  ["Short sleek mid-height pony","a mid-height ponytail with clean horizontal tension and a straight tail falling flush to the neck curve"],
  ["Short wet-look high pony","a high-gloss wet-lacquered high ponytail with a saturated short tail resting lightly at the neck"],
  ["Short bouncy ponytail with rounded neck sweep","a high ponytail with soft blowout volume and inward-curved ends skimming the upper neck"],
  ["Short high pony with hair-wrapped base","a high-tension crown ponytail with a section of hair wrapped smoothly around the elastic and a short tail ending at the nape"],
  ["Short low sleek pony flat against neck hollow","a low sleek ponytail anchored tight at the nape, tail laying flush against the neck hollow"],
  ["Short high pony with two compact bubbles","a high ponytail styled into two compact structured bubble sections ending at neck level"],
  ["Short textured high pony with piecey separation","a high ponytail with a piecey, separated short tail and relaxed movement around the neck"],
  ["Short high pony with wispy curtain bangs","a snatched high crown ponytail with a short neck-length tail contrasted by soft airy curtain bangs"],
  ["Short blunt low pony with razor-sharp ends","a low ponytail secured tight at the nape with a blunt razor-cut tail resting against the neck"],
  ["Snatched ultra-high crown pony (Ariana-style)","an ultra-high snatched ponytail anchored at the apex of the crown with dramatic upward tension"],
  ["Two delicate face-framing temple tendrils","a snatched high ponytail contrasted with two delicate, wispy tendrils framing the cheekbones"],
  ["Clean snatched hairline with zero flyaways","a completely sleek, mirror-smooth hairline brushed back with zero loose hairs"],
  ["Soft feathered baby hairs along temples","artfully arranged feathered baby hairs brushed gently along the forehead and sideburns"],
  ["Hair-wrapped elastic base","a clean section of hair wrapped smoothly around the base to completely conceal the elastic"],
  ["Minimalist metallic cuff at ponytail base","a sleek metallic gold or silver cuff encircling the base of the ponytail"],
  ["Black silk ribbon wrap on ponytail","a black silk ribbon tied in a neat minimal wrap around the ponytail base"],
  ["Leather cord wrapped 2 inches down base","a black leather cord wrapped down the base of the ponytail for an architectural fashion silhouette"],
  ["Straight razor-cut glass tail","a pin-straight razor-sharp glass tail with clean strand separation"],
  ["Braided high tail with smooth glass crown","a smooth glass-finish crown transitioning into a tight, glossy braided ponytail"],
  ["Soft blowout bend through ponytail tail","a ponytail tail with soft blowout bounce and subtle outward bend"],
  ["Slight side-tilt high pony","a high ponytail angled slightly off-center for a playful fashion-editorial silhouette"],
  ["Textured messy high pony with undone crown","a casually undone high ponytail with textured crown lift and natural wisps"]
]);
const hairLength = expandCat("all", [
  ["Ear-length crop","ear-length hair"], ["Jawline length","jaw-length hair"], ["Chin length","chin-length hair"], ["Shoulder length","shoulder-length hair"],
  ["Collarbone length","collarbone-length hair"], ["Mid-back length","mid-back-length hair"], ["Waist length","waist-length hair"],
  ["Length from reference","hair length consistent with the reference, only reshaped by the new cut"]
]);
const styleEra = expandCat("all", [
  ["1960s mod","a 1960s mod influence with clean graphic lines"], ["1970s glam","a 1970s glam influence with fluid fabrics"],
  ["1980s power dressing","a 1980s power-dressing influence with strong shoulders"], ["1990s minimalism","1990s minimalism with sleek understated lines"],
  ["Y2K revival","a refined Y2K-inspired influence"], ["Art-deco evening","an art-deco evening influence with elegant geometry"],
  ["Bollywood retro","a retro Bollywood-inspired glamour"], ["Contemporary runway","a contemporary runway sensibility"],
  ["Timeless classic","timeless classic styling"]
]);
const eyewear = expandCat("all", [
  ["No eyewear","no eyewear"], ["Oversized sunglasses worn","oversized black sunglasses worn"], ["Thin-frame glasses","thin-frame glasses"],
  ["Cat-eye sunglasses","cat-eye sunglasses"], ["Tinted aviators","lightly tinted aviators"],
  ["Sunglasses pushed into hair","sunglasses pushed up into the hair without hiding the cut"],
  ["Keep reference glasses","the same glasses as the reference image"]
]);
const bag = expandCat("all", [
  ["No bag","no bag"], ["Structured top-handle bag","a structured top-handle bag"], ["Mini shoulder bag","a mini shoulder bag"],
  ["Slim clutch","a slim clutch"], ["Oversized tote","an oversized tote slung casually"], ["Chain crossbody","a chain crossbody bag"],
  ["Embroidered potli","an embroidered potli bag"]
]);
const locale = expandCat("all", [
  ["Mumbai sea-facing promenade","a Mumbai sea-facing promenade feel"], ["Jaipur haveli courtyard","a Jaipur haveli courtyard with warm stone"],
  ["Goa heritage villa","a Goan heritage villa with pastel walls"], ["Delhi modern gallery","a modern Delhi gallery space"],
  ["Udaipur palace terrace","an Udaipur palace terrace"], ["Kerala veranda","a Kerala veranda with soft greenery"],
  ["Bengaluru cafe street","a leafy Bengaluru cafe street"], ["Paris apartment balcony","a Parisian apartment balcony"],
  ["Tokyo night street","a Tokyo side street at night"], ["New York loft","a New York loft with big windows"],
  ["Milan arcade","a Milan arcade with marble and arches"], ["Dubai skyline lounge","a high-rise Dubai lounge"],
  ["Scandinavian minimal interior","a Scandinavian minimal interior"], ["Mediterranean white terrace","a whitewashed Mediterranean terrace"]
]);
const season = expandCat("all", [
  ["Summer","a summer feel"], ["Monsoon","a monsoon-season mood with soft damp light"], ["Winter","a crisp winter atmosphere"],
  ["Spring","a spring feel with fresh light"], ["Autumn","an autumn feel with warm tones"], ["Festive season","a festive-season glow with warm lamps"],
  ["Wedding season","a wedding-season occasion feel with refined styling"], ["Date night","a date-night occasion"],
  ["Office to evening","an office-to-evening occasion"]
]);

function getItemCategory(id, item) {
  if (!item) return 'all';
  if (item.cat && item.cat !== 'General' && item.cat !== 'all') {
    return item.cat;
  }
  const canonicalId = ({
    salonHaircut: 'hair', tattooHair: 'hair', prepHair: 'hair', vidHair: 'hair',
    sbHair: 'hair', romanceHair: 'hair', gymHair: 'hair', beachHair: 'hair',
    tfAfterHair: 'hair', haircut: 'hair',
    vidOutfit: 'outfit', sbOutfit: 'outfit', romanceOutfit: 'outfit', tfAfterOutfit: 'outfit',
    romanceLighting: 'lighting', gymLighting: 'lighting', beachLighting: 'lighting', tfLighting: 'lighting',
    romanceTouch: 'maleInteraction'
  })[id] || id;
  const text = ((item.label || '') + ' ' + (item.text || '')).toLowerCase();
  if (canonicalId === 'salonVenue') {
    if (/barber\s*shop|gent\S*\s*saloon|shaving/i.test(text)) return 'barbershop';
    if (/parlour|parlor/i.test(text)) return 'parlour';
    if (/studio|atelier|loft/i.test(text)) return 'studio';
    if (/salon|suite/i.test(text)) return 'salon';
    return 'barbershop';
  } else if (canonicalId === 'hair') {
    if (/pony|ponytail/i.test(text)) return 'pony';
    if (/bob|lob|tassel|clip/i.test(text)) return 'bob';
    if (/shag|wolf|mullet|mixie|octopus/i.test(text)) return 'shag';
    if (/pixie|crop|bixie|buzz/i.test(text)) return 'pixie';
    if (/curl|curls|curly|coily|afro|ringlet/i.test(text)) return 'curl';
    if (/braid|braided|crown braid|twist|chignon|updo|bun/i.test(text)) return 'braid';
    if (/wet|hydro|drenched|slicked|ocean-soaked|post-swim|finger wave/i.test(text)) return 'wet';
    if (/butterfly|hush|feather|rachel|layer|blowout|flip/i.test(text)) return 'layer';
    if (/wave|waves|mermaid|straight|glass hair/i.test(text)) return 'wave';
    return 'layer';
  } else if (canonicalId === 'outfit') {
    if (/monokini|swimsuit|bikini|swimwear|neoprene|bathing|sarong/i.test(text)) return 'swim';
    if (/activewear|sports bra|leggings|biker shorts|gym set|compression|unitard|cycle shorts|pump-cover|racerback|track hoodie|yoga pants|pilates jumpsuit|athletic/i.test(text)) return 'gym';
    if (/backless|open spine|cowl-back|ribcage cutout|dropped-armhole|placement|illusion tulle|low-slung|halter-neck gown|monokini bodysuit|cross-tie|lace bralette|grecian drape|micro-crop|slash cutout|cowl drape|tattoo/i.test(text)) return 'tattoo';
    if (/saree|sari|nauvari|dhoti|fusion|kurti/i.test(text)) return 'saree';
    if (/jumpsuit|bodysuit|catsuit|romper|one-piece/i.test(text)) return 'jumpsuit';
    if (/leather|vinyl|latex|trench|moto|leatherette/i.test(text)) return 'leather';
    if (/\bshirt\b|corset|blouse|breastplate|jeans|skirt|denim|\btop\b|knit top/i.test(text)) return 'separates';
    if (/\bsuit|blazer|waistcoat|tuxedo|power suit|trousers/i.test(text)) return 'suit';
    if (/cocktail|mini dress|wrap dress|knit dress|bandage|midi dress/i.test(text)) return 'cocktail';
    if (/gown|slip gown|evening dress|column dress|illusion gown|origami|cowl gown|slip dress/i.test(text)) return 'gown';
    return 'gown';
  } else if (canonicalId === 'pose') {
    if (/pool|water|emerging|aquatic|drenched|shower|swim|ocean|wave|splash|sun-drench/i.test(text)) return 'wet';
    if (/hair|earring|cuff|collar|chin|touching|jewelry|tuck|bracelet|lapel|sleeve/i.test(text)) return 'beauty';
    if (/lean|leaning|wall|counter|railing|doorway|table|platform/i.test(text)) return 'leaning';
    if (/seated|sitting|chair|stool|floor|couch|cross-legged|ankles crossed/i.test(text)) return 'seated';
    if (/walk|walking|turn|turning|mid-step|pivot|stride|swinging|stepping|glance|profile|head turn/i.test(text)) return 'motion';
    if (/candid|laugh|laughing|breath|reset|conversation|between|looking away|unscripted|reaction|cue/i.test(text)) return 'candid';
    return 'standing';
  } else if (canonicalId === 'framing') {
    if (/close-up|head-and-shoulders|detail crop|tight side-profile/i.test(text)) return 'close';
    if (/waist-up|candid medium|three-quarter/i.test(text)) return 'medium';
    return 'full';
  } else if (canonicalId === 'background') {
    if (/nightclub|lounge|speakeasy|cocktail|sky lounge|neon|jazz|members club/i.test(text)) return 'nightlife';
    if (/gym|fitness|weight room|pilates|boxing|athletic|sauna|spin studio|cycling studio|recovery suite|cryotherapy|dojo|reformer|natatorium/i.test(text)) return 'gym';
    if (/haveli|palace|chateau|villa|estate|heritage|monastery|jharokha|chettinad/i.test(text)) return 'heritage';
    if (/runway|catwalk|backstage|fashion week|photo pit|fitting atelier|model lineup/i.test(text)) return 'runway';
    if (/dune|desert|greenhouse|conservatory|botanical|glade|forest|cove|volcanic|grove|sand|garden|terrace|park|meadow|courtyard|floral|orchard/i.test(text)) return 'nature';
    if (/museum|atrium|spiral|staircase|brutalist|concrete|gallery|sculpture|loft|pavilion|plaza|travertine/i.test(text)) return 'architecture';
    if (/pool|water|ocean|cliffside|beach|aqua|terrace pool|shower|lagoon/i.test(text)) return 'aquatic';
    if (/salon|styling station|dressing room|waiting area|hairdresser|barber/i.test(text)) return 'salon';
    if (/studio|backdrop|cyclorama|paper|seamless|grey studio|white studio|taupe studio|burgundy backdrop/i.test(text)) return 'studio';
    if (/indian bedroom|indian home|block-print|polka-dot|photo-collage wall|terrazzo|diwan|switchboard/i.test(text)) return 'home';
    if (/hotel|suite|apartment|living room|bedroom|interior|corridor|penthouse/i.test(text)) return 'luxury';
    return 'urban';
  } else if (canonicalId === 'maleInteraction') {
    return item.cat || 'all';
  } else if (canonicalId === 'lighting') {
    if (/pool|water|caustic|specular|aquatic|dusk backlighting|ocean/i.test(text)) return 'aquatic';
    if (/\b(?:on-camera flash|studio flash|strobe|speedlight|hard flash|direct flash|flash photography)\b/i.test(text)) return 'flash';
    if (/\b(?:window|daylight|salon daylight|ambient daylight|sunlight|sunlit|sun patch|overcast|morning light|afternoon light)\b/i.test(text)) return 'daylight';
    if (/\b(?:golden|warm|tungsten|sunset|dusk|candlelight|amber)\b/i.test(text)) return 'warm';
    if (/\b(?:moody|low-key|low-contrast|cool editorial|cinematic side|practical)\b/i.test(text)) return 'moody';
    if (/\b(?:flash|strobe|hard shadow)\b/i.test(text)) return 'flash';
    if (/ambient|day/i.test(text)) return 'daylight';
    return 'studio';
  }
  return 'all';
}

// === GLOBAL EXPANSION & CATEGORIZATION ===
// Adds rich new options across every shared dataset and assigns clear categories
// so the existing dropdown UI displays category chips & grouped headers everywhere.
(function expandAndCategorizeDatasets() {
  const catByRules = (arr, rules, fallback) => {
    arr.forEach(item => {
      if (!item || (item.cat && item.cat !== 'General' && item.cat !== 'all')) return;
      const s = `${item.label || ''} ${item.text || ''}`.toLowerCase();
      for (const [rx, cat] of rules) {
        if (rx.test(s)) { item.cat = cat; return; }
      }
      if (fallback) item.cat = fallback;
    });
  };
  const addC = (target, items) => addOptions(target, items.map(([label, text, cat]) => O(label, text, '', cat)));

  // Romance: Bike Scenes, Date Venues, Couple Interactions
  addC(bikeScenes, [
    ['Hilltop lighthouse hairpin overlooking twilight ocean', 'a winding coastal lighthouse road at dusk with sweeping ocean cliff views behind the parked bike', 'coastal'],
    ['Forest canopy tunnel road dappled with morning sun', 'a peaceful tree-lined mountain highway where golden sunbeams pierce morning mist across damp asphalt', 'mountain'],
    ['Desert canyon highway straightaway under amber sky', 'an expansive open desert highway flanked by warm ochre rock mesas glowing at golden hour', 'highway'],
    ['Harbor pier boardwalk parked beside glowing ferry lights', 'a breezy waterfront promenade beside moored boats and shimmering evening harbor reflections', 'coastal'],
    ['Pine-scented switchback overlook with misty valley below', 'a high-altitude mountain viewpoint lined with cedar pines overlooking layered cloud-draped valleys', 'mountain'],
    ['Neon downtown avenue after light evening drizzle', 'a sleek urban avenue slick with rain reflections, headlights, and warm storefront bokeh beside a parked cruiser', 'urban']
  ]);
  catByRules(bikeScenes, [
    [/coast|beach|cliff|ocean|harbor|sea/i, 'coastal'],
    [/mountain|hill|valley|forest|ghat|mist/i, 'mountain'],
    [/city|street|urban|neon|diner/i, 'urban']
  ], 'highway');

  addC(dateVenues, [
    ['Botanical conservatory café surrounded by glass & ferns', 'a sunlit glasshouse café tucked among hanging ferns, warm terracotta tiles, and marble bistro tables', 'cafe'],
    ['Vinyl listening bar with warm wood shelving & low lamps', 'an intimate timber-clad vinyl listening lounge glowing with soft amber tube-amp warmth and moody shadows', 'nightlife'],
    ['Art gallery courtyard sculpture garden at dusk', 'a refined museum courtyard lined with stone arches, warm uplighting, and quiet twilight serenity', 'evening'],
    ['Lakeside wooden boathouse deck with string lights', 'a tranquil cedar boathouse pier reflecting warm bistro bulb garlands across glassy dusk water', 'outdoor'],
    ['Late-night gelato window on cobbled old-town lane', 'a charming stone old-town street glowing with warm awning spill and relaxed European night ambience', 'casual'],
    ['Modern rooftop greenhouse bar overlooking skyline', 'a sleek elevated glass-roofed cocktail lounge overlooking softly defocused city twilight towers', 'nightlife']
  ]);
  catByRules(dateVenues, [
    [/cafe|café|coffee|market|bakery|brunch/i, 'cafe'],
    [/bistro|dinner|candle|restaurant|rooftop/i, 'evening'],
    [/bar|jazz|lounge|club|vinyl/i, 'nightlife'],
    [/rain|street|park|garden|beach|lake/i, 'outdoor']
  ], 'casual');

  addC(coupleInteractions, [
    ['Slow kitchen sway barefoot in morning light', 'standing close in a sunlit kitchen gently swaying together with easy unhurried affection', 'intimate'],
    ['Her chin tilted up as he tucks hair gently behind her ear', 'standing inches apart while he tenderly brushes a stray strand behind her ear, eyes meeting warmly', 'intimate'],
    ['Walking ahead playfully glancing back holding his hand', 'leading him half a step forward along a warm lane while glancing back over her shoulder with a bright laugh', 'casual'],
    ['Resting forehead against his shoulder mid-laugh', 'leaning softly against his shoulder mid-laugh in unscripted candid closeness', 'casual'],
    ['His hands cradling her waist by a sunlit window', 'framed softly by window light as his hands settle warmly on her waist and she leans back comfortably', 'intimate'],
    ['Sharing earphones seated close against stone wall', 'seated side-by-side sharing wired earphones with relaxed heads leaning gently together', 'casual'],
    ['Clinking glasses across dim amber booth shadows', 'leaning across a cozy booth to clink glasses with teasing eye contact and warm candlelight', 'date'],
    ['Matching stride arm-in-arm down evening pavement', 'walking in easy unhurried rhythm arm-in-arm beneath glowing evening streetlights', 'date']
  ]);

  // Hair & Beauty expansions
  addC(hairColor, [
    ['Honey-caramel ribbon balayage', 'rich dark base woven with sunlit honey-caramel hand-painted ribbons', 'dimensional'],
    ['Smoky espresso mushroom brown', 'cool-toned ash-brown espresso with subtle muted sheen and soft shadow root', 'brunette'],
    ['Burnished copper-auburn gloss', 'warm spiced copper-auburn catching sunlit amber fire along mid-lengths', 'red'],
    ['Toasted almond beige blonde', 'soft lived-in beige blonde melted seamlessly into a darker natural root', 'blonde'],
    ['Blue-black midnight ink gloss', 'ultra-deep obsidian blue-black with cool mirror-like specular reflections', 'dark'],
    ['Cinnamon-spiced mocha brunette', 'warm velvety chocolate brown kissed with delicate cinnamon undertones', 'brunette']
  ]);
  catByRules(hairColor, [
    [/blonde|champagne|vanilla|butter|platinum|sandy|honey/i, 'blonde'],
    [/red|copper|auburn|ginger|mahogany|burgundy|wine|cherry/i, 'red'],
    [/balayage|highlight|ombre|sombre|ribbon|dimension|melt|money/i, 'dimensional'],
    [/black|espresso|obsidian|raven|jet/i, 'dark']
  ], 'brunette');

  addC(hairFinish, [
    ['Lived-in coastal salt-spray texture', 'effortless airy matte salt-textured separation with soft piecey bends', 'textured'],
    ['Liquid glass mirror-gloss press', 'ultra-smooth high-gloss glass-hair sheen reflecting clean ribbon highlights', 'glossy'],
    ['Soft brushed-out 90s blowout bounce', 'plush airy round-brush volume with velvety feathered ends curving inward', 'voluminous'],
    ['Dewy semi-damp sleek comb-through', 'lightly misted sleek strands retaining defined natural separation and cool sheen', 'wet'],
    ['Cloud-soft diffused air-dried waves', 'weightless frizz-controlled air-dried natural bends with tactile softness', 'natural']
  ]);
  catByRules(hairFinish, [
    [/wet|damp|slick|hydro|drenched/i, 'wet'],
    [/gloss|glass|mirror|silk|shine|sleek/i, 'glossy'],
    [/volume|blowout|bounc|lift|fluffy/i, 'voluminous'],
    [/messy|tousl|gritty|matte|texture|salt|piecey/i, 'textured']
  ], 'natural');

  addC(fringeDetail, [
    ['Micro-textured eyebrow-skimming fringe', 'delicate piecey strands lightly skimming above the brows with airy spacing', 'wispy'],
    ['Dramatic cheekbone-carving curtain sweep', 'long sweeping curtain layers parting softly around the cheekbones', 'curtain'],
    ['Bottleneck sculpted mid-face bangs', 'tapered narrower center wisps fanning wider toward the outer brow bone', 'curtain'],
    ['Retro arched baby fringe', 'short softly curved baby bangs framing the forehead with editorial precision', 'short'],
    ['Featherlight Korean see-through fringe', 'translucent ultra-fine see-through wisps revealing natural forehead skin underneath', 'wispy']
  ]);
  catByRules(fringeDetail, [
    [/curtain|sweep|side|part/i, 'curtain'],
    [/wisp|see-through|airy|feather|light/i, 'wispy'],
    [/micro|baby|short|choppy/i, 'short'],
    [/blunt|full|thick|heavy/i, 'blunt']
  ], 'layered');

  addC(parting, [
    ['Slightly off-center soft natural fall', 'an understated off-center organic part letting volume lift naturally on one side', 'center'],
    ['Crisp razor-straight editorial middle part', 'a clean precise middle part emphasizing balanced facial symmetry', 'center'],
    ['Deep glamorous 70/30 side flip', 'a dramatic low side part sweeping lush fullness across the opposite temple', 'side'],
    ['Rootless tousled zig-zag casual part', 'an effortless uncombed organic part with soft root movement', 'natural']
  ]);
  catByRules(parting, [
    [/side|flip|deep/i, 'side'],
    [/middle|center|symmetr/i, 'center']
  ], 'natural');

  addC(hairVolume, [
    ['Sculpted root lift with tapered airy ends', 'buoyant crown volume tapering lightly into soft wispy ends', 'high'],
    ['Flat sleek sculptural crown hugging skull', 'clean low-profile sleek crown geometry directing focus to jawline and cut', 'sleek'],
    ['Soft organic mid-length fullness', 'balanced natural movement from cheek level through the ends without stiffness', 'natural']
  ]);
  catByRules(hairVolume, [
    [/high|big|bold|blowout|mega|lift|full/i, 'high'],
    [/sleek|flat|low|smooth|close/i, 'sleek']
  ], 'natural');

  addC(hairAccessories, [
    ['Minimalist brushed-gold architectural cuff', 'a slim curved brushed-gold cuff cradling the ponytail or half-up base', 'metal'],
    ['Tortoiseshell French acetate claw clip', 'a refined medium tortoiseshell acetate claw clip holding soft volume cleanly', 'clips'],
    ['Black velvet slender ribbon bow', 'a narrow matte black velvet ribbon tied softly with trailing ends', 'ribbons'],
    ['Pearl-studded minimal bobby pin duo', 'two slender understated freshwater pearl pins tucked neatly behind one ear', 'clips'],
    ['Silk satin bandana folded narrow headband', 'a slim printed silk twill scarf tied cleanly beneath the nape', 'scarves']
  ]);
  catByRules(hairAccessories, [
    [/ribbon|bow|velvet/i, 'ribbons'],
    [/clip|pin|barrette|comb/i, 'clips'],
    [/scarf|bandana|headband|wrap/i, 'scarves'],
    [/gold|silver|metal|chain|cuff|pearl/i, 'metal']
  ], 'everyday');

  addC(hairTexture, [
    ['Silky glass-straight with zero bend', 'ultra-straight fine strands catching clean specular sheen', 'straight'],
    ['Beachy S-wave natural bend', 'loose effortless S-shaped bends with lived-in air-dried charm', 'wavy'],
    ['Defined springy spiral curls', 'hydrated bouncy spiral curls with rich natural definition', 'curly'],
    ['Coarse high-volume lush density', 'thick tactile high-density strands holding bold sculpted shapes effortlessly', 'dense']
  ]);
  catByRules(hairTexture, [
    [/straight|sleek|smooth|fine/i, 'straight'],
    [/wave|wavy|bend/i, 'wavy'],
    [/curl|coil|afro|ringlet/i, 'curly']
  ], 'natural');

  addC(hairColorTechnique, [
    ['Seamless shadow-root color melt', 'soft diffused dark root melting invisibly into lighter mid-lengths', 'dimensional'],
    ['Fine sunlit babylights around hairline', 'micro-fine hand-woven face-framing highlights catching natural sun', 'highlights'],
    ['Single-process rich gloss glaze', 'uniform translucent color glaze boosting mirror depth and softness', 'solid']
  ]);
  catByRules(hairColorTechnique, [
    [/balayage|melt|ombre|root/i, 'dimensional'],
    [/highlight|babylight|foil|streak/i, 'highlights']
  ], 'solid');

  addC(hairLength, [
    ['Nape-grazing crisp French length', 'tailored short length kissing cleanly along the upper nape and jaw', 'short'],
    ['Collarbone skimming effortless lob', 'versatile collarbone-grazing length framing shoulders cleanly', 'medium'],
    ['Waist-skimming cascading luxury length', 'long fluid length draping cleanly past mid-back with soft layered ends', 'long']
  ]);
  catByRules(hairLength, [
    [/pixie|short|chin|crop|ear|jaw/i, 'short'],
    [/mid|shoulder|collar|lob|chest/i, 'medium']
  ], 'long');

  // Wardrobe & Styling expansions
  addC(neckline, [
    ['Draped asymmetrical single-shoulder fold', 'a refined off-balance single-shoulder drape exposing one bare collarbone', 'open'],
    ['Minimalist high mock-neck tailored rib', 'a clean sculpted mock neckline elongating posture with editorial poise', 'high'],
    ['Deep plunging cowl satin neckline', 'a fluid soft-draping cowl neckline catching delicate ambient light', 'open'],
    ['Crisp square-cut Renaissance bustline', 'a clean architectural square neckline framing the collarbone cleanly', 'classic'],
    ['Open shirt-collar undone top two buttons', 'a crisp relaxed collar worn casually unbuttoned at the throat', 'classic']
  ]);
  catByRules(neckline, [
    [/high|turtle|mock|crew|boat/i, 'high'],
    [/plunge|deep|v-|scoop|off-shoulder|strap|halter|cowl|asym/i, 'open']
  ], 'classic');

  addC(sleeves, [
    ['Extra-long wrist-grazing thumbhole sleeves', 'sleek elongated sleeves extending softly over the backs of hands', 'long'],
    ['Tailored rolled-forearm crisp cuffs', 'structured sleeves folded casually just below the elbow', 'short'],
    ['Airy sheer organza lantern sleeves', 'delicate translucent blouson sleeves catching soft backlight', 'statement']
  ]);
  catByRules(sleeves, [
    [/sleeveless|tank|strap|spaghetti|tube|cap/i, 'sleeveless'],
    [/puff|bell|balloon|lantern|cape|flutter|sheer/i, 'statement'],
    [/long|full|wrist/i, 'long']
  ], 'short');

  addC(fabric, [
    ['Liquid 22-momme hammered champagne silk', 'fluid heavy-drape silk with soft muted sheen and natural wrinkle play', 'luxury'],
    ['Brushed organic Belgian heavy flax linen', 'tactile breathable slub linen with crisp effortless warm-weather drape', 'natural'],
    ['Structured matte Japanese double-knit jersey', 'clean architectural matte jersey holding sharp refined silhouette lines', 'structured'],
    ['Supple distressed lambskin leather', 'soft buttery matte-sheen leather creasing authentically at the elbows', 'structured'],
    ['Airy sheer hand-knit mohair openwork', 'delicate fuzzy translucent knit catching warm diffused rim light', 'textured']
  ]);
  catByRules(fabric, [
    [/silk|satin|velvet|cashmere|lace|chiffon|organza/i, 'luxury'],
    [/linen|cotton|poplin|chambray|denim|jersey/i, 'natural'],
    [/leather|suede|vinyl|latex|wool|tweed|tailor/i, 'structured']
  ], 'textured');

  addC(palette, [
    ['Warm espresso, oatmeal & brushed gold', 'grounded tonal palette blending rich espresso brown, soft oat cream, and tiny gold accents', 'neutral'],
    ['Monochrome slate charcoal & alabaster', 'refined high-contrast monochrome pairing charcoal wool with crisp ivory', 'monochrome'],
    ['Mediterranean terracotta, olive & sand', 'sun-warmed earthy coastal tones echoing clay plaster, sage, and linen', 'warm'],
    ['Deep midnight navy, silver & ice blue', 'cool nocturnal palette layered in ink navy, muted steel, and cool highlights', 'cool'],
    ['Burgundy oxblood, blush & warm taupe', 'editorial evening tones anchoring wine oxblood against soft neutral skin', 'warm']
  ]);
  catByRules(palette, [
    [/black|white|grey|gray|charcoal|mono|ivory|silver/i, 'monochrome'],
    [/blue|teal|navy|cyan|ice|cool|green|emerald|sage/i, 'cool'],
    [/beige|cream|oat|taupe|sand|camel|neutral|earth|brown/i, 'neutral']
  ], 'warm');

  addC(accentColors, [
    ['Oxblood cherry leather pop', 'a subtle deep oxblood red accent grounding neutral tailoring', 'rich'],
    ['Champagne brushed-brass highlight', 'delicate muted champagne-gold hardware catching warm specular highlights', 'metallic'],
    ['Muted sage eucalyptus tint', 'calm desaturated sage green softening earthy neutral tones', 'soft'],
    ['Electric cobalt micro-detail', 'a sharp editorial pop of cobalt against monochrome styling', 'bold']
  ]);
  catByRules(accentColors, [
    [/gold|silver|brass|chrome|copper|bronze|metal/i, 'metallic'],
    [/pastel|blush|soft|muted|cream|lilac|sage/i, 'soft'],
    [/red|cobalt|bright|neon|vivid|electric/i, 'bold']
  ], 'rich');

  addC(footwear, [
    ['Pointed-toe espresso leather kitten heels', 'sleek low pointed-toe leather heels giving effortless tailored polish', 'heels'],
    ['Minimalist strappy black satin evening sandals', 'ultra-fine minimalist ankle-strap heels elongating the ankle cleanly', 'heels'],
    ['Worn-in retro off-white suede sneakers', 'authentic low-profile suede trainers adding relaxed off-duty contrast', 'casual'],
    ['Chunky lug-sole matte black chelsea boots', 'grounded architectural leather ankle boots with subtle matte sheen', 'boots'],
    ['Woven tan leather fisherman flat sandals', 'breezy artisanal leather flats suited for warm coastal and café scenes', 'flats']
  ]);
  catByRules(footwear, [
    [/heel|stiletto|pump|slingback|mule/i, 'heels'],
    [/boot|chelsea|combat/i, 'boots'],
    [/sneaker|trainer|running|tennis/i, 'casual']
  ], 'flats');

  addC(layering, [
    ['Oversized wool trench draped effortlessly on shoulders', 'a long tailored trench resting casually over the shoulders without arms in sleeves', 'outerwear'],
    ['Cropped boxy leather moto jacket over slip', 'a structured matte leather jacket contrasting delicate silk textures underneath', 'outerwear'],
    ['Fine cashmere sweater knotted loosely over shoulders', 'a relaxed preppy knit draped across the collarbone for effortless polish', 'knits'],
    ['Crisp open poplin shirt over fitted ribbed tank', 'an airy unbuttoned cotton overshirt framing minimal base layers', 'shirts']
  ]);
  catByRules(layering, [
    [/coat|trench|blazer|jacket|bomber|leather/i, 'outerwear'],
    [/sweater|cardigan|knit|vest|shawl/i, 'knits']
  ], 'shirts');

  addC(garmentDetail, [
    ['Hand-stitched tonal topstitching & horn buttons', 'refined artisanal topstitching paired with muted marbled horn buttons', 'tailoring'],
    ['Delicate eyelash lace trim peeking at hem', 'subtle tonal lace edging catching delicate directional light', 'delicate'],
    ['Architectural asymmetrical waist knot drape', 'sculpted knotted fabric gather creating crisp directional folds', 'drape']
  ]);
  catByRules(garmentDetail, [
    [/lace|embroid|bead|sequin|pearl|ruffle|sheer/i, 'delicate'],
    [/drape|pleat|ruched|twist|knot|gather|wrap/i, 'drape']
  ], 'tailoring');

  addC(eyewear, [
    ['Slim rimless titanium optical frames', 'minimalist featherlight rimless metal eyeglasses catching faint clean glint', 'optical'],
    ['Amber tortoiseshell oval sunglasses', 'vintage-inspired narrow oval tortoiseshell sunglasses perched softly on nose', 'sun'],
    ['Matte black sculpted cat-eye sun shades', 'sharp editorial cat-eye sunglasses adding crisp confident attitude', 'sun'],
    ['Warm rose-tinted 70s aviator wire frames', 'thin gold wire aviators with lightly translucent rose-amber lenses', 'sun']
  ]);
  catByRules(eyewear, [
    [/sunglass|shade|tinted|aviator|cat-eye/i, 'sun']
  ], 'optical');

  addC(bag, [
    ['Structured mini burgundy box clutch', 'a compact glossy oxblood structured bag carried casually in hand', 'evening'],
    ['Slouchy espresso suede shoulder hobo', 'a soft oversized suede bag draped comfortably beneath one arm', 'everyday'],
    ['Woven natural raffia market tote', 'an artisanal straw tote adding warm sunlit weekend texture', 'casual'],
    ['Quilted chain-strap evening pochette', 'a petite leather shoulder bag with delicate muted chain strap', 'evening']
  ]);
  catByRules(bag, [
    [/clutch|mini|evening|pochette/i, 'evening'],
    [/tote|canvas|raffia|straw|basket|beach/i, 'casual']
  ], 'everyday');

  // Beauty & Face expansions
  addC(nailStyle, [
    ['Sheer milky-pink clean glazed almond', 'delicate translucent milky-pink short-almond nails with mirror gloss', 'natural'],
    ['Classic deep cherry-noir glossy short square', 'rich dark oxblood-black lacquered short square nails', 'bold'],
    ['Bare buffed natural cuticle-oiled nails', 'ultra-clean unpolished natural nails gleaming softly with healthy sheen', 'natural'],
    ['Micro-tip minimalist French manicure', 'hairline crisp white tip over sheer warm beige base', 'classic']
  ]);
  catByRules(nailStyle, [
    [/red|noir|black|dark|bold|chrome|emerald|burgundy/i, 'bold'],
    [/french|classic|pearl/i, 'classic']
  ], 'natural');

  addC(lipLook, [
    ['Blurred rosewood satin tint', 'softly blotted muted rosewood stain with natural hydrated lip texture', 'natural'],
    ['High-gloss clear glass balm over natural tone', 'plush transparent lip oil catching clean specular highlights', 'gloss'],
    ['Velvet espresso-brick editorial matte', 'rich deep terracotta-brick matte lip with crisp soft-edged contour', 'bold'],
    ['Warm honey-nude lined pout', 'subtle neutral liner blended softly into creamy satin nude pigment', 'natural']
  ]);
  catByRules(lipLook, [
    [/gloss|oil|shine|balm|wet|plump/i, 'gloss'],
    [/red|berry|plum|wine|dark|bold|brick|burgundy/i, 'bold']
  ], 'natural');

  addC(eyeLook, [
    ['Smoked espresso tightline & lifted lashes', 'softly smudged dark brown pencil along upper lash line with wispy separated lashes', 'smoky'],
    ['Clean sunlit bare eyelid with curled lashes', 'minimalist unshadowed eyelid highlighting natural crease and crisp curled lashes', 'natural'],
    ['Sharp winged carbon-black kitten liner', 'clean precision flicked eyeliner subtly elongating the outer eye corner', 'liner'],
    ['Champagne micro-shimmer inner corner pop', 'delicate pearlescent champagne shimmer catching ambient light inside inner corners', 'shimmer']
  ]);
  catByRules(eyeLook, [
    [/liner|wing|cat-eye|graphic|flick/i, 'liner'],
    [/smoke|smoky|smudge|kohl|dark/i, 'smoky'],
    [/shimmer|glitter|gold|champagne|gloss/i, 'shimmer']
  ], 'natural');

  addC(browStyle, [
    ['Feathered brushed-up soap brows', 'softly laminated feathery hairs lifting upward with visible natural skin beneath', 'feathered'],
    ['Crisp sculpted soft-arch natural fill', 'clean refined arch balanced delicately with subtle hair-like strokes', 'sculpted'],
    ['Undone effortless straight Korean brow', 'soft low-arch straight brow lending calm youthful editorial balance', 'natural']
  ]);
  catByRules(browStyle, [
    [/feather|soap|lamina|fluff|bushy/i, 'feathered'],
    [/sculpt|arch|sharp|defined|bold/i, 'sculpted']
  ], 'natural');

  addC(complexion, [
    ['Fresh glass-skin dewy hydration with visible pores', 'authentic hydrated luminous skin retaining real micro-pores and natural sheen', 'dewy'],
    ['Soft velvet-matte editorial finish', 'balanced shine-controlled skin finish keeping natural texture alive', 'matte'],
    ['Sun-kissed freckled warmth with minimal concealer', 'warm healthy flush across nose bridge revealing authentic natural freckles', 'natural']
  ]);
  catByRules(complexion, [
    [/dewy|glow|glass|wet|luminous|radiant/i, 'dewy'],
    [/matte|velvet|powder|satin/i, 'matte']
  ], 'natural');

  // Pose, Attitude & Interaction expansions
  addC(stance, [
    ['Relaxed S-curve hip shift leaning weight back', 'effortless contrapposto weight shift creating natural graceful S-line posture', 'relaxed'],
    ['Grounded wide-shoulder power stance', 'poised balanced athletic stance exuding calm editorial confidence', 'confident'],
    ['Mid-pivot diagonal step turning torso 3/4', 'angled mid-turn stance introducing subtle dynamic flow', 'dynamic']
  ]);
  catByRules(stance, [
    [/walk|step|stride|turn|pivot|motion|dynamic/i, 'dynamic'],
    [/power|strong|tall|straight|confident|wide/i, 'confident']
  ], 'relaxed');

  addC(gaze, [
    ['Unflinching calm direct eye contact with lens', 'steady quiet direct gaze holding effortless magnetic presence', 'direct'],
    ['Soft downward reflection through lowered lashes', 'introspective eyes lowered gently toward ground or hand with calm poise', 'away'],
    ['Playful side-eye glance over outer cheekbone', 'coy sideways gaze tracking toward camera past angled shoulder', 'direct']
  ]);
  catByRules(gaze, [
    [/away|window|distance|down|off-camera|horizon|side/i, 'away']
  ], 'direct');

  addC(motion, [
    ['Hair whipping softly mid-turn in gentle breeze', 'subtle kinetic hair lift trailing gracefully behind a relaxed head turn', 'hair'],
    ['Slow unhurried walk with slight shutter blur', 'gentle authentic walking stride with micro-motion softness at hem and hands', 'walking'],
    ['Candid stillness between two effortless breaths', 'grounded quiet micro-stillness capturing raw natural calm', 'still']
  ]);
  catByRules(motion, [
    [/hair|wind|breeze|toss|sweep/i, 'hair'],
    [/walk|stride|run|step|turn|spin/i, 'walking']
  ], 'still');

  addC(interaction, [
    ['Resting fingertips lightly on coffee cup rim', 'casual unposed fingers wrapped softly around warm ceramic mug', 'props'],
    ['Tracing neckline or collarbone absentmindedly', 'delicate relaxed hand drifting along bare collarbone', 'self'],
    ['Adjusting sunglasses temple mid-glance', 'one hand lightly touching eyewear frame edge while smiling softly', 'props']
  ]);
  catByRules(interaction, [
    [/cup|glass|book|phone|bag|chair|wall|railing|table|glass|sunglass|mug/i, 'props']
  ], 'self');

  // Camera, Atmosphere & Film expansions
  addC(style, [
    ['Editorial 35mm Kodak Portra 400 candid', 'authentic analog medium-grain film aesthetic with warm skin fidelity and soft highlights', 'film'],
    ['Crisp minimalist Scandinavian lookbook', 'clean architectural modern fashion photography with restrained palette and sharp clarity', 'editorial'],
    ['High-contrast black-and-white Leica monochrome', 'timeless silver-gelatin monochrome tonal range with rich deep shadows', 'monochrome'],
    ['Direct-flash indie magazine afterparty', 'energetic unapologetic on-camera flash aesthetic with crisp shadows and spontaneous charm', 'editorial']
  ]);
  catByRules(style, [
    [/film|analog|35mm|kodak|portra|cinematic|vintage|retro/i, 'film'],
    [/black|white|mono|b&w/i, 'monochrome']
  ], 'editorial');

  addC(mood, [
    ['Effortless sunlit quiet luxury calm', 'understated serene warmth filled with unhurried ease', 'warm'],
    ['Magnetic moody after-dark tension', 'deep intimate nocturnal allure sculpted by pools of soft shadow', 'moody'],
    ['Playful spontaneous candid electricity', 'bright unscripted joy bursting with relaxed authentic warmth', 'bright']
  ]);
  catByRules(mood, [
    [/dark|moody|noir|drama|myster|sultry|brood/i, 'moody'],
    [/bright|happy|joy|playful|fresh|clean|light/i, 'bright']
  ], 'warm');

  addC(grade, [
    ['Warm creamy amber shadows with muted greens', 'balanced filmic grade preserving glowing lifelike skin tones and gentle highlight roll-off', 'warm'],
    ['Cool cinematic slate blues & crisp whites', 'refined Nordic desaturated cool grade with clean natural skin contrast', 'cool'],
    ['Rich high-contrast classic monochrome', 'silky silver-gelatin contrast retaining deep blacks and delicate midtone skin texture', 'mono']
  ]);
  catByRules(grade, [
    [/cool|blue|cyan|slate|teal|cold/i, 'cool'],
    [/black|white|mono|b&w|silver/i, 'mono']
  ], 'warm');

  addC(timeOfDay, [
    ['Soft misty blue-hour dawn', 'delicate cool pastel early-morning sky casting tranquil shadowless light', 'morning'],
    ['Late honey golden hour', 'low angled amber sun wrapping hair edges in glowing translucent warmth', 'golden'],
    ['Midnight sodium & neon street glow', 'atmospheric nocturnal city darkness punctuated by warm amber and cool neon pools', 'night']
  ]);
  catByRules(timeOfDay, [
    [/dawn|morning|early/i, 'morning'],
    [/golden|sunset|dusk|late|amber/i, 'golden'],
    [/night|midnight|evening|blue hour/i, 'night']
  ], 'day');

  addC(weather, [
    ['Light post-rain mist & glistening stone', 'fresh humid air leaving faint sheen across pavement and lush foliage', 'wet'],
    ['Soft bright overcast sky diffuser', 'cloud-softened giant skylight eliminating harsh shadows for flattering skin', 'soft'],
    ['Crisp coastal breeze lifting loose hair', 'fresh moving ocean air catching airy fabrics and fine stray wisps', 'windy']
  ]);
  catByRules(weather, [
    [/rain|wet|mist|fog|storm|drizzle/i, 'wet'],
    [/wind|breeze|gust/i, 'windy'],
    [/sun|clear|bright|hot|dry/i, 'clear']
  ], 'soft');

  addC(depth, [
    ['Creamy f/1.4 razor-shallow bokeh', 'subject locked in crisp optical sharpness while background melts into velvety orbs', 'shallow'],
    ['Balanced f/4 editorial context depth', 'subject sharply separated while surrounding architecture remains tastefully legible', 'balanced'],
    ['Deep f/11 crisp environmental storytelling', 'expansive sharp focus capturing both subject and rich surrounding setting clearly', 'deep']
  ]);
  catByRules(depth, [
    [/shallow|blur|bokeh|1\.2|1\.4|1\.8|2\.0/i, 'shallow'],
    [/deep|sharp|wide|8|11|16/i, 'deep']
  ], 'balanced');

  addC(focusDetail, [
    ['Razor eye-catchlight & natural micro-pores', 'pin-sharp iris catchlights paired with unretouched authentic skin texture', 'face'],
    ['Fine individual sunlit hair strands', 'crisp luminous edge definition resolving delicate flyaways and layered ends', 'hair'],
    ['Tactile fabric weave & matte skin contrast', 'rich macro material detail across silk, linen, leather, and bare skin', 'texture']
  ]);
  catByRules(focusDetail, [
    [/hair|strand|flyaway/i, 'hair'],
    [/fabric|weave|metal|jewelry|texture|detail/i, 'texture']
  ], 'face');

  addC(filmFeel, [
    ['Fine organic Kodak Portra 400 grain', 'subtle authentic photochemical grain adding warmth and tactile realism', 'color'],
    ['Subtle Cinestill 800T halation glow', 'delicate soft red halation around practical lamps and night highlights', 'night'],
    ['Crisp classic Ilford HP5 monochrome grain', 'expressive tactile black-and-white film grain preserving rich midtones', 'mono']
  ]);
  catByRules(filmFeel, [
    [/b&w|mono|ilford|tri-x|hp5/i, 'mono'],
    [/night|800|tungsten|halation|neon/i, 'night']
  ], 'color');

  addC(shotEnergy, [
    ['Quiet meditative stillness', 'calm hushed unhurried atmosphere suspended between breaths', 'calm'],
    ['Spontaneous kinetic mid-laugh burst', 'lively authentic movement glowing with genuine unscripted energy', 'dynamic'],
    ['Poised slow-burn editorial tension', 'confident controlled magnetism radiating quiet intentional power', 'editorial']
  ]);
  catByRules(shotEnergy, [
    [/calm|quiet|still|soft|serene|gentle/i, 'calm'],
    [/dynamic|fast|energy|motion|active|laugh|burst/i, 'dynamic']
  ], 'editorial');

  addC(setProps, [
    ['Half-empty ceramic espresso cup & linen napkin', 'subtle lived-in café tabletop accents anchoring candid realism', 'cafe'],
    ['Open hardbound art monograph & reading glasses', 'quiet intellectual lifestyle props resting casually nearby', 'home'],
    ['Vintage vinyl sleeve & low glowing amber lamp', 'warm analog evening interior props creating nostalgic depth', 'nightlife']
  ]);
  catByRules(setProps, [
    [/coffee|espresso|tea|cup|glass|wine|cocktail|mug/i, 'cafe'],
    [/lamp|candle|neon|record|vinyl|bar/i, 'nightlife']
  ], 'home');

  addC(placeDetail, [
    ['Sun-baked lime plaster with delicate shadow patterns', 'tactile matte plaster walls catching dappled branch shadows', 'interior'],
    ['Worn Parisian limestone & wrought-iron balustrade', 'authentic European stonework glowing softly with warm afternoon light', 'exterior'],
    ['Wet dark cobblestones reflecting warm café windows', 'rain-slicked historic street texture echoing amber evening spill', 'exterior']
  ]);
  catByRules(placeDetail, [
    [/street|stone|garden|wall|window|balcony|roof|beach|road|sky/i, 'exterior']
  ], 'interior');

  addC(sceneActivity, [
    ['Quiet morning espresso pause before leaving', 'unhurried everyday transitional stillness filled with natural warmth', 'daily'],
    ['Stepping out mid-stride toward evening lights', 'authentic moving editorial beat caught organically in passing', 'motion'],
    ['Leaning back between soft laughs in warm glow', 'intimate unscripted downtime radiating authentic human ease', 'candid']
  ]);
  catByRules(sceneActivity, [
    [/walk|stride|step|run|move|drive|ride/i, 'motion'],
    [/laugh|smile|talk|chat|relax|sit|lean/i, 'candid']
  ], 'daily');

  addC(locale, [
    ['Old-world Milan / Lake Como stone villa', 'refined Italian architectural heritage glowing with warm terracotta and cypress shadows', 'europe'],
    ['Quiet Tokyo Nakameguro backstreet café', 'minimalist Japanese cedar, concrete, and soft daylight calm', 'asia'],
    ['Heritage Mumbai Bandra / Colaba art-deco balcony', 'authentic South Asian coastal breeze, louvered shutters, and warm plaster charm', 'asia'],
    ['Lower Manhattan SoHo cast-iron loft', 'iconic sunlit industrial loft windows and warm exposed brick texture', 'americas']
  ]);
  catByRules(locale, [
    [/paris|milan|rome|london|europe|amalfi|riviera|greece|santorini|como/i, 'europe'],
    [/tokyo|kyoto|seoul|mumbai|delhi|goa|jaipur|bali|asia|india/i, 'asia']
  ], 'americas');

  addC(season, [
    ['Crisp golden autumn afternoon', 'warm muted foliage light with comfortable layered sweater atmosphere', 'cool'],
    ['Humid monsoon-washed green twilight', 'deep saturated foliage, fresh damp air, and shimmering stone', 'wet'],
    ['Sun-bleached effortless Mediterranean summer', 'bright honey sun, warm bare skin, and airy linen textures', 'warm']
  ]);
  catByRules(season, [
    [/winter|autumn|fall|cold|snow|cool/i, 'cool'],
    [/rain|monsoon|wet/i, 'wet']
  ], 'warm');

  addC(styleEra, [
    ['Late-90s minimalist Calvin-style editorial', 'restrained monochrome elegance, clean slip silhouettes, and honest film grain', '90s'],
    ['Sunlit 1970s Riviera analog nostalgia', 'warm honey tones, relaxed breezy tailoring, and effortless natural movement', 'vintage'],
    ['Contemporary quiet-luxury modern lookbook', 'sharp sculptural minimalism bathed in soft architectural daylight', 'modern']
  ]);
  catByRules(styleEra, [
    [/90s|y2k|2000/i, '90s'],
    [/70s|60s|80s|50s|vintage|retro/i, 'vintage']
  ], 'modern');

  // Lens, Composition, Framing categories
  addC(lens, [
    ['35mm Leica Summilux f/1.4 · Intimate environmental', 'authentic documentary 35mm perspective balancing subject and setting naturally', 'prime'],
    ['85mm Zeiss Otus f/1.4 · Creamy portrait compression', 'flattering telephoto compression wrapping features in velvety soft bokeh', 'portrait'],
    ['105mm macro f/2.8 · Ultra-sharp beauty & texture', 'clinical beauty macro rendering iris detail, fine strands, and real micro-pores', 'portrait']
  ]);
  catByRules(lens, [
    [/24|28|35|wide/i, 'prime'],
    [/70|85|90|105|135|macro|tele|portrait/i, 'portrait']
  ], 'standard');

  addC(composition, [
    ['Asymmetric negative-space editorial balance', 'subject anchored off-center allowing quiet architectural breathing room', 'editorial'],
    ['Intimate doorway / curtain frame-within-a-frame', 'natural foreground architectural edges gently cradling the subject', 'creative'],
    ['Balanced dead-center symmetrical poise', 'poised centered geometry emphasizing quiet intentional confidence', 'classic']
  ]);
  catByRules(composition, [
    [/center|symmetr|rule of thirds/i, 'classic'],
    [/frame|leading|diagonal|layer|depth/i, 'creative']
  ], 'editorial');

  addC(framing, [
    ['Tight collarbone-up intimate beauty crop', 'razor-close editorial portrait filling frame with face, jawline, and hair movement', 'close'],
    ['Dynamic knee-up three-quarter fashion frame', 'flattering three-quarter editorial framing showcasing garment flow and stance', 'medium'],
    ['Wide full-length architectural silhouette', 'expansive head-to-toe framing anchoring posture inside rich environment', 'full']
  ]);

  addC(outfitFit, [
    ['Sculpted second-skin tailored fit', 'clean close-cut lines skimming natural body contours effortlessly', 'fitted'],
    ['Architectural boxy oversized drape', 'relaxed deliberately oversized tailoring creating chic airy volume', 'relaxed']
  ]);
  catByRules(outfitFit, [
    [/tight|fitted|slim|bodycon|sculpt/i, 'fitted']
  ], 'relaxed');

  // Categorize the remaining 6 shared datasets so zero major dropdowns are flat
  catByRules(midriffStylings, [
    [/bare|exposed|crop|open|cutout|bikini|low-rise|navel/i, 'exposed'],
    [/tuck|high|cover|full|drape|belt/i, 'covered']
  ], 'balanced');

  catByRules(accessories, [
    [/earring|hoop|stud|drop|jhumka|cuff/i, 'earrings'],
    [/necklace|chain|pendant|choker|pearl|collar|lariat/i, 'necklaces'],
    [/ring|bracelet|bangle|watch|anklet|wrist/i, 'wrist_hands'],
    [/glass|sunglass|shade|eyewear|frame/i, 'eyewear'],
    [/bag|clutch|tote|scarf|hat|belt|clip|head/i, 'extras']
  ], 'minimal');

  catByRules(makeup, [
    [/bare|no makeup|minimal|clean|fresh|natural|dewy|glass/i, 'natural'],
    [/smoky|smokey|wing|liner|kohl|cat-eye|bold|dramatic|red|crimson|berry|dark|goth/i, 'bold'],
    [/glam|evening|luminous|glow|shimmer|bronze|gold|satin|soft glam/i, 'glam']
  ], 'editorial');

  catByRules(expression, [
    [/smile|laugh|grin|happy|joy|warm|cheer|beam|shy amused/i, 'smiling'],
    [/sultry|alluring|flirty|wink|lip-bite|smirk|coy|teas|seduc|pout|half-lidded|playful/i, 'flirty'],
    [/serene|calm|peace|dream|soft|tender|gentle|quiet|contemplat|distant/i, 'serene'],
    [/fierce|bold|intense|direct|confident|poise|serious|neutral|aloof|cool|stoic/i, 'editorial']
  ], 'candid');

  catByRules(gesture, [
    [/hair|ear|crown|strand|tuck|brush|sweep/i, 'hair'],
    [/chin|cheek|lip|face|neck|collarbone|throat|shoulder/i, 'face_neck'],
    [/hip|waist|pocket|lapel|sleeve|cuff|arm|fold/i, 'body']
  ], 'hands');

  catByRules(ponyStyle, [
    [/high|snatch|barbie|power|lift/i, 'high'],
    [/low|nape|sleek|chignon|wrapped/i, 'low'],
    [/half|bubble|braid|twist|messy|tousl|textured/i, 'textured']
  ], 'mid');
})();

// Dynamically synchronize every *_FAMILIES label count with actual dataset entries
(function syncFamilyCounts(){
  const pairs = [
    [HAIR_FAMILIES, hair, 'hair'],
    [OUTFIT_FAMILIES, outfit, 'outfit'],
    [TOP_FAMILIES, topPieces, 'topPiece'],
    [BOTTOM_FAMILIES, bottomPieces, 'bottomPiece'],
    [POSE_FAMILIES, pose, 'pose'],
    [SHOT_FAMILIES, framing, 'framing'],
    [SCENE_FAMILIES, background, 'background'],
    [LIGHTING_FAMILIES, lighting, 'lighting']
  ];
  pairs.forEach(([fams, arr, fieldId]) => {
    if (!Array.isArray(fams) || !Array.isArray(arr)) return;
    const counts = {};
    arr.forEach(item => {
      const k = (item && item.cat && item.cat !== 'General' && item.cat !== 'all') ? item.cat : getItemCategory(fieldId, item);
      if (k) counts[k] = (counts[k] || 0) + 1;
    });
    fams.forEach(f => {
      const cat = f.text;
      const n = cat === 'all' ? arr.length : (counts[cat] || 0);
      if (n > 0 && typeof f.label === 'string') {
        f.label = f.label.replace(/\(\d+\s+(options|variations|styles|choices)\)/i, `(${n} $1)`);
      }
    });
  });
})();

global.AfterglowDatasets = {
  O,
  makeOpts,
  expandOpts,
  expandCat,
  withAuto,
  addOptions,
  getItemCategory,
  outfits: outfit,
  HAIR_FAMILIES,
  hair,
  hairFaceCoverageOpts,
  OUTFIT_FAMILIES,
  outfit,
  TOP_FAMILIES,
  topPieces,
  BOTTOM_FAMILIES,
  bottomPieces,
  midriffStylings,
  faceObfuscModeOpts,
  bikeScenes,
  dateVenues,
  coupleInteractions,
  hairColor,
  hairFinish,
  outfitFit,
  accessories,
  makeup,
  pose,
  expression,
  gesture,
  framing,
  angle,
  lens,
  composition,
  background,
  lighting,
  style,
  mood,
  grade,
  aspect,
  quality,
  fringeDetail,
  parting,
  hairVolume,
  hairAccessories,
  neckline,
  sleeves,
  fabric,
  palette,
  footwear,
  layering,
  nailStyle,
  lipLook,
  eyeLook,
  stance,
  gaze,
  motion,
  interaction,
  setProps,
  timeOfDay,
  weather,
  depth,
  focusDetail,
  filmFeel,
  shotEnergy,
  ponyTailFallOpts,
  ponyTailEndOpts,
  ponyBaseHeightOpts,
  ponyBaseWrapOpts,
  ponyTailStyleOpts,
  sideSweepSideOpts,
  sideSweepFlipOpts,
  sideSweepEndOpts,
  sideSweepFinishOpts,
  POSE_FAMILIES,
  SHOT_FAMILIES,
  SCENE_FAMILIES,
  LIGHTING_FAMILIES,
  placeDetail,
  malePresenceOpts,
  maleInteractionOpts,
  browStyle,
  complexion,
  garmentDetail,
  accentColors,
  sceneActivity,
  cameraDistance,
  blurControl,
  cropRules,
  photoTexture,
  hairTexture,
  hairColorTechnique,
  ponyStyle,
  hairLength,
  styleEra,
  eyewear,
  bag,
  locale,
  season
};
})(window);