import React from 'react';
import { View, Text, FlatList, StyleSheet, TouchableOpacity, Image, Alert } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useCart, useAuth } from '../context/AppContext';

const FREE_SHIPPING_THRESHOLD = 80;
const FREE_GIFT_THRESHOLD = 120;
const FREE_GIFT_NAME = 'SHAKER MAXI 600ML - Dr Supplements Sports';
const FREE_GIFT_IMAGE = 'https://body-shop.tn/wp-content/uploads/2025/09/Design-sans-titre-2025-09-26T154138.868.png';
const FREE_GIFT_ID = 'free-shaker-622';

export default function CartScreen({ navigation }) {
  const { cart, removeFromCart, updateQty, total, clearCart } = useCart();
  const { user } = useAuth();

  const hasFreeShipping = total >= FREE_SHIPPING_THRESHOLD;
  const hasFreeGift = total >= FREE_GIFT_THRESHOLD;
  const amountToFreeShipping = Math.max(0, FREE_SHIPPING_THRESHOLD - total);
  const amountToFreeGift = Math.max(0, FREE_GIFT_THRESHOLD - total);

  const handleCheckout = () => {
    if (!user) {
      Alert.alert('Sign in required', 'Please sign in to place an order.', [
        { text: 'Cancel', style: 'cancel' },
        { text: 'Sign in', onPress: () => navigation.navigate('Login') },
      ]);
      return;
    }
    navigation.navigate('Checkout');
  };

  if (cart.length === 0) return (
    <View style={styles.empty}>
      <View style={styles.emptyIcon}><Ionicons name="cart-outline" size={48} color="#0088CC" /></View>
      <Text style={styles.emptyTitle}>Your cart is empty</Text>
      <Text style={styles.emptySub}>Add products to start your order</Text>
      <TouchableOpacity style={styles.shopBtn} onPress={() => navigation.navigate('Shop')}>
        <Text style={styles.shopBtnText}>Browse products</Text>
      </TouchableOpacity>
    </View>
  );

  return (
    <View style={{ flex: 1, backgroundColor: '#F4F6F8' }}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Ionicons name="arrow-back" size={22} color="#fff" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>My cart ({cart.length})</Text>
        <TouchableOpacity onPress={() => Alert.alert('Clear cart?', '', [{ text: 'Cancel', style: 'cancel' }, { text: 'Clear', style: 'destructive', onPress: clearCart }])}>
          <Ionicons name="trash-outline" size={20} color="#E74C3C" />
        </TouchableOpacity>
      </View>

      <FlatList
        data={cart}
        keyExtractor={(item) => item.productId.toString()}
        contentContainerStyle={{ padding: 16, gap: 10 }}
        ListHeaderComponent={
          <View style={{ gap: 8, marginBottom: 4 }}>
            {/* Free shipping progress */}
            <View style={styles.promoCard}>
              <View style={styles.promoRow}>
                <Ionicons name={hasFreeShipping ? 'checkmark-circle' : 'car-outline'} size={20} color={hasFreeShipping ? '#27AE60' : '#0088CC'} />
                <Text style={styles.promoText}>
                  {hasFreeShipping
                    ? '✅ Free delivery unlocked!'
                    : `Add ${amountToFreeShipping.toFixed(2)} DT more for free delivery`}
                </Text>
              </View>
              <View style={styles.progressBar}>
                <View style={[styles.progressFill, { width: Math.min(100, (total / FREE_SHIPPING_THRESHOLD) * 100) + '%', backgroundColor: hasFreeShipping ? '#27AE60' : '#0088CC' }]} />
              </View>
            </View>

            {/* Free gift progress */}
            <View style={[styles.promoCard, hasFreeGift && styles.promoCardGold]}>
              <View style={styles.promoRow}>
                <Ionicons name={hasFreeGift ? 'gift' : 'gift-outline'} size={20} color={hasFreeGift ? '#F39C12' : '#0088CC'} />
                <Text style={[styles.promoText, hasFreeGift && { color: '#F39C12', fontWeight: '700' }]}>
                  {hasFreeGift
                    ? '🎁 Free shaker added to your order!'
                    : `Add ${amountToFreeGift.toFixed(2)} DT more for a FREE shaker!`}
                </Text>
              </View>
              <View style={styles.progressBar}>
                <View style={[styles.progressFill, { width: Math.min(100, (total / FREE_GIFT_THRESHOLD) * 100) + '%', backgroundColor: hasFreeGift ? '#F39C12' : '#0088CC' }]} />
              </View>
              {hasFreeGift && (
                <View style={styles.giftRow}>
                  <Image source={{ uri: 'https://body-shop.tn/wp-content/uploads/2025/09/Design-sans-titre-2025-09-26T154138.868.png' }} style={{ width: 44, height: 44, borderRadius: 8 }} resizeMode="contain" />
                  <Text style={styles.giftText}>{FREE_GIFT_NAME} — FREE</Text>
                </View>
              )}
            </View>
          </View>
        }
        renderItem={({ item }) => (
          <View style={styles.cartItem}>
            {item.photo
              ? <Image source={{ uri: item.photo }} style={styles.thumb} resizeMode="contain" />
              : <View style={[styles.thumb, styles.noPhoto]}><Ionicons name="barbell-outline" size={28} color="#0088CC" /></View>
            }
            <View style={{ flex: 1 }}>
              <Text style={styles.itemName} numberOfLines={2}>{item.name}</Text>
              <Text style={styles.itemPrice}>{item.price.toFixed(2)} DT / unit</Text>
              <View style={styles.qtyRow}>
                <TouchableOpacity onPress={() => { if (item.qty === 1) removeFromCart(item.productId); else updateQty(item.productId, item.qty - 1); }} style={styles.qtyBtn}>
                  <Ionicons name={item.qty === 1 ? 'trash-outline' : 'remove'} size={14} color={item.qty === 1 ? '#E74C3C' : '#0088CC'} />
                </TouchableOpacity>
                <Text style={styles.qtyNum}>{item.qty}</Text>
                <TouchableOpacity onPress={() => updateQty(item.productId, Math.min(item.stock, item.qty + 1))} style={styles.qtyBtn}>
                  <Ionicons name="add" size={14} color="#0088CC" />
                </TouchableOpacity>
              </View>
            </View>
            <Text style={styles.lineTotal}>{(item.price * item.qty).toFixed(2)} DT</Text>
          </View>
        )}
        ListFooterComponent={
          <View style={styles.summary}>
            <View style={styles.summaryRow}>
              <Text style={styles.summaryLabel}>Subtotal</Text>
              <Text style={styles.summaryValue}>{total.toFixed(2)} DT</Text>
            </View>
            <View style={styles.summaryRow}>
              <Text style={styles.summaryLabel}>Delivery</Text>
              <Text style={[styles.summaryValue, hasFreeShipping && { color: '#27AE60', fontWeight: '700' }]}>
                {hasFreeShipping ? 'FREE 🚚' : 'Cash on delivery'}
              </Text>
            </View>
            {hasFreeGift && (
              <View style={styles.summaryRow}>
                <Text style={styles.summaryLabel}>Free gift 🎁</Text>
                <Text style={{ color: '#F39C12', fontWeight: '700', fontSize: 13 }}>Shaker — FREE</Text>
              </View>
            )}
            <View style={[styles.summaryRow, { borderTopWidth: 1, borderTopColor: '#E8ECF0', paddingTop: 10, marginTop: 6 }]}>
              <Text style={{ fontWeight: '800', fontSize: 16, color: '#111' }}>Total</Text>
              <Text style={{ fontWeight: '900', fontSize: 20, color: '#0088CC' }}>{total.toFixed(2)} DT</Text>
            </View>
          </View>
        }
      />

      <View style={styles.footer}>
        <TouchableOpacity style={styles.checkoutBtn} onPress={handleCheckout}>
          <Text style={styles.checkoutText}>Place order · {total.toFixed(2)} DT</Text>
          <Ionicons name="arrow-forward" size={18} color="#fff" />
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingHorizontal: 16, paddingTop: 56, paddingBottom: 12, backgroundColor: '#111111', borderBottomWidth: 3, borderBottomColor: '#0088CC' },
  headerTitle: { fontSize: 16, fontWeight: '800', color: '#fff' },
  empty: { flex: 1, alignItems: 'center', justifyContent: 'center', gap: 10, backgroundColor: '#F4F6F8', padding: 24 },
  emptyIcon: { width: 80, height: 80, borderRadius: 40, backgroundColor: '#E6F4FB', alignItems: 'center', justifyContent: 'center', marginBottom: 8 },
  emptyTitle: { fontSize: 18, fontWeight: '800', color: '#111' },
  emptySub: { fontSize: 14, color: '#8A9BB0' },
  shopBtn: { backgroundColor: '#0088CC', paddingHorizontal: 28, paddingVertical: 14, borderRadius: 12, marginTop: 12 },
  shopBtnText: { color: '#fff', fontWeight: '800', fontSize: 15 },
  promoCard: { backgroundColor: '#fff', borderRadius: 12, padding: 12, borderWidth: 1, borderColor: '#E8ECF0', gap: 8 },
  promoCardGold: { borderColor: '#F39C12', backgroundColor: '#FFFDF0' },
  promoRow: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  promoText: { flex: 1, fontSize: 13, color: '#111', fontWeight: '500' },
  progressBar: { height: 6, backgroundColor: '#F4F6F8', borderRadius: 3, overflow: 'hidden' },
  progressFill: { height: 6, borderRadius: 3 },
  giftRow: { flexDirection: 'row', alignItems: 'center', gap: 6, backgroundColor: '#FEF3E2', padding: 8, borderRadius: 8 },
  giftText: { fontSize: 12, color: '#F39C12', fontWeight: '600', flex: 1 },
  cartItem: { flexDirection: 'row', alignItems: 'center', gap: 12, backgroundColor: '#fff', borderRadius: 12, padding: 12, borderWidth: 1, borderColor: '#E8ECF0' },
  thumb: { width: 70, height: 70, borderRadius: 10, backgroundColor: '#F4F6F8' },
  noPhoto: { alignItems: 'center', justifyContent: 'center' },
  itemName: { fontSize: 13, fontWeight: '700', color: '#111', lineHeight: 18, marginBottom: 3 },
  itemPrice: { fontSize: 11, color: '#8A9BB0', marginBottom: 8 },
  qtyRow: { flexDirection: 'row', alignItems: 'center', gap: 4 },
  qtyBtn: { backgroundColor: '#F4F6F8', borderRadius: 6, padding: 6, borderWidth: 1, borderColor: '#E8ECF0' },
  qtyNum: { fontSize: 15, fontWeight: '800', minWidth: 24, textAlign: 'center', color: '#111' },
  lineTotal: { fontSize: 14, fontWeight: '800', color: '#0088CC' },
  summary: { backgroundColor: '#fff', borderRadius: 12, padding: 16, marginTop: 4, borderWidth: 1, borderColor: '#E8ECF0', gap: 8 },
  summaryRow: { flexDirection: 'row', justifyContent: 'space-between' },
  summaryLabel: { fontSize: 14, color: '#8A9BB0' },
  summaryValue: { fontSize: 14, color: '#111', fontWeight: '600' },
  footer: { padding: 16, backgroundColor: '#fff', borderTopWidth: 1, borderTopColor: '#E8ECF0' },
  checkoutBtn: { backgroundColor: '#0088CC', flexDirection: 'row', alignItems: 'center', justifyContent: 'center', padding: 16, borderRadius: 14, gap: 8 },
  checkoutText: { color: '#fff', fontSize: 16, fontWeight: '800' },
});
