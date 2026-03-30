import React, { useEffect, useState, useCallback, useRef } from 'react';
import { View, Text, FlatList, TextInput, TouchableOpacity, Image, StyleSheet, ActivityIndicator, RefreshControl, Animated, Dimensions, TouchableWithoutFeedback } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import api from '../api/client';
import { useCart } from '../context/AppContext';
import { useLang } from '../context/LanguageContext';

const { width } = Dimensions.get('window');
const SIDEBAR_WIDTH = width * 0.72;

const CATEGORY_ICONS = {
  'PROTEIN': 'barbell-outline',
  'WHEY': 'flask-outline',
  'PRE-WORKOUT': 'flash-outline',
  'CREATINE': 'cube-outline',
  'VITAMINS & MINERALS': 'leaf-outline',
  'VITAMINS & MINERAUX': 'leaf-outline',
  'FAT BURNER': 'flame-outline',
  'ACIDES AMINES': 'git-branch-outline',
  'EAA': 'git-branch-outline',
  'GLUTAMINE': 'medical-outline',
  'OMEGA 3': 'water-outline',
  'ACIDES GRAS': 'water-outline',
  'ACCESSOIRES': 'bag-outline',
  'SHAKER': 'wine-outline',
  'Energy Drink': 'battery-charging-outline',
  'HYDRO': 'water-outline',
  'ISOLATE': 'diamond-outline',
  'BEEF': 'nutrition-outline',
  'BOOSTER D\'HORMONE': 'trending-up-outline',
};

export default function HomeScreen({ navigation }) {
  const [products, setProducts] = useState([]);
  const [filtered, setFiltered] = useState([]);
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('All');
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const { addToCart, itemCount } = useCart();
  const { t, lang, setLang } = useLang();
  const slideAnim = useRef(new Animated.Value(-SIDEBAR_WIDTH)).current;
  const overlayAnim = useRef(new Animated.Value(0)).current;

  const openSidebar = () => {
    setSidebarOpen(true);
    Animated.parallel([
      Animated.timing(slideAnim, { toValue: 0, duration: 280, useNativeDriver: true }),
      Animated.timing(overlayAnim, { toValue: 1, duration: 280, useNativeDriver: true }),
    ]).start();
  };

  const closeSidebar = () => {
    Animated.parallel([
      Animated.timing(slideAnim, { toValue: -SIDEBAR_WIDTH, duration: 240, useNativeDriver: true }),
      Animated.timing(overlayAnim, { toValue: 0, duration: 240, useNativeDriver: true }),
    ]).start(() => setSidebarOpen(false));
  };

  const selectCategory = (cat) => {
    setCategory(cat);
    closeSidebar();
  };

  const fetchProducts = useCallback(async () => {
    try {
      const { data } = await api.get('/products');
      setProducts(data.products);
      setFiltered(data.products);
    } catch (err) { console.error(err); }
    finally { setLoading(false); setRefreshing(false); }
  }, []);

  useEffect(() => { fetchProducts(); }, [fetchProducts]);

  useEffect(() => {
    api.get('/categories').then(({ data }) => {
      setCategories(data);
    }).catch(() => {});
  }, [lang]);

  useEffect(() => {
    let list = products;
    if (category !== 'All' && category !== t.allCategories) {
      list = list.filter(p => p.category === category);
    }
    if (search.trim()) {
      const q = search.toLowerCase();
      list = list.filter(p => p.name.toLowerCase().includes(q) || p.ref.toLowerCase().includes(q));
    }
    setFiltered(list);
  }, [search, category, products]);

  const renderProduct = ({ item }) => (
    <TouchableOpacity style={s.card} onPress={() => navigation.navigate('Product', { product: item })} activeOpacity={0.85}>
      <View style={s.imgWrap}>
        {item.photo
          ? <Image source={{ uri: item.photo }} style={s.productImg} resizeMode="contain" />
          : <View style={[s.productImg, s.noPhoto]}><Ionicons name="barbell-outline" size={36} color="#0088CC" /></View>
        }
      </View>
      <View style={s.cardBody}>
        <Text style={s.productName} numberOfLines={2}>{item.name}</Text>
        <Text style={s.productRef}>{item.ref}</Text>
        <View style={s.cardBottom}>
          <Text style={s.productPrice}>{item.price.toFixed(2)} DT</Text>
          <TouchableOpacity style={s.addBtn} onPress={() => addToCart(item)}>
            <Ionicons name="add" size={18} color="#fff" />
          </TouchableOpacity>
        </View>
      </View>
    </TouchableOpacity>
  );

  if (loading) return (
    <View style={s.center}>
      <ActivityIndicator size="large" color="#0088CC" />
      <Text style={{ color: '#8A9BB0', marginTop: 12 }}>{t.loading}</Text>
    </View>
  );

  return (
    <View style={s.container}>
      {/* Header */}
      <View style={s.header}>
        <TouchableOpacity onPress={openSidebar} style={s.menuBtn}>
          <Ionicons name="menu-outline" size={26} color="#111" />
        </TouchableOpacity>
        <Image source={require('../../assets/logo.png')} style={{ width: 100, height: 36 }} resizeMode="contain" />
        <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8 }}>

          <TouchableOpacity onPress={() => navigation.navigate('Cart')} style={s.cartWrap}>
            <Ionicons name="cart-outline" size={26} color="#0088CC" />
            {itemCount > 0 && <View style={s.badge}><Text style={s.badgeText}>{itemCount}</Text></View>}
          </TouchableOpacity>
        </View>
      </View>

      {/* Banner */}
      <View style={s.banner}>
        <Text style={s.bannerText}>{t.banner}</Text>
      </View>

      {/* Active category pill */}
      {category !== 'All' && category !== t.allCategories && (
        <View style={s.activeCatRow}>
          <View style={s.activeCatPill}>
            <Ionicons name={CATEGORY_ICONS[category] || 'grid-outline'} size={14} color="#0088CC" />
            <Text style={s.activeCatText}>{category}</Text>
            <TouchableOpacity onPress={() => setCategory('All')}>
              <Ionicons name="close-circle" size={16} color="#0088CC" />
            </TouchableOpacity>
          </View>
        </View>
      )}

      {/* Search */}
      <View style={s.searchWrap}>
        <TouchableOpacity onPress={openSidebar} style={{ marginRight: 8 }}>
          <Ionicons name="options-outline" size={18} color="#0088CC" />
        </TouchableOpacity>
        <TextInput style={s.searchInput} placeholder={t.searchPlaceholder} value={search} onChangeText={setSearch} placeholderTextColor="#8A9BB0" />
        {search.length > 0 && <TouchableOpacity onPress={() => setSearch('')}><Ionicons name="close-circle" size={16} color="#8A9BB0" /></TouchableOpacity>}
      </View>

      <View style={{ paddingHorizontal: 16, paddingVertical: 4 }}>
        <Text style={{ fontSize: 12, color: '#8A9BB0' }}>{filtered.length} {t.productsInStock}</Text>
      </View>

      <FlatList
        data={filtered}
        renderItem={renderProduct}
        keyExtractor={item => item.id.toString()}
        numColumns={2}
        contentContainerStyle={{ paddingHorizontal: 12, paddingBottom: 20, gap: 10 }}
        columnWrapperStyle={{ gap: 10 }}
        refreshControl={<RefreshControl refreshing={refreshing} onRefresh={() => { setRefreshing(true); fetchProducts(); }} colors={['#0088CC']} />}
        ListEmptyComponent={<View style={{ alignItems: 'center', marginTop: 60 }}><Ionicons name="search-outline" size={48} color="#E8ECF0" /><Text style={{ color: '#8A9BB0', marginTop: 12 }}>{t.noProductsFound}</Text></View>}
      />

      {/* Sidebar overlay */}
      {sidebarOpen && (
        <TouchableWithoutFeedback onPress={closeSidebar}>
          <Animated.View style={[s.overlay, { opacity: overlayAnim }]} />
        </TouchableWithoutFeedback>
      )}

      {/* Sidebar */}
      <Animated.View style={[s.sidebar, { transform: [{ translateX: slideAnim }] }]}>
        <View style={s.sidebarHeader}>
          <Image source={require('../../assets/logo.png')} style={{ width: 90, height: 32 }} resizeMode="contain" />
          <TouchableOpacity onPress={closeSidebar}>
            <Ionicons name="close" size={24} color="#fff" />
          </TouchableOpacity>
        </View>
        <Text style={s.sidebarTitle}>{t.allCategories}</Text>

        {/* All products */}
        <TouchableOpacity style={[s.catItem, category === 'All' && s.catItemActive]} onPress={() => selectCategory('All')}>
          <View style={[s.catIconWrap, category === 'All' && s.catIconWrapActive]}>
            <Ionicons name="grid-outline" size={18} color={category === 'All' ? '#fff' : '#0088CC'} />
          </View>
          <Text style={[s.catItemText, category === 'All' && s.catItemTextActive]}>{t.allCategories}</Text>
          {category === 'All' && <Ionicons name="checkmark" size={16} color="#0088CC" style={{ marginLeft: 'auto' }} />}
        </TouchableOpacity>

        <FlatList
          data={categories}
          keyExtractor={item => item.id.toString()}
          renderItem={({ item }) => (
            <TouchableOpacity style={[s.catItem, category === item.label && s.catItemActive]} onPress={() => selectCategory(item.label)}>
              <View style={[s.catIconWrap, category === item.label && s.catIconWrapActive]}>
                <Ionicons name={CATEGORY_ICONS[item.label] || 'grid-outline'} size={18} color={category === item.label ? '#fff' : '#0088CC'} />
              </View>
              <Text style={[s.catItemText, category === item.label && s.catItemTextActive]}>{item.label}</Text>
              {category === item.label && <Ionicons name="checkmark" size={16} color="#0088CC" style={{ marginLeft: 'auto' }} />}
            </TouchableOpacity>
          )}
        />
      </Animated.View>
    </View>
  );
}

const s = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F4F6F8' },
  center: { flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: '#F4F6F8' },
  header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingHorizontal: 16, paddingTop: 56, paddingBottom: 12, backgroundColor: '#FFFFFF', borderBottomWidth: 3, borderBottomColor: '#0088CC' },
  menuBtn: { padding: 4 },
  cartWrap: { position: 'relative', padding: 4 },
  badge: { position: 'absolute', top: 0, right: 0, backgroundColor: '#0088CC', borderRadius: 9, minWidth: 18, height: 18, alignItems: 'center', justifyContent: 'center' },
  badgeText: { color: '#fff', fontSize: 10, fontWeight: '800' },
  banner: { backgroundColor: '#0088CC', paddingVertical: 7 },
  bannerText: { color: '#fff', fontSize: 12, fontWeight: '500', textAlign: 'center' },
  activeCatRow: { paddingHorizontal: 16, paddingTop: 10, paddingBottom: 4 },
  activeCatPill: { flexDirection: 'row', alignItems: 'center', gap: 6, backgroundColor: '#E6F4FB', paddingHorizontal: 12, paddingVertical: 6, borderRadius: 20, alignSelf: 'flex-start', borderWidth: 1, borderColor: '#0088CC' },
  activeCatText: { fontSize: 13, color: '#0088CC', fontWeight: '700' },
  searchWrap: { flexDirection: 'row', alignItems: 'center', margin: 12, backgroundColor: '#fff', borderRadius: 10, paddingHorizontal: 12, paddingVertical: 10, borderWidth: 1, borderColor: '#E8ECF0' },
  searchInput: { flex: 1, fontSize: 14, color: '#1a1a1a' },
  card: { flex: 1, backgroundColor: '#fff', borderRadius: 12, borderWidth: 1, borderColor: '#E8ECF0', overflow: 'hidden' },
  imgWrap: { backgroundColor: '#F4F6F8', height: 130, alignItems: 'center', justifyContent: 'center' },
  productImg: { width: '100%', height: 130, mixBlendMode: 'multiply' },
  noPhoto: { alignItems: 'center', justifyContent: 'center' },
  cardBody: { padding: 10 },
  productName: { fontSize: 12, fontWeight: '700', color: '#1a1a1a', lineHeight: 17, marginBottom: 2 },
  productRef: { fontSize: 10, color: '#8A9BB0', marginBottom: 8 },
  cardBottom: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  productPrice: { fontSize: 14, fontWeight: '800', color: '#0088CC' },
  addBtn: { backgroundColor: '#0088CC', borderRadius: 8, padding: 5 },
  overlay: { position: 'absolute', top: 0, left: 0, right: 0, bottom: 0, backgroundColor: 'rgba(0,0,0,0.5)' },
  sidebar: { position: 'absolute', top: 0, left: 0, bottom: 0, width: SIDEBAR_WIDTH, backgroundColor: '#fff', shadowColor: '#000', shadowOffset: { width: 4, height: 0 }, shadowOpacity: 0.15, shadowRadius: 12, elevation: 10 },
  sidebarHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', backgroundColor: '#111', paddingHorizontal: 20, paddingTop: 56, paddingBottom: 16, borderBottomWidth: 3, borderBottomColor: '#0088CC' },
  sidebarTitle: { fontSize: 13, fontWeight: '700', color: '#8A9BB0', paddingHorizontal: 20, paddingVertical: 12, textTransform: 'uppercase', letterSpacing: 1 },
  catItem: { flexDirection: 'row', alignItems: 'center', paddingHorizontal: 20, paddingVertical: 14, gap: 14, borderBottomWidth: 0.5, borderBottomColor: '#F4F6F8' },
  catItemActive: { backgroundColor: '#F0F8FF' },
  catIconWrap: { width: 36, height: 36, borderRadius: 10, backgroundColor: '#E6F4FB', alignItems: 'center', justifyContent: 'center' },
  catIconWrapActive: { backgroundColor: '#0088CC' },
  catItemText: { fontSize: 14, color: '#333', fontWeight: '500', flex: 1 },
  catItemTextActive: { color: '#0088CC', fontWeight: '700' },
});
