import React, { useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  StyleSheet,
  TouchableOpacity,
  TextInput,
  Linking,
  Alert,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Feather } from '@expo/vector-icons';
import { COLORS, SPACING, RADIUS, SHADOWS } from '../theme';

const CONTACT_INFO = [
  {
    icon: 'phone',
    label: 'Téléphone',
    value: '+216 53 814 813',
    action: () => Linking.openURL('tel:+21653814813'),
    color: '#00C8FF',
  },
  {
    icon: 'mail',
    label: 'Email',
    value: 'contact@adsvalley.io',
    action: () => Linking.openURL('mailto:contact@adsvalley.io'),
    color: '#FF5F2E',
  },
  {
    icon: 'map-pin',
    label: 'Adresse',
    value: 'Technopole Borj Cedria, Pépinière ISTIC',
    action: () => Linking.openURL('https://maps.google.com/?q=Technopole+Borj+Cedria+ISTIC+Tunisie'),
    color: '#7C4DFF',
  },
  {
    icon: 'globe',
    label: 'Site Web',
    value: 'adsvalley.io',
    action: () => Linking.openURL('https://adsvalley.io'),
    color: '#00E676',
  },
];

const SOCIAL = [
  { icon: 'facebook', label: 'Facebook', url: 'https://facebook.com/adsvalley', color: '#1877F2' },
  { icon: 'linkedin', label: 'LinkedIn', url: 'https://linkedin.com/company/ads-valley-media-agency', color: '#0A66C2' },
];

export default function ContactScreen() {
  const [form, setForm] = useState({ name: '', email: '', phone: '', message: '', subject: '' });
  const [sending, setSending] = useState(false);
  const [activeSubject, setActiveSubject] = useState('');

  const SUBJECTS = ['Développement Web', 'Marketing Digital', 'Formation', 'ERP', 'Autre'];

  const handleSend = () => {
    if (!form.name || !form.email || !form.message) {
      Alert.alert('Champs manquants', 'Veuillez remplir le nom, l\'email et le message.');
      return;
    }
    const subject = encodeURIComponent(`[AdsValley App] ${activeSubject || 'Demande de contact'} - ${form.name}`);
    const body = encodeURIComponent(
      `Nom: ${form.name}\nEmail: ${form.email}\nTéléphone: ${form.phone}\nSujet: ${activeSubject}\n\nMessage:\n${form.message}`
    );
    Linking.openURL(`mailto:contact@adsvalley.io?subject=${subject}&body=${body}`);
  };

  return (
    <SafeAreaView style={styles.safe}>
      <ScrollView style={styles.scroll} showsVerticalScrollIndicator={false} keyboardShouldPersistTaps="handled">

        {/* Header */}
        <View style={styles.header}>
          <Text style={styles.label}>CONTACTEZ-NOUS</Text>
          <Text style={styles.title}>Parlons de{'\n'}votre projet</Text>
          <Text style={styles.sub}>
            Notre équipe est disponible pour vous accompagner dans tous vos projets digitaux.
          </Text>
        </View>

        {/* Contact Info Cards */}
        <View style={styles.infoGrid}>
          {CONTACT_INFO.map((item, i) => (
            <TouchableOpacity
              key={i}
              style={styles.infoCard}
              onPress={item.action}
              activeOpacity={0.8}
            >
              <View style={[styles.infoIcon, { backgroundColor: item.color + '22' }]}>
                <Feather name={item.icon as any} size={18} color={item.color} />
              </View>
              <View style={styles.infoText}>
                <Text style={styles.infoLabel}>{item.label}</Text>
                <Text style={styles.infoValue}>{item.value}</Text>
              </View>
              <Feather name="external-link" size={14} color={COLORS.textMuted} />
            </TouchableOpacity>
          ))}
        </View>

        {/* Social Links */}
        <View style={styles.socialRow}>
          {SOCIAL.map((s, i) => (
            <TouchableOpacity
              key={i}
              style={[styles.socialBtn, { borderColor: s.color + '55' }]}
              onPress={() => Linking.openURL(s.url)}
              activeOpacity={0.8}
            >
              <Feather name={s.icon as any} size={16} color={s.color} />
              <Text style={[styles.socialLabel, { color: s.color }]}>{s.label}</Text>
            </TouchableOpacity>
          ))}
        </View>

        {/* Contact Form */}
        <View style={styles.formSection}>
          <Text style={styles.formTitle}>Envoyer un message</Text>

          {/* Subject Chips */}
          <Text style={styles.fieldLabel}>Sujet</Text>
          <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.chipScroll}>
            <View style={styles.chipRow}>
              {SUBJECTS.map(s => (
                <TouchableOpacity
                  key={s}
                  style={[styles.chip, activeSubject === s && styles.chipActive]}
                  onPress={() => setActiveSubject(s === activeSubject ? '' : s)}
                >
                  <Text style={[styles.chipText, activeSubject === s && styles.chipTextActive]}>{s}</Text>
                </TouchableOpacity>
              ))}
            </View>
          </ScrollView>

          {/* Fields */}
          <Text style={styles.fieldLabel}>Nom complet *</Text>
          <TextInput
            style={styles.input}
            value={form.name}
            onChangeText={v => setForm(f => ({ ...f, name: v }))}
            placeholder="Votre nom"
            placeholderTextColor={COLORS.textMuted}
            selectionColor={COLORS.accent}
          />

          <Text style={styles.fieldLabel}>Email *</Text>
          <TextInput
            style={styles.input}
            value={form.email}
            onChangeText={v => setForm(f => ({ ...f, email: v }))}
            placeholder="votre@email.com"
            placeholderTextColor={COLORS.textMuted}
            keyboardType="email-address"
            autoCapitalize="none"
            selectionColor={COLORS.accent}
          />

          <Text style={styles.fieldLabel}>Téléphone</Text>
          <TextInput
            style={styles.input}
            value={form.phone}
            onChangeText={v => setForm(f => ({ ...f, phone: v }))}
            placeholder="+216 XX XXX XXX"
            placeholderTextColor={COLORS.textMuted}
            keyboardType="phone-pad"
            selectionColor={COLORS.accent}
          />

          <Text style={styles.fieldLabel}>Message *</Text>
          <TextInput
            style={[styles.input, styles.textarea]}
            value={form.message}
            onChangeText={v => setForm(f => ({ ...f, message: v }))}
            placeholder="Décrivez votre projet ou votre besoin..."
            placeholderTextColor={COLORS.textMuted}
            multiline
            numberOfLines={5}
            textAlignVertical="top"
            selectionColor={COLORS.accent}
          />

          <TouchableOpacity
            style={styles.sendBtn}
            onPress={handleSend}
            activeOpacity={0.85}
          >
            <Feather name="send" size={16} color="#060610" />
            <Text style={styles.sendBtnText}>Envoyer le message</Text>
          </TouchableOpacity>
        </View>

        {/* Hours */}
        <View style={styles.hours}>
          <View style={styles.onlineBadge}>
            <View style={styles.onlineDot} />
            <Text style={styles.onlineText}>Disponible du Lundi au Vendredi, 9h – 18h</Text>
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

  infoGrid: { paddingHorizontal: SPACING.lg, gap: SPACING.sm, marginBottom: SPACING.md },
  infoCard: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: SPACING.md,
    backgroundColor: COLORS.card,
    borderRadius: RADIUS.md,
    borderWidth: 1,
    borderColor: COLORS.border,
    padding: SPACING.md,
  },
  infoIcon: { width: 42, height: 42, borderRadius: 12, alignItems: 'center', justifyContent: 'center' },
  infoText: { flex: 1 },
  infoLabel: { fontSize: 11, color: COLORS.textMuted, fontWeight: '600', marginBottom: 2 },
  infoValue: { fontSize: 13, color: COLORS.text, fontWeight: '600' },

  socialRow: {
    flexDirection: 'row',
    paddingHorizontal: SPACING.lg,
    gap: SPACING.sm,
    marginBottom: SPACING.xl,
  },
  socialBtn: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    backgroundColor: COLORS.card,
    borderRadius: RADIUS.md,
    borderWidth: 1,
    paddingVertical: 12,
  },
  socialLabel: { fontSize: 13, fontWeight: '700' },

  formSection: {
    marginHorizontal: SPACING.lg,
    backgroundColor: COLORS.surfaceElevated,
    borderRadius: RADIUS.lg,
    borderWidth: 1,
    borderColor: COLORS.border,
    padding: SPACING.lg,
    marginBottom: SPACING.md,
  },
  formTitle: { fontSize: 18, fontWeight: '800', color: COLORS.text, marginBottom: SPACING.lg },

  chipScroll: { marginBottom: SPACING.md },
  chipRow: { flexDirection: 'row', gap: 8, paddingRight: SPACING.lg },
  chip: {
    paddingHorizontal: 14,
    paddingVertical: 7,
    borderRadius: 999,
    borderWidth: 1,
    borderColor: COLORS.border,
    backgroundColor: COLORS.card,
  },
  chipActive: { backgroundColor: COLORS.accent, borderColor: COLORS.accent },
  chipText: { fontSize: 12, fontWeight: '600', color: COLORS.textMuted },
  chipTextActive: { color: '#060610' },

  fieldLabel: { fontSize: 12, fontWeight: '600', color: COLORS.textSub, marginBottom: 6, marginTop: SPACING.sm },
  input: {
    backgroundColor: COLORS.card,
    borderRadius: RADIUS.sm,
    borderWidth: 1,
    borderColor: COLORS.border,
    color: COLORS.text,
    paddingHorizontal: SPACING.md,
    paddingVertical: 12,
    fontSize: 14,
  },
  textarea: { height: 110, paddingTop: 12 },

  sendBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 10,
    backgroundColor: COLORS.accent,
    borderRadius: 999,
    paddingVertical: 15,
    marginTop: SPACING.lg,
    ...SHADOWS.accent,
  },
  sendBtnText: { fontSize: 15, fontWeight: '800', color: '#060610' },

  hours: { paddingHorizontal: SPACING.lg, alignItems: 'center' },
  onlineBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    backgroundColor: 'rgba(0, 230, 118, 0.1)',
    borderWidth: 1,
    borderColor: 'rgba(0, 230, 118, 0.3)',
    borderRadius: 999,
    paddingHorizontal: SPACING.md,
    paddingVertical: 8,
  },
  onlineDot: { width: 7, height: 7, borderRadius: 4, backgroundColor: '#00E676' },
  onlineText: { fontSize: 12, color: '#00E676', fontWeight: '600' },
});
