import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import Ionicons from '@expo/vector-icons/Ionicons';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { t, useLangue } from '../i18n';

export type Onglet = 'fiche' | 'rapport' | 'scanner' | 'parametre';

interface Props {
  onglet: Onglet;
  onChanger: (onglet: Onglet) => void;
  /** Ouvre l'ecran de creation de fiche. */
  onCreer: () => void;
  /**
   * Un agent principal supervise ses sous-agents mais ne vend pas lui-meme :
   * chez lui le bouton « + » est absent, comme la carte « Creer Fiche » de
   * l'accueil. Un bouton bien visible qui repondrait « interdit » serait pire
   * que pas de bouton.
   */
  afficherCreer: boolean;
}

const ONGLETS: { cle: Onglet; label: string; icone: keyof typeof Ionicons.glyphMap }[] = [
  { cle: 'fiche', label: 'Fiche', icone: 'document-text-outline' },
  { cle: 'rapport', label: 'Rapport', icone: 'stats-chart-outline' },
  { cle: 'scanner', label: 'Scanner', icone: 'camera-outline' },
  { cle: 'parametre', label: 'Parametre', icone: 'settings-outline' },
];

/** Hauteur du bouton rond, et part qui depasse au-dessus de la barre. */
const TAILLE_BOUTON = 58;
const DEPASSEMENT = 26;

export default function BarreNavigation({ onglet, onChanger, onCreer, afficherCreer }: Props) {
  useLangue(); // les onglets changent de langue sans redemarrage
  const insets = useSafeAreaInsets();

  const rendreOnglet = (o: (typeof ONGLETS)[number]) => {
    const actif = o.cle === onglet;
    const couleur = actif ? '#6c5ce7' : '#999';
    return (
      <TouchableOpacity key={o.cle} style={styles.onglet} onPress={() => onChanger(o.cle)}>
        <Ionicons name={o.icone} size={22} color={couleur} />
        <Text style={[styles.label, { color: couleur }]}>{t(o.label)}</Text>
      </TouchableOpacity>
    );
  };

  // Le bouton se glisse au MILIEU des onglets, pas a cote : deux a gauche,
  // deux a droite.
  const gauche = ONGLETS.slice(0, 2);
  const droite = ONGLETS.slice(2);

  return (
    // La reserve en haut de l'enveloppe contient la part du bouton qui
    // depasse. Sans elle, le bouton sortirait des limites de son parent et
    // Android le rognerait -- avec son ombre.
    <View style={[styles.enveloppe, afficherCreer && { paddingTop: DEPASSEMENT }]}>
      <View style={[styles.barre, { paddingBottom: Math.max(8, insets.bottom) }]}>
        {gauche.map(rendreOnglet)}
        {afficherCreer && <View style={styles.espaceBouton} />}
        {droite.map(rendreOnglet)}
      </View>

      {afficherCreer && (
        // box-none : la zone transparente laisse passer les touchers, seul le
        // rond les intercepte.
        <View pointerEvents="box-none" style={styles.zoneBouton}>
          <TouchableOpacity
            style={styles.boutonCreer}
            onPress={onCreer}
            accessibilityRole="button"
            accessibilityLabel={t('Creer Fiche')}
          >
            <Ionicons name="add" size={32} color="#fff" />
          </TouchableOpacity>
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  enveloppe: {
    backgroundColor: 'transparent',
  },
  barre: {
    flexDirection: 'row',
    borderTopWidth: 1,
    borderTopColor: '#eee',
    backgroundColor: '#fff',
    paddingBottom: 8,
    paddingTop: 6,
  },
  onglet: {
    flex: 1,
    alignItems: 'center',
    gap: 2,
  },
  // Meme largeur qu'un onglet : les quatre onglets restent repartis
  // regulierement de part et d'autre du bouton.
  espaceBouton: {
    flex: 1,
  },
  zoneBouton: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    alignItems: 'center',
  },
  boutonCreer: {
    width: TAILLE_BOUTON,
    height: TAILLE_BOUTON,
    borderRadius: TAILLE_BOUTON / 2,
    backgroundColor: '#6c5ce7',
    alignItems: 'center',
    justifyContent: 'center',
    // Le lisere blanc detache le rond de la barre quand il la chevauche.
    borderWidth: 4,
    borderColor: '#fff',
    shadowColor: '#6c5ce7',
    shadowOpacity: 0.4,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 4 },
    elevation: 6,
  },
  label: {
    fontSize: 11,
    fontWeight: '600',
  },
});
