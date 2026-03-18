import React, { useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  StyleSheet,
  TouchableOpacity,
  Dimensions,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Feather } from '@expo/vector-icons';
import { COLORS, SPACING, RADIUS } from '../theme';

const { width } = Dimensions.get('window');

const CATEGORIES = ['Tous', 'Web', 'Branding', 'E-commerce', 'Social'];

const PROJECTS = [
  {
    id: 1,
    title: 'AL KHOUFI AGOUN INVESTMENT',
    category: 'Web',
    type: 'Développement Web',
    color: '#00C8FF',
    emoji: '🏢',
    desc: 'Site institutionnel moderne pour un groupe d\'investissement. Interface professionnelle avec design épuré.',
  },
  {
    id: 2,
    title: 'WEYB',
    category: 'Web',
    type: 'Développement Web',
    color: '#7C4DFF',
    emoji: '🌐',
    desc: 'Plateforme web complète avec dashboard personnalisé et système de gestion de contenu sur mesure.',
  },
  {
    id: 3,
    title: 'GS-PHARMA',
    category: 'Branding',
    type: 'Branding & Web',
    color: '#00E676',
    emoji: '💊',
    desc: 'Identité de marque complète pour une entreprise pharmaceutique. Logo, charte graphique, site web.',
  },
  {
    id: 4,
    title: 'DR-SUPPLEMENTS',
    category: 'E-commerce',
    type: 'E-commerce',
    color: '#FF5F2E',
    emoji: '💪',
    desc: 'Boutique en ligne de compléments alimentaires avec gestion des stocks et paiement intégré.',
  },
  {
    id: 5,
    title: 'BIJOUX ARTISANAUX',
    category: 'E-commerce',
    type: 'E-commerce & Branding',
    color: '#FFD740',
    emoji: '💍',
    desc: 'Boutique e-commerce de bijoux artisanaux avec galerie produits et système de commandes personnalisées.',
  },
  {
    id: 6,
    title: 'PROJET SOCIAL MEDIA',
    category: 'Social',
    type: 'Stratégie Social Media',
    color: '#FF4081',
    emoji: '📱',
    desc: 'Gestion complète des réseaux sociaux pour une marque locale. +200% d\'engagement en 3 mois.',
  },
];

export default function ProjectsScreen() {
  const [activeCategory, setActiveCategory] = useState('Tous');
  const [selectedProject, setSelectedProject] = useState<number | null>(null);

  const filtered = activeCategory === 'Tous'
    ? PROJECTS
    : PROJECTS.filter(p => p.category === activeCategory);

  return (
    <SafeAreaView style={styles.safe}>
      <ScrollView style={styles.scroll} showsVerticalScrollIndicator={false}>

        {/* Header */}
        <View style={styles.header}>
          <Text style={styles.label}>NOS RÉALISATIONS</Text>
          <Text style={styles.title}>40+ Projets{'\n'}Réussis</Text>
          <Text style={styles.sub}>
            Depuis plus de 10 ans, nous accompagnons nos clients dans leurs projets de transformation digitale.
          </Text>
        </View>

        {/* Category Filter */}
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          style={styles.filterScroll}
          contentContainerStyle={styles.filterContent}
        >
          {CATEGORIES.map(cat => (
            <TouchableOpacity
              key={cat}
              style={[styles.filterBtn, activeCategory === cat && styles.filterBtnActive]}
              onPress={() => setActiveCategory(cat)}
              activeOpacity={0.8}
            >
              <Text style={[styles.filterText, activeCategory === cat && styles.filterTextActive]}>
                {cat}
              </Text>
            </TouchableOpacity>
          ))}
        </ScrollView>

        {/* Projects Grid */}
        <View style={styles.grid}>
          {filtered.map((p) => {
            const isSelected = selectedProject === p.id;
            return (
              <TouchableOpacity
                key={p.id}
                style={[styles.projectCard, { borderColor: isSelected ? p.color + '88' : COLORS.border }]}
                onPress={() => setSelectedProject(isSelected ? null : p.id)}
                activeOpacity={0.85}
              >
                {/* Card Visual */}
                <View style={[styles.cardVisual, { backgroundColor: p.color + '15' }]}>
                  <Text style={styles.cardEmoji}>{p.emoji}</Text>
                  <View style={[styles.cardTypeBadge, { backgroundColor: p.color + '22', borderColor: p.color + '55' }]}>
                    <Text style={[styles.cardTypeText, { color: p.color }]}>{p.type}</Text>
                  </View>
                </View>

                {/* Card Info */}
                <View style={styles.cardInfo}>
                  <Text style={styles.cardTitle}>{p.title}</Text>
                  {isSelected && (
                    <Text style={styles.cardDesc}>{p.desc}</Text>
                  )}
                  <TouchableOpacity style={styles.cardAction}>
                    <Text style={[styles.cardActionText, { color: p.color }]}>
                      {isSelected ? 'Réduire' : 'Voir détails →'}
                    </Text>
                  </TouchableOpacity>
                </View>
              </TouchableOpacity>
            );
          })}
        </View>

        {/* Collaborations Banner */}
        <View style={styles.collab}>
          <Text style={styles.collabLabel}>NOS COLLABORATIONS</Text>
          <Text style={styles.collabTitle}>Ils nous font confiance</Text>
          <View style={styles.collabGrid}>
            {['Pharma', 'Invest', 'Retail', 'Mode', 'Tech', 'Food'].map((brand, i) => (
              <View key={i} style={styles.collabBadge}>
                <Text style={styles.collabBadgeText}>{brand}</Text>
              </View>
            ))}
          </View>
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

  filterScroll: { marginBottom: SPACING.lg },
  filterContent: { paddingHorizontal: SPACING.lg, gap: 8 },
  filterBtn: {
    paddingHorizontal: SPACING.md,
    paddingVertical: 8,
    borderRadius: 999,
    borderWidth: 1,
    borderColor: COLORS.border,
    backgroundColor: COLORS.surface,
  },
  filterBtnActive: {
    backgroundColor: COLORS.accent,
    borderColor: COLORS.accent,
  },
  filterText: { fontSize: 12, fontWeight: '600', color: COLORS.textMuted },
  filterTextActive: { color: '#060610' },

  grid: { paddingHorizontal: SPACING.lg, gap: SPACING.md },

  projectCard: {
    backgroundColor: COLORS.card,
    borderRadius: RADIUS.lg,
    borderWidth: 1,
    overflow: 'hidden',
  },
  cardVisual: {
    height: 100,
    alignItems: 'center',
    justifyContent: 'center',
    position: 'relative',
  },
  cardEmoji: { fontSize: 40 },
  cardTypeBadge: {
    position: 'absolute',
    top: 10,
    right: 10,
    borderWidth: 1,
    borderRadius: 999,
    paddingHorizontal: 10,
    paddingVertical: 3,
  },
  cardTypeText: { fontSize: 10, fontWeight: '700', letterSpacing: 0.5 },
  cardInfo: { padding: SPACING.md },
  cardTitle: { fontSize: 15, fontWeight: '800', color: COLORS.text, marginBottom: SPACING.sm },
  cardDesc: { fontSize: 13, color: COLORS.textSub, lineHeight: 20, marginBottom: SPACING.sm },
  cardAction: {},
  cardActionText: { fontSize: 13, fontWeight: '700' },

  collab: {
    margin: SPACING.lg,
    backgroundColor: COLORS.surfaceElevated,
    borderRadius: RADIUS.lg,
    borderWidth: 1,
    borderColor: COLORS.border,
    padding: SPACING.lg,
  },
  collabLabel: { fontSize: 10, fontWeight: '700', color: COLORS.accent, letterSpacing: 2, marginBottom: 6 },
  collabTitle: { fontSize: 18, fontWeight: '800', color: COLORS.text, marginBottom: SPACING.md },
  collabGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  collabBadge: {
    backgroundColor: COLORS.card,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: COLORS.border,
    paddingHorizontal: 14,
    paddingVertical: 8,
  },
  collabBadgeText: { fontSize: 12, color: COLORS.textSub, fontWeight: '600' },
});
