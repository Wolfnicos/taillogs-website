/**
 * "Use your own tag" page (shop.html). EN and FR copy; every other language falls back to EN.
 * home-translations.js (also loaded) supplies the shared home2.* keys used in the header,
 * footer, cookie banner and the finder cards.
 */
const tagPageCopy = { en: {
  "tag.crumb": "Your own tag",
  "tag.badge": "No tag to buy from us",
  "tag.h1a": "Use your own tag.",
  "tag.h1b": "Any NFC tag or a printed QR.",
  "tag.sub": "PetNudge doesn't sell tags. Print your pet's QR code at home, or program a standard NFC tag you already own or buy anywhere. It takes about two minutes.",
  "tag.cta.guide": "Read the guide",
  "tag.guide.label": "The guide",
  "tag.guide.title": "Use your own tag in two minutes",
  "tag.o1.t": "Option 1: print the QR code",
  "tag.o1.d": "In PetNudge, open the Tag tab, share the QR code and print it. Cut it out, slip it into a clear waterproof tag holder and clip it to the collar.",
  "tag.o2.t": "Option 2: an NFC tag",
  "tag.o2.d": "Any tag labelled NTAG213, NTAG215 or NTAG216 works. In PetNudge, open Tag, tap \"Program / re-program the tag\" and hold the top of your iPhone against it.",
  "tag.o3.t": "Test it",
  "tag.o3.d": "Scan the tag with another phone. You should see your pet's profile and a call button.",
  "tag.access": "Creating a tag is part of the free trial and PetNudge Pro. Once it's set up, the tag and Lost Mode keep working for free.",
  "tag.choose.label": "Choosing an NFC tag",
  "tag.choose.title": "What to look for",
  "tag.c1.t": "NTAG213, NTAG215 or NTAG216",
  "tag.c1.d": "These NFC chips hold far more than the short link PetNudge writes, and every recent phone reads them.",
  "tag.c2.t": "Waterproof, with a ring hole",
  "tag.c2.d": "An epoxy or silicone tag survives rain, baths and muddy walks, and the hole lets you attach it to the collar ring.",
  "tag.c3.t": "\"Anti-metal\" for metal collars",
  "tag.c3.d": "Metal blocks NFC. If the tag sits on a metal plate or buckle, choose one sold as anti-metal or on-metal.",
  "tag.c4.t": "Not locked",
  "tag.c4.d": "PetNudge can't write to a tag that was locked as read-only. Buy blank, writable tags.",
  "tag.finder.label": "If your pet goes missing",
  "tag.finder.title": "What the person who finds them sees",
  "tag.faq.1.q": "Do I need to buy a tag from PetNudge?",
  "tag.faq.1.a": "No. PetNudge sells no tags. Print the QR code from the app, or program any standard NFC tag such as an NTAG215.",
  "tag.faq.2.q": "Which phones can read the tag?",
  "tag.faq.2.a": "Any smartphone camera reads the QR code. Most recent iPhones and Android phones read NFC tags with a tap.",
  "tag.faq.3.q": "I bought a PetNudge medal before. Does it still work?",
  "tag.faq.3.a": "Yes. Medals sold earlier keep opening your pet’s profile, and Lost Mode works on them as before.",
  "tag.rel.title": "Keep exploring",
  "tag.rel1.t": "Lost pet: the first steps to take",
  "tag.rel1.d": "What to do in the first hours.",
  "tag.rel2.t": "Found a lost pet? What to do",
  "tag.rel2.d": "How to get a stray pet back home.",
  "tag.rel3.t": "Everything PetNudge does",
  "tag.rel3.d": "Health record, reminders, AI help and more.",
  "tag.rel4.t": "Pet vaccine tracker and reminders",
  "tag.rel4.d": "Every vaccine with its due date."
}, fr: {
  "tag.crumb": "Votre propre tag",
  "tag.badge": "Aucun tag à nous acheter",
  "tag.h1a": "Utilisez votre propre tag.",
  "tag.h1b": "N'importe quel tag NFC ou un QR imprimé.",
  "tag.sub": "PetNudge ne vend pas de tags. Imprimez le QR code de votre animal chez vous, ou programmez un tag NFC standard que vous avez déjà ou que vous achetez où vous voulez. Comptez environ deux minutes.",
  "tag.cta.guide": "Lire le guide",
  "tag.guide.label": "Le guide",
  "tag.guide.title": "Votre propre tag en deux minutes",
  "tag.o1.t": "Option 1 : imprimez le QR code",
  "tag.o1.d": "Dans PetNudge, ouvrez l'onglet Médaille, partagez le QR code et imprimez-le. Découpez-le, glissez-le dans un porte-étiquette étanche et accrochez-le au collier.",
  "tag.o2.t": "Option 2 : un tag NFC",
  "tag.o2.d": "Tout tag marqué NTAG213, NTAG215 ou NTAG216 convient. Dans PetNudge, ouvrez Médaille, touchez « Programmer / re-programmer la médaille » et approchez le haut de votre iPhone.",
  "tag.o3.t": "Testez",
  "tag.o3.d": "Scannez le tag avec un autre téléphone. Vous devez voir le profil de votre animal et un bouton d'appel.",
  "tag.access": "La création du tag fait partie de l'essai gratuit et de PetNudge Pro. Une fois configuré, le tag et le Mode Perdu restent gratuits.",
  "tag.choose.label": "Choisir un tag NFC",
  "tag.choose.title": "Ce qu’il faut vérifier",
  "tag.c1.t": "NTAG213, NTAG215 ou NTAG216",
  "tag.c1.d": "Ces puces NFC contiennent bien plus que le lien court écrit par PetNudge, et tous les téléphones récents les lisent.",
  "tag.c2.t": "Étanche, avec un anneau",
  "tag.c2.d": "Un tag en époxy ou en silicone résiste à la pluie, aux bains et aux balades boueuses, et l'anneau se fixe au collier.",
  "tag.c3.t": "« Anti-métal » pour les colliers en métal",
  "tag.c3.d": "Le métal bloque le NFC. Si le tag est posé sur une plaque ou une boucle en métal, choisissez un modèle vendu comme anti-métal.",
  "tag.c4.t": "Non verrouillé",
  "tag.c4.d": "PetNudge ne peut pas écrire sur un tag verrouillé en lecture seule. Achetez des tags vierges et inscriptibles.",
  "tag.finder.label": "Si votre animal se perd",
  "tag.finder.title": "Ce que voit la personne qui le trouve",
  "tag.faq.1.q": "Dois-je acheter un tag chez PetNudge ?",
  "tag.faq.1.a": "Non. PetNudge ne vend aucun tag. Imprimez le QR code depuis l'app, ou programmez n'importe quel tag NFC standard, par exemple un NTAG215.",
  "tag.faq.2.q": "Quels téléphones peuvent lire le tag ?",
  "tag.faq.2.a": "L'appareil photo de n'importe quel smartphone lit le QR code. La plupart des iPhone et Android récents lisent les tags NFC d'un simple contact.",
  "tag.faq.3.q": "J'ai acheté une médaille PetNudge avant. Fonctionne-t-elle toujours ?",
  "tag.faq.3.a": "Oui. Les médailles vendues auparavant ouvrent toujours le profil de votre animal, et le Mode Perdu fonctionne comme avant.",
  "tag.rel.title": "Pour aller plus loin",
  "tag.rel1.t": "Animal perdu : les premiers réflexes",
  "tag.rel1.d": "Que faire dans les premières heures.",
  "tag.rel2.t": "Vous avez trouvé un animal perdu ?",
  "tag.rel2.d": "Comment aider un animal à rentrer chez lui.",
  "tag.rel3.t": "Tout ce que fait PetNudge",
  "tag.rel3.d": "Carnet de santé, rappels, aide IA et plus.",
  "tag.rel4.t": "Suivi et rappels de vaccins",
  "tag.rel4.d": "Chaque vaccin avec sa date."
} };

document.addEventListener('DOMContentLoaded', () => {
  const t = window.translations;
  if (!t) return;
  Object.keys(t).forEach(lang => {
    Object.keys(tagPageCopy.en).forEach(key => {
      t[lang][key] = (tagPageCopy[lang] && tagPageCopy[lang][key]) || tagPageCopy.en[key];
    });
  });
  const lang = t[document.documentElement.lang] ? document.documentElement.lang : 'en';
  document.querySelectorAll('[data-i18n^="tag."]').forEach(el => {
    const v = t[lang][el.dataset.i18n];
    if (v && el.textContent !== v) el.textContent = v;
  });
});
