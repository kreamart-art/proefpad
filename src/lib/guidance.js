// Microcopy-bibliotheek — letterlijk afgestemd op de merkgids.
// Nuchter-warm, geruststellend, "begeleiding, geen medisch advies".

export const DISCLAIMER =
  'Proefpad biedt begeleiding, geen medisch advies. Bij zorgen over de gezondheid van je kindje neem je contact op met je consultatiebureau of huisarts.';

export const TAGLINE = 'Stap voor stap, smaak voor smaak.';

export const COPY = {
  welkom: 'Welkom op het pad. Laten we samen bijhouden wat je kindje allemaal ontdekt.',
  legeProeflijst:
    'Het pad begint hier. Leg het eerste hapje vast — daarna zie je de route groeien.',
  geenHaast: 'Nog niet geproefd? Geen haast. Ieder kindje heeft z’n eigen tempo.',
  deelprofiel:
    'Deel het pad met oppas, opvang of opa en oma — zo weten zij in één oogopslag wat je kindje lust en waar op te letten.',
  offline:
    'Even geen verbinding. Je hebt niets verloren — we bewaren het en synchroniseren zodra je weer online bent.',
};

// Reactie-feedback direct na het loggen (zie guardrails).
export function reactionFeedback(reaction, foodName) {
  if (reaction === 'opvallend') {
    return {
      tone: 'opvallend',
      title: 'Genoteerd.',
      body:
        'Bij een opvallende reactie is het verstandig om contact op te nemen met je huisarts of consultatiebureau. Zij kunnen met je meekijken.',
      referral: true,
    };
  }
  if (reaction === 'mild') {
    return {
      tone: 'mild',
      title: 'Genoteerd.',
      body:
        'Lichte reacties komen vaak voor. Houd het rustig in de gaten; twijfel je, dan is je consultatiebureau of huisarts er voor je.',
      referral: false,
    };
  }
  return {
    tone: 'geen',
    title: 'Genoteerd.',
    body: `Nieuwe stap: ${foodName}. Goed bezig!`,
    referral: false,
  };
}

export function allergenMilestone(allergenName) {
  return `Mooi — ${allergenName} is binnen. Dat is er weer eentje van de negen.`;
}

export function maintenanceReminder(allergenName) {
  return `${allergenName} is alweer even geleden. Een herhaling helpt om het vertrouwd te houden — als het uitkomt.`;
}

export const REACTION_LABELS = { geen: 'Geen reactie', mild: 'Milde reactie', opvallend: 'Opvallende reactie' };
export const REACTION_KIND_LABELS = { huid: 'Huid', spijsvertering: 'Spijsvertering', anders: 'Anders' };
export const STATUS_LABELS = { nog_niet: 'Nog niet', geintroduceerd: 'Geïntroduceerd', onderhouden: 'Onderhouden' };
export const RISK_LABELS = { ja: 'Ja', nee: 'Nee', weet_niet: 'Weet ik niet' };
export const GENDER_LABELS = { jongen: 'Jongen', meisje: 'Meisje', onbekend: 'Zeg ik liever niet' };
