import React, { useRef, useEffect } from 'react';
import {
  View,
  Text,
  ScrollView,
  StyleSheet,
  TouchableOpacity,
  Animated,
  Linking,
  Dimensions,
  Image,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Feather } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';
import { COLORS, SPACING, RADIUS, SHADOWS } from '../theme';

const { width } = Dimensions.get('window');

const STATS = [
  { value: '40+', label: 'Projets\nRéussis' },
  { value: '36+', label: 'Clients\nSatisfaits' },
  { value: '30+', label: 'Marques\nGérées' },
  { value: '10+', label: 'Années\nd\'Expérience' },
];

const FEATURED_SERVICES = [
  { icon: 'monitor', title: 'Développement Web', color: '#1E88E5' },
  { icon: 'trending-up', title: 'Stratégie Digitale', color: '#FF6D00' },
  { icon: 'share-2', title: 'Social Media', color: '#42A5F5' },
  { icon: 'package', title: 'ERP & Solutions', color: '#1565C0' },
];

export default function HomeScreen() {
  const navigation = useNavigation<any>();
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const slideAnim = useRef(new Animated.Value(30)).current;
  const glowAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.parallel([
      Animated.timing(fadeAnim, { toValue: 1, duration: 800, useNativeDriver: true }),
      Animated.timing(slideAnim, { toValue: 0, duration: 700, useNativeDriver: true }),
    ]).start();

    Animated.loop(
      Animated.sequence([
        Animated.timing(glowAnim, { toValue: 1, duration: 2000, useNativeDriver: true }),
        Animated.timing(glowAnim, { toValue: 0, duration: 2000, useNativeDriver: true }),
      ])
    ).start();
  }, []);

  const glowOpacity = glowAnim.interpolate({ inputRange: [0, 1], outputRange: [0.3, 0.7] });

  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>

        {/* ── Header ── */}
        <View style={styles.header}>
          <View style={styles.logoRow}>
            <Image
              source={require('../../assets/logo.png')}
              style={styles.logoImg}
              resizeMode="contain"
            />
          </View>
          <TouchableOpacity
            style={styles.callBtn}
            onPress={() => Linking.openURL('tel:+21653814813')}
          >
            <Feather name="phone" size={14} color={COLORS.accent} />
          </TouchableOpacity>
        </View>

        {/* ── Hero ── */}
        <Animated.View style={[styles.hero, { opacity: fadeAnim, transform: [{ translateY: slideAnim }] }]}>
          {/* Glow blob */}
          <Animated.View style={[styles.glowBlob, { opacity: glowOpacity }]} />

          <View style={styles.badge}>
            <View style={styles.badgeDot} />
            <Text style={styles.badgeText}>Agence Digitale · Tunisie</Text>
          </View>

          <Text style={styles.heroTitle}>
            Garantir le{'\n'}
            <Text style={styles.heroAccent}>Meilleur</Text>
            {'\n'}Retour
          </Text>

          <Text style={styles.heroSub}>
            Depuis plus de 10 ans, nous accompagnons nos clients dans leurs projets
            de communication & de transformation digitale.
          </Text>

          <View style={styles.heroActions}>
            <TouchableOpacity
              style={styles.btnPrimary}
              onPress={() => navigation.navigate('Contact')}
              activeOpacity={0.85}
            >
              <Text style={styles.btnPrimaryText}>Nous Contacter</Text>
              <Feather name="arrow-right" size={16} color="#060610" />
            </TouchableOpacity>
            <TouchableOpacity
              style={styles.btnSecondary}
              onPress={() => navigation.navigate('Services')}
              activeOpacity={0.85}
            >
              <Text style={styles.btnSecondaryText}>Nos Services</Text>
            </TouchableOpacity>
          </View>
        </Animated.View>

        {/* ── Stats ── */}
        <View style={styles.statsGrid}>
          {STATS.map((s, i) => (
            <View key={i} style={styles.statCard}>
              <Text style={styles.statValue}>{s.value}</Text>
              <Text style={styles.statLabel}>{s.label}</Text>
            </View>
          ))}
        </View>

        {/* ── Services Preview ── */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionLabel}>NOS SERVICES</Text>
            <TouchableOpacity onPress={() => navigation.navigate('Services')}>
              <Text style={styles.seeAll}>Voir tout →</Text>
            </TouchableOpacity>
          </View>
          <Text style={styles.sectionTitle}>Comment pouvons-{'\n'}nous vous aider ?</Text>

          <View style={styles.servicesGrid}>
            {FEATURED_SERVICES.map((s, i) => (
              <TouchableOpacity
                key={i}
                style={styles.serviceCard}
                activeOpacity={0.8}
                onPress={() => navigation.navigate('Services')}
              >
                <View style={[styles.serviceIcon, { backgroundColor: s.color + '22' }]}>
                  <Feather name={s.icon as any} size={22} color={s.color} />
                </View>
                <Text style={styles.serviceTitle}>{s.title}</Text>
                <Feather name="arrow-up-right" size={14} color={COLORS.textMuted} />
              </TouchableOpacity>
            ))}
          </View>
        </View>

        {/* ── E-commerce Banner ── */}
        <TouchableOpacity style={styles.banner} activeOpacity={0.9}>
          <View style={styles.bannerContent}>
            <Text style={styles.bannerTag}>SPÉCIALISTE</Text>
            <Text style={styles.bannerTitle}>Solutions E-Commerce</Text>
            <Text style={styles.bannerSub}>WooCommerce · PrestaShop · SEO</Text>
          </View>
          <View style={styles.bannerIcon}>
            <Feather name="shopping-bag" size={32} color={COLORS.cta} />
          </View>
        </TouchableOpacity>

        {/* ── Process Steps ── */}
        <View style={styles.section}>
          <Text style={styles.sectionLabel}>COMMENT ÇA MARCHE</Text>
          <Text style={[styles.sectionTitle, { marginBottom: SPACING.lg }]}>
            Étapes pour réussir{'\n'}votre projet
          </Text>
          {[
            { n: '01', t: 'Conception Graphique & Branding' },
            { n: '02', t: 'Conception Web & SEO' },
            { n: '03', t: 'Sponsoring & Visibilité' },
            { n: '04', t: 'Gestion Réseaux Sociaux' },
          ].map((step, i) => (
            <View key={i} style={styles.stepRow}>
              <Text style={styles.stepNum}>{step.n}</Text>
              <View style={styles.stepLine} />
              <Text style={styles.stepTitle}>{step.t}</Text>
            </View>
          ))}
        </View>

        {/* ── CTA Banner ── */}
        <TouchableOpacity
          style={styles.ctaBanner}
          onPress={() => navigation.navigate('Contact')}
          activeOpacity={0.9}
        >
          <Text style={styles.ctaBannerTitle}>Démarrons votre projet 🚀</Text>
          <Text style={styles.ctaBannerSub}>Contactez-nous dès aujourd'hui</Text>
        </TouchableOpacity>

        <View style={{ height: SPACING.xxl }} />
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: COLORS.background },
  container: { flex: 1 },

  // Header
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: SPACING.lg,
    paddingVertical: SPACING.md,
  },
  logoRow: { flexDirection: 'row', alignItems: 'center' },
  logoImg: { width: 160, height: 44 },
  callBtn: {
    width: 38,
    height: 38,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: COLORS.accentBorder,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: COLORS.accentDim,
  },

  // Hero
  hero: {
    paddingHorizontal: SPACING.lg,
    paddingTop: SPACING.lg,
    paddingBottom: SPACING.xl,
    position: 'relative',
    overflow: 'hidden',
  },
  glowBlob: {
    position: 'absolute',
    top: -60,
    right: -80,
    width: 280,
    height: 280,
    borderRadius: 140,
    backgroundColor: COLORS.accent,
    opacity: 0.08,
    transform: [{ scale: 1.5 }],
  },
  badge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    backgroundColor: COLORS.accentDim,
    borderWidth: 1,
    borderColor: COLORS.accentBorder,
    borderRadius: 999,
    alignSelf: 'flex-start',
    paddingHorizontal: SPACING.md,
    paddingVertical: 6,
    marginBottom: SPACING.lg,
  },
  badgeDot: { width: 6, height: 6, borderRadius: 3, backgroundColor: COLORS.accent },
  badgeText: { fontSize: 11, color: COLORS.accent, fontWeight: '600', letterSpacing: 0.5 },
  heroTitle: {
    fontSize: 46,
    fontWeight: '900',
    color: COLORS.text,
    lineHeight: 52,
    marginBottom: SPACING.md,
    letterSpacing: -1,
  },
  heroAccent: { color: COLORS.accent },
  heroSub: {
    fontSize: 14,
    color: COLORS.textSub,
    lineHeight: 22,
    marginBottom: SPACING.xl,
    maxWidth: width * 0.8,
  },
  heroActions: { flexDirection: 'row', gap: 12 },
  btnPrimary: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    backgroundColor: COLORS.accent,
    borderRadius: RADIUS.full,
    paddingHorizontal: SPACING.lg,
    paddingVertical: 14,
    ...SHADOWS.accent,
  },
  btnPrimaryText: { fontSize: 14, fontWeight: '700', color: '#060610' },
  btnSecondary: {
    borderWidth: 1,
    borderColor: COLORS.borderLight,
    borderRadius: RADIUS.full,
    paddingHorizontal: SPACING.lg,
    paddingVertical: 14,
    backgroundColor: COLORS.surfaceElevated,
  },
  btnSecondaryText: { fontSize: 14, fontWeight: '600', color: COLORS.text },

  // Stats
  statsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    paddingHorizontal: SPACING.md,
    gap: SPACING.sm,
    marginBottom: SPACING.xl,
  },
  statCard: {
    flex: 1,
    minWidth: (width - SPACING.md * 2 - SPACING.sm * 3) / 4,
    backgroundColor: COLORS.card,
    borderRadius: RADIUS.md,
    borderWidth: 1,
    borderColor: COLORS.border,
    padding: SPACING.md,
    alignItems: 'center',
  },
  statValue: { fontSize: 22, fontWeight: '900', color: COLORS.accent, marginBottom: 4 },
  statLabel: { fontSize: 10, color: COLORS.textMuted, textAlign: 'center', lineHeight: 14 },

  // Sections
  section: { paddingHorizontal: SPACING.lg, marginBottom: SPACING.xl },
  sectionHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 4 },
  sectionLabel: { fontSize: 11, fontWeight: '700', color: COLORS.accent, letterSpacing: 2 },
  seeAll: { fontSize: 12, color: COLORS.textSub },
  sectionTitle: { fontSize: 26, fontWeight: '800', color: COLORS.text, lineHeight: 34, marginBottom: SPACING.lg },

  // Services Grid
  servicesGrid: { gap: SPACING.sm },
  serviceCard: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: SPACING.md,
    backgroundColor: COLORS.card,
    borderRadius: RADIUS.md,
    borderWidth: 1,
    borderColor: COLORS.border,
    padding: SPACING.md,
  },
  serviceIcon: { width: 44, height: 44, borderRadius: 12, alignItems: 'center', justifyContent: 'center' },
  serviceTitle: { flex: 1, fontSize: 14, fontWeight: '600', color: COLORS.text },

  // Banner
  banner: {
    marginHorizontal: SPACING.lg,
    marginBottom: SPACING.xl,
    backgroundColor: COLORS.ctaDim,
    borderRadius: RADIUS.lg,
    borderWidth: 1,
    borderColor: 'rgba(255, 95, 46, 0.3)',
    padding: SPACING.lg,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  bannerContent: { flex: 1 },
  bannerTag: { fontSize: 10, fontWeight: '700', color: COLORS.cta, letterSpacing: 2, marginBottom: 4 },
  bannerTitle: { fontSize: 18, fontWeight: '800', color: COLORS.text, marginBottom: 4 },
  bannerSub: { fontSize: 12, color: COLORS.textSub },
  bannerIcon: { width: 60, height: 60, borderRadius: 16, backgroundColor: COLORS.ctaDim, alignItems: 'center', justifyContent: 'center' },

  // Steps
  stepRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: SPACING.md,
    gap: SPACING.md,
  },
  stepNum: { fontSize: 13, fontWeight: '800', color: COLORS.accent, width: 28 },
  stepLine: { width: 1, height: 20, backgroundColor: COLORS.border },
  stepTitle: { fontSize: 14, color: COLORS.text, fontWeight: '500' },

  // CTA
  ctaBanner: {
    marginHorizontal: SPACING.lg,
    backgroundColor: COLORS.surfaceElevated,
    borderRadius: RADIUS.lg,
    borderWidth: 1,
    borderColor: COLORS.accentBorder,
    padding: SPACING.xl,
    alignItems: 'center',
  },
  ctaBannerTitle: { fontSize: 20, fontWeight: '800', color: COLORS.text, marginBottom: 6 },
  ctaBannerSub: { fontSize: 13, color: COLORS.accent },
});
