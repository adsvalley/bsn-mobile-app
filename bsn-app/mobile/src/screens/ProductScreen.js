import React, { useState } from 'react';
import { View, Text, Image, StyleSheet, ScrollView, TouchableOpacity, Alert } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useCart } from '../context/AppContext';
import { useLang } from '../context/LanguageContext';

function stripHtml(html) {
  if (!html) return '';
  return html.replace(/<[^>]*>/g, '').replace(/&amp;/g, '&').replace(/&nbsp;/g, ' ').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"').trim();
}

export default function ProductScreen({ route, navigation }) {
  const { product } = route.params;
  const { addToCart, itemCount } = useCart();
  const { t } = useLang();
  const [qty, setQty] = useState(1);

  const handleAdd = () => {
    addToCart(product, qty);
    Alert.alert(t.addToCart, qty + 'x ' + product.name, [
      { text: 'OK', style: 'cancel' },
      { text: t.myCart, onPress: () => navigation.navigate('Cart') },
    ]);
  };

  const cleanDescription = stripHtml(product.description);

  return (
    <View style={{ flex: 1, backgroundColor: '#F4F6F8' }}>
      <ScrollView>
        <View style={s.header}>
          <TouchableOpacity onPress={() => navigation.goBack()} style={s.headerBtn}>
            <Ionicons name="arrow-back" size={20} color="#fff" />
          </TouchableOpacity>
          <Text style={s.headerTitle} numberOfLines={1}>{product.name}</Text>
          <TouchableOpacity onPress={() => navigation.navigate('Cart')} style={s.headerBtn}>
            <Ionicons name="cart-outline" size={20} color="#0088CC" />
            {itemCount > 0 && <View style={s.badge}><Text style={s.badgeText}>{itemCount}</Text></View>}
          </TouchableOpacity>
        </View>

        <View style={s.imgContainer}>
          {product.photo
            ? <Image source={{ uri: product.photo }} style={s.image} resizeMode="contain" />
            : <View style={[s.image, s.noPhoto]}><Ionicons name="barbell-outline" size={72} color="#0088CC" /></View>
          }
        </View>

        <View style={s.content}>
          <Text style={s.ref}>{product.ref}</Text>
          <Text style={s.name}>{product.name}</Text>
          <Text style={s.price}>{product.price.toFixed(2)} DT</Text>
          <Text style={s.priceHT}>{t.exclVat}: {product.priceHT?.toFixed(2)} DT</Text>

          <View style={[s.stockRow, product.stock < 5 && s.lowStockRow]}>
            <View style={[s.dot, product.stock < 5 ? s.dotAmber : s.dotGreen]} />
            <Text style={[s.stockText, product.stock < 5 && { color: '#854F0B' }]}>
              {product.stock < 5 ? t.inStock + ' · ' + product.stock + ' ' + t.units + ' left' : t.inStock + ' · ' + product.stock + ' ' + t.units}
            </Text>
          </View>

          {cleanDescription ? (
            <Text style={s.description}>{cleanDescription}</Text>
          ) : null}

          <View style={s.detailTable}>
            {[
              [t.reference, product.ref],
              [t.category, product.category || '–'],
              [t.weight, product.weight ? product.weight + ' kg' : '–'],
              [t.barcode, product.barcode || '–'],
              [t.vat, product.vatRate + '%'],
            ].map(([label, value]) => (
              <View key={label} style={s.detailRow}>
                <Text style={s.detailLabel}>{label}</Text>
                <Text style={s.detailValue}>{value}</Text>
              </View>
            ))}
          </View>
        </View>
      </ScrollView>

      <View style={s.footer}>
        <View style={s.qtyControl}>
          <TouchableOpacity onPress={() => setQty(Math.max(1, qty - 1))} style={s.qtyBtn}>
            <Ionicons name="remove" size={18} color="#0088CC" />
          </TouchableOpacity>
          <Text style={s.qtyText}>{qty}</Text>
          <TouchableOpacity onPress={() => setQty(Math.min(product.stock, qty + 1))} style={s.qtyBtn}>
            <Ionicons name="add" size={18} color="#0088CC" />
          </TouchableOpacity>
        </View>
        <TouchableOpacity style={s.addCartBtn} onPress={handleAdd}>
          <Ionicons name="cart-outline" size={18} color="#fff" />
          <Text style={s.addCartText}>{t.addToCart} · {(product.price * qty).toFixed(2)} DT</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const s = StyleSheet.create({
  header: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingHorizontal: 16, paddingTop: 56, paddingBottom: 12, backgroundColor: '#111111', borderBottomWidth: 3, borderBottomColor: '#0088CC' },
  headerBtn: { padding: 6, position: 'relative' },
  headerTitle: { flex: 1, fontSize: 13, fontWeight: '700', color: '#fff', marginHorizontal: 12 },
  badge: { position: 'absolute', top: 0, right: 0, backgroundColor: '#0088CC', borderRadius: 8, minWidth: 16, height: 16, alignItems: 'center', justifyContent: 'center' },
  badgeText: { color: '#fff', fontSize: 9, fontWeight: '800' },
  imgContainer: { backgroundColor: '#fff', marginHorizontal: 16, marginTop: 16, borderRadius: 16, overflow: 'hidden', borderWidth: 1, borderColor: '#E8ECF0' },
  image: { width: '100%', height: 280, mixBlendMode: 'multiply' },
  noPhoto: { backgroundColor: '#F4F6F8', alignItems: 'center', justifyContent: 'center' },
  content: { backgroundColor: '#fff', margin: 16, borderRadius: 16, padding: 16, borderWidth: 1, borderColor: '#E8ECF0', gap: 8 },
  ref: { fontSize: 12, color: '#8A9BB0', fontWeight: '500' },
  name: { fontSize: 18, fontWeight: '800', color: '#111', lineHeight: 26 },
  price: { fontSize: 26, fontWeight: '900', color: '#0088CC' },
  priceHT: { fontSize: 12, color: '#8A9BB0' },
  stockRow: { flexDirection: 'row', alignItems: 'center', backgroundColor: '#E8F8EF', padding: 10, borderRadius: 10, gap: 8 },
  lowStockRow: { backgroundColor: '#FAEEDA' },
  dot: { width: 8, height: 8, borderRadius: 4 },
  dotGreen: { backgroundColor: '#27AE60' },
  dotAmber: { backgroundColor: '#EF9F27' },
  stockText: { fontSize: 13, color: '#27AE60', fontWeight: '600' },
  description: { fontSize: 14, color: '#555', lineHeight: 22, borderTopWidth: 1, borderTopColor: '#F4F6F8', paddingTop: 12 },
  detailTable: { borderWidth: 1, borderColor: '#F4F6F8', borderRadius: 10, overflow: 'hidden', marginTop: 4 },
  detailRow: { flexDirection: 'row', justifyContent: 'space-between', padding: 12, borderBottomWidth: 1, borderBottomColor: '#F4F6F8' },
  detailLabel: { fontSize: 13, color: '#8A9BB0' },
  detailValue: { fontSize: 13, color: '#111', fontWeight: '600' },
  footer: { flexDirection: 'row', gap: 10, padding: 16, backgroundColor: '#fff', borderTopWidth: 1, borderTopColor: '#E8ECF0' },
  qtyControl: { flexDirection: 'row', alignItems: 'center', borderWidth: 1, borderColor: '#0088CC', borderRadius: 10, paddingHorizontal: 4 },
  qtyBtn: { padding: 10 },
  qtyText: { fontSize: 16, fontWeight: '800', paddingHorizontal: 10, color: '#111' },
  addCartBtn: { flex: 1, backgroundColor: '#0088CC', borderRadius: 12, alignItems: 'center', justifyContent: 'center', padding: 14, flexDirection: 'row', gap: 8 },
  addCartText: { color: '#fff', fontSize: 15, fontWeight: '800' },
});
