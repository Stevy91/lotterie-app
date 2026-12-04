/**
 * Kreyol ayisyen. La cle est la phrase FRANCAISE telle qu'elle est ecrite
 * dans l'ecran : voir i18n.ts.
 *
 * Une phrase absente d'ici reste en francais a l'ecran. On peut donc traduire
 * par morceaux, et completer ce fichier sans toucher au reste du code.
 *
 * Les accents du kreyol sont conserves : ils sont affiches a l'ecran, pas
 * imprimes sur le papier thermique (l'impression, elle, passe par
 * SANS_ACCENT -- voir pilotes/escpos.ts).
 */
export const KREYOL: Record<string, string> = {
  // --- Barre du bas et navigation ---------------------------------------
  Fiche: 'Fich',
  Rapport: 'Rapò',
  Scanner: 'Eskane',
  Parametre: 'Reglaj',

  // --- Accueil et menus --------------------------------------------------
  'Compte $': 'Kont $',
  'Tirage Disponible': 'Tiraj ki disponib',
  'Numero Gagnant': 'Nimewo ki genyen',
  'Ma commission': 'Komisyon mwen',
  Imprimante: 'Enprimant',
  Langue: 'Lang',
  'Nom compagnie:': 'Non konpayi:',
  'Text fiche:': 'Tèks fich:',
  'Ton logo actuel :': 'Logo w kounye a :',
  'Mariage Gratuit': 'Mariaj Gratis',
  gratis: 'gratis',

  // --- Ecran de vente ----------------------------------------------------
  Boule: 'Boul',
  'Boule 1': 'Boul 1',
  'Boule 2': 'Boul 2',
  Mise: 'Miz',
  Entrer: 'Antre',
  Valider: 'Valide',
  Annuler: 'Anile',
  Enregistrer: 'Anrejistre',
  'Chargement...': 'Y ap chaje...',
  'Selectionne au moins une loterie.': 'Chwazi omwen yon lotri.',
  'Aucun numero saisi pour cette zone.': 'Pa gen nimewo pou zòn sa a.',
  'Modifier la ligne': 'Chanje liy nan',
  'Nouveau montant pour toute la zone': 'Nouvo montan pou tout zòn nan',
  Total: 'Total',
  Solde: 'Balans',

  // --- Rejeu -------------------------------------------------------------
  Rejouer: 'Rejwe',
  'Rejouer cette fiche': 'Rejwe fich sa a',
  'Modifier avant de rejouer': 'Chanje anvan ou rejwe',
  'Print fiche': 'Enprime fich',
  Supprimer: 'Efase',
  Payer: 'Peye',
  'Fiche rejouee': 'Fich rejwe',
  'Imprimer maintenant ?': 'Enprime kounye a ?',
  Imprimer: 'Enprime',
  'Plus tard': 'Pita',

  // --- Titres d'alerte ---------------------------------------------------
  Attention: 'Atansyon',
  'Montant invalide': 'Montan an pa bon',
  'Numero invalide': 'Nimewo a pa bon',
  '2e numero invalide': '2yèm nimewo a pa bon',
  'Fiche vide': 'Fich la vid',
  'Aucune zone': 'Pa gen zòn',
  'Aucune zone ouverte': 'Pa gen zòn ki ouvè',
  'Aucune fiche': 'Pa gen fich',
  'Aucun rapport': 'Pa gen rapò',
  'Aucun resultat': 'Pa gen rezilta',
  'Aucun type de jeu': 'Pa gen tip jwèt',
  'Pas assez de numeros': 'Pa gen ase nimewo',
  'Pas de connexion internet': 'Pa gen entènèt',
  'Impression impossible': 'Enpresyon an pa mache',
  'Permission requise': 'Pèmisyon nesesè',
  'Zone fermee': 'Zòn nan fèmen',
  'Bientot disponible': 'L ap vini talè',
  'Annuler la fiche': 'Anile fich la',
  'Supprimer la fiche': 'Efase fich la',
  Oui: 'Wi',
  Non: 'Non',
  OK: 'OK',

  // --- Ecran imprimante --------------------------------------------------
  Automatique: 'Otomatik',
  Actualiser: 'Aktyalize',
  'Page de test': 'Paj tès',
  "L'imprimante du terminal, si elle existe.": 'Enprimant terminal la, si li genyen youn.',
  'Aucun appareil appaire': 'Pa gen aparèy ki konekte',
  'Permission Bluetooth refusee': 'Pèmisyon Bluetooth refize',
  'Test envoye': 'Tès la pati',
};
