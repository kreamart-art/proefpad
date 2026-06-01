// Vooraf gevulde content voor Proefpad.
// Toon: nuchter-warm, geruststellend, begeleiding — geen medisch advies.
// Afgestemd op de richtlijnen van het Voedingscentrum (geen eigen medische claims).

// De ~9 hoofdallergenen. `key` wordt overal als groep-id gebruikt.
export const ALLERGENS = [
  {
    key: 'gluten',
    name: 'Gluten (tarwe)',
    sort: 1,
    intro:
      'Gluten zit in tarwe — en dus in brood, pasta en couscous. Je kunt het rond de start van vaste voeding aanbieden, bijvoorbeeld een stukje (volkoren)brood of wat havermoutpap. Begin met een klein beetje en bouw rustig op.',
    maintenance:
      'Blijf gluten daarna een paar keer per week aanbieden, zodat het vertrouwd blijft.',
    examples: 'volkorenbrood, havermout, pasta, couscous',
  },
  {
    key: 'ei',
    name: 'Ei',
    sort: 2,
    intro:
      'Bied ei goed verhit aan: hardgekookt en fijngeprakt, of als omelet. Begin met een klein beetje. Ei hoef je niet lang uit te stellen — vroeg en rustig introduceren mag.',
    maintenance: 'Geef ei daarna met enige regelmaat, zodat het op het menu blijft.',
    examples: 'hardgekookt ei, omelet, roerei',
  },
  {
    key: 'koemelk',
    name: 'Koemelk',
    sort: 3,
    intro:
      'Koemelk als product — volle yoghurt, kwark of een stukje kaas — kun je rond 6 maanden in kleine hoeveelheden aanbieden. Koemelk als drinkmelk volgt later; houd voor de melkvoeding de borst- of flesvoeding en de lijn van het Voedingscentrum aan.',
    maintenance: 'Houd zuivel daarna regelmatig op het menu, in kleine porties.',
    examples: 'volle yoghurt, kwark, kaas',
  },
  {
    key: 'pinda',
    name: 'Pinda',
    sort: 4,
    intro:
      'Bied pinda aan als gladde pindapasta, dun uitgesmeerd of door pap of yoghurt geroerd — nooit hele pinda’s of stukjes (verslikgevaar). Vroeg en regelmatig introduceren wordt aangeraden.',
    maintenance:
      'Geef pinda daarna een paar keer per week in kleine hoeveelheden, zodat de gewenning blijft.',
    examples: 'gladde 100% pindapasta, door de pap geroerd',
  },
  {
    key: 'noten',
    name: 'Noten',
    sort: 5,
    intro:
      'Boomnoten (hazelnoot, amandel, walnoot, cashew) bied je aan als fijne notenpasta of gemalen — nooit als hele noot of stukje (verslikgevaar). Begin met een klein beetje van één soort.',
    maintenance: 'Houd notenpasta daarna af en toe op het menu, zodat het vertrouwd blijft.',
    examples: 'amandelpasta, hazelnootpasta, fijngemalen noten',
  },
  {
    key: 'soja',
    name: 'Soja',
    sort: 6,
    intro:
      'Soja zit onder andere in tofu, sojayoghurt en edamame. Bied het zacht en geprakt of in kleine stukjes aan.',
    maintenance: 'Geef soja af en toe als afwisseling, om het vertrouwd te houden.',
    examples: 'tofu, sojayoghurt, edamame (geprakt)',
  },
  {
    key: 'vis',
    name: 'Vis',
    sort: 7,
    intro:
      'Bied vis goed gegaard en zonder graten aan, fijngeprakt. Vette vis zoals zalm of makreel is een mooie start. Begin met een klein beetje.',
    maintenance: 'Eén keer per week vis houdt het vertrouwd en hoort bij gevarieerd eten.',
    examples: 'zalm, makreel, gegaarde witvis (ontgraat)',
  },
  {
    key: 'schaaldieren',
    name: 'Schaal- en schelpdieren',
    sort: 8,
    intro:
      'Schaal- en schelpdieren (garnaal, mossel) bied je goed gegaard en fijngesneden aan. Het hoeft niet vroeg — een keertje op het menu is genoeg.',
    maintenance: 'Af en toe aanbieden is voldoende om het vertrouwd te houden.',
    examples: 'gegaarde garnaal, mossel (fijngesneden)',
  },
  {
    key: 'sesam',
    name: 'Sesam',
    sort: 9,
    intro:
      'Sesam bied je aan als tahin (sesampasta), dun uitgesmeerd of door een gerecht geroerd — niet als losse zaadjes (verslikgevaar). Begin klein.',
    maintenance: 'Houd tahin af en toe op het menu om de gewenning te bewaren.',
    examples: 'tahin (sesampasta), houmous',
  },
];

// FoodItem-catalogus. allergen verwijst naar een ALLERGENS.key (of null).
// age = minimale leeftijdsindicatie in maanden (richtlijn, geen deadline).
export const FOODS = [
  // --- Groente (zachte starters) ---
  { id: 'broccoli', name: 'Broccoli', category: 'groente', age: 4, emoji: '🥦',
    prep: 'Zacht gestoomd tot je het met een vork plet. Geef als hapklaar roosje (staafvorm) of als gladde pap. De lichte bitterheid is soms even wennen — herhaal gerust.' },
  { id: 'wortel', name: 'Wortel', category: 'groente', age: 4, emoji: '🥕',
    prep: 'Goed gaar koken of stomen en pletten. Van nature zoet en mild — vaak een fijne eerste smaak.' },
  { id: 'zoete-aardappel', name: 'Zoete aardappel', category: 'groente', age: 4, emoji: '🍠',
    prep: 'Gaar koken of roosteren en pletten tot pap. Zacht, zoet en makkelijk te happen.' },
  { id: 'courgette', name: 'Courgette', category: 'groente', age: 4, emoji: '🥒',
    prep: 'Gestoomd of gekookt en geprakt; schil mag er in het begin af. Heel mild van smaak.' },
  { id: 'bloemkool', name: 'Bloemkool', category: 'groente', age: 4, emoji: '🥬',
    prep: 'Zacht gekookt tot je het plet; als roosje of pap. Wat milder dan broccoli.' },
  { id: 'pompoen', name: 'Pompoen', category: 'groente', age: 4, emoji: '🎃',
    prep: 'Gaar en geprakt; van nature zoet en zacht. Mooi te mengen met andere groente.' },
  { id: 'pastinaak', name: 'Pastinaak', category: 'groente', age: 4, emoji: '🥔',
    prep: 'Gaar koken en pletten; zoetig en aards. Combineert mooi met wortel.' },
  { id: 'doperwt', name: 'Doperwt', category: 'groente', age: 6, emoji: '🟢',
    prep: 'Gekookt en geprakt of gepureerd. Door de velletjes soms wat draderig, dus goed prakken.' },
  { id: 'spinazie', name: 'Spinazie', category: 'groente', age: 6, emoji: '🥬',
    prep: 'Kort gekookt en fijngehakt of door een puree, in kleine hoeveelheden.' },
  { id: 'sperziebonen', name: 'Sperziebonen', category: 'groente', age: 6, emoji: '🫛',
    prep: 'Goed gaar koken en fijnsnijden of prakken.' },

  // --- Fruit ---
  { id: 'appel', name: 'Appel', category: 'fruit', age: 4, emoji: '🍎',
    prep: 'Gestoofd en geprakt is het zachtst; rauw geraspt kan zodra je kindje dat aankan. Van nature zoet.' },
  { id: 'peer', name: 'Peer', category: 'fruit', age: 4, emoji: '🍐',
    prep: 'Rijp en zacht; rauw geprakt of kort gestoofd. Mild en makkelijk.' },
  { id: 'banaan', name: 'Banaan', category: 'fruit', age: 4, emoji: '🍌',
    prep: 'Rijp en geprakt met een vork — geen bereiding nodig. Handig voor onderweg.' },
  { id: 'avocado', name: 'Avocado', category: 'fruit', age: 4, emoji: '🥑',
    prep: 'Rijp en geprakt; zacht en romig, een mooie vetbron. Geen bereiding nodig.' },
  { id: 'mango', name: 'Mango', category: 'fruit', age: 6, emoji: '🥭',
    prep: 'Rijp en geprakt of in zachte reepjes. Zoet en sappig.' },
  { id: 'perzik', name: 'Perzik', category: 'fruit', age: 6, emoji: '🍑',
    prep: 'Rijp, ontveld en geprakt of in zachte stukjes.' },
  { id: 'aardbei', name: 'Aardbei', category: 'fruit', age: 6, emoji: '🍓',
    prep: 'Rijp en geprakt of in dunne plakjes.' },
  { id: 'blauwe-bes', name: 'Blauwe bes', category: 'fruit', age: 8, emoji: '🫐',
    prep: 'Gehalveerd of geprakt — heel zijn ze rond en glad (verslikgevaar). Lekker door yoghurt.' },

  // --- Granen (gluten) ---
  { id: 'volkorenbrood', name: 'Volkorenbrood', category: 'granen', age: 6, allergen: 'gluten', emoji: '🍞',
    prep: 'Een stukje (in het begin zonder korst) of als soldaatjes. Bevat gluten — fijn om gluten mee te introduceren.' },
  { id: 'havermout', name: 'Havermout', category: 'granen', age: 6, allergen: 'gluten', emoji: '🥣',
    prep: 'Als pap gekookt met (borst- of fles)melk of water. Bevat gluten.' },
  { id: 'pasta', name: 'Pasta', category: 'granen', age: 8, allergen: 'gluten', emoji: '🍝',
    prep: 'Goed gaar gekookt, kleine vormpjes of fijngesneden. Bevat gluten.' },
  { id: 'couscous', name: 'Couscous', category: 'granen', age: 8, allergen: 'gluten', emoji: '🌾',
    prep: 'Gaar en zacht; kleine korrels, eventueel licht geprakt. Bevat gluten.' },
  { id: 'rijst', name: 'Rijst', category: 'granen', age: 6, emoji: '🍚',
    prep: 'Goed gaar en zacht gekookt. Bevat geen gluten — varieer met andere granen.' },

  // --- Zuivel (koemelk) ---
  { id: 'volle-yoghurt', name: 'Volle yoghurt', category: 'zuivel', age: 6, allergen: 'koemelk', emoji: '🥛',
    prep: 'Volle (Griekse) yoghurt zonder suiker; lekker met geprakt fruit. Bevat koemelk.' },
  { id: 'kwark', name: 'Volle kwark', category: 'zuivel', age: 6, allergen: 'koemelk', emoji: '🥛',
    prep: 'Volle kwark, eventueel met fruit. Bevat koemelk.' },
  { id: 'kaas', name: 'Kaas', category: 'zuivel', age: 8, allergen: 'koemelk', emoji: '🧀',
    prep: 'Milde kaas in kleine, dunne stukjes of geraspt. Bevat koemelk; houd porties klein i.v.m. zout.' },

  // --- Eiwit / allergeen-bronnen ---
  { id: 'gekookt-ei', name: 'Gekookt ei', category: 'eiwit', age: 6, allergen: 'ei', emoji: '🥚',
    prep: 'Hardgekookt en fijngeprakt, of als omelet. Goed verhit. Begin met een klein beetje.' },
  { id: 'pindapasta', name: 'Pindapasta', category: 'eiwit', age: 6, allergen: 'pinda', emoji: '🥜',
    prep: 'Gladde 100% pindapasta, dun uitgesmeerd of door pap/yoghurt geroerd. Nooit hele pinda’s.' },
  { id: 'amandelpasta', name: 'Amandelpasta', category: 'eiwit', age: 6, allergen: 'noten', emoji: '🌰',
    prep: 'Fijne amandel- of hazelnootpasta door pap of yoghurt. Nooit hele noten.' },
  { id: 'tahin', name: 'Tahin (sesampasta)', category: 'eiwit', age: 6, allergen: 'sesam', emoji: '🥣',
    prep: 'Dun uitgesmeerd of door een gerecht geroerd. Niet als losse zaadjes.' },
  { id: 'tofu', name: 'Tofu', category: 'eiwit', age: 8, allergen: 'soja', emoji: '🧊',
    prep: 'Zachte tofu geprakt of in kleine blokjes; kort gegaard. Bevat soja.' },
  { id: 'zalm', name: 'Zalm', category: 'eiwit', age: 6, allergen: 'vis', emoji: '🐟',
    prep: 'Goed gegaard, ontgraat en geprakt. Vette vis — een mooie start met vis.' },
  { id: 'garnaal', name: 'Garnaal', category: 'eiwit', age: 9, allergen: 'schaaldieren', emoji: '🦐',
    prep: 'Gegaard en fijngesneden. Hoeft niet vroeg op het menu.' },

  // --- Peulvruchten ---
  { id: 'linzen', name: 'Linzen', category: 'peulvrucht', age: 8, emoji: '🫘',
    prep: 'Goed gaar gekookt en geprakt; rode linzen zijn lekker zacht. Mooie ijzerbron.' },
  { id: 'kikkererwt', name: 'Kikkererwt', category: 'peulvrucht', age: 8, emoji: '🫘',
    prep: 'Goed gaar en geprakt, of als houmous (bevat vaak tahin/sesam).' },

  // --- Vlees ---
  { id: 'kip', name: 'Kip', category: 'vlees', age: 8, emoji: '🍗',
    prep: 'Goed gaar en heel fijn gehakt of gedraaid; eventueel door een puree. Mooie ijzerbron.' },
  { id: 'rundergehakt', name: 'Rundergehakt', category: 'vlees', age: 8, emoji: '🥩',
    prep: 'Goed gaar en fijn; door een groentepuree. Ijzerrijk.' },

  // --- Vetten ---
  { id: 'roomboter', name: 'Roomboter', category: 'vet', age: 6, emoji: '🧈',
    prep: 'Een klein klontje door de groente; geeft energie en smaak.' },
  { id: 'olijfolie', name: 'Olijfolie', category: 'vet', age: 6, emoji: '🫒',
    prep: 'Een scheutje door de puree; gezonde vetten.' },
];
