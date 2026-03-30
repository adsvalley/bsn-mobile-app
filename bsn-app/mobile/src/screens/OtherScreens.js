// ─── OrderSuccessScreen ───────────────────────────────────────────────────────
import React, { useEffect, useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, FlatList, ActivityIndicator, Alert, TextInput, ScrollView, KeyboardAvoidingView, Platform } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import api from '../api/client';
import { useAuth } from '../context/AppContext';

const COLORS = { green: '#0088CC', lightGreen: '#E6F4FB', text: '#1a1a1a', muted: '#888' };

export function OrderSuccessScreen({ route, navigation }) {
  const { order } = route.params;
  return (
    <View style={styles.successContainer}>
      <View style={styles.successIcon}><Ionicons name="checkmark" size={48} color="#fff" /></View>
      <Text style={styles.successTitle}>Order confirmed!</Text>
      <Text style={styles.successSub}>Your order #{order.id} has been placed and will be delivered with cash on delivery.</Text>
      <View style={styles.successCard}>
        <Text style={styles.successDetail}>Total: <Text style={{ color: '#0088CC', fontWeight: '700' }}>{order.total?.toFixed(2)} DT</Text></Text>
        <Text style={styles.successDetail}>Payment: Cash on delivery</Text>
        <Text style={styles.successDetail}>Status: Confirmed ✓</Text>
      </View>
      <TouchableOpacity style={styles.homeBtn} onPress={() => navigation.navigate('MainTabs')}>
        <Text style={styles.homeBtnText}>Continue shopping</Text>
      </TouchableOpacity>
      <TouchableOpacity onPress={() => navigation.navigate('Orders')} style={{ marginTop: 12 }}>
        <Text style={{ color: '#0088CC', fontWeight: '600' }}>View my orders</Text>
      </TouchableOpacity>
    </View>
  );
}

// ─── OrdersScreen ─────────────────────────────────────────────────────────────
export function OrdersScreen({ navigation }) {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const { user } = useAuth();

  useEffect(() => {
    if (!user) return;
    api.get('/orders').then(({ data }) => setOrders(data)).catch(console.error).finally(() => setLoading(false));
  }, [user]);

  const statusConfig = {
    confirmed: { label: 'Confirmed', color: '#0088CC', bg: '#E6F4FB' },
    processing: { label: 'Processing', color: '#185FA5', bg: '#E6F1FB' },
    pending:    { label: 'Pending',    color: '#854F0B', bg: '#FAEEDA' },
    cancelled:  { label: 'Cancelled',  color: '#A32D2D', bg: '#FCEBEB' },
    delivered:  { label: 'Delivered',  color: '#185FA5', bg: '#E6F1FB' },
  };

  if (!user) return (
    <View style={styles.empty}>
      <Ionicons name="receipt-outline" size={64} color="#ccc" />
      <Text style={styles.emptyText}>Sign in to see your orders</Text>
      <TouchableOpacity style={styles.signInBtn} onPress={() => navigation.navigate('Login')}>
        <Text style={styles.signInBtnText}>Sign in</Text>
      </TouchableOpacity>
    </View>
  );

  if (loading) return <View style={styles.empty}><ActivityIndicator size="large" color={COLORS.green} /></View>;

  return (
    <View style={{ flex: 1, backgroundColor: '#f7f8f5' }}>
      <View style={styles.header}><Text style={styles.headerTitle}>My orders</Text></View>
      <FlatList
        data={orders}
        keyExtractor={(o) => o.id}
        contentContainerStyle={{ padding: 16, gap: 12 }}
        renderItem={({ item }) => {
          const s = statusConfig[item.status] || statusConfig.pending;
          return (
            <View style={styles.orderCard}>
              <View style={styles.orderCardHeader}>
                <Text style={styles.orderId}>Order {item.id}</Text>
                <View style={[styles.statusPill, { backgroundColor: s.bg }]}>
                  <Text style={[styles.statusText, { color: s.color }]}>{s.label}</Text>
                </View>
              </View>
              <Text style={styles.orderDate}>{new Date(item.createdAt).toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' })}</Text>
              <Text style={styles.orderItems}>{item.items.length} item{item.items.length > 1 ? 's' : ''}</Text>
              <Text style={styles.orderTotal}>{item.total?.toFixed(2)} DT — Cash on delivery</Text>
            </View>
          );
        }}
        ListEmptyComponent={<Text style={{ textAlign: 'center', color: COLORS.muted, marginTop: 40 }}>No orders yet</Text>}
      />
    </View>
  );
}

// ─── LoginScreen ──────────────────────────────────────────────────────────────
export function LoginScreen({ navigation }) {
  const { login, register } = useAuth();
  const [mode, setMode] = useState('login');
  const [form, setForm] = useState({ name: '', email: '', password: '', phone: '' });
  const [loading, setLoading] = useState(false);

  const set = (k, v) => setForm((f) => ({ ...f, [k]: v }));

  const submit = async () => {
    setLoading(true);
    try {
      if (mode === 'login') {
        await login(form.email, form.password);
      } else {
        await register(form.name, form.email, form.password, form.phone);
      }
      navigation.goBack();
    } catch (err) {
      Alert.alert('Error', err.response?.data?.error || 'Something went wrong');
    } finally {
      setLoading(false);
    }
  };

  return (
    <KeyboardAvoidingView style={{ flex: 1, backgroundColor: '#f7f8f5' }} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
      <ScrollView contentContainerStyle={styles.loginContainer}>
        <View style={styles.logoWrap}>
          <Text style={styles.logoText}>BSN</Text>
          <Text style={styles.logoSub}>BODY SHOP Nutrition</Text>
        </View>

        <View style={styles.tabRow}>
          <TouchableOpacity style={[styles.tab, mode === 'login' && styles.tabActive]} onPress={() => setMode('login')}>
            <Text style={[styles.tabText, mode === 'login' && styles.tabTextActive]}>Sign in</Text>
          </TouchableOpacity>
          <TouchableOpacity style={[styles.tab, mode === 'register' && styles.tabActive]} onPress={() => setMode('register')}>
            <Text style={[styles.tabText, mode === 'register' && styles.tabTextActive]}>Create account</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.form}>
          {mode === 'register' && <TextInput style={styles.input} placeholder="Full name" value={form.name} onChangeText={(v) => set('name', v)} />}
          <TextInput style={styles.input} placeholder="Email" value={form.email} onChangeText={(v) => set('email', v)} keyboardType="email-address" autoCapitalize="none" />
          <TextInput style={styles.input} placeholder="Password" value={form.password} onChangeText={(v) => set('password', v)} secureTextEntry />
          {mode === 'register' && <TextInput style={styles.input} placeholder="Phone number" value={form.phone} onChangeText={(v) => set('phone', v)} keyboardType="phone-pad" />}

          <TouchableOpacity style={styles.submitBtn} onPress={submit} disabled={loading}>
            {loading ? <ActivityIndicator color="#fff" /> : <Text style={styles.submitBtnText}>{mode === 'login' ? 'Sign in' : 'Create account'}</Text>}
          </TouchableOpacity>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  successContainer: { flex: 1, alignItems: 'center', justifyContent: 'center', padding: 24, backgroundColor: '#f7f8f5', gap: 12 },
  successIcon: { width: 80, height: 80, borderRadius: 40, backgroundColor: '#0088CC', alignItems: 'center', justifyContent: 'center' },
  successTitle: { fontSize: 24, fontWeight: '800', color: COLORS.text },
  successSub: { fontSize: 14, color: COLORS.muted, textAlign: 'center', lineHeight: 22 },
  successCard: { backgroundColor: '#fff', borderRadius: 14, padding: 16, width: '100%', gap: 8, borderWidth: 0.5, borderColor: '#eee' },
  successDetail: { fontSize: 14, color: COLORS.muted },
  homeBtn: { backgroundColor: '#0088CC', paddingHorizontal: 32, paddingVertical: 14, borderRadius: 14, marginTop: 8 },
  homeBtnText: { color: '#fff', fontWeight: '700', fontSize: 16 },
  empty: { flex: 1, alignItems: 'center', justifyContent: 'center', gap: 12 },
  emptyText: { fontSize: 16, color: '#888' },
  signInBtn: { backgroundColor: '#0088CC', paddingHorizontal: 24, paddingVertical: 12, borderRadius: 12 },
  signInBtnText: { color: '#fff', fontWeight: '700' },
  header: { paddingHorizontal: 16, paddingTop: 56, paddingBottom: 12, backgroundColor: '#fff', borderBottomWidth: 0.5, borderBottomColor: '#eee' },
  headerTitle: { fontSize: 20, fontWeight: '800', color: COLORS.text },
  orderCard: { backgroundColor: '#fff', borderRadius: 12, padding: 14, borderWidth: 0.5, borderColor: '#eee', gap: 4 },
  orderCardHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  orderId: { fontSize: 14, fontWeight: '700', color: COLORS.text },
  statusPill: { paddingHorizontal: 8, paddingVertical: 3, borderRadius: 8 },
  statusText: { fontSize: 11, fontWeight: '600' },
  orderDate: { fontSize: 12, color: COLORS.muted },
  orderItems: { fontSize: 13, color: COLORS.text },
  orderTotal: { fontSize: 13, fontWeight: '600', color: '#0088CC' },
  loginContainer: { flexGrow: 1, justifyContent: 'center', padding: 24, gap: 20 },
  logoWrap: { alignItems: 'center', gap: 4 },
  logoText: { fontSize: 36, fontWeight: '900', color: '#0088CC', letterSpacing: 2 },
  logoSub: { fontSize: 13, color: COLORS.muted, letterSpacing: 1 },
  tabRow: { flexDirection: 'row', backgroundColor: '#fff', borderRadius: 12, padding: 4, borderWidth: 0.5, borderColor: '#eee' },
  tab: { flex: 1, padding: 10, borderRadius: 9, alignItems: 'center' },
  tabActive: { backgroundColor: '#0088CC' },
  tabText: { fontSize: 14, color: COLORS.muted, fontWeight: '600' },
  tabTextActive: { color: '#fff' },
  form: { gap: 12 },
  input: { backgroundColor: '#fff', borderRadius: 12, padding: 14, fontSize: 14, borderWidth: 0.5, borderColor: '#ddd', color: COLORS.text },
  submitBtn: { backgroundColor: '#0088CC', padding: 16, borderRadius: 14, alignItems: 'center', marginTop: 4 },
  submitBtnText: { color: '#fff', fontSize: 16, fontWeight: '700' },
});
