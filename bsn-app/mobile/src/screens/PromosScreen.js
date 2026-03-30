import React, { useEffect, useState, useCallback } from 'react';
import { View, Text, FlatList, TouchableOpacity, Image, StyleSheet, ActivityIndicator, RefreshControl } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import api from '../api/client';
import { useCart } from '../context/AppContext';
import { useLang } from '../context/LanguageContext';

export default function PromosScreen({ navigation }) {
  const [promos, setPromos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const { addToCart, itemCount } = useCart();
  const { t } = useLang();

  const fetchPromos = useCallback(async () => {
    try {
      const { data } = await api.get('/products/promos');
      setPromos(data.products);
    } catch (err) { console.error(err); }
    finally { setLoading(false); setRefreshing(false); }
  }, []);

  useEffect(() => { fetchPromos(); }, [fetchPromos]);

  const renderItem = ({ item }) => (
    <TouchableOpacity style={s.card} onPress={() => navigation.navigate('Product', { product: item })} activeOpacity={0.85}>
      <View style={s.imgWrap}>
        {item.discount > 0 && (
          <View style={s.discountBadge}>
            <Text style={s.discountText}>-{item.discount}%</Text>
          </View>
        )}
        {item.photo
          ? <Image source={{ uri: item.photo }} style={s.productImg} resizeMode="contain" />
          : <View style={[s.productImg, s.noPhoto]}><Ionicons name="barbell-outline" size={36} color="#0088CC" /></View>
        }
      </View>
      <View style={s.cardBody}>
        <Text style={s.productName} numberOfLines={2}>{item.name}</Text>
        <Text style={s.productRef}>{item.ref}</Text>
        <View style={s.priceRow}>
          <View>
            <Text style={s.originalPrice}>{item.originalPrice?.toFixed(2)} DT</Text>
            <Text style={s.salePrice}>{item.price.toFixed(2)} DT</Text>
          </View>
          <TouchableOpacity style={s.addBtn} onPress={() => addToCart(item)}>
            <Ionicons name="add" size={18} color="#fff" />
          </TouchableOpacity>
        </View>
      </View>
    </TouchableOpacity>
  );

  return (
    <View style={s.container}>
      <View style={s.header}>
        <Image source={require('../../assets/logo.png')} style={{ width: 120, height: 40 }} resizeMode="contain" />
        <TouchableOpacity onPress={() => navigation.navigate('Cart')} style={s.cartWrap}>
          <Ionicons name="cart-outline" size={26} color="#0088CC" />
          {itemCount > 0 && <View style={s.badge}><Text style={s.badgeText}>{itemCount}</Text></View>}
        </TouchableOpacity>
      </View>

      <View style={s.promoBanner}>
        <Text style={s.promoBannerText}>🔥 Promotions & Offres spéciales</Text>
      </View>

      {loading ? (
        <View style={s.center}><ActivityIndicator size="large" color="#E74C3C" /></View>
      ) : (
        <FlatList
          data={promos}
          renderItem={renderItem}
          keyExtractor={item => item.id.toString()}
          numColumns={2}
          contentContainerStyle={{ padding: 12, gap: 10 }}
          columnWrapperStyle={{ gap: 10 }}
          refreshControl={<RefreshControl refreshing={refreshing} onRefresh={() => { setRefreshing(true); fetchPromos(); }} colors={['#E74C3C']} />}
          ListHeaderComponent={
            <Text style={{ fontSize: 13, color: '#8A9BB0', marginBottom: 8 }}>{promos.length} promotions disponibles</Text>
          }
          ListEmptyComponent={
            <View style={s.empty}>
              <Ionicons name="pricetag-outline" size={48} color="#E8ECF0" />
              <Text style={{ color: '#8A9BB0', marginTop: 12 }}>Aucune promotion disponible</Text>
            </View>
          }
        />
      )}
    </View>
  );
}

const s = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F4F6F8' },
  center: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingHorizontal: 16, paddingTop: 56, paddingBottom: 12, backgroundColor: '#FFFFFF', borderBottomWidth: 3, borderBottomColor: '#E74C3C' },
  cartWrap: { position: 'relative', padding: 4 },
  badge: { position: 'absolute', top: 0, right: 0, backgroundColor: '#0088CC', borderRadius: 9, minWidth: 18, height: 18, alignItems: 'center', justifyContent: 'center' },
  badgeText: { color: '#fff', fontSize: 10, fontWeight: '800' },
  promoBanner: { backgroundColor: '#E74C3C', paddingVertical: 7 },
  promoBannerText: { color: '#fff', fontSize: 12, fontWeight: '700', textAlign: 'center' },
  card: { flex: 1, backgroundColor: '#fff', borderRadius: 12, borderWidth: 1, borderColor: '#E8ECF0', overflow: 'hidden' },
  imgWrap: { backgroundColor: '#F4F6F8', height: 130, alignItems: 'center', justifyContent: 'center', position: 'relative' },
  productImg: { width: '100%', height: 130 },
  noPhoto: { alignItems: 'center', justifyContent: 'center' },
  discountBadge: { position: 'absolute', top: 8, right: 8, backgroundColor: '#E74C3C', borderRadius: 8, paddingHorizontal: 6, paddingVertical: 3, zIndex: 1 },
  discountText: { color: '#fff', fontSize: 11, fontWeight: '900' },
  cardBody: { padding: 10 },
  productName: { fontSize: 12, fontWeight: '700', color: '#1a1a1a', lineHeight: 17, marginBottom: 2 },
  productRef: { fontSize: 10, color: '#8A9BB0', marginBottom: 8 },
  priceRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  originalPrice: { fontSize: 11, color: '#ccc', textDecorationLine: 'line-through' },
  salePrice: { fontSize: 14, fontWeight: '800', color: '#E74C3C' },
  addBtn: { backgroundColor: '#0088CC', borderRadius: 8, padding: 5 },
  empty: { alignItems: 'center', marginTop: 60 },
});
