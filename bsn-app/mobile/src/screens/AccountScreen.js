import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView, Alert, TextInput, ActivityIndicator, KeyboardAvoidingView, Platform } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useAuth } from '../context/AppContext';
import { useLang } from '../context/LanguageContext';

function AuthForm() {
  const { login, register } = useAuth();
  const { t } = useLang();
  const [mode, setMode] = useState('login');
  const [form, setForm] = useState({ name: '', email: '', password: '', phone: '' });
  const [loading, setLoading] = useState(false);
  const [showForgot, setShowForgot] = useState(false);
  const [resetEmail, setResetEmail] = useState('');
  const [resetSent, setResetSent] = useState(false);
  const set = (k, v) => setForm(f => ({ ...f, [k]: v }));

  const handleForgotPassword = async () => {
    if (!resetEmail) return Alert.alert(t.error, t.email);
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setResetSent(true);
    }, 1500);
  };

  const submit = async () => {
    setLoading(true);
    try {
      if (mode === 'login') await login(form.email, form.password);
      else await register(form.name, form.email, form.password, form.phone);
    } catch (err) {
      Alert.alert(t.error, err.response?.data?.error || 'Something went wrong');
    } finally { setLoading(false); }
  };

  return (
    <KeyboardAvoidingView style={{ flex: 1, backgroundColor: '#F4F6F8' }} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
      <View style={s.authHeader}>
        <Text style={s.authHeaderBrand}>{t.appName}</Text>
        <Text style={s.authHeaderSub}>{t.appSub}</Text>
      </View>
      <ScrollView contentContainerStyle={{ padding: 24, gap: 16 }}>
        <View style={s.logoCircle}>
          <Ionicons name="barbell" size={40} color="#0088CC" />
        </View>
        <Text style={s.authTitle}>{mode === 'login' ? t.welcomeBack : t.createAccount}</Text>
        <Text style={s.authSub}>{t.tagline}</Text>
        <View style={s.tabRow}>
          <TouchableOpacity style={[s.tab, mode === 'login' && s.tabActive]} onPress={() => setMode('login')}>
            <Text style={[s.tabText, mode === 'login' && s.tabTextActive]}>{t.signIn}</Text>
          </TouchableOpacity>
          <TouchableOpacity style={[s.tab, mode === 'register' && s.tabActive]} onPress={() => setMode('register')}>
            <Text style={[s.tabText, mode === 'register' && s.tabTextActive]}>{t.register}</Text>
          </TouchableOpacity>
        </View>
        {mode === 'register' && (
          <View style={s.inputWrap}>
            <Ionicons name="person-outline" size={16} color="#8A9BB0" style={s.inputIcon} />
            <TextInput style={s.input} placeholder={t.fullName} value={form.name} onChangeText={v => set('name', v)} placeholderTextColor="#8A9BB0" />
          </View>
        )}
        <View style={s.inputWrap}>
          <Ionicons name="mail-outline" size={16} color="#8A9BB0" style={s.inputIcon} />
          <TextInput style={s.input} placeholder={t.email} value={form.email} onChangeText={v => set('email', v)} keyboardType="email-address" autoCapitalize="none" placeholderTextColor="#8A9BB0" />
        </View>
        <View style={s.inputWrap}>
          <Ionicons name="lock-closed-outline" size={16} color="#8A9BB0" style={s.inputIcon} />
          <TextInput style={s.input} placeholder={t.password} value={form.password} onChangeText={v => set('password', v)} secureTextEntry placeholderTextColor="#8A9BB0" />
        </View>
        {mode === 'register' && (
          <View style={s.inputWrap}>
            <Ionicons name="call-outline" size={16} color="#8A9BB0" style={s.inputIcon} />
            <TextInput style={s.input} placeholder={t.phoneNumber} value={form.phone} onChangeText={v => set('phone', v)} keyboardType="phone-pad" placeholderTextColor="#8A9BB0" />
          </View>
        )}
        <TouchableOpacity style={s.submitBtn} onPress={submit} disabled={loading}>
          {loading ? <ActivityIndicator color="#fff" /> : <Text style={s.submitBtnText}>{mode === 'login' ? t.signIn : t.createAccount}</Text>}
        </TouchableOpacity>

        {mode === 'login' && !showForgot && !resetSent && (
          <TouchableOpacity onPress={() => setShowForgot(true)} style={{ alignItems: 'center', paddingVertical: 4 }}>
            <Text style={{ color: '#0088CC', fontSize: 14, fontWeight: '600' }}>{t.forgotPassword}</Text>
          </TouchableOpacity>
        )}

        {showForgot && !resetSent && (
          <View style={s.forgotBox}>
            <Text style={s.forgotTitle}>{t.forgotPasswordTitle}</Text>
            <Text style={s.forgotSub}>{t.forgotPasswordSub}</Text>
            <View style={s.inputWrap}>
              <Ionicons name="mail-outline" size={16} color="#8A9BB0" style={s.inputIcon} />
              <TextInput style={s.input} placeholder={t.email} value={resetEmail} onChangeText={setResetEmail} keyboardType="email-address" autoCapitalize="none" placeholderTextColor="#8A9BB0" />
            </View>
            <TouchableOpacity style={s.submitBtn} onPress={handleForgotPassword} disabled={loading}>
              {loading ? <ActivityIndicator color="#fff" /> : <Text style={s.submitBtnText}>{t.sendResetLink}</Text>}
            </TouchableOpacity>
            <TouchableOpacity onPress={() => { setShowForgot(false); setResetEmail(''); }} style={{ alignItems: 'center', paddingVertical: 4 }}>
              <Text style={{ color: '#8A9BB0', fontSize: 13 }}>{t.backToLogin}</Text>
            </TouchableOpacity>
          </View>
        )}

        {resetSent && (
          <View style={s.resetSentBox}>
            <Ionicons name="checkmark-circle" size={40} color="#0088CC" />
            <Text style={s.resetSentTitle}>{t.resetSent}</Text>
            <Text style={s.resetSentSub}>{t.resetSentDetail}</Text>
            <TouchableOpacity onPress={() => { setShowForgot(false); setResetSent(false); setResetEmail(''); }} style={{ alignItems: 'center', paddingVertical: 4 }}>
              <Text style={{ color: '#0088CC', fontSize: 14, fontWeight: '600' }}>{t.backToLogin}</Text>
            </TouchableOpacity>
          </View>
        )}
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

function ProfileView({ navigation }) {
  const { user, logout } = useAuth();
  const { t, lang, setLang } = useLang();
  const langNames = { fr: '🇫🇷 FR', ar: '🇹🇳 AR', en: '🇬🇧 EN' };

  const menuItems = [
    { icon: 'receipt-outline', label: t.myOrders, onPress: () => navigation.navigate('Orders') },
    { icon: 'location-outline', label: t.deliveryAddresses, onPress: () => Alert.alert(t.comingSoon) },
    { icon: 'notifications-outline', label: t.notifications, onPress: () => Alert.alert(t.comingSoon) },
    { icon: 'help-circle-outline', label: t.helpSupport, onPress: () => Alert.alert(t.comingSoon) },
  ];

  return (
    <ScrollView style={{ flex: 1, backgroundColor: '#F4F6F8' }}>
      <View style={s.profileHeader}>
        <View style={s.avatarCircle}><Text style={s.avatarText}>{user.name.charAt(0).toUpperCase()}</Text></View>
        <Text style={s.profileName}>{user.name}</Text>
        <Text style={s.profileEmail}>{user.email}</Text>
        {user.phone ? <Text style={s.profilePhone}>{user.phone}</Text> : null}
      </View>

      <View style={s.langCard}>
        <Text style={s.langCardTitle}>{t.language}</Text>
        <View style={s.langBtns}>
          {['fr', 'ar', 'en'].map(l => (
            <TouchableOpacity key={l} style={[s.langBtn, lang === l && s.langBtnActive]} onPress={() => setLang(l)}>
              <Text style={[s.langBtnText, lang === l && s.langBtnTextActive]}>{langNames[l]}</Text>
            </TouchableOpacity>
          ))}
        </View>
      </View>

      <View style={s.menuCard}>
        {menuItems.map((item, idx) => (
          <TouchableOpacity key={item.label} style={[s.menuRow, idx < menuItems.length - 1 && s.menuRowBorder]} onPress={item.onPress}>
            <View style={s.menuIconWrap}><Ionicons name={item.icon} size={18} color="#0088CC" /></View>
            <Text style={s.menuLabel}>{item.label}</Text>
            <Ionicons name="chevron-forward" size={16} color="#ccc" style={{ marginLeft: 'auto' }} />
          </TouchableOpacity>
        ))}
      </View>

      <TouchableOpacity style={s.logoutBtn} onPress={() => Alert.alert(t.signOut, t.signOutConfirm, [
        { text: 'Cancel', style: 'cancel' },
        { text: t.signOut, style: 'destructive', onPress: logout }
      ])}>
        <Ionicons name="log-out-outline" size={18} color="#E74C3C" />
        <Text style={s.logoutText}>{t.signOut}</Text>
      </TouchableOpacity>
      <Text style={s.versionText}>{t.version}</Text>
    </ScrollView>
  );
}

export default function AccountScreen({ navigation }) {
  const { user } = useAuth();
  if (!user) return <AuthForm />;
  return <ProfileView navigation={navigation} />;
}

const s = StyleSheet.create({
  authHeader: { paddingHorizontal: 16, paddingTop: 56, paddingBottom: 14, backgroundColor: '#111111', borderBottomWidth: 3, borderBottomColor: '#0088CC' },
  authHeaderBrand: { fontSize: 18, fontWeight: '900', color: '#fff', letterSpacing: 2 },
  authHeaderSub: { fontSize: 11, color: '#0088CC', letterSpacing: 3 },
  logoCircle: { width: 80, height: 80, borderRadius: 40, backgroundColor: '#E6F4FB', alignItems: 'center', justifyContent: 'center', alignSelf: 'center' },
  authTitle: { fontSize: 24, fontWeight: '900', color: '#111', textAlign: 'center' },
  authSub: { fontSize: 13, color: '#8A9BB0', textAlign: 'center', marginTop: -8 },
  tabRow: { flexDirection: 'row', backgroundColor: '#fff', borderRadius: 12, padding: 4, borderWidth: 1, borderColor: '#E8ECF0' },
  tab: { flex: 1, padding: 10, borderRadius: 9, alignItems: 'center' },
  tabActive: { backgroundColor: '#0088CC' },
  tabText: { fontSize: 14, color: '#8A9BB0', fontWeight: '600' },
  tabTextActive: { color: '#fff', fontWeight: '800' },
  inputWrap: { flexDirection: 'row', alignItems: 'center', backgroundColor: '#fff', borderRadius: 12, borderWidth: 1, borderColor: '#E8ECF0', paddingHorizontal: 14 },
  inputIcon: { marginRight: 10 },
  input: { flex: 1, fontSize: 14, color: '#111', paddingVertical: 14 },
  submitBtn: { backgroundColor: '#0088CC', padding: 16, borderRadius: 14, alignItems: 'center' },
  submitBtnText: { color: '#fff', fontSize: 16, fontWeight: '800' },
  profileHeader: { backgroundColor: '#111', alignItems: 'center', paddingVertical: 40, paddingHorizontal: 24, gap: 6, borderBottomWidth: 3, borderBottomColor: '#0088CC' },
  avatarCircle: { width: 72, height: 72, borderRadius: 36, backgroundColor: '#0088CC', alignItems: 'center', justifyContent: 'center', marginBottom: 4 },
  avatarText: { color: '#fff', fontSize: 28, fontWeight: '900' },
  profileName: { fontSize: 20, fontWeight: '800', color: '#fff' },
  profileEmail: { fontSize: 14, color: '#8A9BB0' },
  profilePhone: { fontSize: 13, color: '#8A9BB0' },
  langCard: { backgroundColor: '#fff', borderRadius: 14, marginHorizontal: 16, marginTop: 16, padding: 16, borderWidth: 1, borderColor: '#E8ECF0' },
  langCardTitle: { fontSize: 13, color: '#8A9BB0', marginBottom: 10, fontWeight: '600' },
  langBtns: { flexDirection: 'row', gap: 8 },
  langBtn: { flex: 1, padding: 10, borderRadius: 10, borderWidth: 1, borderColor: '#E8ECF0', alignItems: 'center' },
  langBtnActive: { backgroundColor: '#0088CC', borderColor: '#0088CC' },
  langBtnText: { fontSize: 13, color: '#8A9BB0', fontWeight: '700' },
  langBtnTextActive: { color: '#fff' },
  menuCard: { backgroundColor: '#fff', borderRadius: 14, marginHorizontal: 16, marginTop: 12, borderWidth: 1, borderColor: '#E8ECF0', overflow: 'hidden' },
  menuRow: { flexDirection: 'row', alignItems: 'center', padding: 16, gap: 12 },
  menuRowBorder: { borderBottomWidth: 1, borderBottomColor: '#F4F6F8' },
  menuIconWrap: { width: 38, height: 38, borderRadius: 10, backgroundColor: '#E6F4FB', alignItems: 'center', justifyContent: 'center' },
  menuLabel: { fontSize: 15, color: '#111', fontWeight: '500' },
  logoutBtn: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 8, margin: 16, padding: 16, borderRadius: 14, borderWidth: 1, borderColor: '#fdd' },
  logoutText: { color: '#E74C3C', fontWeight: '700', fontSize: 15 },
  versionText: { textAlign: 'center', fontSize: 12, color: '#ccc', marginBottom: 32 },
  forgotBox: { backgroundColor: '#fff', borderRadius: 14, padding: 16, borderWidth: 1, borderColor: '#E8ECF0', gap: 12 },
  forgotTitle: { fontSize: 16, fontWeight: '800', color: '#111', textAlign: 'center' },
  forgotSub: { fontSize: 13, color: '#8A9BB0', textAlign: 'center' },
  resetSentBox: { backgroundColor: '#E6F4FB', borderRadius: 14, padding: 20, alignItems: 'center', gap: 8 },
  resetSentTitle: { fontSize: 16, fontWeight: '800', color: '#0088CC' },
  resetSentSub: { fontSize: 13, color: '#0088CC', textAlign: 'center' },
});
