import React from 'react';
import {
  View,
  Text,
  ScrollView,
  StyleSheet,
  TouchableOpacity,
  Linking,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Feather } from '@expo/vector-icons';
import { COLORS, SPACING, RADIUS, SHADOWS } from '../theme';

const FORMATIONS = [
  {
    id: 1,
    icon: 'code',
    color: '#00C8FF',
    title: 'Développement Web Fullstack',
    duration: '3 mois',
    level: 'Débutant → Pro',
    desc: 'Maîtrisez HTML, CSS, JavaScript, React et Node.js. Créez vos propres projets web de A à Z.',
    modules: ['HTML/CSS Fondamentaux', 'JavaScript ES6+', 'React.js', 'Node.js & APIs', 'Bases de données'],
    price: 'Sur devis',
  },
  {
    id: 2,
    icon: 'trending-up',
    color: '#FF5F2E',
    title: 'Marketing Digital & SEO',
    duration: '6 semaines',
    level: 'Tous niveaux',
    desc: 'Apprenez les bases du marketing digital, le référencement SEO, et la gestion des campagnes publicitaires.',
    modules: ['SEO Technique', 'Google Ads', 'Facebook Ads', 'Analytics', 'Email Marketing'],
    price: 'Sur devis',
  },
  {
    id: 3,
    icon: 'share-2',
    color: '#7C4DFF',
    title: 'Community Management',
    duration: '4 semaines',
    level: 'Débutant',
    desc: 'Gérez efficacement les réseaux sociaux de votre entreprise. Créez du contenu engageant et développez votre communauté.',
    modules: ['Stratégie Social Media', 'Création de Contenu', 'Canva & Design', 'Instagram Pro', 'Reporting'],
    price: 'Sur devis',
  },
  {
    id: 4,
    icon: 'pen-tool',
    color: '#FFD740',
    title: 'Design UI/UX & Branding',
    duration: '8 semaines',
    level: 'Intermédiaire',
    desc: 'Créez des interfaces utilisateur modernes avec Figma. Maîtrisez les principes du design et du branding.',
    modules: ['Principes UX', 'Figma Avancé', 'Prototypage', 'Design System', 'Portfolio'],
    price: 'Sur devis',
  },
];

const WHY_US = [
  { icon: 'user-check', text: 'Formateurs experts en activité' },
  { icon: 'briefcase', text: 'Projets réels en entreprise' },
  { icon: 'award', text: 'Certification à la fin du parcours' },
  { icon: 'headphones', text: 'Support après formation' },
];

export default function FormationScreen() {
  return (
    <SafeAreaView style={styles.safe}>
      <ScrollView style={styles.scroll} showsVerticalScrollIndicator={false}>

        {/* Header */}
        <View style={styles.header}>
          <Text style={styles.label}>FORMATIONS</Text>
          <Text style={styles.title}>Investissez dans{'\n'}vos compétences</Text>
          <Text style={styles.sub}>
            Des formations pratiques, dispensées par des experts du digital en activité.
          </Text>
        </View>

        {/* Why Us */}
        <View style={styles.whyRow}>
          {WHY_US.map((w, i) => (
            <View key={i} style={styles.whyCard}>
              <View style={styles.whyIcon}>
                <Feather name={w.icon as any} size={16} color={COLORS.accent} />
              </View>
              <Text style={styles.whyText}>{w.text}</Text>
            </View>
          ))}
        </View>

        {/* Formations */}
        <View style={styles.list}>
          {FORMATIONS.map((f) => (
            <View key={f.id} style={styles.card}>
              {/* Card Header */}
              <View style={styles.cardTop}>
                <View style={[styles.iconBox, { backgroundColor: f.color + '22' }]}>
                  <Feather name={f.icon as any} size={22} color={f.color} />
                </View>
                <View style={styles.cardMeta}>
                  <Text style={[styles.duration, { color: f.color }]}>
                    ⏱ {f.duration}  ·  📊 {f.level}
                  </Text>
                </View>
              </View>

              <Text style={styles.cardTitle}>{f.title}</Text>
              <Text style={styles.cardDesc}>{f.desc}</Text>

              {/* Modules */}
              <View style={styles.modulesWrap}>
                <Text style={styles.modulesLabel}>PROGRAMME</Text>
                {f.modules.map((m, i) => (
                  <View key={i} style={styles.moduleRow}>
                    <View style={[styles.moduleDot, { backgroundColor: f.color }]} />
                    <Text style={styles.moduleText}>{m}</Text>
                  </View>
                ))}
              </View>

              {/* CTA */}
              <TouchableOpacity
                style={[styles.cardBtn, { backgroundColor: f.color }]}
                onPress={() => Linking.openURL('mailto:contact@adsvalley.io?subject=Formation: ' + f.title)}
                activeOpacity={0.85}
              >
                <Text style={styles.cardBtnText}>Demander un devis</Text>
                <Feather name="arrow-right" size={16} color="#060610" />
              </TouchableOpacity>
            </View>
          ))}
        </View>

        {/* Contact Banner */}
        <View style={styles.contactBanner}>
          <Feather name="message-circle" size={28} color={COLORS.accent} />
          <Text style={styles.bannerTitle}>Formation sur mesure ?</Text>
          <Text style={styles.bannerSub}>
            Nous créons des formations personnalisées adaptées aux besoins de votre équipe.
          </Text>
          <TouchableOpacity
            style={styles.bannerBtn}
            onPress={() => Linking.openURL('tel:+21653814813')}
          >
            <Feather name="phone" size={14} color={COLORS.accent} />
            <Text style={styles.bannerBtnText}>+216 53 814 813</Text>
          </TouchableOpacity>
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
    paddingBottom: SPACING.md,
  },
  label: { fontSize: 11, fontWeight: '700', color: COLORS.accent, letterSpacing: 2, marginBottom: 8 },
  title: { fontSize: 34, fontWeight: '900', color: COLORS.text, lineHeight: 40, marginBottom: 10 },
  sub: { fontSize: 14, color: COLORS.textSub, lineHeight: 22 },

  whyRow: { paddingHorizontal: SPACING.lg, gap: 10, marginBottom: SPACING.xl },
  whyCard: { flexDirection: 'row', alignItems: 'center', gap: SPACING.md },
  whyIcon: {
    width: 36,
    height: 36,
    borderRadius: 10,
    backgroundColor: COLORS.accentDim,
    alignItems: 'center',
    justifyContent: 'center',
  },
  whyText: { fontSize: 13, color: COLORS.text, fontWeight: '500' },

  list: { paddingHorizontal: SPACING.lg, gap: SPACING.md },

  card: {
    backgroundColor: COLORS.card,
    borderRadius: RADIUS.lg,
    borderWidth: 1,
    borderColor: COLORS.border,
    padding: SPACING.lg,
  },
  cardTop: { flexDirection: 'row', alignItems: 'center', marginBottom: SPACING.md, gap: SPACING.md },
  iconBox: { width: 48, height: 48, borderRadius: 14, alignItems: 'center', justifyContent: 'center' },
  cardMeta: { flex: 1 },
  duration: { fontSize: 12, fontWeight: '600' },
  cardTitle: { fontSize: 17, fontWeight: '800', color: COLORS.text, marginBottom: 8 },
  cardDesc: { fontSize: 13, color: COLORS.textSub, lineHeight: 20, marginBottom: SPACING.md },

  modulesWrap: { marginBottom: SPACING.md },
  modulesLabel: { fontSize: 10, fontWeight: '700', color: COLORS.textMuted, letterSpacing: 1.5, marginBottom: 8 },
  moduleRow: { flexDirection: 'row', alignItems: 'center', gap: 10, marginBottom: 6 },
  moduleDot: { width: 5, height: 5, borderRadius: 3 },
  moduleText: { fontSize: 13, color: COLORS.textSub },

  cardBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    borderRadius: 999,
    paddingVertical: 13,
    marginTop: 4,
  },
  cardBtnText: { fontSize: 14, fontWeight: '700', color: '#060610' },

  contactBanner: {
    margin: SPACING.lg,
    backgroundColor: COLORS.surfaceElevated,
    borderRadius: RADIUS.lg,
    borderWidth: 1,
    borderColor: COLORS.accentBorder,
    padding: SPACING.xl,
    alignItems: 'center',
    gap: 8,
  },
  bannerTitle: { fontSize: 18, fontWeight: '800', color: COLORS.text },
  bannerSub: { fontSize: 13, color: COLORS.textSub, textAlign: 'center', lineHeight: 20 },
  bannerBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    backgroundColor: COLORS.accentDim,
    borderWidth: 1,
    borderColor: COLORS.accentBorder,
    borderRadius: 999,
    paddingHorizontal: SPACING.lg,
    paddingVertical: 10,
    marginTop: 8,
  },
  bannerBtnText: { fontSize: 14, fontWeight: '700', color: COLORS.accent },
});
