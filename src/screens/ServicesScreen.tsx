import React, { useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  StyleSheet,
  TouchableOpacity,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Feather } from '@expo/vector-icons';
import { COLORS, SPACING, RADIUS } from '../theme';

const SERVICES = [
  {
    id: 1,
    icon: 'monitor',
    title: 'Développement Web',
    color: '#00C8FF',
    desc: 'Nous concevons des sites web sur mesure, adaptés à vos besoins, pour promouvoir votre entreprise en ligne. WooCommerce, PrestaShop, applications web personnalisées.',
    tags: ['WordPress', 'WooCommerce', 'PrestaShop', 'React'],
  },
  {
    id: 2,
    icon: 'smartphone',
    title: 'Développement Mobile',
    color: '#7C4DFF',
    desc: 'Applications iOS et Android natives et cross-platform. Nous créons des expériences mobiles fluides et performantes pour vos clients.',
    tags: ['React Native', 'iOS', 'Android', 'Expo'],
  },
  {
    id: 3,
    icon: 'trending-up',
    title: 'Stratégie Digitale & CM',
    color: '#FF5F2E',
    desc: 'Nous développons des stratégies digitales sur mesure, y compris la gestion de vos médias sociaux, pour maximiser votre visibilité en ligne.',
    tags: ['Social Media', 'Contenu', 'Communauté', 'Analytics'],
  },
  {
    id: 4,
    icon: 'share-2',
    title: 'Marketing des Médias Sociaux',
    color: '#00E676',
    desc: 'Augmentez votre visibilité et vos ventes grâce à une présence dynamique sur les réseaux sociaux. Facebook, Instagram, LinkedIn, TikTok.',
    tags: ['Facebook', 'Instagram', 'LinkedIn', 'TikTok'],
  },
  {
    id: 5,
    icon: 'search',
    title: 'Référencement SEO',
    color: '#FFD740',
    desc: 'Améliorez votre classement sur les moteurs de recherche avec notre expertise en référencement. Audit SEO, optimisation on-page et off-page.',
    tags: ['SEO', 'Google', 'Audit', 'Backlinks'],
  },
  {
    id: 6,
    icon: 'package',
    title: 'ERP & Solutions Métier',
    color: '#FF4081',
    desc: 'Notre solution ERP révolutionne vos ventes en automatisant et en optimisant les processus, de la génération de leads à la gestion des stocks.',
    tags: ['Odoo', 'Gestion', 'Stocks', 'CRM'],
  },
  {
    id: 7,
    icon: 'pen-tool',
    title: 'Design & Innovation',
    color: '#40C4FF',
    desc: 'Nous créons des designs modernes et conviviaux tout en intégrant des innovations technologiques pour améliorer l\'expérience de vos utilisateurs.',
    tags: ['UI/UX', 'Branding', 'Figma', 'Motion'],
  },
  {
    id: 8,
    icon: 'users',
    title: 'Accompagnement & Conseil',
    color: '#EEFF41',
    desc: 'Notre équipe d\'experts vous guide à travers chaque étape de votre projet web, en fournissant des conseils stratégiques et techniques.',
    tags: ['Audit', 'Conseil', 'Stratégie', 'Formation'],
  },
  {
    id: 9,
    icon: 'tool',
    title: 'Maintenance & Évolution',
    color: '#B2FF59',
    desc: 'Nous prenons en charge la maintenance technique continue de votre site web et travaillons à son évolution pour répondre à vos besoins changeants.',
    tags: ['Support', 'Updates', 'Backup', 'Sécurité'],
  },
  {
    id: 10,
    icon: 'award',
    title: 'Sponsoring',
    color: '#FF9100',
    desc: 'Maximisez votre visibilité et votre impact en établissant des partenariats stratégiques avec notre expertise en sponsoring.',
    tags: ['Partenariats', 'Visibilité', 'ROI', 'Marque'],
  },
];

export default function ServicesScreen() {
  const [expanded, setExpanded] = useState<number | null>(null);

  return (
    <SafeAreaView style={styles.safe}>
      <ScrollView style={styles.scroll} showsVerticalScrollIndicator={false}>

        {/* Header */}
        <View style={styles.header}>
          <Text style={styles.label}>NOS SERVICES</Text>
          <Text style={styles.title}>Des solutions{'\n'}sur mesure</Text>
          <Text style={styles.sub}>
            Tout ce dont vous avez besoin pour développer votre présence digitale.
          </Text>
        </View>

        {/* Services List */}
        <View style={styles.list}>
          {SERVICES.map((s) => {
            const isOpen = expanded === s.id;
            return (
              <TouchableOpacity
                key={s.id}
                style={[styles.card, isOpen && styles.cardOpen]}
                onPress={() => setExpanded(isOpen ? null : s.id)}
                activeOpacity={0.85}
              >
                <View style={styles.cardHeader}>
                  <View style={[styles.iconBox, { backgroundColor: s.color + '22' }]}>
                    <Feather name={s.icon as any} size={20} color={s.color} />
                  </View>
                  <Text style={styles.cardTitle}>{s.title}</Text>
                  <Feather
                    name={isOpen ? 'chevron-up' : 'chevron-down'}
                    size={18}
                    color={COLORS.textMuted}
                  />
                </View>

                {isOpen && (
                  <View style={styles.cardBody}>
                    <View style={[styles.divider, { backgroundColor: s.color + '44' }]} />
                    <Text style={styles.cardDesc}>{s.desc}</Text>
                    <View style={styles.tags}>
                      {s.tags.map((tag, i) => (
                        <View key={i} style={[styles.tag, { borderColor: s.color + '55' }]}>
                          <Text style={[styles.tagText, { color: s.color }]}>{tag}</Text>
                        </View>
                      ))}
                    </View>
                  </View>
                )}
              </TouchableOpacity>
            );
          })}
        </View>

        <View style={{ height: SPACING.xxl }} />
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: COLORS.background },
  scroll: { flex: 1 },

  header: {
    paddingHorizontal: SPACING.lg,
    paddingTop: SPACING.xl,
    paddingBottom: SPACING.lg,
  },
  label: { fontSize: 11, fontWeight: '700', color: COLORS.accent, letterSpacing: 2, marginBottom: 8 },
  title: { fontSize: 34, fontWeight: '900', color: COLORS.text, lineHeight: 40, marginBottom: 10 },
  sub: { fontSize: 14, color: COLORS.textSub, lineHeight: 22 },

  list: { paddingHorizontal: SPACING.lg, gap: SPACING.sm },

  card: {
    backgroundColor: COLORS.card,
    borderRadius: RADIUS.md,
    borderWidth: 1,
    borderColor: COLORS.border,
    padding: SPACING.md,
  },
  cardOpen: {
    borderColor: COLORS.accentBorder,
    backgroundColor: COLORS.surfaceElevated,
  },
  cardHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: SPACING.md,
  },
  iconBox: {
    width: 42,
    height: 42,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  cardTitle: { flex: 1, fontSize: 14, fontWeight: '700', color: COLORS.text },

  cardBody: { marginTop: SPACING.md },
  divider: { height: 1, marginBottom: SPACING.md },
  cardDesc: { fontSize: 13, color: COLORS.textSub, lineHeight: 20, marginBottom: SPACING.md },
  tags: { flexDirection: 'row', flexWrap: 'wrap', gap: 6 },
  tag: {
    borderWidth: 1,
    borderRadius: 999,
    paddingHorizontal: 10,
    paddingVertical: 4,
    backgroundColor: 'rgba(255,255,255,0.04)',
  },
  tagText: { fontSize: 11, fontWeight: '600' },
});
