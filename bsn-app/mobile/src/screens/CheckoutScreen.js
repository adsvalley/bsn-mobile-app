import React, { useState } from 'react';
import { View, Text, TextInput, StyleSheet, TouchableOpacity, ScrollView, Alert, ActivityIndicator, KeyboardAvoidingView, Platform } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useCart } from '../context/AppContext';
import { useAuth } from '../context/AppContext';
import { useLang } from '../context/LanguageContext';
import api from '../api/client';

export default function CheckoutScreen({ navigation }) {
  const { cart, cartTotal, clearCart } = useCart();
  const { user } = useAuth();
  const { t } = useLang();
  const [loading, setLoading] = useState(false);
  const [form, setForm] = useState({ street: '', city: '', zip: '', phone: user?.phone || '', note: '' });
  const set = (k, v) => setForm(f => ({ ...f, [k]: v }));
  const freeShipping = cartTotal >= 80;
  const freeShaker = cartTotal >= 120;

  const placeOrder = async () => {
    if (!form.street || !form.city || !form.phone) { Alert.alert(t.error, t.fillAllFields); return; }
    setLoading(true);
    try {
      const { data } = await api.post('/orders', {
        items: cart.map(i => ({ id: i.id, ref: i.ref, name: i.name, qty: i.quantity, price: i.price })),
        total: cartTotal,
        deliveryAddress: { street: form.street, city: form.city, zip: form.zip, phone: form.phone },
        note: form.note, lang: 'fr',
      });
      clearCart();
      navigation.replace('OrderSuccess', { order: data });
    } catch (err) {
      Alert.alert(t.error, err.response?.data?.error || 'Something went wrong');
    } finally { setLoading(false); }
  };

  return (
    <KeyboardAvoidingView style={{ flex: 1, backgroundColor: '#F4F6F8' }} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
      <View style={s.header}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={s.backBtn}>
          <Ionicons name="arrow-back" size={20} color="#fff" />
        </TouchableOpacity>
        <Text style={s.headerTitle}>{t.checkout}</Text>
        <View style={{ width: 36 }} />
      </View>
      <ScrollView contentContainerStyle={{ padding: 16, gap: 14 }}>
        <View style={s.card}>
          <View style={s.cardHeader}>
            <View style={s.cardIconWrap}><Ionicons name="location-outline" size={18} color="#0088CC" /></View>
            <Text style={s.cardTitle}>{t.deliveryAddress}</Text>
          </View>
          <View style={s.inputWrap}>
            <Ionicons name="home-outline" size={15} color="#8A9BB0" style={s.inputIcon} />
            <TextInput style={s.input} placeholder={t.streetAddress} value={form.street} onChangeText={v => set('street', v)} placeholderTextColor="#8A9BB0" />
          </View>
          <View style={{ flexDirection: 'row', gap: 10 }}>
            <View style={[s.inputWrap, { flex: 1 }]}>
              <Ionicons name="business-outline" size={15} color="#8A9BB0" style={s.inputIcon} />
              <TextInput style={s.input} placeholder={t.city} value={form.city} onChangeText={v => set('city', v)} placeholderTextColor="#8A9BB0" />
            </View>
            <View style={[s.inputWrap, { width: 100 }]}>
              <TextInput style={s.input} placeholder={t.zipCode} value={form.zip} onChangeText={v => set('zip', v)} placeholderTextColor="#8A9BB0" keyboardType="number-pad" />
            </View>
          </View>
          <View style={s.inputWrap}>
            <Ionicons name="call-outline" size={15} color="#8A9BB0" style={s.inputIcon} />
            <TextInput style={s.input} placeholder={t.phoneNumber} value={form.phone} onChangeText={v => set('phone', v)} placeholderTextColor="#8A9BB0" keyboardType="phone-pad" />
          </View>
        </View>
        <View style={s.card}>
          <View style={s.cardHeader}>
            <View style={s.cardIconWrap}><Ionicons name="cash-outline" size={18} color="#0088CC" /></View>
            <Text style={s.cardTitle}>{t.payment}</Text>
          </View>
          <View style={s.paymentRow}>
            <View style={s.paymentIcon}><Ionicons name="cash-outline" size={22} color="#27AE60" /></View>
            <View style={{ flex: 1 }}>
              <Text style={s.paymentLabel}>{t.cashOnDelivery}</Text>
              <Text style={s.paymentSub}>{t.payWhenReceive}</Text>
            </View>
            <Ionicons name="checkmark-circle" size={22} color="#0088CC" />
          </View>
        </View>
        <View style={s.card}>
          <View style={s.cardHeader}>
            <View style={s.cardIconWrap}><Ionicons name="document-text-outline" size={18} color="#0088CC" /></View>
            <Text style={s.cardTitle}>{t.noteOptional}</Text>
          </View>
          <TextInput style={[s.input, { minHeight: 80, textAlignVertical: 'top', paddingTop: 12 }]} placeholder={t.addNote} value={form.note} onChangeText={v => set('note', v)} multiline placeholderTextColor="#8A9BB0" />
        </View>
        <View style={s.card}>
          <View style={s.cardHeader}>
            <View style={s.cardIconWrap}><Ionicons name="receipt-outline" size={18} color="#0088CC" /></View>
            <Text style={s.cardTitle}>{t.orderSummary}</Text>
          </View>
          {cart.map(item => (
            <View key={item.id} style={s.orderItem}>
              <Text style={s.orderItemName} numberOfLines={1}>{item.quantity}x {item.name}</Text>
              <Text style={s.orderItemPrice}>{(item.price * item.quantity).toFixed(2)} DT</Text>
            </View>
          ))}
          {freeShaker && <View style={s.orderItem}><Text style={[s.orderItemName, { color: '#F39C12' }]}>🎁 Shaker MAXI 600ML</Text><Text style={[s.orderItemPrice, { color: '#F39C12' }]}>OFFERT</Text></View>}
          <View style={s.divider} />
          <View style={s.orderItem}><Text style={s.summaryLabel}>{t.subtotal}</Text><Text style={s.summaryValue}>{cartTotal.toFixed(2)} DT</Text></View>
          <View style={s.orderItem}><Text style={s.summaryLabel}>{t.delivery}</Text><Text style={[s.summaryValue, { color: freeShipping ? '#27AE60' : '#111' }]}>{freeShipping ? t.free + ' 🚚' : t.toPay}</Text></View>
          <View style={[s.orderItem, { marginTop: 4 }]}><Text style={s.totalLabel}>{t.total}</Text><Text style={s.totalValue}>{cartTotal.toFixed(2)} DT</Text></View>
        </View>
        {(freeShipping || freeShaker) && (
          <View style={s.promoCard}>
            {freeShipping && <Text style={s.promoText}>✅ {t.freeShippingUnlocked}</Text>}
            {freeShaker && <Text style={s.promoText}>🎁 {t.freeShakerAdded}</Text>}
          </View>
        )}
      </ScrollView>
      <View style={s.footer}>
        <TouchableOpacity style={s.placeOrderBtn} onPress={placeOrder} disabled={loading}>
          {loading ? <ActivityIndicator color="#fff" /> : <><Ionicons name="checkmark-circle-outline" size={20} color="#fff" /><Text style={s.placeOrderText}>{t.placeOrder} · {cartTotal.toFixed(2)} DT</Text></>}
        </TouchableOpacity>
      </View>
    </KeyboardAvoidingView>
  );
}

const s = StyleSheet.create({
  header: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingHorizontal: 16, paddingTop: 56, paddingBottom: 14, backgroundColor: '#111111', borderBottomWidth: 3, borderBottomColor: '#0088CC' },
  backBtn: { width: 36, height: 36, borderRadius: 10, backgroundColor: 'rgba(255,255,255,0.1)', alignItems: 'center', justifyContent: 'center' },
  headerTitle: { fontSize: 17, fontWeight: '800', color: '#fff' },
  card: { backgroundColor: '#fff', borderRadius: 14, padding: 16, borderWidth: 1, borderColor: '#E8ECF0', gap: 12 },
  cardHeader: { flexDirection: 'row', alignItems: 'center', gap: 10, marginBottom: 4 },
  cardIconWrap: { width: 34, height: 34, borderRadius: 9, backgroundColor: '#E6F4FB', alignItems: 'center', justifyContent: 'center' },
  cardTitle: { fontSize: 15, fontWeight: '800', color: '#111' },
  inputWrap: { flexDirection: 'row', alignItems: 'center', backgroundColor: '#F4F6F8', borderRadius: 10, borderWidth: 1, borderColor: '#E8ECF0', paddingHorizontal: 12 },
  inputIcon: { marginRight: 8 },
  input: { flex: 1, fontSize: 14, color: '#111', paddingVertical: 12 },
  paymentRow: { flexDirection: 'row', alignItems: 'center', gap: 12, backgroundColor: '#F4F6F8', borderRadius: 10, padding: 12 },
  paymentIcon: { width: 42, height: 42, borderRadius: 10, backgroundColor: '#E8F8EF', alignItems: 'center', justifyContent: 'center' },
  paymentLabel: { fontSize: 14, fontWeight: '700', color: '#111' },
  paymentSub: { fontSize: 12, color: '#8A9BB0', marginTop: 2 },
  orderItem: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  orderItemName: { fontSize: 13, color: '#333', flex: 1, marginRight: 8 },
  orderItemPrice: { fontSize: 13, fontWeight: '700', color: '#0088CC' },
  divider: { height: 1, backgroundColor: '#E8ECF0', marginVertical: 4 },
  summaryLabel: { fontSize: 13, color: '#8A9BB0' },
  summaryValue: { fontSize: 13, fontWeight: '600', color: '#111' },
  totalLabel: { fontSize: 16, fontWeight: '800', color: '#111' },
  totalValue: { fontSize: 20, fontWeight: '900', color: '#0088CC' },
  promoCard: { backgroundColor: '#E6F4FB', borderRadius: 12, padding: 14, gap: 6, borderWidth: 1, borderColor: '#0088CC' },
  promoText: { fontSize: 13, color: '#0088CC', fontWeight: '600' },
  footer: { padding: 16, backgroundColor: '#fff', borderTopWidth: 1, borderTopColor: '#E8ECF0' },
  placeOrderBtn: { backgroundColor: '#0088CC', borderRadius: 14, padding: 16, flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 8 },
  placeOrderText: { color: '#fff', fontSize: 16, fontWeight: '800' },
});
